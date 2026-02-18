console.log("Hello World!");
console.log("Welcome to Node.js development!");
console.log("1st branch.");

const http = require('http');

http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.write('Hello World!');
  res.end();
}).listen(8080);