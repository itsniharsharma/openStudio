const Video = require('../models/Video');
const s3 = require('../config/aws');
const upload = require('../middleware/multer');

// Upload (middleware handles S3)
exports.uploadVideo = async (req, res) => {
  if (!req.file) return res.status(400).json({ msg: 'No file' });
  try {
    const video = new Video({
      title: req.body.title,
      videoUrl: req.file.location,  // S3 URL
      owner: req.user.id
    });
    await video.save();
    // Generate signed URL for streaming (expires in 1h)
    const signedUrl = s3.getSignedUrl('getObject', {
      Bucket: process.env.S3_BUCKET,
      Key: req.file.key,
      Expires: 3600
    });
    res.json({ videoUrl: signedUrl });
  } catch (err) { res.status(500).json({ msg: err.message }); }
};

// Get user's videos
exports.getVideos = async (req, res) => {
  const videos = await Video.find({ owner: req.user.id }).select('title videoUrl');
  res.json(videos);
};