
import Navbar from '../navbar/Navbar'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ShopTitle from '../shop-title/ShopTitle';
import FreeDelivery from '../../pages/home/FreeDelivery';

interface ILayout{
  children: React.ReactNode
} 

export default function Layout({ children }: ILayout) {

  return (
    
    <div>
      <div className='fixed w-full z-50'>
        <ShopTitle />
        <Navbar />
      </div>
      <div className='w-full fixed mt-52 z-20'>
        <FreeDelivery /> 
      </div>
      <div>
        <ToastContainer />
      </div>
      <div className="pt-16 md:pt-20 lg:pt-24">
        {children}
      </div> 
    </div>

  )
};
