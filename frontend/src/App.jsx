
import Navbar from "./components/Navbar"
import Menu from "./components/Menu"
import Fooditems from "./components/Fooditems"
import Cart from "./components/Cart"
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
function App() {

  const cartItems = useSelector((state) => state.Cart.cart);
    const hasshowtoast = useRef(false);
    const location = useLocation();
   useEffect(() => {
        if (location.state?.fromCheckout && cartItems.length === 0 && !hasshowtoast.current ) {
            toast.error("please select the item")
            hasshowtoast.current = true;
            // setShowToast(true);
    // Clear the state after showing toast so it doesn’t persist
            window.history.replaceState({}, document.title);
            // console.log(showToast);
        }
    }, [ location.state,cartItems]);
 
  return (
   <>
      <Navbar></Navbar>
      <Menu></Menu>
      <Fooditems></Fooditems>
      <Cart></Cart>
      

 </>
  )
}

export default App
