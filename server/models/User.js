const mongoose = require('mongoose');
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true,
        trim : true, // removes the extra spaces
    },
    email : {
        type : String,
        required : true,
        unique : true,
        lowercase : true // email should contain in lower case
    },
    password : {
        type : String,
        required : true,
    },
},{timestamps : true});

// Hashing the passwords

userSchema.pre("save" , async function (next) {
    if(!this.isModified("password")) return next();
    try{
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password ,salt);
        next();
    } catch(error){
        next(error);
    }
});

//compare the entered password with hashed one
userSchema.methods.comparePassword = async function (candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password);
};

module.exports = mongoose.model("User",userSchema);