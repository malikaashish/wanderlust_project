
const Listing = require('./models/listing');
const Review = require('./models/reviews');
const {listingSchema,reviewSchema} = require("./schema.js");
const ExpressError = require('./utils/ExpressError.js');

module.exports.validateListing = (req,res, next) =>{
    let {error} = listingSchema.validate(req.body);
    //console.log(error);
    if (error) {
        // throw new ExpressError(400, error);
        let errMsg= error.details.map((el)=>el.message).join(',');
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
};

module.exports.validateReview = (req,res, next) =>{
    let {error} = reviewSchema.validate(req.body);
    console.log(error);
    if (error) {
        // throw new ExpressError(400, error);
        let errMsg= error.details.map((el)=>el.message).join(',');
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
};

module.exports.isloggedin= (req,res,next)=>{
    if(!req.isAuthenticated()){

        // redirect url after login
        req.session.redirectUrl = req.originalUrl;
        req.flash("error",'You must login to create a listing!');
        return res.redirect('/login');
    }
    next();
}

module.exports.saveRedirectUrl= (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async (req,res,next)=>{
    const { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(req.user._id)){
        req.flash('error', 'You do not have permission to do that!');
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, rid } = req.params;
    const review = await Review.findById(rid);
    if (!review.author.equals(req.user._id)) {
        req.flash('error', 'You are not the author of this review!');
        return res.redirect(`/listings/${id}`);
    }
    next();
};
