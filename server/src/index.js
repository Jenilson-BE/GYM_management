const express = require('express');
const cors = require('cors');
const env = require('dotenv');
const { connectDB } = require('./Database/connectDb');
const UserRoute = require('./Routes/user.route');
const trainerRoute = require('./Routes/trainer.route');
const gymtoolRoute = require('./Routes//gymtool.route');
const supplementRoute = require('./Routes/supplement.route');
const path = require('path');

env.config();
const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users',UserRoute);
app.use('/api/trainers',trainerRoute);
app.use('/api/tools',gymtoolRoute);
app.use('/api/store',supplementRoute);

// 

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
connectDB();

