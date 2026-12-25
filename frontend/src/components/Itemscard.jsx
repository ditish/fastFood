/* eslint-disable no-undef */

/* eslint-disable react/prop-types */

import { IoMdAddCircleOutline, IoMdRemoveCircleOutline } from "react-icons/io";
import { MdOutlineDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import {  setCart} from "../../redux/Slices/Cartslices";
import toast from 'react-hot-toast';
import { getcart } from "../helper/getcart";
import API from "../utils/axios";

 
const Itemscard = ({  name, img, price, quantity,_id }) => {
  const user = useSelector((state) => state.Auth.user);
   const dispatch = useDispatch();


const removeitem = async (id) => {
  const res = await API.delete(`/food/removecartitems/${id}`);

  console.log(res.data);

  const updatedcard = await getcart(user);
  dispatch(setCart(updatedcard));
};

const incrementQty = async (id) => {
  const res = await API.put(`/food/incrementItem/${id}`, {});

  const data = res.data;
  toast.success(data.message);

  const updatedcard = await getcart(user);
  dispatch(setCart(updatedcard));
};

const decrementqty = async (id) => {
  const res = await API.put(`/food/decrementItem/${id}`, {});

  const data = res.data;
  toast.success(data.message);

  const updatedcard = await getcart(user);
  dispatch(setCart(updatedcard));
};
  return (
    <>
    <div className=" items-center h-[110px] shadow-md justify-between p-3 m-2 border-b rounded-lg bg-slate-300 border-gray-200   ">
      
      <div className="flex items-center ">
        <img
          className="w-[50px] h-[50px] rounded-lg"
          src={img}
              />
              <div className="justify-between">
          <span className="text-lg font-medium">{name }</span>
          <MdOutlineDelete onClick={() => {
              removeitem(_id);
            toast(`${name} Deleted`, {
              icon: '👋',
            });
                  }} className="text-gray-500 transition-all duration-150 cursor-pointer hover:scale-125 hover:text-red-500" size={20} />
                  </div>
      </div>

      
      <div className="flex items-center justify-between m-0">
        <span className="font-semibold text-green-600">₹{ price}</span>
        <div className="flex items-center space-x-2">
          <IoMdAddCircleOutline onClick={()=>quantity>=1?incrementQty(_id):quantity=0} className="text-green-500 rounded-lg cursor-pointer hover:scale-90 hover:bg-green-300" size={20} />
          <span className="text-lg font-semibold">{quantity }</span>
          <IoMdRemoveCircleOutline  onClick={()=>quantity>1?decrementqty(_id):quantity=0}className="text-red-500 rounded-lg cursor-pointer hover:scale-90 hover:bg-red-400 " size={20} />
        </div>
      </div>
    </div>
 </> )
};

export default Itemscard;
