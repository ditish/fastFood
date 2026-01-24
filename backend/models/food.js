const mongoose = require('mongoose');
const foodSchema = mongoose.Schema({
  id: {
    type:Number,
    required: true
  },
  name: {
    type: String,
    required: true
  }
  ,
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
    required: true
  },
  cartitems: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
  },
  image: {
    type: String,
    required: true
  },
  ratings: {
    type: Number,
    default: 0
  }
  
},
  { timestamps: true }) 
   module.exports=mongoose.model("food",foodSchema)