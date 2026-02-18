console.log("Hello World!");
console.log("Welcome to Node.js development!");
console.log("1st branch.");

const fs = require('fs');

fs.writeFile('file.txt', 'Hello World!', function (err) {
  if (err) throw err;
  console.log('File saved!');
});