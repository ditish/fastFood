/* eslint-disable react/prop-types */
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logoutuser } from "../../redux/Slices/Authslice";
const Navlist = ({ navToggle, Auth }) => {
  const dispatch= useDispatch()
  return (
    <div className={` ${!navToggle && "translate-x-[200px]" }  bg-slate-200 text-lg  bg-opacity-10 justify-center items-start   transition-all duration-500 ease-in-out   fixed  top-12  right-5 lg: p-2  `}>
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