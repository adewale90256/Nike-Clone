import { useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  ChevronRight,
  BadgeQuestionMark,
  BriefcaseBusiness,
  ShoppingBag,
  Backpack,
} from "lucide-react";

function Sidebar({ isOpen, setIsOpen }) {
  return (
    <div>
      <div
        className={`fixed right-0 top-0 bg-white h-screen w-80 lg:hidden  p-4 space-y-10 overflow-y-auto shadow-lg z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-1000`}
      >
        <div className="flex justify-end items-center">
          <X
            className="w-8 h-8 text-black rounded-full p-1 hover:bg-gray-300 transition-all duration-100 mr-2"
            onClick={() => setIsOpen(false)}
          />
        </div>
        <nav className="px-2">
          <ul>
            <li className=" flex items-center justify-between hover:text-gray-500 transition-all duration-100 p-2 rounded-md">
              <Link to="/new" className="text-2xl">
                New
              </Link>

              <ChevronRight className="w-7 h-7 inline-block ml-1" />
            </li>
            <li className=" flex items-center justify-between hover:text-gray-500 transition-all duration-100 p-2 rounded-md">
              <Link to="/men" className="text-2xl">
                Men
              </Link>
              <ChevronRight className="w-7 h-7 inline-block ml-1" />
            </li>
            <li className=" flex items-center justify-between hover:text-gray-500 transition-all duration-100 p-2 rounded-md">
              <Link to="/women" className="text-2xl">
                Women
              </Link>
              <ChevronRight className="w-7 h-7 inline-block ml-1" />
            </li>
            <li className=" flex items-center justify-between hover:text-gray-500 transition-all duration-100 p-2 rounded-md">
              <Link to="/kids" className="text-2xl">
                Kids
              </Link>
              <ChevronRight className="w-7 h-7 inline-block ml-1" />
            </li>
            <li className=" flex items-center justify-between hover:text-gray-500 transition-all duration-100 p-2 rounded-md">
              <Link to="/jordan" className="text-2xl">
                Jordan
              </Link>
              <ChevronRight className="w-7 h-7 inline-block ml-1" />
            </li>
            <li className=" flex items-center justify-between hover:text-gray-500 transition-all duration-100 p-2 rounded-md">
              <Link to="/sports" className="text-2xl">
                Sports
              </Link>
              <ChevronRight className="w-7 h-7 inline-block ml-1" />
            </li>
          </ul>
        </nav>

        <div className="mb-[50px]">
          <nav className="flex flex-col  px-2">
            <ul className="flex flex-col   space-y-4">
              <li className="flex items-center space-x-2 hover:text-gray-500 transition-all duration-100">
                <Link to="/jordan">
                  <img
                    src="/images/jumpman.png"
                    alt="jumpman"
                    className="w-[30px]"
                  />
                </Link>
                <span className="text-[20px]">Jordan</span>
              </li>
              <li className="flex items-center space-x-2 hover:text-gray-500 transition-all duration-100">
                <Link to="/converse">
                  <img
                    src="/images/converse.webp"
                    alt="converse"
                    className="w-[30px] rounded"
                  />
                </Link>
                <span className="text-[20px]">Converse</span>
              </li>
            </ul>
          </nav>
        </div>

        <div className="space-y-4 px-4">
          <p className="text-[20px] text-gray-600">
            Become a Nike Member for the best products, inspiration, and stories
            in sport. <span className="font-bold">Learn More</span>
          </p>

          <div className="">
            <ul className="flex  items-center space-x-4 mt-4">
              <li className="text-[18px] px-4 py-1 text-center bg-black text-white rounded-full hover:bg-gray-400 transition-all duration-100">
                <Link to="/join">Join Us</Link>
              </li>

              <li className="text-[18px] px-4 py-1 text-center  border-1 border-gray-300 rounded-full hover:bg-gray-400 transition-all duration-100">
                <Link to="/sign">Sign In</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-[120px] px-2">
          <nav>
            <ul className="flex flex-col space-y-4">
              <li className="flex gap-4">
                <BadgeQuestionMark />
                <Link to="/help" className="text-[17px] ">
                  Help
                </Link>
              </li>
              <li className="flex gap-4">
                <BriefcaseBusiness />
                <Link to="bag" className="text-[17px]">
                  Bag
                </Link>
              </li>
              <li className="flex gap-4">
                <ShoppingBag />
                <Link to="order" className="text-[17px]">
                  Order
                </Link>
              </li>
              <li className="flex gap-4">
                <Backpack />
                <Link to="store" className="text-[17px]">
                  Find a Store
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
