import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { loginUser } from "../../redux/Slices/Authslice";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit =  async(e) => {
    e.preventDefault();
    console.log("Email:", email, "Password:", password);
    try {
      const res = await axios.post("http://localhost:5002/api/auth/login", {
        email,
        password
      },
        {
        withCredentials: true
      }
      )
      if (res.status == 200) {
        dispatch(loginUser());
      toast.success(res.data.message);
      navigate("/");
      
      }
      
      
    } catch (error) {
    
      console.log(error)
      if (error.response) {
        toast.error(error.response.data.message || "something went wrong")
      }
    }
    

  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-2xl">
        <h2 className="mb-6 text-2xl font-semibold text-center">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              id ="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>

          {/* Submit */}
          <span>or</span>
          <Link className="m-3 text-xs text-blue-500 cursor-pointer hover:underline " to="/signup"> create a new account </Link>
          <button
            type="submit"
            className="w-full py-3 text-white transition-all bg-blue-600 hover:bg-blue-700 rounded-xl"
          >
            Login
          </button>
          <Link  to="/forgotpassword" className="text-xs text-blue-500 cursor-pointer mt-7 hover:underline"> forgot password?</Link>
        </form>
      </div>
    </div>
  );
}
