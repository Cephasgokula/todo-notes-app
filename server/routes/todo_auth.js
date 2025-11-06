const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Todo = require('../models/Todo');

// api/todos/post
router.post('/',authMiddleware,async (req,res) => {
    try{
        const {title,completed} = req.body;
        const newTodo = new Todo({
            title,
            completed : completed || false,
            userId : req.user.id,
        });
        await newTodo.save();
        res.status(201).json({message : "Todo created successfully", todo : newTodo});
    } catch(error){
        res.status(500).json({message : error.message});
    }
});

// api/todos/get
router.get('/',authMiddleware,async (req,res) => {
    try{
        const todos = await Todo.find({userId : req.user.id});
        res.json({todos});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// api/todos/:id - update the todo
router.put('/:id',authMiddleware,async (req,res) => {
    try{
        const {title,completed} = req.body;
        const todoId = req.params.id;

        const todo = await Todo.findById(todoId);
        if(!todo) return res.status(404).json({message : "Todo Not found"});

        if(todo.userId.toString() !== req.user.id){
            return res.status(403).json({message : "Not authorized to update this"});
        }
        if(title) todo.title = title;
        if(completed !== undefined) todo.completed = completed;
        
        const updateTodo = await todo.save();

        res.status(200).json({message : "Todo updated successfully", todo : updateTodo});
    } catch(error){
        res.status(500).json({message : error.message});
    }
});


// api/todos/:id - delete the todo
router.delete('/:id',authMiddleware, async (req,res) => {
    try{
        const todoId = req.params.id;
        
        const todo = await Todo.findById(todoId);
        //checks that todo exists
        if(!todo) return res.status(404).json({message : "Todo Not Found"});

        // check that if the logged in user owns this todo
        if(todo.userId.toString() !== req.user.id){
            return res.status(403).json({message : "Not authorized to delete this"});
        }
        
        await Todo.findByIdAndDelete(todoId);
        res.status(200).json({message : "Todo sucessfully deleted"});
    } catch(error){
        res.status(500).json({message : error.message});
    }
});


module.exports = router;