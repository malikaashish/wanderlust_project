const express = require('express');
const router= express.Router();
 
const Listing = require('../models/listing.js');
// const methodOverride = require('method-override');
// const ejsMate = require('ejs-mate');
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const {listingSchema,reviewSchema} = require("../schema.js");
const {validateListing, isloggedin, isOwner}= require('../middleware.js');
const listingController = require('../controllers/listing.js');

const multer = require('multer');               // for multer file upload
const { storage } = require('../cloudconfig.js');
const upload = multer({ storage });

// const validateListing = (req,res, next) =>{
//     let {error} = listingSchema.validate(req.body);
//     //console.log(error);
//     if (error) {
//         // throw new ExpressError(400, error);
//         let errMsg= error.details.map((el)=>el.message).join(',');
//         throw new ExpressError(400,errMsg);
//     }
//     else{
//         next();
//     }
// }

router.route('/')
    .get( listingController.index)      //index 
    .post( upload.single('image'),validateListing, wrapAsync(listingController.create)); //create route //Error Handling using utils- wrapAsync
    // .post(upload.single('image'), (req, res) => {
    //     res.send(req.file);
    // });

// new route
router.route('/new')
    .get(isloggedin, (req, res) => {
        res.render('new.ejs');
    });

//Error Handling using try and catch block
// router.post('/listings', async (req, res,next) => {
//     try{
//         const newListing = new Listing(req.body);
//         await newListing.save();
//         res.redirect('/listings');
//     } catch(err){
//         next(err);
//     }   
// });

router.route('/:id')
    .get(listingController.show)      //show route
    .patch(upload.single('image'),isloggedin, isOwner, listingController.update);   //update route

// edit route
router.get('/:id/edit',isloggedin, listingController.edit);

//delete route
router.delete('/:id/delete',isloggedin, isOwner, listingController.delete);

module.exports =router;