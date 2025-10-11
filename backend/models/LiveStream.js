const mongoose = require('mongoose');

const liveStreamSchema = new mongoose.Schema({
  streamId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  streamer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  streamerName: { type: String, required: true },
  isLive: { type: Boolean, default: true },
  viewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  viewerCount: { type: Number, default: 0 },
  startedAt: { type: Date, default: Date.now },
  endedAt: { type: Date }
});

module.exports = mongoose.model('LiveStream', liveStreamSchema);