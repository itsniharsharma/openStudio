const express = require('express');
const { createStream, getLiveStreams, getStreamById, endStream, joinStream } = require('../controllers/liveStreamController');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/create', auth, createStream);
router.get('/', auth, getLiveStreams);
router.get('/:id', auth, getStreamById);
router.post('/:id/end', auth, endStream);
router.post('/:id/join', auth, joinStream);

module.exports = router;