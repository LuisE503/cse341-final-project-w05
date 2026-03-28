const router = require('express').Router();

router.use('/clubs', require('./clubs'));
router.use('/events', require('./events'));

module.exports = router;
