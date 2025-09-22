const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const PostSchema =mongoose.Schema({
    header:{
        type: String
    },
    content:{
        type:String
    },
    category:{
        type:String
    },
    city:{
        type:String
    },
    postBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Profiles", // <-- must match the model name in userModel.js
        required: true,
      },
})
module.exports = mongoose.model("Post", PostSchema); 