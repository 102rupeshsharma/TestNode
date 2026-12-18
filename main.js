import express from "express";

const app=express()

app.listen(3000,()=>{
    console.log("Server is running on ", 3000)
})


app.get('/',(req,res)=>{
     res.end("<h1>hello world </h1>")
})