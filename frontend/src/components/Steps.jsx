import { stepsData } from "../assets/assets";

export const Steps = () => {
  return (
    <div className="flex flex-col   my-32 items-center justify-center ">
      <h1 className="text-3xl sm:text-4xl font-semibold mb-2">How it works </h1>
      <p className="text-lg text-gray-600 mb-8">
        Transform Words Into Stunning Images
      </p>
      <div className=" space-y-4 w-full max-w-3xl text-sm">
        {stepsData.map((data, i) => {
          return (
            <div
              className="flex items-center  justify-center gap-4 p-5 px-8 bg-white/20 shadow-md border cursor-pointer hover:scale-[1.02] transition-all duration-300 rounded-lg"
              key={i}
            >
              <img width={40} src={data.icon} alt="" />
              <div>
                <h2 className="text-xl font-medium">{data.title}</h2>
                <p className="text-gray-500">{data.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
