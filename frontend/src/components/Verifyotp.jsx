import API from "../utils/axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


export default function SignupPage() {
  const navigate = useNavigate();
  const [otp, setotp] = useState("");
  const [newpassword, SetnewPassword] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/auth/verifyotp", {
      otp,
      newpassword
    });

    toast.success(res.data.message);
    navigate("/login");

  } catch (error) {
    console.log("OTP verification error:", error);

    toast.error(
      error.response?.data?.message || "OTP verification failed"
    );
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen p-3 sm:p-4 bg-gray-100">
      <div className="w-full max-w-md p-5 sm:p-8 bg-white shadow-lg rounded-2xl">
        

        <form onSubmit={handleSubmit} className="space-y-4">
          
          
          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">your otp </label>
            <input
              type="tel"
              id ="otp"
              value={otp}
              onChange={(e) => setotp(e.target.value)}
              required
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your otp"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              id = "passeord"
              value={newpassword}
              onChange={(e) => SetnewPassword(e.target.value)}
              required
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder=" new password"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 text-white transition-all bg-blue-600 hover:bg-blue-700 rounded-xl"
          >
            Reset password
          </button>
        </form>
      </div>
    </div>
  );
}
