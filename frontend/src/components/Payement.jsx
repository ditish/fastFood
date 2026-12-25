import API from "../utils/axios";
import { useState } from "react";
import {  useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { setOrder } from "../../redux/Slices/Orderslice";

const Payment = () => {

  // 1️⃣ Get data from Redux

  const cartItems = useSelector((state) => state.Cart.cart);
  const user = useSelector((state) => state.Auth.user); // adjust if needed
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [confrimOrder, SetconfrimOrder] = useState(false)
  const [esewaOrderId, setEsewaOrderId] = useState(null);
    const dispatch = useDispatch();
  // 2️⃣ Build order data
  const items = cartItems.map((item) => ({
    food: item._id,
    foodName: item.name,
    quantity: item.quantity,
    price: item.price,
    totalPrice: item.price * item.quantity,
  }));

  const totalAmount = items.reduce(
    (sum, item) => sum + item.totalPrice,
    0
  );

  const status = "pending";
     const [paymentMethod, setPaymentMethod] = useState("COD")

  // 3️⃣ API call
  const confirmOrder = async () => {
  try {
    const res = await API.post(
      "/checkout",
      {
        userId: user?._id,
        items,
        totalAmount,
        paymentMethod,
        status,
      }
    );

    dispatch(setOrder(res.data));

    const orderId = res.data.order._id;

    console.log("this is orderid1", orderId);

    await handleOnsubmitAdress(orderId);

    console.log("this is the confirm order", res.data.message);

    toast.success(res.data.message);

  } catch (error) {
    console.error(error);

    toast.error(
      error.response?.data?.message || "Unable to confirm order"
    );
  }
};
 const handleOnsubmitAdress = async (orderId) => {
  try {
    await API.post("/contact", {
      userId: user._id,
      orderId,
      city,
      phone,
      address
    });

    if (paymentMethod === "Online") {
      SetconfrimOrder(true);
      setEsewaOrderId(orderId);
    } else {
      navigate("/success");
    }

  } catch (error) {
    console.log(error);

    toast.error(
      error.response?.data?.message || "Unable to submit address"
    );
  }
};
 const handlePayment = async () => {
  console.log("this is orderId 2", esewaOrderId);

  try {
    const res = await API.post("/payment/initiate", {
      amount: totalAmount,
      orderId: esewaOrderId
    });

    // Backend sends eSewa URL
    window.location.href = res.data.paymentUrl;

  } catch (err) {
    console.log("There is a problem while paying with eSewa:", err);

    toast.error(
      err.response?.data?.message || "Payment initiation failed"
    );
  }
};

  return (
    <div className="flex justify-center min-h-screen p-3 sm:p-6 bg-gray-100">
      <div className="w-full max-w-3xl p-4 sm:p-6 bg-white shadow-lg rounded-2xl">
        <h2 className="mb-4 text-2xl font-semibold">Order Details</h2>

        {/* Order Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 text-sm">
          <p>
            <span className="font-medium">Order Status:</span>
            <span className="px-2 py-1 ml-2 text-white bg-yellow-500 rounded">
              {status}
            </span>
          </p>
          {/* <p>
            <span className="font-medium">Payment:</span> {paymentMethod}
          </p> */}
          {/* Payment Method */}
<div className="mb-6">
  <p className="mb-2 font-medium">Payment Method</p>

  <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="COD"
        checked={paymentMethod === "COD"}
        onChange={(e) => setPaymentMethod(e.target.value)}
      />
      Cash on Delivery
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Online"
        checked={paymentMethod === "Online"}
        onChange={(e) => setPaymentMethod(e.target.value)}
      />
      Online Payment
    </label>
  </div>
</div>
  <h2 className="mb-4 text-2xl font-semibold text-center">Contact Details</h2>
        </div>
        <form id ="addressForm">
          <div>
        <label className="block text-sm font-medium text-gray-700">City</label>
        <input
          type="text"
              id="city"
              value={city}
              onChange={(e)=>setCity(e.target.value)}
          placeholder="Enter your city"
          className="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
          </div>
              <div>
        <label className="block text-sm font-medium text-gray-700">Address</label>
        <input
          type="text"
              id="address"
              value={address}
              onChange={(e)=>setAddress(e.target.value)}
          placeholder="Enter your address"
          className="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
          </div>
           <div>
        <label className="block text-sm font-medium text-gray-700">Phone Number</label>
        <input
          type="tel"
              id="phone"
              value={phone}
              onChange={(e)=>setPhone(e.target.value)}
          placeholder="98XXXXXXXX"
          className="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
          </div>
            
          
        </form>
    

        
        

        {/* Items Table */}
        <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[420px] sm:min-w-0 border border-gray-200 rounded-lg text-xs sm:text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Food</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Price</th>
              <th className="p-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index} className="border-t">
                <td className="p-2 sm:p-3 break-words">{item.foodName}</td>
                <td className="p-2 sm:p-3">{item.quantity}</td>
                <td className="p-2 sm:p-3 whitespace-nowrap">Rs. {item.price}</td>
                <td className="p-2 sm:p-3 font-medium whitespace-nowrap">
                  Rs. {item.totalPrice}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>

        {/* Total */}
        <div className="flex justify-between mt-6">
          <p className="text-lg font-semibold">Total Amount</p>
          <p className="text-xl font-bold text-green-600">
            Rs. {totalAmount}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">
          <button
            onClick={async () => {
               await confirmOrder()
            }}
            disabled={
              !city || !address || !phone
            }
            style={{
              backgroundColor:!city || !address ||!phone ? "gray" :"green"
            }}
          
            className="flex-1 py-2 text-white rounded-xl"
          >
          Confirm Order
          </button>

          <button className="flex-1 py-2 text-white bg-red-500 hover:bg-red-600 rounded-xl" onClick={()=>{navigate("/")}}>
            Cancel Order
          </button>
        </div>
         
        {paymentMethod === "Online" && confrimOrder && (
          <>
            <div className="flex flex-wrap items-center gap-2 ">
              <div>pay with</div><button onClick={handlePayment}><img className="w-24" src="/esewa.png" alt="esewa.png" /></button>
              </div>
            </>         
        )}

        
      </div>
    </div>
  );
};

export default Payment;
