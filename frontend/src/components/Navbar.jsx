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
    <nav className="relative flex flex-col items-stretch justify-between gap-3 px-3 py-3 sm:flex-row sm:items-center sm:gap-2 bg-slate-500">

      {/* Logo and Date */}
      <div className="p-2 pr-12 sm:p-3 sm:pr-3">
        <h3 className="text-sm sm:text-2xl text-white-700">
          {new Date().toUTCString().slice(0, 16)}
        </h3>

        <h1 className="text-2xl font-bold transition-all sm:text-3xl hover:text-gray-300">
          DITISH FOOD
        </h1>
      </div>

      {/* Search Bar */}
      <div className="w-full sm:absolute sm:w-auto sm:p-3 sm:right-11 sm:bottom-2">
        <input
          onChange={(e) => {
            dispatch(setsearch(e.target.value));
          }}
          className="w-full p-3 text-sm duration-500 rounded-md outline-none cursor-pointer sm:w-56 lg:w-80 border-white-600 hover:scale-95"
          type="input"
          name="search"
          placeholder="search here"
          autoComplete="on"
        />
      </div>

      {/* Menu Icon */}
      <MdMenu
        className={`absolute m-1 top-3 right-2 sm:top-6 sm:right-2 text-3xl ${
          navToggle && "hidden"
        } cursor-pointer hover:text-gray-300 transition-all`}
        onClick={() => {
          SetnavToggle(true);
        }}
      />

      {/* Close Icon */}
      <IoClose
        className={`absolute m-1 top-3 right-2 sm:top-6 sm:right-2 text-3xl ${
          !navToggle && "hidden"
        } cursor-pointer hover:text-gray-300 transition-all`}
        onClick={() => {
          SetnavToggle(false);
        }}
      />

      <Navlist
        navToggle={navToggle}
        SetnavToggle={SetnavToggle}
        Auth={Auth}
      />

    </nav>
  </>
);
};

export default Navbar;
