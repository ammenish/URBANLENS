const QRCode = require('qrcode');
const fs = require('fs');
const os = require('os');

// Assuming default expo dev environment ip structure
const interfaces = os.networkInterfaces();
let currentIp = 'localhost';

Object.keys(interfaces).forEach((ifname) => {
    interfaces[ifname].forEach((iface) => {
        if ('IPv4' !== iface.family || iface.internal !== false) {
            return;
        }
        currentIp = iface.address;
    });
});

const url = `exp://${currentIp}:8081`;
console.log(`Generating QR code for: ${url}`);

QRCode.toFile('expo-qr-code.png', url, {
    color: {
        dark: '#000000',
        light: '#ffffff'
    }
}, function (err) {
    if (err) throw err;
    console.log('Saved expo-qr-code.png');
});
