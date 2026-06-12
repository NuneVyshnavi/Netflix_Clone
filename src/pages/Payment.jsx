import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayment = () => {
    if (!cardNumber || !expiry || !cvv) {
      alert("Please fill all details");
      return;
    }

    alert("Payment Successful ✅");

    navigate("/browse");
  };

  return (
    <div className="bg-black min-h-screen flex justify-center items-center text-white">
      <div className="bg-gray-900 p-10 rounded-lg w-96">

        <h1 className="text-3xl font-bold mb-6">
          Payment Details
        </h1>

        <p className="mb-5 text-gray-400">
          Selected Plan: Standard ₹499/month
        </p>

        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-gray-800 border border-gray-700"
        />

        <input
          type="text"
          placeholder="Expiry Date (MM/YY)"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-gray-800 border border-gray-700"
        />

        <input
          type="password"
          placeholder="CVV"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
          className="w-full p-3 mb-6 rounded bg-gray-800 border border-gray-700"
        />

        <button
          onClick={handlePayment}
          className="bg-red-600 hover:bg-red-700 w-full p-3 rounded font-bold"
        >
          Pay Now
        </button>

      </div>
    </div>
  );
}

export default Payment;