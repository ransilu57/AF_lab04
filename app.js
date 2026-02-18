console.log("Hello World!");
console.log("Welcome to Node.js development!");
console.log("1st branch.");

const fs = require('fs');

fs.readFile('file.txt', 'utf8', function (err, data) {
  if (err) throw err;
  console.log(data);
});