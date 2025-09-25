import { Tally1, Search, Heart, BriefcaseBusiness, Menu } from "lucide-react";
import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar"; // Importing the Sidebar component
import Newbar from "./Newbar";
import Menbar from "./Menbar";
import Womenbar from "./Womenbar";
import Kidsbar from "./Kidsbar";
import Jordanbar from "./Jordanbar";
import Sportbar from "./Sportbar";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <header className="hidden lg:flex  items-center justify-between px-[45px] py-1 bg-gray-100 h-10 w-full">
        <div>
          <nav className="flex justify-between items-center px-4">
            <ul className="flex justify-center items-center space-x-4">
              <li>
                <Link to="/jordan">
                  <img
                    src="/images/jumpman.png"
                    alt="jumpman"
                    className="w-[22px]"
                  />
                </Link>
              </li>
              <li>
                <Link to="/converse">
                  <img
                    src="/images/converse.webp"
                    alt="converse"
                    className="w-[25px] rounded"
                  />
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div>
          <nav className="flex justify-between items-center px-6">
            <ul className="flex justify-center items-center space-x-2">
              <li>
                <Link
                  to="/store"
                  className="text-[13px] font-bold hover:text-gray-500 transition-all duration-100"
                >
                  Find a Store
                </Link>
              </li>
              <div className="font-extralight">|</div>
              <li>
                <Link
                  to="/help"
                  className="text-[13px] font-bold hover:text-gray-500 transition-all duration-100"
                >
                  Help
                </Link>
              </li>
              <div className="font-extralight">|</div>
              <li>
                <Link
                  to="/join"
                  className="text-[13px] font-bold hover:text-gray-500 transition-all duration-100"
                >
                  Join Us
                </Link>
              </li>
              <div className="font-extralight">|</div>
              <li>
                <Link
                  to="/sign"
                  className="text-[13px] font-bold hover:text-gray-500 transition-all duration-100"
                >
                  Sign In
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="flex items-center justify-between px-[45px] py-2 bg-white h-[50px] w-full sm:[70px] shadow">
        {/* Nike logo for home link page*/}
        <div className=" w-full">
          <Link to="/home">
            <img
              src="/images/nike.webp"
              alt="Nike Logo"
              className="w-[70px] h-[50px]"
            />
          </Link>
        </div>

        {/* Menu Links */}
        <div className="w-full  hidden lg:flex items-center justify-center md:hidden right-0 left-0 ">
          <nav className="flex justify-center items-center px-4 w-full">
            <ul className="flex justify-center items-center space-x-4 w-full">
              <li className="relative group py-4 hover:underline hover:underline-offset-8 transition-all duration-100">
                <Link
                  to="/new"
                  className="text-[18px] py-4 transition-all duration-100"
                >
                  New
                </Link>
                <div className="absolute top-full   -translate-x-1/3  w-screen hidden group-hover:block z-50 max-w-[1200px] shadow-lg">
                  <Newbar />
                </div>
              </li>
              <li className="relative group py-4 hover:underline hover:underline-offset-8 transition-all duration-100">
                <Link
                  to="/men"
                  className="text-[18px]  py-4  transition-all duration-100"
                >
                  Men
                </Link>
                <div className="absolute top-full   -translate-x-1/3  w-screen hidden group-hover:block z-50 max-w-[1200px] shadow-lg">
                  <Menbar />
                </div>
              </li>
              <li className="relative group py-4 hover:underline hover:underline-offset-8 transition-all duration-100 ">
                <Link
                  to="/women"
                  className="text-[18px]  py-4  transition-all duration-100"
                >
                  Women
                </Link>

                <div className="absolute top-full   -translate-x-1/2  w-screen hidden group-hover:block z-50 max-w-[1200px] shadow-lg">
                  <Womenbar />
                </div>
              </li>
              <li className="relative group py-4 hover:underline hover:underline-offset-8 transition-all duration-100">
                <Link
                  to="/kids"
                  className="text-[18px]  py-4  transition-all duration-100"
                >
                  Kids
                </Link>
                <div className="absolute top-full   -translate-x-1/2  w-screen hidden group-hover:block z-50 max-w-[1200px] shadow-lg">
                  <Kidsbar />
                </div>
              </li>
              <li className="relative group py-4 hover:underline hover:underline-offset-8 transition-all duration-100">
                <Link
                  to="/jordan"
                  className="text-[18px]  py-4  transition-all duration-100"
                >
                  Jordan
                </Link>
                <div className="absolute top-full   -translate-x-1/2  w-screen hidden group-hover:block z-50 max-w-[1200px] shadow-lg">
                  <Jordanbar />
                </div>
              </li>
              <li className="relative group py-4 hover:underline hover:underline-offset-8 transition-all duration-100">
                <Link
                  to="/sports"
                  className="text-[18px]  py-4  transition-all duration-100"
                >
                  Sports
                </Link>
                <div className="absolute top-full   -translate-x-2/3  w-screen hidden group-hover:block z-50 max-w-[1200px] shadow-lg">
                  <Sportbar />
                </div>
              </li>
            </ul>
          </nav>
        </div>
        {/* search favorite bag item */}
        <div className="flex items-center justify-end  px-4 w-full">
          <div className="flex items-center lg:bg-gray-100 rounded-full px-2 space-x-2">
            <div className=" text-black hover:bg-gray-300 transition-all duration-100 p-2 rounded-full text-center">
              <Search className="w-6 h-6 text-gray-500 hover:text-gray-700 transition-all duration-100" />
            </div>
            <div>
              <input
                type="text"
                placeholder="Search"
                className="rounded-md bg-gray-100 font-bold focus:outline-none  focus:ring-gray-300 p-2 w-[130px] text-[15px] hidden lg:block"
              />
            </div>
          </div>

          <div className="  text-black hover:bg-gray-300 transition-all duration-100 p-2 rounded-full text-center">
            <Heart className="w-6 h-6" />
          </div>
          <div className="  text-black hover:bg-gray-300 transition-all duration-100 p-2 rounded-full text-center">
            <BriefcaseBusiness className="w-6 h-6" />
          </div>
          <div className="  text-black hover:bg-gray-300 transition-all duration-1000 p-2 rounded-full text-center lg:hidden">
            <Menu className="w-6 h-6" onClick={() => setIsOpen(true)} />
          </div>
        </div>
      </div>

      {/* SideBar */}
      <div>
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>

      <main>
        <Outlet />
        {/* This is where the nested routes will be rendered */}
      </main>
    </div>
  );
}

export default Header;
