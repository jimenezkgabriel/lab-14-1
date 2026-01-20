const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const db = mongoose.connection;
        db.on('error', () => { console.error(console, 'connection error:') });
        db.on('open', () => { console.log('Connected to MongoDB'); });
        db.on('disconnected', () => { console.log('Disconnected from MongoDB'); });
    } catch (error) {
        console.error('Could not connect to MongoDB:', error);
        process.exit(1);
    }
};

module.exports = connectDB;