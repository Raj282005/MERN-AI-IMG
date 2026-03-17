import { assets, plans } from "../assets/assets";

export const BuyCredit = () => {
  return (
    <div className="min-h-[80vh] text-center pt-14 mb-10">
      <button className="border border-gray-400 px-10 py-2 rounded-full mb-6">
        OUR PLANS
      </button>
      <h1 className="text-center text-3xl font-medium mb-6 sm:mb-10">
        Choose Your Plans
      </h1>
      <div className="flex flex-wrap justify-center gap-6 text-left">
        {plans.map((data, index) => {
          return (
            <div
              key={index}
              className="bg-white drop-shadow-sm border rounded-lg py-12 text-gray-600 hover:scale-105 transition-all duration-500 items-center px-10"
            >
              <img width={40} src={assets.logo_icon} alt="" />
              <p className="mt-3 mb-1 font-semibold">{data.id}</p>
              <p className="text-sm">{data.desc}</p>
              <p className="mt-6 text-3xl font-medium ">
                $ {data.price}
                <span className="text-sm"> /{data.credits} credits</span>
              </p>
              <button className="bg-gray-800 text-white rounded-lg w-full  mt-8 text-sm py-2.5 min-w-52">
                Get Started
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
