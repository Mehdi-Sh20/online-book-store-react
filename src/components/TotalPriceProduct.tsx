
import { useEffect, useState } from "react";
import axios from "axios";
import { useShopCartContext } from "../context/ShopCartContext";
import type { IProductType } from "../types/serverType";

type IProductWithSource = IProductType & { source: 'product' | 'popular' | 'child' | 'recommend' };

export default function TotalPriceProduct() {

  const [productData, setProductData] = useState<IProductWithSource[]>([]);

  const { shopCartItem } = useShopCartContext();
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [productsRes, popularRes, childRes, recommendRes] = 
          await Promise.all([
            axios.get("http://localhost:3001/products"),
            axios.get("http://localhost:3001/popular"),
            axios.get("http://localhost:3001/childproducts"),
            axios.get("http://localhost:3001/recommendbooks"),
          ]);

        const products = productsRes.data.map((item: IProductType) => ({
          ...item,
          source: 'product',
        }));

        const popular = popularRes.data.map((item: IProductType) => ({
          ...item,
          source: 'popular',
        }));

        const child = childRes.data.map((item: IProductType) => ({
          ...item,
          source: "child",
        }));

        const recommend = recommendRes.data.map((item: IProductType) => ({
          ...item,
          source: "recommend",
        }));


        setProductData([...products, ...popular, ...child, ...recommend]);

      }
      catch(error) {
        console.log("Error fetching data!", error);
      }
      finally {
        setIsLoading(false);
      }
    }

    fetchData();

  }, []);

  const totalPrice = shopCartItem.reduce((total, item) => {
    const product = productData.find((product) => 
      product.id === item.id && product.source === item.source
    );
    
    return total + (product?.price || 0) * item.qty;
  }, 0);


  const formattedPrice = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(totalPrice);
  

  return (

    <div className="font-semibold my-3">
      {isLoading ? (
        <div className="text-red-600">Loading...</div>
      ) : (
        <>
          <span className="inline-block">Total Price: </span>
            <span className="text-lg md:text-lg inline-block ml-14 md:ml-24 px-5 py-1 text-pink-700 font-latoText">
              {formattedPrice}
          </span>
        </>
      )}
    </div>

  )
}
