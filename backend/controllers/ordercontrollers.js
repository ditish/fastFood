const Order = require("../models/order");
const { v4: uuidv4 } = require("uuid");
const { NepPayments } = require("./config/nepPayments");
const Onlinepayment = require("../models/Onlinepayment");
const user = require("../models/user")

const USE_MOCK_PAYMENT = process.env.USE_MOCK_PAYMENT === "true";

const payments = new NepPayments({
  esewa: {
    productCode: "EPAYTEST",
    environment: "sandbox",
  },
});

// ---------------- GET ORDER ----------------
const getOrderById = async (req, res) => {
  try {
 
    const { orderId } = req.params;
       console.log("this is our order",orderId)

    const order = await Order.findById(orderId)
      .populate("userId", "name email");
    console.log("this our total order", order);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
res.status(200).json({ success: true, order });
  } catch (error) {
    console.log("there is err",error)
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ---------------- CHECKOUT ----------------
const checkOut = async (req, res) => {
  try {
    const { userId, items, totalAmount, paymentMethod } = req.body;

    const newOrder = new Order({
      userId,
      items,
      totalAmount,
      paymentMethod: paymentMethod || "COD",
      status: "pending",
    });

    await newOrder.save();

    res.status(200).json({ success: true, order: newOrder,message:"your order are confirm" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---------------- INIT PAYMENT ----------------
const esewaPayment = async (req, res) => {
  const { amount, orderId } = req.body;

  try {
    const transaction_uuid = uuidv4();

    const payment = await Onlinepayment.create({
      orderId,
      amount,
      transactionUuid: transaction_uuid,
      status: "PENDING",
      gateway: "ESEWA",
    });

    if (USE_MOCK_PAYMENT) {
      return res.json({
        success: true,
        paymentUrl: `http://localhost:5002/api/payment/success?transaction_uuid=${transaction_uuid}`,
      });
    }

  } catch (error) {
    console.log("esewa payemnts is failed ",error)
    res.status(500).json({ success: false, message: "Payment init failed" });
  }
};

// ---------------- PAYMENT SUCCESS ----------------
const paymentSucess = async (req, res) => {
  try {
    const { transaction_uuid } = req.query;

    const payment = await Onlinepayment.findOne({ transactionUuid: transaction_uuid });

    if (!payment) {
      return res.redirect("http://localhost:5173/api/payment/failed");
    }

    const verified = await payments.esewa.verifyPayment({
      transaction_uuid,
      amount: payment.amount,
    });

    if (!verified) {
      payment.status = "FAILED";
      await payment.save();
      return res.redirect("http://localhost:5173/api/payment/failed");
    }

    payment.status = "SUCCESS";
    await payment.save();

    await Order.findByIdAndUpdate(payment.orderId, {
      status: "completed",
      paymentMethod: "Online",
      paidAt: new Date(),
    });

    res.redirect(
      `http://localhost:5173/payment/success?orderId=${payment.orderId}`
    );
  } catch (error) {
    res.redirect("http://localhost:5173/payment/failed");
  }
};

// ---------------- PAYMENT FAILURE ----------------
const paymentFailure = async (req, res) => {
  const { transaction_uuid } = req.query;

  const payment = await Onlinepayment.findOne({ transactionUuid: transaction_uuid });

  if (payment) {
    payment.status = "FAILED";
    await payment.save();

    await Order.findByIdAndUpdate(payment.orderId, {
      status: "pending",
    });
  }

  res.redirect("http://localhost:5173/payment/failed");
};

module.exports = {
  getOrderById,
  checkOut,
  esewaPayment,
  paymentSucess,
  paymentFailure,
};
