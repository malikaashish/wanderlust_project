if(process.env.NODE_ENV !== "production"){
    require('dotenv').config();
}

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path=require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const ExpressError = require('./utils/ExpressError.js');

const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const users = require("./routes/user.js");

const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');

const passport= require('passport');
const LocalStrategy = require('passport-local')    
const User = require("./models/user.js");

//const multer = require('multer');               // for multer file upload
//const { storage } = require('./cloudinary');
//const upload = multer({ storage });


passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.engine('ejs', ejsMate);

app.use(methodOverride('_method'));
// Middleware to parse JSON bodies

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const store= MongoStore.create({
    mongoUrl: process.env.ATLAS_DB_URL,
    dbName: "Test",
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24*60*60 // time period in seconds
});

store.on("error", function(e){
    console.log("SESSION STORE ERROR", e);
});

app.use(session({
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now()*7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true,  // for protecting from cross-scripting attacks
    }
}));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

app.use((req,res,next)=>{
    res.locals.success= req.flash('success');
    res.locals.error= req.flash('error');
    res.locals.currentUser= req.user;
    next();
})

// Connect to MongoDB

//let mongoUrl = 'mongodb://localhost:27017/wanderlust';
let dbURL = process.env.ATLAS_DB_URL;

main().then(() => {
    console.log('Connected to MongoDB');
}).catch(err => console.log(err));

async function main() {
    await mongoose.connect(dbURL,{ dbName: "Test"});
}

// Basic route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// app.get('/demouser', async(req,res)=>{
//     let fakeUser = new User({
//         email: "student@gamil.com",
//         username: "delta-student"
//     });
//     let registered = await User.register(fakeUser,'helloworld');
//     res.send(registered);
// })

app.use('/listings',listings);
app.use('/listings/:id/reviews',reviews);
app.use('/',users);

// app.get("/testListing", async (req, res) => {
//     let sampleListing = new Listing({
//         title: "My New Villa",
//         description: "By the beach",
//         price: 1200,
//         location: "Calangute, Goa",
//         country: "India",
//     });
  
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");
// });


// For ExpressError
app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

// For handling errors
app.use((err,req,res,next)=>{
    let {status,message}= err;
    res.render("error.ejs",{message});
    //res.status(status).send(message);
    //res.send("Something Went Wrong");
});

app.listen(3000, () => {
    console.log('Server  running on port 3000');
});