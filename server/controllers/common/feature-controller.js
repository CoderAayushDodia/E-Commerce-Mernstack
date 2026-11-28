const Feature = require("../../models/Feature");

const addFeatureImage = async (req, res) => {
  try {
    const { image } = req.body;
    console.log(image, "image");

    const featureImages = new Feature({
      image,
    });
    await featureImages.save();
    res.status(201).json({
      success: true,
      data: featureImages,
    });
  } catch (e) {
    console.log(e);
    res.json({
      success: false,
      message: "Error occured",
    });
  }
};
const getFeatureImages = async (req, res) => {
  try {
    const images = await Feature.find({});
    res.status(201).json({
      success: true,
      data: images,
    });
  } catch (e) {
    console.log(e);
    res.json({
      success: false,
      message: "Error occured",
    });
  }
};

module.exports = { addFeatureImage, getFeatureImages };
