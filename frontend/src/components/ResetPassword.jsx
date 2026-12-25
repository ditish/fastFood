import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";



export default function SignupPage() {
  const [loading,Setloading] = useState(false)
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [click,setClick]=useState(false)
  

  const handleSubmit = async (e) => {
    
    e.preventDefault();
    if (loading) return;
    Setloading(true);
    try {
      const res = await axios.post(`http://localhost:5002/api/auth/resetPassword`, { email }, { withCredentials: true });
      console.log("this is response", res.status);
      if (res.status == 200) {
         toast.success(res.data.message)
       navigate("/Verifyotp") 
      }
    } catch (error) {
      console.log("err while generating otp",error)
      toast.error(error.response.data.message)
      
    } finally {
      Setloading(false);
    }
   
    
  
 
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-2xl">
        <h2 className="mb-6 text-2xl font-semibold text-center">Reset password</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          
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

        

          {/* Submit */}
          <button
            onClick={()=>{setClick(true)}}
            type="submit"
            className="w-full py-3 text-white transition-all bg-blue-600 hover:bg-blue-700 rounded-xl"
          >
            send otp
          </button>
          {click? <button disabled={loading}>{loading?"sending otp....":"otp send" }</button>:""}
          
        </form>
      </div>
    </div>
  );
}
