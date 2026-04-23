
const express=require('express');
const mongoose=require('mongoose');
const Student = require("./module/Student");
require("dotenv").config();


const app = express();
app.use(express.json());

const PORT=process.env.PORT || 3000;
const MONGO_URI=process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(()=>console.log("Mongo connected"))
    .catch(err=>console.log(err))


//routes for creating one student record
app.post("/students", async (req,res)=>{
    try{
        const student=await Student.create(req.body);
        res.status(201).json(student);//data will come in request body
    }
    catch(err){
        res.status(400).json({message:err.message});

    }
})
app.post("/students", async (req,res)=>{
    try{
        const student=await Student.create(req.body);
        res.status(201).json(student);//data will come in request body
    }
    catch(err){
        res.status(400).json({message:err.message});

    }
})

app.put("/student", async (req,res)=>{
    try{
        const student = await Student.findByIdAndUpdate(req.params.id,req.body,
            { 
                new:true,
                runValidators:true
            }
        );
        res.json(student);

    }
    catch(err){
        
        res.status(400).json({message:err.message});
    }
})
app.get("/student/:id",async(req,res)=>{
    try{
        const student=await Student.findById(req.params.id);
        res.json(student);
    }catch(err){
        res.status(404).json({message:err.message});
        
    }
})

app.listen(PORT,()=>{
    console.log("server is runing ")
})


