import { useContext, useState } from "react";
import { assets } from "../assets/assets";

export const Result = () => {
  const [img, setImg] = useState(assets.sample_img_1);
  const [imgLoader, setImgLoader] = useState(!false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const { user } = useContext(AppContext);
  const onSubmitHandler = async (e) => {};
  return (
    <form
      action=""
      onSubmit={onSubmitHandler}
      className=" flex flex-col min-h-[90vh] justify-center items-center"
    >
      <div>
        <div className="relative ">
          <img src={img} alt="" className="max-w-sm rounded" />
          <span
            className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${loading ? "w-full transition-all duration-[10s]" : "w-0"} `}
          ></span>
        </div>

        <p className={!loading ? "hidden" : ""}>Loading....</p>
      </div>
      {!imgLoader && (
        <div className="flex w-full max-w-xl bg-neutral-500 text-white p-0.5 mt-10 text-sm rounded-full">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Describe what you want to generate "
            className="flex-1 bg-transparent outline-none ml-8 max-sm:w-20 text-md"
          />
          <button className="bg-zinc-900 text-white px-10 sm:px-16 py-3 rounded-full">
            Generate
          </button>
        </div>
      )}
      {imgLoader && (
        <div className="flex gap-2 flex-wrap justify-center text-black text-sm p-0.5 mt-10 rounded-full">
          <p
            onClick={() => setImgLoader(false)}
            className="bg-transparent border border-zinc-900 text-balck px-8 py-3 rounded-full cursor-pointer"
          >
            Generate Another
          </p>
          <a
            href={img}
            download
            className="bg-zinc-900 text-white  px-10 py-3 rounded-full cursor-pointer"
          >
            Download
          </a>
        </div>
      )}
    </form>
  );
};
