import express from "express"
import fs from "node:fs/promises"
import crypto from "node:crypto"


const PORT = 8000
const app = express();
app.use(express.json())

app.get("/", (req, res) => {
    res.send("this is home page2")
})


async function getTodos(params) {

    let data = [];
    try {
        const raw = await fs.readFile("todos.json", "utf-8")
        data = JSON.parse(raw) || []
    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.writeFile("todos.json", "[]")
        }
    }

    return data;
}

app.post("/todos", async (req, res) => {

    const { title, description, isCompleted } = req.body || {};

    if (!title?.trim()) {
        console.log(title);
        return res.status(400).json({
            success: false,
            message: "Title is required"
        })
    }

    if (!description?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Description is required"
        })
    }

    let newTodo = {
        id: crypto.randomUUID(),
        title,
        description,
        isCompleted
    }

    let todos = await getTodos();
    todos.push(newTodo);

    await fs.writeFile("todos.json", JSON.stringify(todos, null, 2))
    res.status(201).json({
        success: true,
        message: "Todo added succesfully 🥳",
        data: newTodo
    })
})

app.get("/todos", async (req,res)=>{
    
    const todos = await getTodos();
    res.status(200).json({
        success : true,
        message : "Todos fetched successfully",
        data : todos
    })
})

app.listen(PORT, () => {
    console.log("server is running on port no", PORT);
})