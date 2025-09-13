import React from "react";
import img1 from "./assets/Zilch.svg.png";
import img2 from "./assets/Picture.png";
export default function AfterCardsSection() {
  return (
    <div className="flex flex-col items-center justify-between container w-full max-w-[1600px] mx-auto bg-white">
      <img src={img1} className="mt-20" />
      <p className="w-[400px] sm:w-[800px] px-2 sm:p-0 sm:text-3xl text-center leading-relaxed">
        " Our bot deflection rate with our previous customer service solution
        was 5–10%. With Intercom, we achieved
        <span className="font-bold">
          65% bot deflection within just one week
        </span>
        of going live."
      </p>
      <div className="flex gap-4 items-center justify-center mt-5">
        <img src={img2} />
        <div className="flex flex-col">
          <h1 className="font-bold text-2xl">Stuart Sykes</h1>
          <p>VP of Service Operations, Zilch</p>
        </div>
      </div>
      <div>
        <img src="" alt="" />
      </div>
    </div>
  );
}
