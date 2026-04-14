const express = require("express");
const router = express.Router();
const {postController} = require("../../controllers");

router.get("/",postController.listPostController);
router.post("/",postController.createPostController);
router.get("/:slug",postController.getPostController);


module.exports = router;