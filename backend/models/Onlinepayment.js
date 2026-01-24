// backend/payments.js
const mongoose = require("mongoose")
const order = require('./order');

const paymentSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: order,
    required: true,
  },

  transactionUuid: String,
  amount: Number,

  status: {
    type: String,
    enum: ["PENDING", "SUCCESS", "FAILED"],
    default: "PENDING",
  },

  gateway: {
    type: String,
    default: "ESEWA",
  },

}, { timestamps: true });

module.exports=mongoose.model("Onlinepayment", paymentSchema);


