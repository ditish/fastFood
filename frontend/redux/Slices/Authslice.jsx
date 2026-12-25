import { createSlice } from "@reduxjs/toolkit"
const Authslice = createSlice({
    name:'Auth',
    initialState: {
      user: null,
      isAuth: false,
        
    },
    reducers: {
      loginUser: (state) => {
        
        state.isAuth = true
        
      },
      logoutuser: ( state) => {
        state.isAuth = false,
        state.user= null
      },
      setUser: (state,action) => {
        state.user = action.payload
      }
    },
})
export const { loginUser,logoutuser,setUser } = Authslice.actions
export default Authslice.reducer;