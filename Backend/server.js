const app = require('./src/app')
const dotenv = require('dotenv');
const connectDB = require('./config/database/db')
const express = require('express');
const router = require('./routes/Note.route')
const cors = require('cors');


dotenv.config();
app.use(express.json());
app.use(cors());
app.use('/api/v1',router);
connectDB();

app.get('/',(req,res)=>{
          res.send('Welcome to the Note Taking App API');
})



app.listen(process.env.PORT,()=>{
          console.log(`Server is running on port ${process.env.PORT}`);
})