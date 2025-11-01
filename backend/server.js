const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const habitRoutes = require('./routes/habits');

const app = express();


//middleware
app.use(cors());
app.use(express.json());

//routes
app.use('/api/habits', habitRoutes)

//basicRoute
app.get('/', (req,res) => {
    res.json({message: 'Habit tracker Api is running'})
})

//database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/habit-tracker')
    .then(() => {
        console.log('connected to mongodb');
    })
    .catch((error) => console.log('connection error', error));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})

