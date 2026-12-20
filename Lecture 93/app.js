const fs = require("node:fs");
const fsP = require("node:fs/promises");
const { dirname } = require("node:path");
const path = require("node:path");
const os = require("node:os");

const User = require("./new folder/user.js")

const user = {
    name: "shri",
    age: 21,
    gender: "female probably",
    behaviour: "moody"
}


// fs.writeFileSync("hello.txt" , "hello this is a text file") // synchronous

// fs.writeFile("hello.txt", "this is callback asynchronous", (err) => {
//     if (err) {
//         console.log(err);
//     }
// })    // asynchronous

async function writeFile() {
    try {
        await fsP.writeFile("hello.txt", "this is promise method")
    } catch (error) {
        console.log(error.message);
    }
}

// writeFile()

async function readFile(params) {
    try {
        const data = await fsP.readFile("hello.txt", "utf-8")
        console.log(data);
    } catch (error) {

    }
}
// readFile()

async function writeJsonUser() {
    try {
        await fsP.writeFile("user.json", JSON.stringify(user, null, 2))
    } catch (error) {
        console.log(error.message);
    }
}
// jsonUser()

async function readJsonUser() {
    try {
        const data = await fsP.readFile("user.json", "utf-8");
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}
// readJsonUser()

async function appendFile() {
    try {
        await fsP.appendFile("hello.txt", "\nthis is appended file");
    } catch (error) {
        console.log(error.message);
    }
}
// appendFile()

async function unlink(params) {
    try {
        await fsP.unlink("hello.txt");
    } catch (error) {

    }
}
// unlink()

async function makeFolder(params) {
    try {
        await fsP.mkdir("new folder");
    } catch (error) {
        console.log(error.message);
    }
}
// makeFolder()

async function readFolder(params) {
    try {
        const data = await fsP.readdir(".", { recursive: true });
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
// readFolder()

// console.log(__dirname)
// console.log(__filename);

async function pathBase(params) {
    try {
        console.log(path.basename("new folder/file.js"));
        console.log(path.extname("./new folder/file.js"));
        console.log(path.isAbsolute("./user.json"));
        console.log(path.parse("./new folder"));
    } catch (error) {

    }
}
// pathBase()

async function pathJoin() {
    try {
        const data = await fsP.readFile(path.join("Lecture 93", "hello.txt"), "utf-8");
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
// pathJoin()

async function OS(params) {
    try {
        console.log(os.arch());
        console.log(os.availableParallelism());
        console.log(os.cpus());
        console.log(os.machine());
        console.log(os.uptime());
        console.log(os.platform());
        console.log(os.totalmem());
        console.log(os.freemem());
        console.log(os.release());
    } catch (error) {
        console.log(error.message);
    }
}
// OS()

// User.password()
// User.username()
