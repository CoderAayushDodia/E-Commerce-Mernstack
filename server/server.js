const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRouter = require("./routes/auth-routes/auth-routes"); //importing the auth routes from the auth-routes.js file
const adminProductsRouter = require("./routes/admin/products-routes"); //importing the admin products routes from the products-routes.js file
const adminOrderRouter = require("./routes/admin/admin-order-routes"); //importing the admin products routes from the products-routes.js file
const shopProductsRouter = require("./routes/shop/shop-products-routes");
const shopCartRouter = require("./routes/shop/cart-routes");
const shopAddressRouter = require("./routes/shop/address-routes");
const shopOrderRouter = require("./routes/shop/order-routes");
const shopSearchRouter = require("./routes/shop/search-routes");
const shopReviewRouter = require("./routes/shop/review-routes");
const commonFeatureRouter = require("./routes/common/feature-routes");

mongoose
  .connect(
    // "mongodb+srv://aayushdodia2026:aayushdodia%402026inmongodb@cluster0.nhzeswp.mongodb.net/",
    // "mongodb://aayushdodia2026:aayushdodia%402026inmongodb@ac-wzbgdhu-shard-00-00.nhzeswp.mongodb.net:27017,ac-wzbgdhu-shard-00-01.nhzeswp.mongodb.net:27017,ac-wzbgdhu-shard-00-02.nhzeswp.mongodb.net:27017/?ssl=true&replicaSet=atlas-low71x-shard-0&authSource=admin&appName=Cluster0"
    // "mongodb+srv://aayushdodia2026:aayushdodia%402026inmongodb@cluster0.nhzeswp.mongodb.net/?appName=Cluster0",
    "mongodb://aayushdodia2026:aayushdodia%402026inmongodb@ac-wzbgdhu-shard-00-00.nhzeswp.mongodb.net:27017,ac-wzbgdhu-shard-00-01.nhzeswp.mongodb.net:27017,ac-wzbgdhu-shard-00-02.nhzeswp.mongodb.net:27017/?ssl=true&replicaSet=atlas-low71x-shard-0&authSource=admin&appName=Cluster0",
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((error) => console.log(error));

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authRouter); //this is the route for the auth routes, we are using the authRouter instance from the auth-routes.js file
app.use("/api/admin/products", adminProductsRouter); //this is the route name for the admin products routes, we are using the adminProductsRouter instance from the products-routes.js file
app.use("/api/admin/orders", adminOrderRouter); //this is the route name for the admin orders routes, we are using the adminOrderRouter instance from the products-routes.js file
app.use("/api/shop/products", shopProductsRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/order", shopOrderRouter);
app.use("/api/shop/search", shopSearchRouter); 
app.use("/api/shop/review", shopReviewRouter); 
app.use("/api/common/feature", commonFeatureRouter); 

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
