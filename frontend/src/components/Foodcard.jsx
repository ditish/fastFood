/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */

/* eslint-disable react/prop-types */

import axios from "axios";
import toast from "react-hot-toast";
import { FaStar } from "react-icons/fa";
import { useDispatch, useSelector} from "react-redux"
import { getcart } from "../helper/getcart";
import { setCart } from "../../redux/Slices/Cartslices";
import API from "../utils/axios";


const Foodcard = ({ id, name, img, rating, desc, price, handleToast }) => {
const dispatch = useDispatch();
  const user = useSelector( state=> state.Auth.user)
 const addTocart = async ({ id, name, price, img, quantity }) => {
  const res = await API.post(`/food/addtocart/${user._id}`, {
    id,
    name,
    price,
    image: img,
    quantity
  });

  const data = res.data;
  toast.success(data.message);

  getcart(user).then((data) => {
    dispatch(setCart(data));
  });
};
 

  
 
  return (<>
    
      <div className="w-full max-w-[250px] sm:w-[250px] rounded-md bg-white m-2 p-2 ">
          <img className=" hover:scale-90 transition-all duration-100  ease-in-out p-2 w-auto h-[130px] cursor-grab" src={img} alt="" />

          <div className="flex flex-wrap items-start justify-between gap-2 m-1"> 
              <div className="font-semibold">{ name }</div>
              <span className="font-semibold text-green-400">₹{ price}</span>
              
          </div>
          <p className="m-1 text-sm">{desc.slice(0,50 )}... </p>
          <div className="flex flex-wrap items-center justify-between gap-2 m-1 ">
              <span className="flex items-center font-semibold"><FaStar className="text-yellow-400" />{ rating}</span>
        <button onClick={() => {
          //   dispatch(addtoCart({ id, name, price, rating,  img, qty: 1 },handleToast(name)))
          // }}
           !user? toast.error("please login to addtocart") :addTocart({id,name,price,img,quantity:1})
        }}
          className="w-auto p-1 font-normal text-white bg-green-400 rounded-lg hover:scale-95">Add to Card</button>
          </div>
    </div>
  </>)
}

  export default Foodcard;