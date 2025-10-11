const User = require('../models/User');
const Video = require('../models/Video');

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    
    const videos = await Video.find({ owner: req.params.userId }).select('title thumbnail views uploadDate');
    res.json({ user, videos });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const { username, bio, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { username, bio, avatar },
      { new: true }
    ).select('-password');
    
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Follow user
exports.followUser = async (req, res) => {
  try {
    const userToFollow = await User.findById(req.params.userId);
    const currentUser = await User.findById(req.user.id);
    
    if (!userToFollow) return res.status(404).json({ msg: 'User not found' });
    if (req.params.userId === req.user.id) return res.status(400).json({ msg: 'Cannot follow yourself' });
    
    // Add to following/followers
    if (!currentUser.following.includes(req.params.userId)) {
      currentUser.following.push(req.params.userId);
      userToFollow.followers.push(req.user.id);
      await currentUser.save();
      await userToFollow.save();
    }
    
    res.json({ msg: 'Followed successfully' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};