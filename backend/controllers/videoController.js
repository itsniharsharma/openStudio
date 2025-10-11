const Video = require('../models/Video');
const User = require('../models/User');
const s3 = require('../config/aws');
const upload = require('../middleware/multer');

// Upload video
exports.uploadVideo = async (req, res) => {
  if (!req.file) return res.status(400).json({ msg: 'No file' });
  try {
    const user = await User.findById(req.user.id);
    const video = new Video({
      title: req.body.title,
      description: req.body.description || '',
      videoUrl: req.file.location,
      owner: req.user.id,
      ownerName: user.username,
      resolution: req.body.resolution || '1080p',
      category: req.body.category || 'General'
    });
    await video.save();
    
    const signedUrl = s3.getSignedUrl('getObject', {
      Bucket: process.env.S3_BUCKET || 'dummy-bucket',
      Key: req.file.key,
      Expires: 3600
    });
    res.json({ videoUrl: signedUrl, videoId: video._id });
  } catch (err) { 
    res.status(500).json({ msg: err.message }); 
  }
};

// Get all videos
exports.getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ uploadDate: -1 }).select('-comments');
    res.json(videos);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get single video by ID
exports.getVideoById = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id).populate('comments.user', 'username avatar');
    if (!video) return res.status(404).json({ msg: 'Video not found' });
    
    // Increment views
    video.views += 1;
    await video.save();
    
    res.json(video);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Add comment
exports.addComment = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ msg: 'Video not found' });
    
    const user = await User.findById(req.user.id);
    const comment = {
      user: req.user.id,
      username: user.username,
      text: req.body.text
    };
    
    video.comments.push(comment);
    await video.save();
    res.json(video.comments);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get user's videos
exports.getUserVideos = async (req, res) => {
  try {
    const videos = await Video.find({ owner: req.params.userId }).sort({ uploadDate: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};