
import { Link, useParams } from "react-router-dom";
import Container from "../../../components/container/Container";
import { useEffect, useState } from "react";
import axios from "axios";
import './StylePopularBooksExplain.css'
import { useShopCartContext } from "../../../context/ShopCartContext";
import Footer from "../../../components/footer/Footer";
import FlashImage from "./FlashImage";
import ProductAddToBasket from "./ProductAddToBasket";
import ExplainBook from "./ExplainBook";

interface IPopularItems {
  id: number;
  title: string;
  imageUrl: string;
  imageUrlS: string;
  author: string;
  description: string;
  price: number;
}

export default function PopularBooksExplain() {

  const { id } = useParams<{ id: string }>();
  const [popular, setPopular] = useState<IPopularItems | null>(null);

  const features = [
    "Pick 1 audiobook a month from our unmatched\ncollection – including bestsellers and new releases.",
    "Listen all you want to thousands of included\naudiobooks, Originals, celeb exclusives, and podcasts.",
    "Access exclusive sales and deals.",
    "$8.99/month after 30 days. Renews automatically."
  ];

  const {  handleIncreaseProductQty, getProductQty } = useShopCartContext();
  const [isLoading, setIsLoading] = useState(true); 


  useEffect(() => {
    const fetchPopularBook = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        const result = await axios.get(`http://localhost:3001/popular/${id}`);
        setPopular(result.data);
      } 
      catch(error) {
        console.error("Error fetching book:", error);
        setPopular(null);
      }
      finally {
        setIsLoading(false);
      }
    };

    fetchPopularBook();
  }, [id]);


  if(isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"
          aria-label="Loading"
        >
        </div>
      </div>
    );
  }

  if (!popular) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-500 sm:text-xl bg-black">
        <p>Book not found!</p>
      </div>
    );
  }


  return (

    <div className="min-h-screen bg-black">
      <Container>
        <div className="flex flex-col mt-36 lg:grid lg:grid-cols-12 min-h-[570px]">
          <FlashImage 
            originalImage={popular?.imageUrl || null} currentImage={popular?.imageUrlS || null}
          />
          <div className="pb-10 col-span-6 bg-gray-50 flex justify-center">
          <ExplainBook popular={popular} features={features} />
          </div>
        </div>
        <div className="flex flex-col md:grid md:grid-cols-11 md:h-64 bg-colorBox lg:mt-0">
          <div className="col-span-5 flex justify-center items-center flex-col">
            <div className="flex justify-center items-center w-2/3 lg:w-80 h-16 bg-delivery text-white sm:text-lg mt-2 sm:mt-5 md:mt-3 lg:mt-0">
              <p className="text-center">Free Europe Delivery</p>
            </div>
            <p className="text-delivery sm:text-lg mt-2 sm:mt-6">Order before 7:30pm for <br className="block lg:hidden"/>same day dispatch</p>
          </div>
          <div className="col-span-1 flex justify-center items-center">
            <div className="flex justify-center mt-3 sm:mt-7 w-40 h-0.5 md:block md:w-[2px] md:h-[130px] bg-gray-400"></div>
          </div>
          <ProductAddToBasket 
            handleIncreaseProductQty={handleIncreaseProductQty} getProductQty={getProductQty} 
            popular={popular} 
          />
        </div>
        <hr className="border-t-2 border-yellow-700 mt-7 sm:mt-20 mx-20 sm:mx-5" />
        <div className="text-white mt-5 sm:mt-10 mx-8 space-y-3 leading-relaxed">
          <h2 className="text-2xl sm:text-3xl font-seriThinFont">Synopsis</h2>
          <p className="text-base sm:text-xl font-latoText">One of the bestsellers</p>
          <p className="text-sm sm:text-lg font-latoText whitespace-pre-line">{popular?.description}</p>
        </div><hr className="border-t-2 border-yellow-700 mt-10 w-60 sm:w-[500px] mx-auto sm:mx-5" />
        <div className="mt-14 sm:mt-20 pb-14 sm:pb-36 text-center sm:text-left">
          <span>
            <Link to="/" className="px-9 mx-7 sm:px-14 py-4 bg-backToHome text-white underline">
              ← Back to Home
            </Link>
          </span>
        </div>
      </Container>
      <Footer/>
    </div>

  );
}
