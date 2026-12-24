
import type { IProductType } from "../../../types/serverType";
import { useEffect, useState } from "react";
import { useShopCartContext } from "../../../context/ShopCartContext";
import axios from "axios";
import BasketItemLayout from "../basket-layout/BasketItemsLayout";

interface ICartProps {
  id: number;
  qty: number;
}

export default function BasketPopularItems({ id, qty }: ICartProps) {
  const {
    handleDeleteProduct,
    handleDecreaseProductQty,
    handleIncreaseProductQty,
  } = useShopCartContext();

  const [product, setProduct] = useState<IProductType>();

  useEffect(() => {
    axios.get(`http://localhost:3001/popular/${id}`).then((item) => {
      const data = item.data;
      console.log("Popular product:", item.data);
      setProduct(data);
    });
  }, [id]);

  if (!product) return <div>Loading product...</div>;

  
  return (

    <BasketItemLayout
      product={product}
      qty={qty}
      gradient="bg-gradient-to-r from-[#254aee] via-[#73013c] to-[#961055]"
      linkTo={`/productexplain/${id}`}
      handleIncrease={() => handleIncreaseProductQty(id, "popular")}
      handleDecrease={() => handleDecreaseProductQty(id, "popular")}
      handleDelete={() => handleDeleteProduct(id, "popular")}
    />

  );
}
