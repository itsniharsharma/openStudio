const express = require('express');
const { uploadVideo, getVideos, getVideoById, addComment, getUserVideos } = require('../controllers/videoController');
const auth = require('../middleware/auth');
const upload = require('../middleware/multer');
const router = express.Router();

router.post('/upload', auth, upload, uploadVideo);
router.get('/', auth, getVideos);
router.get('/:id', auth, getVideoById);
router.post('/:id/comment', auth, addComment);
router.get('/user/:userId', auth, getUserVideos);

module.exports = router;