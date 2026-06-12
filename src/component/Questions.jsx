import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
function Questions() {
    const [activeIndex,setActiveIndex] = useState(null)
    const handleTogle = (index) => {
        setActiveIndex((prevIndex)=>(prevIndex=== index?null:index))
    } 
  const questionAns = [
    {
      question: "What is Netflex",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi laboriosam incidunt minus odio voluptatum voluptatem iure inventore possimus consectetur! Vero repellendus doloremque velit debitis quo, rem minima! Cum, dolor soluta.",
    },
    {
      question: "Why netflex is important?",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi laboriosam incidunt minus odio voluptatum voluptatem iure inventore possimus consectetur! Vero repellendus doloremque velit debitis quo, rem minima! Cum, dolor soluta.",
    },
    {
      question: "Where to find netflex subscriptions",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi laboriosam incidunt minus odio voluptatum voluptatem iure inventore possimus consectetur! Vero repellendus doloremque velit debitis quo, rem minima! Cum, dolor soluta.",
    },
    {
      question: "Where to find netflex subscriptions",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi laboriosam incidunt minus odio voluptatum voluptatem iure inventore possimus consectetur! Vero repellendus doloremque velit debitis quo, rem minima! Cum, dolor soluta.",
    },
    {
      question: "Where to find netflex subscriptions",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi laboriosam incidunt minus odio voluptatum voluptatem iure inventore possimus consectetur! Vero repellendus doloremque velit debitis quo, rem minima! Cum, dolor soluta.",
    },
  ];
  return (
    <div className="py-10 h-screen">
      <div className="text-2xl font-bold ml-20">Frequently Asked Questions</div>
      {questionAns.map((item,index)=>{
        return(
            <div>
        <div onClick={()=>handleTogle(index)} className="cursor-pointer ml-20 text-2xl text-white bg-gray-800 p-5 flex items-center justify-between px-10 mt-3">
          <div className="">{item.question}</div>
          <div className="text-5xl duration-500 ">
            {activeIndex === index ? "x" : "+"}
          </div>
        </div>
        <div className={` text-white ml-20 bg-gray-800 overflow-hidden text-xl ${activeIndex === index ? "max-h-125" : "max-h-0"} duration-500 px-5 mt-1`}>
          {item.answer}
        </div>
      </div>
        )
      })}
    </div>
  );
}

export default Questions;