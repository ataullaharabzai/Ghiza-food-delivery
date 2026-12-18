const multer = require("multer");
const { v4: uuid } = require("uuid");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    cb(null, `${uuid()}-${file.originalname}`);
  },
});

const upload = multer({
  storage: storage,
});

module.exports = { upload };
