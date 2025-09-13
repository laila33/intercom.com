import img1 from "./assets/div.2.png"
export default function Section2() {
  return (
    <div className="flex flex-col items-center justify-between container w-full max-w-[1600px] mx-auto bg-white">
      <div
        className="rounded-3xl flex items-center justify-center w-[220px] h-[40px]  text-[#003294] font-bold  text-2xl mt-30"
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
      
    </div>
  );
}
