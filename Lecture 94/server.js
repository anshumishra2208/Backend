import http from "node:http";

const shoes = [
    {
        title: "bata",
        price: 568
    },
    {
        title: "flite",
        price: 389
    },
    {
        title: "relaxo",
        price: 384
    }
]

const phones = [
    {
        title: "iphone",
        price: 39884
    },
    {
        title: "poco",
        price: 98354
    },
    {
        title: "realme",
        price: 39847
    }
]

const server = http.createServer((req, res) => {

    // res.end("this is response")
    // res.setHeader("Content-Type" , "application/json")
    // res.end(JSON.stringify(shoes));
    
    const url = req.url
    if (url === "/") {
        res.end("this is home page")
    }
    else if (url === "/phones") {
        res.setHeader("Content-Type", "application/json")
        res.end(JSON.stringify(phones));
    }
    else if ("/shoes") {
        res.setHeader("Content-Type", "application/json")
        res.end(JSON.stringify(shoes));
    }
    else{
        res.end("not found");
    }
    res.statusCode = 200

    console.log("runs when request is recieved");
});

server.listen(3000, () => {
    console.log("server started");
})

console.log("finished");