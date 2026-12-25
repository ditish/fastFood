
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import{SyncLoader} from "react-spinners"
const Success = () => {
  const [loader, setloader] = useState('true')
  useEffect(
    () => {
      setTimeout(() => {
        setloader(false)
        
      }, 2000);
    },[]
  )
  return (<>
    <div className="flex flex-col items-center justify-center h-screen">
      {loader ? <SyncLoader color="green" /> : <><div className="text-3xl font-semibold ">THANK YOU 😊</div><h3 className="text-semibold">your order has been sucessfully completed and deliverd to you soon.. ✅</h3>
       <Link to="/" className="px-6 py-3 font-semibold text-white bg-green-600 border rounded-md">
            Home
          </Link>
      </>}
      </div>
    
  </>
  )
}

export default Success;