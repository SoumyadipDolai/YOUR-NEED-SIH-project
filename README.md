# 🚑 YOUR NEED — Smart India Hackathon Project

**YOUR NEED** is a full-stack solution to help users locate nearby hospitals, 
request emergency ambulances with shortest path routing, and connect with doctors 
or AI assistance.

## 📸 Screenshots (Add After Building)
- Home screen with map
- Ambulance route & alerts
- AI assistant panel
- Login / OTP verification flow

## ⚡ Features
- 🗺️ **Hospital Locator** – Nearby hospitals shown on map (Leaflet + OSM).
- 🚑 **Ambulance System** – Shortest route + traffic alerts (demo).
- 🤖 **AI Assistant** – Suggests first-aid tips & appointment guidance.
- 📅 **Appointment Booking** – Directly schedule with doctors.
- 🔑 **Secure Login** – Phone-based OTP authentication (mock for now).

## 🛠️ Tech Stack
- **Frontend**: React, Leaflet, Axios
- **Backend**: Node.js, Express, JWT
- **Database**: MongoDB (optional for hackathon demo)
- **AI Integration**: OpenAI API (or mock fallback)

## 🚀 Quickstart
```bash
git clone <YOUR_REPO_URL>
cd your-need-hackathon

# Backend
cd backend
cp .env.example .env
npm install
npm run dev

# Frontend
cd ../frontend
npm install
npm start
```

Visit [http://localhost:3000](http://localhost:3000)

## 🐳 Docker (One Command)
```bash
docker-compose up --build
```

This will start backend on :4000 and frontend on :3000.

## 🤝 Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md)

## 📜 License
[MIT](LICENSE)
