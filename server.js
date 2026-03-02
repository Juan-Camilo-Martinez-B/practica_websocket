const fs = require('fs');
const https = require('https');
const WebSocket = require('ws');

// Cargar certificado y clave
const server = https.createServer({
    key: fs.readFileSync('key.pem'),
    cert: fs.readFileSync('cert.pem')
});

// Crear servidor WSS
const wss = new WebSocket.Server({ server });

server.listen(8443, () => {
    console.log("🚀 Servidor WSS iniciado en wss://localhost:8443");
});

// Función para generar datos
const generarDatos = () => {
    const nombres = ["Sensor_Alfa", "Sensor_Beta", "Sensor_Gamma", "Sensor_Delta"];
    return JSON.stringify({
        id: Math.floor(Math.random() * 1000),
        nombre: nombres[Math.floor(Math.random() * nombres.length)],
        temperatura: (Math.random() * (40 - 20) + 20).toFixed(2) + "°C"
    });
};

wss.on('connection', (ws) => {
    console.log("✅ Cliente conectado por WSS");

    const intervalo = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
            ws.send(generarDatos());
        }
    }, 2000);

    ws.on('close', () => {
        console.log("❌ Cliente desconectado");
        clearInterval(intervalo);
    });
});