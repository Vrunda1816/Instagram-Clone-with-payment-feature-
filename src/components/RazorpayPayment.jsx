import React from "react";

const RazorpayPayment = () => {
  const handlePayment = () => {
    window.location.href = "https://razorpay.com"; // Redirect to Razorpay
  };

  return (
    <div className="flex flex-col md:flex-row items-center md:items-start justify-start h-screen bg-gray-100 p-5">
      <div className="bg-white p-6 rounded-lg shadow-md text-center w-full md:w-1/3">
        <h2 className="text-2xl font-bold mb-4">Secure Payment</h2>
        <p className="mb-4">Click the button below to proceed with your payment.</p>
        <button
          onClick={handlePayment}
          className="px-6 py-2 bg-green-500 text-white font-semibold rounded-md hover:bg-green-600"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default RazorpayPayment;
