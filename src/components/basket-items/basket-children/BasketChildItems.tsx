
import { useEffect, useState } from "react";
import axios from "axios";
import type { IProductType } from "../../../types/serverType";
import { useShopCartContext } from "../../../context/ShopCartContext";
import BasketItemLayout from "../basket-layout/BasketItemsLayout";

interface ICartProps { 
    id: number;
    qty: number;
}

export default function BasketChildItems({ id, qty }: ICartProps) {
  
  const { handleDeleteProduct, handleDecreaseProductQty, handleIncreaseProductQty } = useShopCartContext();
  
  const [childproduct, setChildProduct] = useState<IProductType>();

  useEffect(() => {
    axios.get(`http://localhost:3001/childproducts/${id}`).then((res) => {
      setChildProduct(res.data);
    });
  }, [id]);

  if (!childproduct) return null;

  
  return (

    <BasketItemLayout
      product={childproduct}
      qty={qty}
      gradient="bg-gradient-to-r from-[#254aee] via-[#73013c] to-[#026a6a]"
      linkTo={`/productexplain/${id}`}
      handleIncrease={() => handleIncreaseProductQty(id, "child")}
      handleDecrease={() => handleDecreaseProductQty(id, "child")}
      handleDelete={() => handleDeleteProduct(id, "child")}
    />

  );
}
