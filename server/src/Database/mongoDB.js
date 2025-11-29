const mongoose = require('mongoose');

const connectDBs = async () => {
    try {
        const URI = process.env.MONGO_URI 
        const conn = await mongoose.connect(URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log(`Error: ${error.message}`);
        process.exit(1);    
    }
}

module.exports = connectDBs;