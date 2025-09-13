import img1 from "./assets/img5.png";
import img6 from "./assets/img6.png";
import img2 from "./assets/Homepage-Automation-AI_powered_Inbox.png.png";
import img3 from "./assets/home1.png";
import img4 from "./assets/Homepage-Automation-Conversation_Topics.png.png";

export default function Cards2() {
  return (
    <div className="flex flex-col items-center justify-between container w-full max-w-[1600px] mx-auto bg-white">
      {/*First row */}

      <div className="flex flex-col sm:flex-row mt-10 gap-10 px-3 sm:p-0">
        {/*First card */}
        <div
          className=" rounded-3xl p-2 border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <div className="pl-6">
            <h1 className="text-3xl mb-4">Ticketing</h1>
            <p className="w-[400px] mb-4">
              Easily collaborate with colleagues to quickly solve complex
              problems, as well as allow customers to track progress in real
              time.
            </p>
          </div>
          <div>
            <img src={img1} />
          </div>
        </div>
        {/*Card 2 and 3 */}
        <div className=" flex flex-col gap-10">
          {/*card1 */}
          <div
            className="flex items-center justify-center rounded-3xl p-3 border-2 border-gray-300"
            style={{
              background:
                "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
            }}
          >
            <div className=" flex flex-col">
              <h1 className="font-bold  mb-3">Configurable</h1>
              <p className=" w-[200px] sm:w-[300px]">
                Change language, turn on dark mode, save custom views, and more.
              </p>
            </div>
            <img className="w-[250px]" src={img6} />
          </div>

          {/*card2 */}
          <div
            className="flex items-center justify-center rounded-3xl p-3 border-2 border-gray-300"
            style={{
              background:
                "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
            }}
          >
            <div className=" flex flex-col">
              <h1 className="font-bold  mb-3">Configurable</h1>
              <p className=" w-[200px] sm:w-[300px]">
                Change language, turn on dark mode, save custom views, and more.
              </p>
            </div>
            <img className="w-[250px]" src={img2} />
          </div>
        </div>
      </div>

    <div className="flex flex-col sm:flex-row mt-5 gap-7">
        {/* Second section card1 */}
        <div
          className=" rounded-3xl border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <div  className="m-5 flex flex-col gap-2">
            <h1 className="text-3xl">Multiplayer</h1>
            <p className="w-[300px]">
              Collaborate efficiently with teammates in real time thanks to
              co-presence indicators, notes, and @mentions..
            </p>
          </div>
          <div>
            <img src={img2} />
          </div>
        </div>
         <div
          className=" rounded-3xl border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <div  className="m-5 flex flex-col gap-2">
            <h1 className="text-3xl">Multiplayer</h1>
            <p className="w-[300px]">
              Collaborate efficiently with teammates in real time thanks to
              co-presence indicators, notes, and @mentions..
            </p>
          </div>
          <div>
            <img src={img2} />
          </div>
        </div>
         <div
          className=" rounded-3xl border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <div  className="m-5 flex flex-col gap-2">
            <h1 className="text-3xl">Multiplayer</h1>
            <p className="w-[300px]">
              Collaborate efficiently with teammates in real time thanks to
              co-presence indicators, notes, and @mentions..
            </p>
          </div>
          <div>
            <img src={img2} />
          </div>
        </div>
      </div>
    </div>
  );
}
