
import { useEffect, useState } from 'react';
import { useShopCartContext } from '../../../context/ShopCartContext';
import { getProduct } from '../../../services/api';
import type { IProductType } from '../../../types/serverType';
import BasketItemLayout from '../basket-layout/BasketItemsLayout';

interface ICartProps {
  id: number;
  qty: number;
}

export default function BasketProducts({ id, qty }: ICartProps) {
  
  const { handleDeleteProduct, handleDecreaseProductQty, handleIncreaseProductQty } = useShopCartContext();
  const [product, setProduct] = useState<IProductType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProduct(id)
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-4">Loading product...</div>;
  if (!product) return null;

  
  return (

    <BasketItemLayout
      product={product}
      qty={qty}
      gradient="bg-gradient-to-r from-[#254aee] via-[#73013c] to-[#026a6a]"
      linkTo={`/productexplain/${id}`}
      handleIncrease={() => handleIncreaseProductQty(id, "product")}
      handleDecrease={() => handleDecreaseProductQty(id, "product")}
      handleDelete={() => handleDeleteProduct(id, "product")}
    />

  );
}
