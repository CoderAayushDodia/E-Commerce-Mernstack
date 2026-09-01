const cloudinary = require("cloudinary").v2;
const multer = require("multer");

cloudinary.config({
  cloud_name: "kef40k3p",
  api_key: "596892625271424",
  api_secret: "FWcRbIv_rwkReMGXX6visfCkGJs",
});

const storage = multer.memoryStorage();

async function imageUploadUtil(file) {
  const result = await cloudinary.uploader.upload(file, {
    resource_type: "auto",
  });
  return result;
}

const upload = multer({ storage});

module.exports = {upload, imageUploadUtil};