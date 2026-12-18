// console.log(process); // gives the process object , inbuilt in js
// console.log(process.version); // gives version of nodejs
// console.log(process.uptime()); // gives the time since nodeJs prcoess is running
// console.log(process.pid); // give the prcoess id
// console.log(process.platform); // gives the Operating system
// console.log(process.argv); // it is an array jisme 2 fixed index hai first of nodejs path, seconf of file path uske bad we can pass take inputs

// let num1 = Number(process.argv[2])
// console.log(num1);
// let name = process.argv[3];
// console.log(name);

let num1 = Number(process.argv[2]);
let num2 = Number(process.argv[3]);
console.log(num1 + num2);

let name = process.argv[4];
console.log(`hi ${name}`);