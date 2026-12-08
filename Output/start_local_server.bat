@echo off
echo ========================================================
echo   Identity Gems - Local Web Server
echo ========================================================
echo   Starting local web server on port 8080...
echo   Open your browser to: http://localhost:8080
echo   To test on your iPhone/Android on the same Wi-Fi:
echo   Replace "localhost" with this PC's local IP address.
echo ========================================================
powershell -NoProfile -Command "& 'C:\Users\neilm\AppData\Roaming\Antigravity\bin\agy-node.cmd' -e \"const http = require('http'); const fs = require('fs'); const path = require('path'); const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' }; http.createServer((req, res) => { let p = req.url.split('?')[0]; if (p === '/') p = '/index.html'; let f = path.join(__dirname, p.replace(/^\//, '')); fs.readFile(f, (err, d) => { if (err) { res.writeHead(404); res.end('Not Found'); return; } res.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'application/octet-stream' }); res.end(d); }); }).listen(8080, () => { console.log('Server is running at http://localhost:8080'); });\""
pause
