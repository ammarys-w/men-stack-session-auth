const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();


//DB connection
const mongoose = require("./config/db");
//Req middelware
const methodOverride = require("method-override");
const morgan = require("morgan");
const session = require("express-session") // seesion must be before routes
const passUserToView = require ("./middleware/pass-user-to-view")
const isSignedIn =require("./middleware/is-signed-in")

// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : "3000";

mongoose.connect(process.env.MONGODB_URI);

// mongoose.connection.on("connected", () => {
//   console.log(`Connected to MongoDB in seerver ${mongoose.connection.name}.`);
// });

// use of  Middelware )
// Middleware to parse URL-encoded data from forms
app.use(express.urlencoded({ extended: false }));
// Middleware for using HTTP verbs such as PUT or DELETE
app.use(methodOverride("_method"));
// Morgan for logging HTTP requests
app.use(morgan('dev'));

app.use (//must the session be before routes
  session({
    secret:process.env.SESSION_SECRET,
    resave:false, //dont save the sseeion again for security
    saveUninitialized:true //if new seesion, save the session
  })
)

app.use(passUserToView)




//routes

app.get("/",async (req,res)=> {
    res.render("index.ejs")
})
app.get("/vip-lounge", isSignedIn, (req,res) => {
  res.send(`Welcome to the party!!! ${req.session.user.username}`)
})

//require routes
const authRouter =require("./routes/auth")
const tasksRouter = require("./routes/tasks");


//use of routes
app.use("/auth",authRouter)
app.use("/tasks",isSignedIn,tasksRouter)
app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});