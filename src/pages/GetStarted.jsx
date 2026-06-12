import React from "react";
import { useNavigate } from "react-router-dom";


function GetStarted() {
  const navigate = useNavigate();

  return (
    <div className="bg-black min-h-screen text-white">

      {/* Header */}
      <div className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        <h1 className="text-4xl font-bold text-red-600">
          NETFLIX
        </h1>

        <button
  onClick={() => navigate("/login")}
  className="text-lg font-semibold"
>
  Sign In
</button>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto py-16 px-5">

        <p className="text-gray-400 mb-3">
          STEP 1 OF 3
        </p>

        <h1 className="text-5xl font-bold mb-5">
          Choose your plan.
        </h1>

        <div className="space-y-3 text-lg mb-10">
          <p>✔ No commitments, cancel anytime.</p>
          <p>✔ Everything on Netflix for one low price.</p>
          <p>✔ No ads and no extra fees.</p>
        </div>

        {/* Plans */}

        <div className="grid md:grid-cols-3 gap-6">

          <div className="border border-gray-700 rounded-xl p-6 hover:border-red-600 cursor-pointer">
            <h2 className="text-2xl font-bold mb-3">
              Mobile
            </h2>

            <p className="text-gray-400">
              480p
            </p>

            <p className="text-3xl font-bold mt-5">
              ₹149
            </p>

            <p className="text-gray-400">
              per month
            </p>
          </div>

          <div className="border border-red-600 rounded-xl p-6 cursor-pointer">
            <h2 className="text-2xl font-bold mb-3">
              Standard
            </h2>

            <p className="text-gray-400">
              1080p
            </p>

            <p className="text-3xl font-bold mt-5">
              ₹499
            </p>

            <p className="text-gray-400">
              per month
            </p>
          </div>

          <div className="border border-gray-700 rounded-xl p-6 hover:border-red-600 cursor-pointer">
            <h2 className="text-2xl font-bold mb-3">
              Premium
            </h2>

            <p className="text-gray-400">
              4K + HDR
            </p>

            <p className="text-3xl font-bold mt-5">
              ₹649
            </p>

            <p className="text-gray-400">
              per month
            </p>
          </div>

        </div>

        {/* Button */}

        <div className="flex justify-center mt-12">
         <button
  onClick={() => navigate("/payment")}
  className="bg-red-600 px-16 py-3 rounded text-xl font-bold hover:bg-red-700"
>
  Next
</button>
        </div>

      </div>
    </div>
  );
}

export default GetStarted;