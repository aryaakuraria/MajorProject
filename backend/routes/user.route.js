// import express from "express";
// import { login, logout, register, updateProfile } from "../controllers/user.controllers.js";
// import isAuthenticated from "../middleware/isAuthenticated.js";

// const router = express.Router();

// //router.route("/register").post(register);
// router.post("/register",register);
// router.route("/login").post(login);
// router.route("/logout").get(logout);
// router.route("/profile/update").post(isAuthenticated, updateProfile);


// export default router;


import express from "express";
import { login, logout, register, updateProfile } from "../controllers/user.controllers.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { singleUpload } from "../middleware/multer.js";  // add this

const router = express.Router();

router.post("/register", singleUpload, register);  // add singleUpload here
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile/update").post(isAuthenticated, singleUpload, updateProfile);

export default router;