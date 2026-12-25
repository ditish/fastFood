import { useState } from "react";
import API from "../utils/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/auth/signup", {
      name,
      email,
      password
    });

    if (res.status === 200) {
      console.log("This is success message", res.data.message);

      toast.success(res.data.message);
      navigate("/login");
    }

  } catch (error) {
    console.log("AXIOS ERROR:", error);

    toast.error(
      error.response?.data?.message || "Signup failed. Please try again."
    );
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen p-3 sm:p-4 bg-gray-100">
      <div className="w-full max-w-md p-5 sm:p-8 bg-white shadow-lg rounded-2xl">
        <h2 className="mb-6 text-2xl font-semibold text-center">Sign Up</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div>
            <label className="block mb-1 font-medium">Full Name</label>
            <input
              type="text"
              id="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              id ="email"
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
              id = "passeord"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Create a password"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 text-white transition-all bg-blue-600 hover:bg-blue-700 rounded-xl"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
