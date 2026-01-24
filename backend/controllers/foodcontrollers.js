const Food = require('../models/food');
const User = require('../models/user');

 const addToCart = async (req, res) => {
  const UserId = req.params.id;
  const { id, name, quantity, price, image,rating } = req.body;

  try {
    // Check existing item
    let existingItem = await Food.findOne({ id: id, cartitems: UserId });

    if (existingItem) {
      const newQuantity = existingItem.quantity + 1;
      const newTotalPrice = existingItem.price * newQuantity;

      let updatedItem = await Food.findOneAndUpdate(
        { id: id, cartitems: UserId },
        { $set: { quantity: newQuantity, totalPrice: newTotalPrice } },
        { new: true }
      );

      if (!updatedItem) {
        return res.status(400).json({ success: false, message: "Unable to update item" });
      }

      return res.status(200).json({ success: true, message: "Item quantity updated in cart" });
    }
    const totalPrice =  price * quantity;

    // Add new food item
    const newFoodItem = new Food({
      id,
      name,
      quantity,
      price,
      totalPrice,
      cartitems: UserId,
      image,
      ratings: 0
    });

    await newFoodItem.save();

    return res.status(200).json({ success: true, message: "Item added to cart" });

  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const getCartItems = async (req, res) => {
  const UserId = req._id;

  try {
    const cartItems = await Food.find({ cartitems: UserId });
    return res.status(200).json({ success: true, data: cartItems });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};
const removeCartItem = async (req, res) => {
  const foodItemId = req.params.id;   
  try {
    const deletedItem = await Food.findByIdAndDelete(foodItemId);     
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }
    return res.status(200).json({ success: true, message: "Item removed from cart" });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  } 
};
const incrementItemQuantity = async (req, res) => {
  const fooditem = req.params.id;
 
  try {
    const item =  await Food.findById(fooditem);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }
    item.quantity += 1;
        item.totalPrice = item.price * item.quantity;
    
    await item.save();
     return res.status(200).json({ success: true, message: "Item quantity incremented", item });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};
 // try {
  //   const item = await Food.findOneAndUpdate(
  //     { _id: fooditem },
  //     // { $add: ["$quantity", 1] },
  //     // { totalPrice: { $multiply: ["$price", { $add: ["$quantity", 1] }] } },
  //      { 
  //   $inc: { quantity: 1 }, 
  //   $set: { totalPrice: (await Food.findById(fooditem)).price * (await Food.findById(fooditem)).quantity } 
  // },
  //     { new: true }
  //   );
  //   if (!item) {
  //     return res.status(404).json({ success: false, message: "Item not found" });
  //   }
  //   return res.status(200).json({ success: true, message: "Item quantity incremented" });


  // } catch (error) {
  //   return res.status(400).json({ success: false, message: error.message });
  // }

const decrementItemQuantity = async (req, res) => {
  const fooditem = req.params.id;

  try {
    
    const item = await Food.findById(fooditem);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    if (item.quantity <= 1) {
      return res.status(400).json({ success: false, message: "Quantity is already at minimum" });
    }

    // Decrement quantity
    item.quantity -= 1;

    // Update totalPrice
    item.totalPrice = item.price * item.quantity;

    await item.save();

    return res.status(200).json({ success: true, message: "Item quantity decremented", item });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

  
module.exports = {
  addToCart, getCartItems,removeCartItem,incrementItemQuantity,decrementItemQuantity
}