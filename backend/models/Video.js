const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  username: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  videoUrl: { type: String, required: true },
  thumbnail: { type: String, default: 'https://via.placeholder.com/320x180' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ownerName: { type: String, required: true },
  duration: { type: Number, default: 0 },
  resolution: { type: String, default: '1080p' },
  views: { type: Number, default: 0 },
  category: { type: String, default: 'General' },
  comments: [commentSchema],
  uploadDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Video', videoSchema);