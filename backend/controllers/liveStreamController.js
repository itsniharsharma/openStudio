const LiveStream = require('../models/LiveStream');
const User = require('../models/User');
const { v4: uuidv4 } = require('uuid');

// Create live stream
exports.createStream = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const streamId = uuidv4();
    
    const stream = new LiveStream({
      streamId,
      title: req.body.title,
      description: req.body.description || '',
      streamer: req.user.id,
      streamerName: user.username
    });
    
    await stream.save();
    res.json(stream);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get all live streams
exports.getLiveStreams = async (req, res) => {
  try {
    const streams = await LiveStream.find({ isLive: true }).sort({ startedAt: -1 });
    res.json(streams);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get stream by ID
exports.getStreamById = async (req, res) => {
  try {
    const stream = await LiveStream.findById(req.params.id);
    if (!stream) return res.status(404).json({ msg: 'Stream not found' });
    res.json(stream);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// End stream
exports.endStream = async (req, res) => {
  try {
    const stream = await LiveStream.findById(req.params.id);
    if (!stream) return res.status(404).json({ msg: 'Stream not found' });
    if (stream.streamer.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized' });
    }
    
    stream.isLive = false;
    stream.endedAt = new Date();
    await stream.save();
    
    res.json({ msg: 'Stream ended' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Join stream (increment viewer count)
exports.joinStream = async (req, res) => {
  try {
    const stream = await LiveStream.findById(req.params.id);
    if (!stream) return res.status(404).json({ msg: 'Stream not found' });
    
    if (!stream.viewers.includes(req.user.id)) {
      stream.viewers.push(req.user.id);
      stream.viewerCount = stream.viewers.length;
      await stream.save();
    }
    
    res.json(stream);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};