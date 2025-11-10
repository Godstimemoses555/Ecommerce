import React, { useEffect } from "react";
import { useDommy } from "../../Store";
import Navbar from "../Components/Navbar";
import Api from "../Components/Api";
import NavbarWithSearch from "../Components/NAvbarWithSearch";
import Footer from "../Components/Footer";
import Totop from "../Components/Totop";

const StorePage = () => {
  const { value, Fetchdata, addToCart, removeFromCart } = useDommy();

  useEffect(() => {
    Fetchdata();
  }, []);

  return (
    <div className="pt-[90px]">
      <Navbar />
      <NavbarWithSearch />

      <div className="px-5 mt-10">
        <h2 className="text-3xl font-bold mb-5">Shop Products</h2>

        {/* ✅ Replaced grid with flex for better mobile responsiveness */}
        <div className="flex flex-wrap justify-center gap-6">
          {value.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3 border-white rounded-lg p-4 shadow-sm w-full sm:w-[48%] md:w-[30%] lg:w-[22%]"
            >
              <Api data1={item} />

              <div className="flex gap-3">
                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(item)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>

                {/* Remove from Cart */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
      <Totop />
    </div>
  );
};

export default StorePage;
