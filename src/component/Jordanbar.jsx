import { useState } from "react";
import { Link } from "react-router-dom";

function Jordanbar() {
  return (
    <div className="w-full p-4">
      <div className=" grid grid-cols-3 place-items-center  max-w-[1200px] mx-auto p-4 ">
        {/*New and Feature */}
        <div>
          <h2 className="font-bold">New & Feature</h2>
          <nav>
            <ul>
              <li>
                <Link to="/arrival">New Arrival: New Styles Added</Link>
              </li>
              <li>
                <Link to="/Best">Best Seller</Link>
              </li>
              <li>
                <Link to="/latest">Latest Drops</Link>
              </li>
              <li>
                <Link to="/collection">Nike x LEGO Collection</Link>
              </li>
              <li>
                <Link to="/calender">SNKRS Launch Calender</Link>
              </li>
              <li>
                <Link to="/sales">Shop All Sale</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/*Shop New*/}
        <div>
          <h2 className="font-bold">Shop New</h2>
          <nav>
            <ul>
              <li>
                <Link to="/men">Nem</Link>
              </li>
              <li>
                <Link to="/women">Women</Link>
              </li>
              <li>
                <Link to="/kids">Kids</Link>
              </li>
              <li>
                <Link to="/all">Shop All</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/*Trending */}
        <div>
          <h2 className="font-bold">Trending</h2>
          <nav>
            <ul>
              <li>
                <Link to="/arrival">24.7 Collection</Link>
              </li>
              <li>
                <Link to="/Best">Nike Form Collection</Link>
              </li>
              <li>
                <Link to="/latest">Nike Style By</Link>
              </li>
              <li>
                <Link to="/collection">Recovery Collection</Link>
              </li>
              <li>
                <Link to="/calender">Running Shoe Finder</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Jordanbar;
