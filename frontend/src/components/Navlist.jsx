/* eslint-disable react/prop-types */
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logoutuser } from "../../redux/Slices/Authslice";
const Navlist = ({ navToggle, Auth }) => {
  const dispatch= useDispatch()
  return (
    <div className={` ${!navToggle && "translate-x-[200%]" }  bg-slate-200 text-lg bg-slate-600 bg-opacity-95 text-white justify-center items-start   transition-all duration-500 ease-in-out   fixed top-14 right-3 sm:right-5 p-3 sm:p-2 rounded-lg shadow-md z-50  `}>
      {Auth ? (< div onClick={() => {
        dispatch(logoutuser())
      } } className=''>logout</div>) :
       ( <div className="flex flex-col ">
          <Link to="/signup">signup</Link>
          <Link to = "/login"> login</Link>
        </div>
    )}
      </div>
  )

}
export default Navlist;