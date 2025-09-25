import React from "react";
import { Link } from "react-router-dom";

function Womenbar() {
  return (
    <div className="w-full p-4">
      <div className=" grid grid-cols-4 place-items-center  max-w-[1200px] mx-auto p-4 ">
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
                <Link to="latest">Latest Drops</Link>
              </li>
              <li>
                <Link to="collection">Summer Shop</Link>
              </li>
              <li>
                <Link to="sales">Shop All Sale</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/*Shop New*/}
        <div>
          <h2 className="font-bold">Shoes</h2>
          <nav>
            <ul>
              <li>
                <Link to="/men">All Shoes</Link>
              </li>
              <li>
                <Link to="/women">Lifestyle</Link>
              </li>
              <li>
                <Link to="kids">Jordan</Link>
              </li>
              <li>
                <Link to="all">Dunk</Link>
              </li>
              <li>
                <Link to="all">Retro Running</Link>
              </li>
              <li>
                <Link to="all">Training & Gym</Link>
              </li>
              <li>
                <Link to="all">Basketball</Link>
              </li>
              <li>
                <Link to="all">Sanals & Slides</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/*Clothing */}
        <div>
          <h2 className="font-bold">Clothing</h2>
          <nav>
            <ul>
              <li>
                <Link to="/arrival">All Clothing</Link>
              </li>
              <li>
                <Link to="/Best">Hoddies & Sweatshirts</Link>
              </li>
              <li>
                <Link to="latest">Jacket & Vest</Link>
              </li>
              <li>
                <Link to="collection">Matching Sets</Link>
              </li>
              <li>
                <Link to="/calender">Pants</Link>
              </li>
              <li>
                <Link to="/calender">Shorts</Link>
              </li>
              <li>
                <Link to="/calender">Top & Graphic Tees</Link>
              </li>
              <li>
                <Link to="/calender">24.7 Collection</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/*Accessories */}
        <div>
          <h2 className="font-bold">Accessories</h2>
          <nav>
            <ul>
              <li>
                <Link to="/arrival">Bag & Backpacks</Link>
              </li>
              <li>
                <Link to="/Best">Belts</Link>
              </li>
              <li>
                <Link to="latest">Hats & Headwear</Link>
              </li>
              <li>
                <Link to="collection">Socks</Link>
              </li>
              <li>
                <Link to="/calender">Sunglasses</Link>
              </li>
              <li>
                <Link to="/calender">Underwear</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Womenbar;
