import { assets } from "../assets/assets.js";

export const Login = () => {
  return (
    <div className="absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center">
      <form
        action=""
        className="relative bg-white p-10 rounded-xl text-slate-500"
      >
        <h1 className="text-center text-2xl text-neutral-700 font-medium">
          Sign Up
        </h1>
        <p className="text-sm">Welcome back! Please sign in to continue</p>
        <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-5">
          <img src={assets.user_icon} alt="icons" width={20} />
          <input
            type="text"
            placeholder="Full Name"
            className=" outline-none"
          />
        </div>
        <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-5">
          <img src={assets.user_icon} alt="" />
          <input
            type="text"
            placeholder="Full Name"
            className=" outline-none"
          />
        </div>{" "}
        <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-5">
          <img src={assets.user_icon} alt="" />
          <input
            type="text"
            placeholder="Full Name"
            className=" outline-none"
          />
        </div>
      </form>
    </div>
  );
};
