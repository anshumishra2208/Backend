import express from "express"
import fs from "node:fs/promises"
import crypto from "node:crypto"
import cors from "cors"


const PORT = 8000
const app = express();
app.use(express.json())
app.use(cors())

app.get("/", (req, res) => {
    console.log("hi");

    res.send("this is home page")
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

// create todo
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

// get all todos
app.get("/todos", async (req, res) => {
    const todos = await getTodos();
    if (todos.length) {
        res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            data: todos
        })
        return
    }
    res.status(404).json({
        success: false,
        message: "Todo Does not exist",
        data: todos
    })
})

// get a single todo
app.get("/todos/:id", async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(401).json({
            success: false,
            message: "Id is required"
        })
    }

    const todos = await getTodos();

    const todo = todos.find(t => t.id === id)

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: "todo does not exist for the given id"
        })
    }

    res.status(200).json({
        success: true,
        message: "Todo fetched successfully",
        data: todo
    })

})

// updating a todo
app.patch("/todos/:id", async (req, res) => {

    const { id } = req.params;
    const {title,description,isCompleted} = req.body || {};
    
    if (!id) {
        return res.status(401).json({
            success: false,
            message: "Id is required"
        })
    }

    const todos = await getTodos();

    const todo = todos.find(t => t.id === id)

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: "todo does not exist for the given id"
        })
    }

    if(title){
        todo.title = title
    }
    if(description){
        todo.description = description
    }
    if(typeof isCompleted === "boolean"){
        todo.isCompleted = isCompleted
    }

    await fs.writeFile("todos.json",JSON.stringify(todos,null,2))

    res.status(201).json({
        success : true,
        message : "todo updated successfully",
        data : todo
    })
    
})

// delete todo
app.delete("/todos/:id", async (req,res)=>{

    const {id} = req.params || {};

    if (!id) {
        return res.status(401).json({
            success: false,
            message: "Id is required"
        })
    }

    let todos = await getTodos();

    const todo = todos.find(t => t.id === id)

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: "todo does not exist for the given id"
        })
    }

    todos = todos.filter(t=>t.id!==id)

    await fs.writeFile("todos.json",JSON.stringify(todos,null,2))

    res.status(200).json({
        success : true,
        message : "todo deleted successfully",
        newTodos : todos,
        deletedTodo : todo
    })
})


app.listen(PORT, () => {
    console.log("server is running on port no", PORT);
})