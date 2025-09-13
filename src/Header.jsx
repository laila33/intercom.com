import img1 from "./assets/Vector.png";
import arrow from "./assets/SVG .png";
import img2 from "./assets/img3.png";
export default function Header() {
  return (
    <div className="bg-white  flex items-center justify-between px-10 py-5 container w-full max-w-[1600px] mx-auto ">
      {/* First Section */}
      <div className="mr-10 sm:mt-0 flex items-center">
        <img src={img1} className="w-[25px] h-[25px] mr-2" />
        <p>INTERCOM</p>
      </div>

      {/* Second Section */}
      <div className="hidden sm:flex gap-5 ">
        <div className="flex items-center">
          <a>Products</a>
          <img src={arrow} />
        </div>
        <div className="flex items-center">
          <a>Solutions</a>
          <img src={arrow} />
        </div>
        <div className="flex items-center">
          <a>Customers</a>
        </div>
        <div className="flex items-center">
          <a>Resources</a>
          <img src={arrow} />
        </div>
        <div className="flex items-center">
          <a>Pricing</a>
        </div>
      </div>

      {/* Third Section */}
      <div className="flex gap-3 items-center">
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
          className="border border-black rounded-full flex items-center justify-center"
          style={{
            width: "150px",
            height: "50px",
          }}
        >
          View demo
        </div>
      </div>
    </div>
  );
}
