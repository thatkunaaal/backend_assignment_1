const express = require('express');
const { infoController } = require('../../controllers');
const router = express.Router();
const postRoutes = require("./post");

router.get('/info',infoController)
// post
router.use('/posts',postRoutes);



module.exports = router;