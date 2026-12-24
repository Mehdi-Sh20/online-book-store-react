
import { createContext, useContext } from "react";

export interface IShopCartItem{
    id: number;
    qty: number;
    source: "product" | "child" | "popular" | "recommend";
}

interface IShopCartContext {
    shopCartItem: IShopCartItem[];
    handleIncreaseProductQty: (id: number, source: 'product' | 'popular' | 'child' | 'recommend') => void;
    handleDecreaseProductQty: (id: number, source: 'product' | 'popular' | 'child' | 'recommend') => void;
    getProductQty: (id: number, source: 'product' | 'popular' | 'child' | 'recommend') => number;
    handleDeleteProduct: (id: number, source: 'product' | 'popular' | 'child' | 'recommend') => void;
    totalProductsQty: number;
}


export const ShopCartContext = createContext({} as IShopCartContext);

export const useShopCartContext = () => {
    return useContext(ShopCartContext);
}
