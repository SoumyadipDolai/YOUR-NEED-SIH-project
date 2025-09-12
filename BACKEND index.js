const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

// In-memory "DB" for demo
const users = []; // {id, phone, role, verified}
const doctors = []; // sample

// Mock OTP endpoints (for demo)
const otpStore = {}; // phone -> otp

app.post('/auth/send-otp', (req, res) => {
    const { phone } = req.body;
    if(!phone) return res.status(400).json({ error: 'phone required' });
    // generate 4-digit otp
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    otpStore[phone] = otp;
    console.log('Mock OTP for', phone, otp);
    // In production: integrate with Twilio or other SMS provider
    return res.json({ ok: true, message: 'OTP sent (mock). Check server logs.' });
});

app.post('/auth/verify-otp', (req, res) => {
    const { phone, otp } = req.body;
    if(otpStore[phone] && otpStore[phone] === otp) {
        // create or update user
        let user = users.find(u=>u.phone===phone);
        if(!user) {
            user = { id: users.length+1, phone, role: 'client', verified: true };
            users.push(user);
        } else user.verified = true;
        const token = jwt.sign({ id: user.id, phone: user.phone, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ ok: true, token, user });
    }
    return res.status(400).json({ error: 'Invalid OTP' });
});

// Simple AI chat proxy (placeholder)
app.post('/ai/chat', async (req, res) => {
    const { message } = req.body;
    if(!message) return res.status(400).json({ error: 'message required' });
    // For demo, reply with a canned response. Replace with OpenAI API call.
    const reply = `AI (demo): I received your message: "${message}". For medical advice consult a professional.`;
    return res.json({ reply });
});

// Sample endpoints: hospitals, appointments
app.get('/hospitals', (req, res) => {
    // sample data; in production, query a database or external API
    const hospitals = [
        { id:1, name: 'City Hospital', lat: 28.7041, lng: 77.1025, phone: '+911234567890' },
        { id:2, name: 'Green Care Medical', lat: 28.7090, lng: 77.1000, phone: '+911112223334' }
    ];
    res.json(hospitals);
});

app.post('/appointments', (req, res) => {
    // very simple placeholder
    const { user, doctorId, datetime } = req.body;
    if(!user || !doctorId || !datetime) return res.status(400).json({ error: 'missing fields' });
    return res.json({ ok: true, appointment: { id: Date.now(), user, doctorId, datetime }});
});

app.listen(PORT, () => console.log('Backend running on', PORT));
