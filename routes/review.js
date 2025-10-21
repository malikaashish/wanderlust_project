const express = require('express');
const router= express.Router({mergeParams: true});

// const ExpressError = require('../utils/ExpressError.js');
// const {listingSchema,reviewSchema} = require("../schema.js");
// const Review = require("../models/reviews.js");
// const Listing = require('../models/listing.js');

const wrapAsync = require('../utils/wrapAsync.js');
const { validateReview, isloggedin,isReviewAuthor } = require('../middleware.js');
const reviewController = require('../controllers/review.js');

// const validateReview = (req,res, next) =>{
//     let {error} = reviewSchema.validate(req.body);
//     console.log(error);
//     if (error) {
//         // throw new ExpressError(400, error);
//         let errMsg= error.details.map((el)=>el.message).join(',');
//         throw new ExpressError(400,errMsg);
//     }
//     else{
//         next();
//     }
// }

// Reviews post route
router.post('/', validateReview, isloggedin, wrapAsync(reviewController.create));

//review delete route
router.delete('/:rid',isloggedin,isReviewAuthor, wrapAsync(reviewController.delete));

module.exports= router;
