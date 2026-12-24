
import { toast } from 'react-toastify';
import { UseLocalStorage } from "../hooks/UseLocalStorage";
import { ShopCartContext, type IShopCartItem } from './ShopCartContext'

interface IShopCartProvider {
    children: React.ReactNode;
}


export default function ShopCartProvider ({ children }: IShopCartProvider){
   
    const [shopCartItem, setShopCardItem] = UseLocalStorage<IShopCartItem[]>("cartItems", []);

    const handleIncreaseProductQty = (id: number, source: 'product' | 'popular' | 'child' | 'recommend') => {
        setShopCardItem((prevEvent) => {
            const checkItemExist = prevEvent.find((item) => (item.id === id && item.source === source));

            if(!checkItemExist) {
               return [...prevEvent, { id: id, qty: 1, source }] 
            }
            else {
                return prevEvent.map((item) => (
                    item.id === id && item.source === source ? { ...item, qty: item.qty + 1 } : item

                ))
            }

        });
    };


    const handleDecreaseProductQty = (id: number, source: 'product' | 'popular' | 'child' | 'recommend') => {
        setShopCardItem((prevEvent) => {
            const checkItemExist = prevEvent.find((item) => (item.id === id && item.source === source));

            if (!checkItemExist) return prevEvent;

            if(checkItemExist?.qty === 1) {
                return prevEvent.filter((item) => !(item.id === id && item.source === source));
            }
            else {
                return prevEvent.map((item) => (
                    item.id === id && item.source === source ? {...item, qty: item.qty - 1} : item));
            }

        })
    };


    const getProductQty = (id: number, source: 'product' | 'popular' | 'child' | 'recommend') => {
        return shopCartItem.find((item) => (item.id === id && item.source === source))?.qty || 0;
    };


    const handleDeleteProduct = (id: number, source: 'product' | 'popular' | 'child' | 'recommend') => {
        const productExists = shopCartItem.some((item) => (item.id === id && item.source === source));
        if(!productExists) {
            window.alert("You did not selected this item!");
            return;
        }
        const confirmDeleteProduct = window.confirm("Are you sure you want to delete this product?");

        if(confirmDeleteProduct) {
            setShopCardItem((prevEvent) => (
                prevEvent.filter((item) => !(item.id === id && item.source === source))
            ));

            toast.success("Product deleted successfully!", { autoClose: 3000 });
        }
    };

    const totalProductsQty = shopCartItem
    .filter(item => item.qty > 0 && item.id)
    .reduce((total, item) => (
        total + item.qty 
    ), 0);


    return(

        <ShopCartContext.Provider value= {{ shopCartItem, handleIncreaseProductQty, handleDecreaseProductQty, getProductQty, handleDeleteProduct, totalProductsQty }}>
            {children}
        </ShopCartContext.Provider>

    )
};
