const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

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


const PORT = process.env.PORT || '5000';

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
});