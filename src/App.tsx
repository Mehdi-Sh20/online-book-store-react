
import ScrollBar from "./components/home/ScrollBar";
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/home/Home'
import Childrens from './pages/childrens-product/Childrens'
import Layout from './components/layout/Layout'
import ChildProductExplain from './pages/child-product-explain/ChildProductExplain'
import Basket from './pages/basket/Basket'
import ShopCartProvider from './context/ShopCartProvider'
import PopularBooksExplain from './pages/home/popular-book-explain-part/PopularBooksExplain'
import OurShops from './pages/footerItems/OurShops'
import ContactPage from "./pages/footerItems/ContactPage";
import TermsAndConditions from "./pages/footerItems/TermsAndConditions";
import SearchItems from "./pages/search/SearchItems";
import { AnimatePresence } from "framer-motion";
import PageTransition from "./components/navbar/pageTransition";


function App() {

  const location = useLocation();

  return (

    <ShopCartProvider>
      <ScrollBar />
        <Layout>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path='/' element={<Home/> } />
              <Route path='/childrens' element={<Childrens />} />
              <Route path='/childproductexplain/:type/:id' element={<ChildProductExplain />} />
              <Route path='/basket/:id' element={<Basket />}/>
              <Route path='/basket' element={<Basket />} />
              <Route path='/homepopularbooks/:id' element={<PageTransition><PopularBooksExplain /></PageTransition>} />
              <Route path='/ourshops' element={<OurShops />} />
              <Route path="/contactpage" element={<ContactPage />} />
              <Route path="/termsandconditions" element={<TermsAndConditions />} />
              <Route path="/searchitems" element={<PageTransition><SearchItems /></PageTransition>} />
              <Route path='*' element={<Navigate to="/" />} />
            </Routes>
          </AnimatePresence>
        </Layout>
    </ShopCartProvider>

  )
};

export default App
