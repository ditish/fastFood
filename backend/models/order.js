const mongoose = require('mongoose');
const user = require("./user")
const orderSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: user,
    required: true
  },
  items: [
    {
      food: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'food',
        required: true
      },
      quantity: {
        type: Number,
        required: true
      },
      price: {
        type: Number,
        required: true
      },
      totalPrice: {
        type: Number,
        required:true
      }
    }
  ],
  totalAmount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    required: true,
    enum:['COD','Online']
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'canceled'],
    default: 'pending'
  },
  PaidAt: {
    type:Date
  }
},
  {
    timestamps: true  
  });
module.exports = mongoose.model('order', orderSchema);
 
  