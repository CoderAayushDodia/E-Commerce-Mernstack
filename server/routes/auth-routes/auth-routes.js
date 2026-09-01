const express = require("express");
const {
  registerUser,
  loginUser,
  logoutUser,
  authMiddleware,
} = require("../../controllers/auth/auth-controller"); //importing the registerUser function from the auth-controller.js file

const router = express.Router(); //creating a router instance using express.Router() method/ this will create your router interface

router.post("/register", registerUser); //this is the route for registering a user, we are using the registerUser function from the auth-controller.js file
router.post("/login", loginUser); //this is the route for logging in a user, we are using the loginUser function from the auth-controller.js file
router.post("/logout", logoutUser); //this is the route for logging out a user, we are using the logoutUser function from the auth-controller.js file
router.get("/check-auth", authMiddleware, (req, res) => {
    const user = req.user;
    res.status(200).json({
        success: true,
        message: "Authenticated user",
        user,
    })
}); //this is the route for accessing the user profile, we are using the authMiddleware function from the auth-controller.js file

module.exports = router; //exporting the router instance so that we can use it in the server.js file
