
import Container from "../../components/container/Container";
import ImageSlideshow from "../../components/home/ImageSlideshow";
import HomeProducts from '../../components/home/HomeProducts'
import Footer from "../../components/footer/Footer";
import SuggestionBook from "../../components/home/SuggestionBook";
import Banner from "../../components/home/Banner";

const Home = () => {

  return (

    <div className="min-h-dvh bg-black w-full">
      <Container>
        <div className="w-full pt-44 md:pt-36">
          <ImageSlideshow />
        </div>
        <HomeProducts />
        <SuggestionBook />
        <Banner />
        <Footer />
      </Container>
    </div>
    
  );
};

export default Home;
