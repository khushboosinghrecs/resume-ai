const mongoose = require('mongoose');

const blackListTokenShema = new mongoose.Schema({
    token:{
        type: String,
        required:[true, "Token is required  to be added in blacklist"]
    }
},{
    timestamps: true
})

const blackListTokenModel = mongoose.model("blacklisttokens", blackListTokenShema);
module.exports = blackListTokenModel