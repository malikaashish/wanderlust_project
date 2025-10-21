const Review = require('../models/reviews.js');
const Listing = require('../models/listing.js');

module.exports.create = async (req,res,next)=>{
        let listing = await Listing.findById(req.params.id);
        const { id } = req.params;
        const newReview = new Review(req.body.review);
        newReview.author = req.user._id;
        listing.reviews.push(newReview);
        
        await listing.save();
        await newReview.save();
        //console.log("newReview");
        //res.send("saves");
        req.flash('success', 'New Review Created');
        res.redirect(`/listings/${id}`);
    };

module.exports.delete = async (req, res) => {
    const { id, rid } = req.params;
    await Listing.findByIdAndUpdate(id, {$pull:{reviews: rid}});
    await Review.findByIdAndDelete(rid);
    req.flash('success', 'Review Deleted');
    res.redirect(`/listings/${id}`);
};
