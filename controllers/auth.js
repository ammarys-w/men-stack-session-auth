const User = require("../models/user")
const bcrypt = require("bcrypt")

exports.auth_signup_get =async (req,res) =>{ // same way as we don in fruits
    res.render("auth/sign-up.ejs") //how to write api = module-func-
}

exports.auth_signup_post =async (req,res) =>{
    const userInDatabase =await User.findOne({username: req.body.username})
    if(userInDatabase){
        return res.send("usename already taken")
    }
    if (req.body.password !== req.body.confirmPassword){
        return res.send("Password and confirm password must match")
    }
    //register the user
    //hashing the password 
    const hashPassword =bcrypt.hashSync(req.body.password, 10)
    req.body.password = hashPassword

    //create the user
    const user= await User.create(req.body)
    res.send(`Thanks for signing up ${user.username}`)

}

exports.auth_signin_get =async (req,res) =>{
    res.render("auth/sign-in.ejs") // MVC = controller => route => ejs
}

exports.auth_signin_post =async (req,res) =>{
    const userInDatabase =await User.findOne({username:req.body.username})
    if(!userInDatabase){
        return res.send ("Login failed, pleses try again later ")
    }
    const  validPassword =bcrypt.compareSync(req.body.password, userInDatabase.password)
    if(!validPassword){
        return res.send("Login failed, pleses try again later")
    }

    req.session.user ={
        username :userInDatabase.username,
        _id :userInDatabase._id
    }
    res.redirect("/")
}

exports.auth_signout_get =async (req,res) =>{
    req.session.destroy()
    res.redirect("/auth/sign-in")
}