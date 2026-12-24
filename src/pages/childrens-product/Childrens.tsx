
import { useEffect, useState } from "react";
import Container from "../../components/container/Container";
import ProductItem from "../../components/product-item/ProductItem";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/api";
import type { IProductType } from "../../types/serverType";
import axios from "axios";
import Footer from "../../components/footer/Footer";
import DepartmentRecommends from "./DepartmentRecommends";
import Banner from "./Banner";
import ChildChristmasBook from "./ChildChristmasBook";


export default function Childrens() {

  const [products, setProducts] = useState<IProductType[]>([]);
  const [childProducts, setChildProducts] = useState<IProductType[]>([]);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    let isMounted = true;

    const fetchAll = async () => {
      try {
        setIsLoading(true);
        const [productsRes, childRes] = await Promise.all([
          getProducts(),
          axios.get("http://localhost:3001/childproducts")
        ]);

        if(isMounted) {
          setProducts(productsRes);
          setChildProducts(childRes.data);
        }
      } 
      catch (error) {
        console.error("Failed to fetch data:", error);
      } 
      finally {
        if(isMounted) setIsLoading(false);
      }
    };

    fetchAll();

    return () => {
      isMounted = false;
    };

  }, []);


  if(isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black">
        <div className="w-12 h-12 border-4 border-gray-300 border-t-yellow-500 rounded-full animate-spin"></div>
      </div>
    ) 
  }


  const fallbackImage = "/childrens.jpg";


  return (

    <div className="w-full min-h-dvh bg-black">
      <Container>
        <div className="mt-44 sm:mt-44 md:mt-40 lg:mt-36 w-full aspect-[4/1]">
          <img 
            src="/image-children-page/banner-a.webp"
            alt="shop library"
            className="w-full object-cover"
          />
        </div>
        <div className="bg-custom-gradient w-full sm:mt-5 mb-16 sm:mb-36 pb-10 sm:pb-32"
        >
          <div className="flex flex-col items-center lg:flex-row lg:justify-evenly lg:items-center pt-4 sm:pt-7">
            <h1 className="text-2xl mb-2 sm:mb-5 lg:ml-16 md:text-3xl xl:text-4xl font-seriThinFont font-semibold first-letter:text-black text-textb">
              Bestselling
            </h1>
            <div className="sm:flex sm:items-center sm:justify-center w-full px-10">
              <div className="py-1 px-1 md:w-[600px] lg:w-[700px] max-w-screen-xl mx-auto bg-custom-gradient text-center flex w-full"
              >
                <div className="mx-auto w-full xl:w-[992px] h-12 sm:h-20 border-4 border-borderBoxAround text-textd text-lg sm:text-2xl font-semibold rounded-md flex justify-center items-center">
                  AGES 8–12
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7 gap-2 sm:gap-1 px-2 sm:px-5">
            {products.map((result) => (
              <Link aria-label={`Book name ${result.title}`} 
                key={result.id} 
                to={`/childproductexplain/product/${result.id}`}>
                  <ProductItem {...result} fallbackImage = {fallbackImage} />
              </Link>
            ))}
          </div>
          <Banner />
          <ChildChristmasBook />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7 gap-2 sm:gap-6 px-2 sm:px-5">
            {childProducts.map((result) => (
              <Link aria-label={`Book name ${result.title}`} key={result.id} 
                to={`/childproductexplain/child/${result.id}`}>
                  <ProductItem {...result} fallbackImage={fallbackImage} />
              </Link>
            ))}
          </div>
          <div className="text-center md:text-left sm:mx-20 mt-3 sm:mt-14 xl:mt-24 p-5">
            <h2 className="sm:text-2xl text-green-900 font-seriThinFont font-semibold">
              Online Book Store Children's Department Recommends
            </h2>
            <DepartmentRecommends />
          </div>
        </div>
      </Container>
      <Footer />
    </div>

  );
}
