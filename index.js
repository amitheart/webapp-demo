const http = require('http');

const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>Hello from Coolify</h1>');
}).listen(PORT, () => {
  console.log(`listening on port ${PORT}`);
});
