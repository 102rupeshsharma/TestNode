import express from "express";
import { config } from 'dotenv'
import { fileURLToPath } from "url";
import path from "path";
config()
const app = express()

app.use(express.json())
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "index.html"));
});



app.post("/api/students", (req, res) => {
    const data = req.body;
    console.log("Student Data", data)
    res.json({message:"send",data})
});


app.listen(process.env.PORT, () => {
    console.log("Server is running on ", process.env.PORT)
})
