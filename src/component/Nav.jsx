import React from "react";
import bgimg from "../assets/bannerbg.jpg";
import { useNavigate } from "react-router-dom";

const Nav = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="min-h-screen px-30 py-5 bg-black bg-cover text-white z-10 relative">
        
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${bgimg})` }}
        ></div>

        <div className="relative z-10">
          
          <div className="flex justify-between items-center">
            
            <div className="text-4xl font-bold text-red-600">
              Netflix
            </div>

            <div className="flex">
              
              <div>
                <select
                  className="pr-25 border p-1 mr-2"
                  name=""
                  id=""
                >
                  <option className="text-black" value="English">
                    English
                  </option>
                  <option className="text-black" value="Arabic">
                    Arabic
                  </option>
                  <option className="text-black" value="Telugu">
                    Telugu
                  </option>
                  <option className="text-black" value="Hindi">
                    Hindi
                  </option>
                  <option className="text-black" value="Malayalam">
                    Malayalam
                  </option>
                </select>
              </div>

              <button
                onClick={() => navigate("/login")}
                className="bg-red-600 px-5 py-1 rounded"
              >
                Sign In
              </button>

            </div>
          </div>

          <div className="py-40 flex flex-col items-center">
            
            <div className="text-6xl font-bold w-150 text-center">
              Unlimited films, series and more
            </div>

            <div className="py-5 font-bold text-[18px]">
              Starts at NOK 99. Cancel at anytime.
            </div>

            <p>
              Ready to watch? Enter your email to create or restart your
              membership.
            </p>

            <div className="py-5">
              
              <input
                className="border p-1 border-gray-500 pr-30 mr-5"
                type="text"
                placeholder="Email Address"
              />

              <button
                onClick={() => navigate("/get-started")}
                className="bg-red-600 p-2 px-5 rounded"
              >
                Get Started
              </button>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default Nav;