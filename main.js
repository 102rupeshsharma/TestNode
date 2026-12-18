import express from "express";
import {config} from 'dotenv'
config()
const app=express()

app.listen(process.env.PORT,()=>{
    console.log("Server is running on ", process.env.PORT)
})


app.get('/',(req,res)=>{
     res.end("<h1>hello world </h1>")
})