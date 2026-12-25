import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import App from './App.jsx'
 import{Provider} from "react-redux"
import store from '../redux/Store.js'
import Protectedroute from './components/Protectedroute.jsx'
import Login from "./components/Login.jsx"
import Signup from "./components/Signup.jsx"
import ResetPassword from "./components/ResetPassword.jsx"
import Verifyotp from "./components/Verifyotp.jsx"
import Payement from "./components/Payement.jsx"
import Success from './Success.jsx'
import { Toaster } from 'react-hot-toast'
import Success_payment from './components/Success_payment.jsx'
import Failed_payment from './components/Failed_payment.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
   
      <BrowserRouter>
             <Toaster
            
  position="top-center"
  reverseOrder={false}
        />
      <Routes>
        <Route path='/' element={<App />} />
          <Route path='/payement' element={<Protectedroute element={<Payement />} />} />
          <Route path="/login" element={<Login />} />
          <Route path='/signup' element={<Signup />}></Route>
          <Route path="/forgotpassword" element={<ResetPassword />}></Route>
          <Route path='/verifyotp' element={<Verifyotp />}> </Route>
          <Route path='/success' element={<Success />}> </Route>
          <Route path='/payment/success' element={<Success_payment/>}> </Route>
           <Route path='/payment/failed' element={<Failed_payment />}> </Route>
         
    </Routes>
      </BrowserRouter>
      </Provider>
    
  </StrictMode>,
)
