import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, Links, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
export const NavBar = () => {
  const { user, navigate } = useContext(AppContext);
  const [credit, setCredit] = useState(0);

  return (
    <div className="flex justify-between items-center p-4">
      <Link to={"/"}>
        <img src={assets.logo} alt="w-28 sm:w-32 lg:w-40" />
      </Link>
      <div>
        {user ? (
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => navigate("/buy")}
              className="flex items-center gap-2 bg-blue-100 px-4 sm:px-6  py-1.5 rounded-full hover:scale-105 transition-all duration-700"
            >
              <img src={assets.credit_star} alt="" />
              <p>Credit left{credit}</p>
            </button>
            <p>Hi,RajSree</p>
            <div className="relative group">
              <img
                src={assets.profile_icon}
                alt=""
                className="w-10 drop-shadow"
              />
              <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12">
                <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm">
                  <li className="py-1 px-2  cursor-pointer pr-10"> Logout</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-5">
            <p onClick={() => navigate("/buy")} className="cursor-pointer">
              pricing
            </p>
            <button className="bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full">
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
