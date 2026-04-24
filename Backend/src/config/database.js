const mongoose = require("mongoose");

async function connectToDB() {
    try {
        console.log(process.env.MONGO_URI, 'hi hi')
        await mongoose.connect(process.env.MONGO_URI);
        console.log('connected to Database')
    }
    catch(err){
        console.log('error connecting to database')
        console.log(err)
    }
}

module.exports = connectToDB