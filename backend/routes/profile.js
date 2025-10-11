const express = require('express');
const { getProfile, updateProfile, followUser } = require('../controllers/profileController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/:userId', auth, getProfile);
router.put('/update', auth, updateProfile);
router.post('/follow/:userId', auth, followUser);

module.exports = router;