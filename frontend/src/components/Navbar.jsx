import { useDispatch, useSelector } from "react-redux";
import { setsearch } from "../../redux/Slices/Searchslice";
import { MdMenu } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { useEffect, useState } from "react";
import Navlist from "./Navlist";
import axios from "axios";
import { loginUser, setUser } from "../../redux/Slices/Authslice";
import { getcart } from "../helper/getcart";
import { setCart } from "../../redux/Slices/Cartslices";
axios.defaults.withCredentials = true;


const Navbar = () => {
  const dispatch = useDispatch();
  const [navToggle, SetnavToggle] = useState(false);
  const Auth = useSelector((state) => 
    state.Auth.isAuth
  )
  const user = useSelector((state) => 
    state.Auth.user
  )
   
  const getUser =  async () => {
    const res = await axios.get("http://localhost:5002/api/auth/getuser", {
      withCredentials: true
    });
    const data = await res.data;
    dispatch(setUser(data.user))
    dispatch(loginUser());
    console.log("the data is", data);
  }
  useEffect(() => {
    getUser();
  }, []);
  useEffect(() => {
    if (user) {
      getcart(user).then((data) => dispatch(setCart(data)));
    }
  }, [user]);
  
  
  return (
    <>
      <nav className="relative flex flex-col items-center justify-between lg:flex-row bg-slate-500">
              <div className="p-3">
                  
          <h3 className="text-2xl text-white-700">
            {new Date().toUTCString().slice(0, 16)}
                  </h3>
                  <h1 className="text-3xl font-bold transition-all hover:text-gray-300">DITISH FOOD</h1></div>
        
              <div className="absolute p-3 lg:right-11 bottom-2" >
              <input onChange={(e)=>{dispatch(setsearch(e.target.value))}}  className="p-3 text-sm duration-500 rounded-md outline-none cursor-pointer  lg:w-80 border-white-600 hover:scale-95"type="input" name="search" id="" placeholder="search here" autoComplete="on"></input>    
         </div>
         <MdMenu className={`absolute m-1  bottom-0 right-0 lg:right lg:top-6 text-3xl ${navToggle && "hidden"} cursor-pointer hover:text-gray-300 transition-all`} onClick={()=>{SetnavToggle(true)}}/>
        <IoClose className={`absolute m-1 right-0  bottom-0 lg:right lg:top-6 text-3xl ${!navToggle && "hidden"} cursor-pointer hover:text-gray-300 transition-all`} onClick={() => { SetnavToggle(false) }} />
         <Navlist  navToggle = { navToggle } SetnavToggle = { SetnavToggle } Auth = { Auth }></Navlist>
        </nav>
    </>
  );
};

export default Navbar;
