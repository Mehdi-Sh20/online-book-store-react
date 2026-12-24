
interface IPopularItems {
  id: number;
  title: string;
  imageUrl: string;
  imageUrlS: string;
  author: string;
  description: string;
  price: number;
}

interface IProductAddToBasketProps {
    popular: IPopularItems | null;
    handleIncreaseProductQty: (id: number, type: "popular" | "product" | "child" | "recommend") => void;
    getProductQty: (id: number, type: "popular" | "product" | "child" | "recommend") => number;
}


export default function ProductAddToBasket({ popular, handleIncreaseProductQty, getProductQty }: IProductAddToBasketProps ) {

  
  return (

    <div className="col-span-5 flex justify-center items-center flex-col sm:mt-10 md:mt-12 lg:mt-16 xl:mt-16 2xl:mt-14 pb-5">
      <button className="w-2/3 lg:w-80 h-16 bg-colorAdd text-white mt-5 sm:mt-0 lg:mt-1 flex justify-center items-center text-sm sm:text-base" 
        aria-label="Add to basket"
        onClick={() => {
          if(popular) {
            handleIncreaseProductQty(popular.id, 'popular');
          } 
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white mr-3"
        >
        <path d="M20 10L18.5145 17.4276C18.3312 18.3439 18.2396 18.8021 18.0004 19.1448C17.7894 19.447 17.499 19.685 17.1613 19.8326C16.7783 20 16.3111 20 15.3766 20H8.62337C7.6889 20 7.22166 20 6.83869 19.8326C6.50097 19.685 6.2106 19.447 5.99964 19.1448C5.76041 18.8021 5.66878 18.3439 5.48551 17.4276L4 10M20 10H18M20 10H21M4 10H3M4 10H6M6 10H18M6 10L9 4M18 10L15 4M9 13V16M12 13V16M15 13V16" />
        </svg>
        <span>ADD TO BASKET</span>
      </button>
      <div>
        <div className="flex flex-col mt-7">
          <p className="flex items-center">Selected item: 
            {popular && getProductQty(popular.id, 'popular') > 0 ? (
              <span className="ml-5 bg-green-800 text-white w-6 h-6 sm:w-7 sm:h-7 flex justify-center items-center rounded-full text-sm">
                {getProductQty(popular.id, 'popular')}
              </span>
                ) : null
            }
          </p>
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 18 15"
              width="18"
              height="15"
              fill="currentColor"
              className="text-green-600"
            >
              <path d="M6,10.2 L1.8,6 L0.4,7.4 L6,13 L18,1 L16.6,-0.4 L6,10.2 Z" />
            </svg>
            <span className="text-black ml-3 font-semibold">
              In stock
            </span>
          </div>
        </div>
        <span className="text-black ml-8 text-sm">
          Usually dispatched within 1-2 days
        </span>
      </div>
    </div>

  )
}
