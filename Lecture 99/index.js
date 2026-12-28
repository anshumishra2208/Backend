import express from "express"

const app = express();

let isAuthorized = true;

function middleWare(req, res, next) {
    if (isAuthorized) {
        next()
        return
    }

    return res.json({
        success: false,
        message: "you are not authorized to update your profile..."
    })
}

app.get("/update", middleWare, (req, res) => {
    res.send("you can update your profile...")
})

app.listen(8000, () => {
    console.log(`server is running on 8000`)
})