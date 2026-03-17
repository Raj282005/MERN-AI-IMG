import { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

export const Footer = () => {
  const { navigate } = useContext(AppContext);
  return (
    <div className="flex items-center justify-between gap-4 py-3  mt-20">
      <img src={assets.logo} alt="" width={150} onClick={() => navigate("/")} />
      <p className="flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden">
        Copytight @rajesh.dev | All right reserved.
      </p>
      <div className="flex gap-3">
        <img src={assets.facebook_icon} alt="" width={35} />
        <img src={assets.twitter_icon} alt="" width={35} />
        <img src={assets.instagram_icon} alt="" width={35} />
      </div>
    </div>
  );
};
