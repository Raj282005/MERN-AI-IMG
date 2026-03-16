import { assets } from "../assets/assets";

export const Header = () => {
  return (
    <div className="flex justify-center items-center flex-col  text-center my-20">
      <div className="text-stone-500 inline-flex text-center gap-2 bg-white  px-6 py-1 rounded-full border border-neutral-500">
        <p>Best text to image genereator</p>
        <img src={assets.star_icon} alt="" />
      </div>
      <h1 className="text-2xl max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto  mt-10 text-center">
        Turn text to <span className="text-blue-600">image</span> in seconds
      </h1>
      <p className="text-center max-w-xl max-auto mt-5">
        Unleash your creative with AI. Turn your imagination into visual art in
        seconds - jusy type, and watch the magic happen.
      </p>
      <button className="bg-black text-white flex items-center gap-2 py-2 px-12 mt-8 w-auto rounded-full sm:text-lg">
        Generate Images <img src={assets.star_group} alt="" className="h-6" />
      </button>

      <div className="flex flex-wrap justify-center mt-16 gap-3">
        {Array(6)
          .fill("")
          .map((items, index) => {
            return (
              <img
                className="rounded hover:scale-150 transition-all duration-300 cursor-pointer max-sm:w-10"
                src={
                  index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1
                }
                alt=""
                key={index}
                width={70}
              />
            );
          })}
      </div>
      <p className=" mt-2 text-neutral-600">Generated Images from imagify</p>
    </div>
  );
};
