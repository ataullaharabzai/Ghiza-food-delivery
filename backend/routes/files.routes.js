const express = require('express')
const filesController = require('../controllers/files.controller')
const isAuthenticated = require("../middlewares/auth.middlewares");
const { upload } = require("../middlewares/multer.middleware");


const router = express.Router()


router.post(
  "/profileImage",
  isAuthenticated,
  upload.single("avatar"),
  filesController.uploadProfileImage,
);

module.exports = router