import arrow from "./assets/img3.png";
import img2 from "./assets/CleanShot.png";
import img3 from "./assets/vector3.png";

export default function Section1() {
  return (
    <div className="flex flex-col items-center justify-between container w-full max-w-[1600px] mx-auto bg-white">
      <div
        className="rounded-3xl flex items-center justify-center w-[220px] h-[40px]  text-[#003294] font-bold  text-2xl mt-10"
        style={{
          background: "linear-gradient(90.66deg, #C4E0FD 0%, #5EADFF 100%)",
          letterSpacing: "2px",
          textTransform: "uppercase",
        }}
      >
        Automation
      </div>
      <div
        className="  mt-10 w-full flex items-center justify-center"
        // style={{
        //   background:
        //     "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
        // }}
      >
        <div className=" w-[800px] text-3xl sm:text-6xl text-center font-semibold px-3 sm:px-0 ">
          Automate conversations with the power of AI
        </div>
      </div>
      <div className=" text-center mt-8 font sm:text-2xl">
        <p>
          Reduce support volumes and increase customer satisfaction in minutes
          with Intercom’s AI-
        </p>
        <p>powered chatbots and automation tools.</p>
      </div>
      <div className=" flex items-center justify-center mt-8">
        <span className="text-[#0057FF] font-bold ">
          {" "}
          Learn More About Automation
        </span>
        {/* <img className="" src={arrow}/> */}
      </div>
      <div
        className=" flex items-center justify-center mt-20"
        // style={{
        //   background:
        //     "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
        // }}
      >
        <img src={img2} />
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center mt-10 gap-5">
        <div className="flex gap-2">
          <div className="w-[25px] h-[25px] rounded-4xl bg-[#0057FF] flex items-center justify-center ">
            <img src={img3} />
          </div>
          <p className="w-[300px]">
            Unlock the best AI-powered customer service tools in minutes
          </p>
        </div>
        <div className="flex gap-2">
          <div className="w-[25px] h-[25px] rounded-4xl bg-[#0057FF] flex items-center justify-center ">
            <img src={img3} />
          </div>
          <p className="w-[300px]">
            Unlock the best AI-powered customer service tools in minutes
          </p>
        </div>
        <div className="flex gap-2">
          <div className="w-[25px] h-[25px] rounded-4xl bg-[#0057FF] flex items-center justify-center ">
            <img src={img3} />
          </div>
          <p className="w-[300px]">
            Unlock the best AI-powered customer service tools in minutes
          </p>
        </div>
      </div>
    </div>
  );
}
