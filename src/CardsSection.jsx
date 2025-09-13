import img1 from "./assets/img4.png";
import img2 from "./assets/Homepage-Automation-AI_powered_Inbox.png.png";
import img3 from "./assets/home1.png";
import img4 from"./assets/Homepage-Automation-Conversation_Topics.png.png"

export default function CardsSection() {
  return (
    <div className="flex flex-col items-center justify-between container w-full max-w-[1600px] mx-auto bg-white">
      <div className="flex flex-col sm:flex-row mt-10 gap-10">
        {/*First card */}
        <div
          className=" rounded-3xl p-5 border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <h1 className="text-3xl">Fin</h1>
          <p className="w-[400px]">
            Our AI-powered bot automatically and accurately answers support
            questions with zero training required.
          </p>
          <div>
            <img src={img1} />
          </div>
        </div>
        {/*Second card in first section */}
        <div
          className=" rounded-3xl p-5 border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <h1 className="text-3xl">Fin</h1>
          <p className="w-[400px]">
            Our AI-powered bot automatically and accurately answers support
            questions with zero training required.
          </p>
          <div>
            <img src={img1} />
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row mt-5 gap-3">
        {/* Second section card1 */}
        <div
          className=" rounded-3xl p-5 border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <h1 className="text-3xl">AI-powered Inbox</h1>
          <p className="w-[300px]">
            Instantly generate replies, recap conversations for other agents,
            and create new help articles.
          </p>
          <div>
            <img src={img2} />
          </div>
        </div>
        {/* Card2 */}
        <div
          className=" rounded-3xl p-5 border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <h1 className="text-3xl">Article suggestions</h1>
          <p className="w-[300px]">
            Immediately recommend helpful content with machine learning—directly
            in your product.
          </p>
          <div>
            <img src={img3} />
          </div>
        </div>
        {/*Card 3 */}
        <div
          className=" rounded-3xl p-5 border-2 border-gray-300"
          style={{
            background:
              "linear-gradient(180deg, rgba(196, 224, 254, 0) 0%, rgba(196, 224, 254, 0.5) 15%, rgba(196, 224, 254, 0) 50%)",
          }}
        >
          <h1 className="text-3xl">Conversation topics</h1>
          <p className="w-[300px]">
            Better understand your customers with AI- powered analysis of
            support conversations.
          </p>
          <div>
            <img src={img4} />
          </div>
        </div>
      </div>
    </div>
  );
}
