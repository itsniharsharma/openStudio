const multer = require('multer');
const s3 = require('../config/aws');
const multerS3 = require('multer-s3');  // npm install multer-s3

const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.S3_BUCKET,
    key: (req, file, cb) => cb(null, Date.now().toString() + '-' + file.originalname)
  })
});

module.exports = upload.single('video');  // For single video file