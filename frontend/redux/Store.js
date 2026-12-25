import { configureStore } from "@reduxjs/toolkit";
import Cartslices from "./Slices/Cartslices"
import Categoryslice from "./Slices/Categoryslice.jsx"
import SearchSlice from "./Slices/Searchslice.jsx";
import Authslice from "./Slices/Authslice.jsx"
import OrderSlice from "./Slices/Orderslice.jsx"
const store = configureStore({
    reducer: {
        Cart: Cartslices,
        category: Categoryslice,
        search: SearchSlice,
        Auth: Authslice,
        Order:OrderSlice,
    },
})
export default store;