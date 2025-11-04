const mongoose =require("mongoose")

const userSchema = new mongoose.Schema({
    username: {
        type:String,
        require:true
    },
    password: {
        type:String,
        require:true
    }
})

const User = mongoose.model("User", userSchema) //in these 2 lines must in the string match the const and the export all in same citation
module.exports=User;