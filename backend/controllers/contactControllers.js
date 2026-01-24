const contact = require("../models/Contact")


const DetailsofOrder =  async(req,res) => {
 
  try {
    const { userId,orderId,city, phone, address } = req.body;
    if (!city || !phone || !address) {
      return res.status(400).json({sucess:false,message:"all field are required"})
    }
    const details = await new contact({
      userId,
      orderId,
      city,
      phone,
      address
    })
    await details.save();
    return res.status(200).json({ sucess:true,message:"your details are saved"})
    
  } catch (error) {
    console.log('there is err while saving contact', error)
    return res.json({sucess:false, message:"err while saving conatact",error})
  }

}

module.exports = { DetailsofOrder };