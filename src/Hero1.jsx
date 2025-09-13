import React from "react";
import img2 from "./assets/img3.png";
import img4 from "./assets/img2.png";
import imgs from "./assets/div.jsx-3454978023.png"
import section from "./assets/Section.png"

export default function Hero1() {
  return (
    <div className=" bg-[#041527] flex flex-col items-center justify-between px-10 pt-5 container w-full max-w-[1600px] mx-auto">
      <div className="w-[550px] h-[70px] text-center text-white text-base sm:text-5xl sm:mb-7">
        {" "}
        <h1>
          The <span className="text-orange-300">Only </span> AI customer Service
          Solution you need{" "}
        </h1>
      </div>
      <div className=" sm:w-[600px] h-[70xp] text-center text-white  sm:mt-10">
        <p className="">
          Resolve issues faster and boost customer satisfaction—all while
          reducing team workload—with the only customer service solution you'll
          ever need.
        </p>
      </div>
      <div className="flex gap-3 items-center mt-10">
        <div
          className="flex items-center justify-center gap-3 text-white bg-[#0057FF]"
          style={{
            width: "170px",
            height: "50px",
            borderRadius: "30px",
          }}
        >
          Start free trial
          <img src={img2} />
        </div>
        <div
          className="border border-white rounded-full flex items-center justify-center text-white gap-2"
          style={{
            width: "150px",
            height: "50px",
          }}
        >
          View demo
          <img src={img2} />
        </div>
      </div>
      {/* Second part*/}
      <img className="mt-10" src={img4} />
      <p className="text-white mt-7">TRUSTED BY +25,000 BUSINESSES</p>
      <img className="mt-5" src={imgs} />
      <img  src={section}/>
    </div>
  );
}
