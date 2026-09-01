const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password : {
        type: String,
        required: true,
    },
    role : {
        type: String,
        default : "user", //always default role will be user, if we want to make admin then we can change it manually in database
    },
})

const User = mongoose.model("User", UserSchema); //to create a model will need mongoose.model() method, first argument is the name of the model and second argument is the schema we created above
module.exports = User; 