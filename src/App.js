import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
});

function App(){
  const [hospitals, setHospitals] = useState([]);
  const [ambulance, setAmbulance] = useState({lat:28.706, lng:77.101});
  const [route, setRoute] = useState([]);
  const [message, setMessage] = useState('');
  const [aiReply, setAiReply] = useState('');

  useEffect(()=> {
    axios.get('http://localhost:4000/hospitals').then(r => setHospitals(r.data)).catch(()=>{});
  },[]);

  // demo: compute a simple straight-line "route" to first hospital
  useEffect(()=> {
    if(hospitals.length>0){
      const dest = hospitals[0];
      setRoute([[ambulance.lat, ambulance.lng],[dest.lat, dest.lng]]);
    }
  },[hospitals]);

  const sendAi = async () => {
    try {
      const r = await axios.post('http://localhost:4000/ai/chat', { message });
      setAiReply(r.data.reply);
    } catch(e) {
      setAiReply('AI server not reachable.');
    }
  };

  return (
    <div style={{display:'flex', height:'100vh'}}>
      <div style={{flex:1}}>
        <MapContainer center={[28.706,77.101]} zoom={14} style={{height:'100%'}}>
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {hospitals.map(h=>(
            <Marker key={h.id} position={[h.lat,h.lng]}>
              <Popup><strong>{h.name}</strong><br/>{h.phone}</Popup>
            </Marker>
          ))}
          <Marker position={[ambulance.lat, ambulance.lng]}>
            <Popup>Ambulance (you)</Popup>
          </Marker>
          {route.length>0 && <Polyline positions={route} />}
        </MapContainer>
      </div>
      <div style={{width:360, padding:12, boxShadow:'-2px 0 8px rgba(0,0,0,0.1)', background:'#fff'}}>
        <h2>YOUR NEED — Panel</h2>
        <div>
          <h4>AI Assistant</h4>
          <textarea value={message} onChange={e=>setMessage(e.target.value)} rows={4} style={{width:'100%'}}/>
          <button onClick={sendAi} style={{width:'100%', padding:8, marginTop:8}}>Ask AI</button>
          <div style={{marginTop:8, minHeight:40, background:'#f6f6f6', padding:8}}>{aiReply}</div>
        </div>

        <hr/>

        <h4>Ambulance Route</h4>
        <p>Shortest path shown on map (demo straight-line). Traffic alerts will appear here (simulated):</p>
        <div style={{height:80, overflow:'auto', background:'#fff6f6', padding:8}}>
          <div><strong>Alert:</strong> Heavy traffic near Ring Road — rerouting recommended.</div>
          <div><strong>Alert:</strong> Narrow bridge ahead — caution.</div>
        </div>

      </div>
    </div>
  );
}

export default App;
