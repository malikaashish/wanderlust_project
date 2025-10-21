const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'wanderlust_dev', // The name of the folder in Cloudinary
        allowedFormats: ['jpg', 'png', 'jpeg'],
        // filename: (req, file, cb) => {
        //     cb(null, file.originalname); // Use the original file name
        // }
    },
});

module.exports = { cloudinary, storage };