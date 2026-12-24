
import { Link } from "react-router-dom";
import type { IProductType } from "../../../types/serverType";
import Container from "../../container/Container";
import Button from "../../button/Button";
import TotalPerProduct from "../../totalPerProduct/TotalPerProduct";

interface BasketItemLayoutProps {
  product: IProductType;
  qty: number;
  handleIncrease: () => void;
  handleDecrease: () => void;
  handleDelete: () => void;
  gradient: string;
  linkTo: string;
}

export default function BasketItemLayout({ product, qty, handleIncrease, handleDecrease, handleDelete, gradient, linkTo }: BasketItemLayoutProps) {

  return ( 
    
    <Container>
      <div className=" w-full grid grid-cols-1 md:grid-cols-12 max-w-6xl mx-auto text-center sm:text-start rounded-lg md:text-left  mt-0 sm:mt-10 shadow-md border-2  shadow-white border-green-600 transition-all duration-300 hover:scale-105">
        
        <div className={`hidden md:flex justify-center items-center md:col-span-2 bg-white sm:h- lg:h-60 ${gradient} rounded-l-md overflow-hidden`}>
          <Link to={linkTo}
            aria-label="image link"
            className="w-full h-full"
          >
            <img className="w-full h-full p-1 object-cover rounded" 
              src={product.imageUrl} alt={product.title}
            />
          </Link>
        </div>

        <div className="flex flex-col items-center md:items-start md:col-span-6 bg-gray-50 md:bg-white font-latoText w-full md:p-5 space-y-1 px-7 pb-5">

          <div className={`block md:hidden w-32 h-48 sm:w-36 sm:h-56 mt-4 md:mt-0 mb-3 mx-auto ${gradient} `}>
            <Link to={linkTo}>
              <img className="w-full h-48 sm:h-56 p-2 object-cover rounded"
                src={product.imageUrl}
                alt={product.title}
              />
            </Link>
          </div>

          <h2 className="text-xl text-texts font-semibold"> 
              {product.title}
          </h2>
          <p className="text-gray-500">
              {product.author}
          </p>
          <p className="text-gray-600 line-clamp-1">
              {product.description}
          </p>
          <p className="font-semibold lg:text-lg text-texts md:pt-3">
              £{product.price.toFixed(2)}
          </p>

          <div className="pt-3 md:pt-7 flex gap-3  justify-center sm:justify-start items-center">
            <Button aria-label="Increase quantity" 
              onClick={handleIncrease} 
              variant="primary">
                +
            </Button>
            <span>Select</span>
            <Button aria-label="Decrease quantity" 
              onClick={handleDecrease} 
              variant="primary">
                -
              </Button>
            <Button aria-label={`Remove ${product.title}`} 
              onClick={handleDelete} 
              variant="danger">
                Remove
            </Button>
          </div>
        </div>

        <div className="flex flex-col  items-center md:items-start  w-full md:col-span-4 bg-gray-50 md:bg-slate-200 md:rounded-r-md p-5">
          <p className="font-semibold text-xl text-blue-900 font-seriThinFont mb-3">
            Your order for this item
          </p>
          <p className="flex items-baseline text-gray-500 mb-2"> Qty:
            <span className="bg-sky-800 text-white w-6 h-6 rounded-full flex items-center justify-center ml-8"> {qty}
            </span>
          </p>

          <p className="flex justify-between w-full">
            <span>Amount (VAT 0.02):</span> 
            <span className="lg:text-lg font-latoText font-semibold text-green-600">
              £{(product.price * qty * 0.02).toFixed(2)}
            </span>
          </p>

          <p className="text-texte font-semibold">*We do not charge VAT*</p>
          <div className="md:inline-flex lg:block items-baseline mt-3 mx-auto sm:mx-0">
            <span className="font-semibold">Total price:</span>
            <span className="text-red-700 ml-5">
              <TotalPerProduct price={product.price} qty={qty} />
            </span>
          </div>
        </div>
      </div>
      <hr className="m-12 border border-yellow-700 md:hidden"/>
    </Container>

  );
}
