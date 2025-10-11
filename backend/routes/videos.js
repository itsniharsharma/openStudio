const express = require('express');
const { uploadVideo, getVideos } = require('../controllers/videoController');
const auth = require('../middleware/auth');
const upload = require('../middleware/multer');
const router = express.Router();
router.post('/upload', auth, upload, uploadVideo);
router.get('/', auth, getVideos);
module.exports = router;