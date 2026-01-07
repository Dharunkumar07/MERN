const  mongoose = require('mongoose');
const TaskModel = require('../models/TaskModel');

//To create task - POST
const createTask = async (req, res) => {
    const {title, description} = req.body;
    try{
        const task = await TaskModel.create({title, description});
        res.status(200).json(task);
    }catch(e) {
        res.status(400).json({error:e.message});
    }
};

//To get task - GET

const getTasks = async(req, res) =>{
    try{
        const tasks = await TaskModel.find({});
        res.status(200).json(tasks);
    }catch(e){
        res.status(400).json({error: e.message});
    }
};

//To get single task - GET
const getSingleTask = async(req, res)=>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'Task not found'});
    }
    try{
        const singleTask = await TaskModel.findById(id);
        res.status(200).json(singleTask);
    }catch(e){
        res.status(400).json({error: e.message});
    }
};

//To update task - UPDATE
const updateTask = async (req, res) =>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'Task not found'});
    }
    try {
        const task = await TaskModel.findByIdAndUpdate(
            { 
                _id:id
            },
            {
                ...req.body
            });
        res.status(200).json(task);
    } catch(e){
        res.status(400).json({error:e.message});
    }
};

// To Delete task - DELETE

const deleteTask = async (req, res) =>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error: 'Task not found'});
    }
    try{
        const task = await TaskModel.findByIdAndDelete(id);
        res.status(200).json(task);

    } catch(e) {
        res.status(400).json({error:e.message});
    }
};

module.exports = { createTask, getTasks, getSingleTask, updateTask, deleteTask };