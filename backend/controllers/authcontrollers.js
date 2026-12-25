const User = require("../models/user")
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
require('dotenv').config();
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
 const signup =  async(req,res) => {
  try {
    const { name, email, password } = req.body;
     if (!name || !email || !password) {
      return res.status(400).json({ success: "fail", message: "All fields are required" });
    }
    let user =  await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success:"fail",message:"user alreday exits"})
    }
    const securePassword = await bcrypt.hash(password, 10); 
    user = new User({
      name ,email, password: securePassword
    });
    await user.save();
return res.status(200).json({success:"true",message:"signup sucessfully"})

  } catch (error) {
    return res.status(400).json({ success: 'fail', message: error.message });
  }
}
const login = async (req,res) => {
  try {
    const { email, password } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(500).json({success:"fail",message:"user not found ,please signup"})
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ success: "fail", message: "password not match please try again" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15d" });
  res.cookie("token", token, {
  httpOnly: true,
  secure: true,
  sameSite: "none",
  maxAge: 30 * 24 * 60 * 60 * 1000
}).status(200).json({ success: "true", message: "login sucessfully"});  
  } catch (error) {
   return res.status(400).json({ success: 'fail', message: error.message });
  }
}
const getuser = async (req,res) => {
  try {
    const reqId = req._id;
    let user = await User.findById(reqId).select("-password")
    if (!user) {
      return res.status(400).json({ success: "fasle",  message:"user not found!"})
    }
return res.status(200).json({success:"true", message:"user found",user})

    
  } catch (error) {
    return res.status(400).json({ success: 'fail', message: error.message });
  }
}

const resetPassword = async (req, res) => {
  const { email } = req.body;
  try {
    let user = await User.findOne({ email })
    console.log("this is email and user", email)
    if (!user) {
      return res.status(400).json({ success: false, message: "email not found" })
    }
    const generateOtp =  Math.floor(100000 + Math.random() * 900000)
    const msg = {
      to: email, // recipient email (can be Gmail)
      from: 'acharyaditish@gmail.com', // must be verified in SendGrid
      subject: 'Your OTP Code',
      html: `<h1>Your OTP is: ${generateOtp}</h1><p>Valid for 5 minutes</p>`,
    };

    
      await sgMail.send(msg);
      console.log('OTP sent to', email);
     
        await User.findOneAndUpdate(
          { email },
          {
            $set: {
              otp: generateOtp,
              otpExpire: Date.now() + 5 * 60 * 1000
            }
          }
      );
          return res.status(200).json({
      success: true,
      message: "OTP sent to your email"
    });


    } catch (err) {
      console.error('SendGrid Error:', err.response?.body || err.message);
      return  res.status(500).json({
      success: false,
      message: "Failed to send OTP"
    })
  }
  
}

 const verifyOtp = async (req,res) => {
  const { otp, newpassword } = req.body;
   try {
  
     const user = await User.findOne({ otp });
     console.log("this is user", user);
    if (!user) {
      return res.status(400).json({ success:false, message: "user not found" });
    }
    if (Date.now() > user.otpExpire) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }
    

    const securePassword = await bcrypt.hash(newpassword, 10);
    await User.findOneAndUpdate({ otp }, {
      $set: {
        password: securePassword,
        otp: 0,
        otpExpire:0,
      }
    });
    return res.status(200).json({ success: 'true', message: "otp verifed" });
    
  } catch (error) {
    return res.status(400).json({ success: 'fail', message: error.message });
  }
}
module.exports= { signup,resetPassword,verifyOtp,getuser,login}
  