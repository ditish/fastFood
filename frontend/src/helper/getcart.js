import axios from "axios"

 export const getcart =  async (user) =>{
   const res = await axios.get(`http://localhost:5002/api/food/getcartitems/${user._id}`,{withCredentials:true})
   const data = res.data;
   return data.data;
}