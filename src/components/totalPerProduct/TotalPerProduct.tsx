
interface ITotalProps {
  price: number;
  qty: number;
}

export default function TotalPerProduct({ price, qty }: ITotalProps) {
  
  const totalPerProductPrice = price * qty;

  return (

    <div className="lg:text-lg font-latoText font-semibold mt-3">
      £{totalPerProductPrice.toFixed(2)}
    </div>
    
  );
}
