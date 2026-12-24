
import { useNavigate, useParams } from "react-router-dom";
import Container from "../../components/container/Container";
import Button from "../../components/button/Button";
import { useEffect, useState } from "react";
import type { IProductType } from "../../types/serverType";
import { useShopCartContext } from "../../context/ShopCartContext";
import axios from "axios";
import Footer from "../../components/footer/Footer";
import ChildBooksRecommended from "../../components/child-books-recommend/ChildBooksRecommended";
import ChildProductDescription from "./ChildProductDescription";
import Delivery from "./Delivery";


export default function ChildProductExplain() {

  const { id: paramId, type } = useParams<{ id: string; type: string }>();
  const sourceType = type as "product" | "child" | "recommend" | undefined;
  const [currentProduct, setCurrentProduct] = useState<IProductType>();
  const { handleIncreaseProductQty, handleDecreaseProductQty, getProductQty, handleDeleteProduct } = useShopCartContext();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    if (!paramId || !type) {
      navigate("/childrens");
      return;
    }
    let isMounted = true;

    const endpointMap = { product: "products", child: "childproducts", recommend: "recommendbooks" };
    const endpoint = endpointMap[type as keyof typeof endpointMap];

    if (!endpoint) {
      console.error("Invalid product type");
      navigate("/childrens");
      return;
    }

    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(`http://localhost:3001/${endpoint}/${paramId}`);

        if(isMounted) {
          setCurrentProduct(res.data);
        }

      } 
      catch (err) {
        console.error("Failed to load product!:", err);
        navigate("/childrens");
      }
      finally {
        if(isMounted) {
          setIsLoading(false);
        }
      }
      
    };

    fetchProduct();

    return () => {
      isMounted = false;
    }

  }, [paramId, type, navigate]);


  if(isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black">
        <div className="w-12 h-12 border-4 border-gray-300 border-t-yellow-500 rounded-full animate-spin"></div>
      </div>
    ) 
  }
  if (!currentProduct) return null;


  const fallbackImage = sourceType === "recommend" ? "/recommend.avif" : "/childrens.jpg";



  return (

    <div className="w-full bg-black px-3">
      <Container>
        <div className="pt-14 bg-gradient-to-tr from-blue-800 via-teal-700 to-sky-700 w-full min-h-screen mb-4 sm:mb-10 mt-36 sm:pt-1 pb-10">
          <div className="flex flex-col items-center p-1 sm:p-0 md:items-stretch md:flex-row sm:mt-16 md:mt-14 lg:mt-10 overflow-hidden sm:mx-4 md:mx-7 lg:mx-10 xl:mx-16 2xl:mx-32">
            <div className="w-full md:w-1/2 lg:w-2/5 h-auto p-2 bg-gradient-to-tr from-blue-500 via-teal-600 to-purple-600 flex flex-col justify-center items-center transition-all duration-200">
              <img className="w-full h-full overflow-hidden object-cover md:object-fill lg:object-cover"
                src={currentProduct.imageUrl || fallbackImage}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = fallbackImage;
                }}/>
            </div>
            <div className="text-center sm:text-left w-full bg-white p-3 sm:p-5">
              <h2 className="font-semibold sm:mb-5">
                <span className="block sm:text-xl font-medium mb-1 sm:mb-3 text-blue-900">
                  {currentProduct.title}
                </span>
              </h2>
              {currentProduct.author && (
                <p className="mb-1 text-sm sm:text-base text-gray-700">
                  {currentProduct.author}
                </p>
              )}
              {currentProduct.description && (
                <p className="mb-1 text-sm sm:text-base text-gray-700 line-clamp-2">
                  {currentProduct.description}
                </p>
              )}

              <p className="mb-4 text-sm sm:text-lg text-gray-700">
                Price:{" "}
                <span className="text-base sm:text-xl font-semibold ml-5  text-teal-900">
                  ${currentProduct.price}
                </span>
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 mt-4">
                {sourceType && (
                  <>
                    <Button onClick={() =>
                        handleIncreaseProductQty(currentProduct.id, sourceType)
                      }
                      id="Ibtn"
                      className="text-gray-200 w-7 sm:w-8 flex justify-center items-center"
                      variant="primary"
                    >
                      +
                    </Button>
                    <p className="flex items-center text-sm font-medium">
                      ADD TO BASKET{" "}
                      <span className="ml-1 sm:ml-2 bg-red-700 text-white w-6 h-6 rounded-full flex items-center justify-center">
                        {getProductQty(currentProduct.id, sourceType)}
                      </span>
                    </p>
                    <Button onClick={() =>
                        handleDecreaseProductQty(currentProduct.id, sourceType)
                      }
                      id="Dbtn"
                      className="text-gray-200 font-bold  w-7 sm:w-8 flex justify-center items-center"
                      variant="primary"
                    >
                      -
                    </Button>
                    {getProductQty(currentProduct.id, sourceType) > 0 && (
                      <Button onClick={() =>
                          handleDeleteProduct(currentProduct.id, sourceType)
                        }
                        className="ml-2 sm:ml-10"
                        variant="danger"
                      >
                        Delete Item
                      </Button>
                    )}
                  </>
                )}
              </div>
              <Delivery />
            </div>
          </div>
            <hr className="border border-violet-300 mt-5 sm:mt-20 mx-16 lg:mx-44"></hr>
          <div>
            <p className="text-center font-seriThinFont mt-4 sm:mt-10 text-xl sm:text-3xl text-white">
              We recommend new books
            </p>
            <div className="py-8">
              <ChildBooksRecommended />
            </div>
          </div>
        </div>
        <ChildProductDescription />
        <Footer />
      </Container>
    </div>

  );
}
