const mongoose = require('mongoose');
const user = require("./user");
const order = require('./order');
const contactSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: user,
    required: true
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: order,
    required: true
  },
  phone: {
    type: Number,
    required:true,
  
  },
  address: {
    type: String,
    require:true
  },
  city: {
    type: String,
    required:true
  }
},
   { timestamps: true }
)
 
;
module.exports = mongoose.model('contact', contactSchema);
 
  