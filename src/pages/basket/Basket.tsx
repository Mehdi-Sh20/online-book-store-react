

import { useShopCartContext } from "../../context/ShopCartContext";
import Container from "../../components/container/Container";
import TotalPriceProduct from "../../components/TotalPriceProduct";
import BasketItems from "../../components/basket-items/basket-products/BasketProducts";
import BasketPopularItems from "../../components/basket-items/basket-popular-books/BasketPopularItems";
import { useState } from "react";
import BasketRecommendItems from "../../components/basket-items/basket-recommend-items/BasketRecommendItems";
import Footer from "../../components/footer/Footer";
import BasketChildItems from "../../components/basket-items/basket-children/BasketChildItems";

export default function Basket() {

  const [display, setDisplay] = useState(true);
  const shopCartItem = useShopCartContext()?.shopCartItem || [];

  const handleDisplay = () => setDisplay((prev) => !prev);

  const TruckIcon = () => (
    <div className="inline-block">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-green-400 mx-auto my-4"
      >
        <rect x="1" y="3" width="15" height="13"></rect>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
        <circle cx="5.5" cy="18.5" r="2.5"></circle>
        <circle cx="18.5" cy="18.5" r="2.5"></circle>
      </svg>
    </div>
  );

  const allProductComponents = {
    product: BasketItems,
    popular: BasketPopularItems,
    child: BasketChildItems,
    recommend: BasketRecommendItems
  } as const;


  return (

    <div className="min-h-dvh bg-black pt-40 px-3 md:px-0">
      <Container>
        <div className="flex flex-col max-w-7xl mx-auto md:grid md:grid-cols-12 bg-gray-100 p-3 mb-10 rounded-lg border-2  border-green-600 mt-12 md:mt-6 lg:mt-3">
          <div className="col-span-4 order-2 md:order-none ">
            <TotalPriceProduct />
            <p>Profits from purchases help charity</p>
            <p>Incredible summer discounts</p>
            <div className="mt-5">
              <label className="inline-block font-semibold text-textb align-bottom">
                Toggle basket display:
              </label>
              <button
                className="w-16 py-1.5 mt-2 sm:mt-0 md:w-20 bg-green-900 hover:bg-green-700 text-white md:py-2 rounded ml-5 transition-colors duration-500"
                onClick={handleDisplay}
              >
                {display ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <div className="w-full md:col-start-5 md:col-span-4 lg:col-span-3 flex justify-center sm:order-none">
            <div className="flex justify-center items-center">
              <img
                src="https://rails-assets-eu.bookshop.org/assets/confetti-49e8e1352c7292fe8929206ae75a9eff7a15bdb0e0ecd1acecd88df2131493ca.gif"
                alt="gift image"
                className="w-full object-cover"
              />
            </div>
          </div>
          <div className="w-full md:col-start-9 md:col-span-4 order-1">
            <div>
              <p className="mt-2 font-semibold lg:text-lg">
                You'll raise £9.60 for local Bookshops!
              </p>
              <hr className="border-b-2 border-sky-800 w-full max-w-xs lg:max-w-md my-5"></hr>
              <div>
                <p>
                  Bookshop.org offsets carbon emissions from every delivery{" "}
                </p>
                <div className="flex items-center mt-6 gap-5 align-bottom w-full h-12 bg-cyan-800 px-5">
                  <TruckIcon />
                  <p className="text-sm lg:text-base text-green-400 align-bottom">
                    Your order qualifies for free EU delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>        
        <div className="mb-14 sm:mb-44">
          {shopCartItem.length === 0 ? (
              <div className="mt-24 text-center text-3xl font-latoText font-semibold text-red-600">
                🛒 Your basket is empty, start choosing products...
                <br />
              </div>
            ) : (
              <div style={{ display: display ? "block" : "none" }}>  
                {shopCartItem.filter((item) => item.qty > 0)
                  .map((item) => {
                    const Component = allProductComponents[item.source];
                    if (!Component) return null;

                    return <Component key={`${item.id}-${item.source}`} id={item.id} qty={item.qty} />;
                })}
              </div>
            )}
        </div>
      </Container>
      <Footer />
    </div>
    
  );
}
