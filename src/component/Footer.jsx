import React from "react";

function Footer() {
  return (
    <div className="pb-20 text-[16px] bg-black text-white">
    <div className="  underline">
      <div className="mb-10 ml-20">Questions? Contact us.</div>
      <div className="flex justify-between">
        <div className="w-50 ml-20 list-none">
          <li>FAQ</li>
          <li>Help</li>
          <li>Center</li>
          <li>Account</li>
          <li>Media</li>
        </div>
        <div className="w-50 list-none">
          <li>FAQ</li>
          <li>Help</li>
          <li>Center</li>
          <li>Account</li>
          <li>Media</li>
        </div>
        <div className="w-50 list-none">
          <li>FAQ</li>
          <li>Help</li>
          <li>Center</li>
          <li>Account</li>
          <li>Media</li>
        </div>
        <div className="w-50 list-none">
          <li>FAQ</li>
          <li>Help</li>
          <li>Center</li>
          <li>Account</li>
          <li>Media</li>
        </div>
      </div>

      <div>
        <select className="text-white border border-gray-500 py-1 px-2 pr-20 my-5 ml-20 rounded" name="" id="">
            <option className="text-black" value="English">English</option>
            <option className="text-black" value="Arabic">Arabic</option>
            <option className='text-black' value="Telugu">Telugu</option>
            <option className='text-black' value="Hindi">Hindi</option>
            <option className='text-black' value="Malayalam">Malayalam</option>
        </select>
      </div>

      
    </div>
    <div className=" mt-10 ml-20">
        <div>Netflix Norway</div>
        <div className="text-[12px]">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
          <span className="text-blue-500 underline">Learn more</span>.
        </div>
      </div>
      </div>
  );
}

export default Footer;