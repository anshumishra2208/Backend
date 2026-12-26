import express from "express"
import products from "./products.json" with  {type: "json"}

const app = express();
app.use(express.json())


const students = [
    {
        id: 1,
        name: "aditya",
        age: 20,
    },
    {
        id: 2,
        name: "sahil",
        age: 19,
    },
    {
        id: 3,
        name: "muzahid",
        age: 19,
    },
    {
        id: 4,
        name: "manish",
        age: 18,
    },
];

app.get("/students/:id", (req, res) => {                            // request params

    const { id } = req.params;
    const student = students.find((std) => std.id === Number(id))
    if (student) {
        res.json(student)
        return
    }
    res.status(404)
    res.json({
        message: "No student found"
    })

})

app.get("/products", (req, res) => {                                // request query

    let result = [...products]
    const { name } = req.query
    if (name) {
        result = result.filter((product) => product.name.toLocaleLowerCase().includes(name.toLocaleLowerCase()))

        if (result.length) {
            
            return res.json(result)
        }
        res.status(404).json({ message: "no product found with the given name" })
    }
    res.json(result)

})

app.post("/products", (req, res) => {                               // request body/payload
    let id = products.length + 1
    const newProduct = { id, ...req.body }
    products.push(newProduct)
    res.status(200)
    // res.json({message : "product added successfully..."})
    res.json(products)
    console.log(req.header("content-type"));
})

app.get("/", (req, res) => {
    console.log("request arrives");
    res.send("this is home page")
})

app.listen(8000, () => {
    console.log("server is running on port no : 8000");
})