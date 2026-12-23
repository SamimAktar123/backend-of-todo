const mongoose = require('mongoose');
require('dotenv').config();

async function connectdb() {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('databse connection succesfull ')
}

module.exports = connectdb