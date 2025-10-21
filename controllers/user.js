const User = require("../models/user.js");

module.exports.renderSignup = async (req,res)=>{
    res.render("signup.ejs");
};

module.exports.signup= async (req,res)=>{
    try{
        let {username,email,password}= req.body;
        const newUser = new User({email,username});
        let registered = await User.register(newUser,password);
        req.login(registered, err=>{
            if(err) return next(err);
            req.flash('success',"Welcome to Wanderlust");
            res.redirect('/listings');
        });
        // console.log(registered);
        // req.flash('success',"User Registered");
        // res.redirect('/listings');
    } catch(err){
        req.flash('error',err.message);
        res.redirect('/signup');
    }
};

module.exports.renderLogin = async (req,res)=>{
    res.render("login.ejs");
};

module.exports.login = async (req,res)=>{
    req.flash('success',"Welcome User");
    res.redirect(res.locals.redirectUrl || '/listings');
};

module.exports.logout = async (req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash('success',"logged out");
        res.redirect('/listings');
    })
};