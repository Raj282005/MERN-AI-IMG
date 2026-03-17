import { assets, testimonialsData } from "../assets/assets";

export const Testimonials = () => {
  return (
    <div
      className="flex flex-col items-center
      justify-center my-20 py-12"
    >
      <h1 className="text-3xl sm:text-4xl font-semibold mb-2">
        Customer Testimonials
      </h1>
      <p className="text-gray-500 mb-8 ">What Our User Are Saying!</p>
      <div className="flex  gap-6 ">
        {testimonialsData.map((Testimonials, index) => {
          return (
            <div
              key={index}
              className="bg-white/20 p-20 rounded-lg shadow-md border m-auto cursor-pointer hover:scale-[1.02] transition-all"
            >
              <div className="flex flex-col items-center">
                <img
                  src={Testimonials.image}
                  alt=""
                  className="rounded-full w-14"
                />
                <h2 className="text-xl  font-semibold mt-3 ">
                  {Testimonials.name}
                </h2>
                <p className=" text-gray-500 mb-4">{Testimonials.role}</p>
                <div className="flex mb-4">
                  {Array(Testimonials.stars)
                    .fill()
                    .map((items, index) => {
                      return (
                        <img src={assets.rating_star} alt="" key={index} />
                      );
                    })}
                </div>
                <p className="text-center text-sm text-gray-600">
                  {Testimonials.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
