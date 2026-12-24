
import { useEffect, useState } from "react";
import axios from "axios";
import { useShopCartContext } from "../../../context/ShopCartContext";
import type { IProductType } from "../../../types/serverType";
import BasketItemLayout from "../basket-layout/BasketItemsLayout";

interface ICartProps {
  id: number;
  qty: number;
}

export default function BasketRecommendItems({ id, qty }: ICartProps) {
  
  const {
    handleIncreaseProductQty,
    handleDecreaseProductQty,
    handleDeleteProduct,
  } = useShopCartContext();

  const [product, setProduct] = useState<IProductType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try{
        setIsLoading(true);
        const response = await axios.get(`http://localhost:3001/recommendbooks/${id}`
        );
        
        setProduct(response.data);

      }
      catch(error) {
        console.log("Fatching recommended item has failed!", error);
        setProduct(null);
      }
      finally {
        setIsLoading(false);
      }
    };

    fetchProduct();

  }, [id]);

  if(isLoading) {
    return <div>Loading recommended product...</div>
  }
  if (!product) return <div>Loading recommended item...</div>;


  return (
    
    <BasketItemLayout
      product={product}
      qty={qty}
      gradient="bg-gradient-to-r from-[#254aee] via-[#73013c] to-[#0cc625]"
      linkTo={`/productexplain/${id}`}
      handleIncrease={() => handleIncreaseProductQty(id, "recommend")}
      handleDecrease={() => handleDecreaseProductQty(id, "recommend")}
      handleDelete={() => handleDeleteProduct(id, "recommend")}
    />

  );
}
