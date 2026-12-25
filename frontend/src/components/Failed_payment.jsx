import { Link } from "react-router-dom";

export default function PaymentFailed() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-red-50">
      <div className="w-full max-w-md p-5 sm:p-10 text-center bg-white shadow-lg rounded-xl">

        {/* ❌ Icon */}
        <div className="mb-4 text-6xl text-red-600">❌</div>

        {/* Title */}
        <h1 className="mb-2 text-3xl font-bold text-red-600">
          Payment Failed
        </h1>

        {/* Message */}
        <p className="mb-6 text-gray-600">
          Unfortunately, your payment could not be processed. Please try again.
        </p>

        {/* Retry / Home buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <Link
            to="/checkout"
            className="w-full sm:w-auto px-6 py-2 text-white transition bg-red-600 rounded hover:bg-red-700"
          >
            Try Again
          </Link>

          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-2 transition border rounded hover:bg-gray-100"
          >
            Home
          </Link>
        </div>

      </div>
    </div>
  );
}
