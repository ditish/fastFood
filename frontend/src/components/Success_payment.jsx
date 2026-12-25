import API from "../utils/axios";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SyncLoader } from "react-spinners";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");

  const [order, setOrder] = useState(null);
  const [loader, setLoader] = useState(true); // boolean instead of string

  // Loader timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoader(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Fetch order data
  useEffect(() => {
    if (!orderId) return;

   const fetchOrder = async () => {
  try {
    console.log("this is orderId", orderId);

    const res = await API.get(`/order/${orderId}`);

    setOrder(res.data.order);

  } catch (err) {
    console.log("Failed to fetch order", err);
  }
};

    fetchOrder();
  }, [orderId]);

  // Show loading while fetching order or loader timeout
  if (!order || loader) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <SyncLoader color="green" />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-green-50">
      <div className="w-full max-w-md p-5 sm:p-10 text-center bg-white shadow-lg rounded-xl">
        <div className="mb-4 text-6xl">✅</div>

        <h1 className="mb-2 text-3xl font-bold text-green-600">
          Payment Successful
        </h1>

        <p className="mb-6 text-gray-600">
          Your order has been placed successfully.
        </p>

        <div className="p-4 mb-6 text-sm text-left rounded bg-gray-50">
          <p>
            <strong>Order ID:</strong> {order._id}
          </p>
          <p>
            <strong>Total:</strong> Rs. {order.totalAmount}
          </p>
          <p>
            <strong>Status:</strong> {order.status}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <Link to="/" className="w-full sm:w-auto px-6 py-3 bg-green-400 border rounded">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
