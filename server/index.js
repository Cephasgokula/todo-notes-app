const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todo_auth');
const noteRoutes = require('./routes/notes_auth');

// Load environment variables
dotenv.config();

// Connect to the database
connectDB();


const app = express();

// Middleware
app.use(cors());
app.use(express.json());


app.get('/',(req,res) => {
    res.send('API is running...');
});

app.get('/api/help',(req,res) => {
    res.status(200).json({status : 'OK', message: 'server is running smoothly'});
});


//authentication routes
app.use('/api/auth',authRoutes);

// todo routes
app.use('/api/todos',todoRoutes);

// notes routes
app.use('/api/notes',noteRoutes);

const PORT = process.env.PORT || '5000';

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
});