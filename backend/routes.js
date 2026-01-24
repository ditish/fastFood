const express = require("express");
const router = express.Router();
const {verifyToken}= require("./controllers/middleware/verifyToken")

// Import Controllers
const {
  signup,
  resetPassword,
  verifyOtp,
  getuser,
  login,
} = require("./controllers/authcontrollers");

const {
  addToCart,
  getCartItems,
  removeCartItem,
  incrementItemQuantity,
  decrementItemQuantity,
} = require("./controllers/foodcontrollers");

const {getOrderById, checkOut, esewaSucess,  esewaPayment, paymentSucess,paymentFailure } = require("./controllers/ordercontrollers");
const { DetailsofOrder } = require("./controllers/contactControllers");

// ---------- AUTH ROUTES ----------
router.post("/auth/signup", signup);
router.post("/auth/login", login);
router.get("/auth/getuser",verifyToken, getuser);
router.post("/auth/resetPassword", resetPassword);
router.post("/auth/verifyotp", verifyOtp);

// ---------- FOOD ROUTES ----------
router.post("/food/addtocart/:id", addToCart);
router.get("/food/getcartitems/:id",verifyToken, getCartItems);
router.delete("/food/removecartitems/:id", removeCartItem);
router.put("/food/incrementItem/:id", incrementItemQuantity);
router.put("/food/decrementItem/:id", decrementItemQuantity);

// Checkout

router.get("/payment/success", paymentSucess)
router.get("/payment/failed",paymentFailure)
router.get('/order/:orderId', verifyToken, getOrderById);
router.post("/checkout", checkOut);
// router.post("/payment/esewa-success", esewaSucess)
router.post("/payment/initiate",esewaPayment)


//Conatct
router.post("/contact",DetailsofOrder)

module.exports = router;
