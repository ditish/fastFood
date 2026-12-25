import { useDispatch, useSelector } from "react-redux";
import { setsearch } from "../../redux/Slices/Searchslice";
import { MdMenu } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { useEffect, useState } from "react";
import Navlist from "./Navlist";
import { loginUser, setUser } from "../../redux/Slices/Authslice";
import { getcart } from "../helper/getcart";
import { setCart } from "../../redux/Slices/Cartslices";
import API from "../utils/axios";



const Navbar = () => {
  const dispatch = useDispatch();
  const [navToggle, SetnavToggle] = useState(false);
  const Auth = useSelector((state) => 
    state.Auth.isAuth
  )
  const user = useSelector((state) => 
    state.Auth.user
  )
   
 const getUser = async () => {
  try {
    const res = await API.get("/auth/getuser");

    const data = res.data;

    dispatch(setUser(data.user));
    dispatch(loginUser());

    console.log("the data is", data);

  } catch (error) {
    console.log("Error fetching user:", error);
  }
};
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
      <nav className="relative flex flex-col items-stretch sm:items-center justify-between gap-2 px-3 py-3 sm:flex-row bg-slate-500">
              <div className="p-3">
                  
          <h3 className="text-base sm:text-2xl text-white-700">
            {new Date().toUTCString().slice(0, 16)}
                  </h3>
                  <h1 className="text-2xl sm:text-3xl font-bold transition-all hover:text-gray-300">DITISH FOOD</h1></div>
        
              <div className="w-full sm:absolute sm:w-auto sm:p-3 sm:right-11 sm:bottom-2" >
              <input onChange={(e)=>{dispatch(setsearch(e.target.value))}}  className="w-full sm:w-56 lg:w-80 p-3 text-sm duration-500 rounded-md outline-none cursor-pointer border-white-600 hover:scale-95"type="input" name="search" id="" placeholder="search here" autoComplete="on"></input>    
         </div>
         <MdMenu className={`absolute m-1 top-3 right-2 sm:top-6 sm:right-2 text-3xl ${navToggle && "hidden"} cursor-pointer hover:text-gray-300 transition-all`} onClick={()=>{SetnavToggle(true)}}/>
        <IoClose className={`absolute m-1 top-3 right-2 sm:top-6 sm:right-2 text-3xl ${!navToggle && "hidden"} cursor-pointer hover:text-gray-300 transition-all`} onClick={() => { SetnavToggle(false) }} />
         <Navlist  navToggle = { navToggle } SetnavToggle = { SetnavToggle } Auth = { Auth }></Navlist>
        </nav>
    </>
  );
};

export default Navbar;
