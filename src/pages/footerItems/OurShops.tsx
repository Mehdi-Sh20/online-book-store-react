
import Container from "../../components/container/Container";
import Footer from "../../components/footer/Footer";


export default function OurShops() {

  const styleCard = "group flex flex-col-reverse sm:flex-row gap-3 col-span-1 lg:col-span-3 bg-footerBack px-5 pb-20 sm:pt-9 transition duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl overflow-hidden";


  return (

    <div className="bg-black min-h-screen pt-36">
      <Container>
        <div className="w-full max-w-[1350px] h-40 relative overflow-hidden mx-auto">
          <img 
            src="/image-children-page/banner-b.webp" 
            alt="shop photo"
            loading="lazy" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex justify-center items-center bg-belended/80">
            <p className="text-3xl font-semibold font-serif text-white">Our Shops</p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-5 pb-16 sm:pb-40 w-full max-w-[1300px]  mx-auto mt-16">
          <div className={styleCard}>
            <div className="flex flex-col text-white">
              <h2 className="text-2xl font-serif mb-3">The First Famous Library</h2>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident, suscipit. Similique quo porro rem asperiores atque eligendi. Ut aliquid provident perferendis! Nam voluptatum veniam aliquid accusantium, molestias dolor beatae ut! Ipsam exercitationem est! Quisquam, quos.</p>
            </div>
            <div className="flex w-full min-w-[12rem] mt-12 lg:mt-0 h-52 overflow-hidden">
              <img 
                src="/shop-library/library-a.webp" 
                alt="The First Famous Library" 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
          </div>
          <div className={styleCard}>
            <div className="flex flex-col text-white">
              <h2 className="text-2xl font-serif mb-3">The Second Famous Library</h2>
              <p>Sint amet voluptatibus aut maxime voluptatum doloribus iusto? Facere odio voluptas veniam ad, quis, adipisci doloremque harum necessitatibus beatae placeat fuga amet velit nihil sunt tenetur! Temporibus corrupti explicabo eaque quisquam veritatis eligendi ipsam et perspiciatis accusamus itaque. Ipsam, minima? quibusdam autem asperiores.</p>
            </div>
            <div className="flex w-full min-w-[12rem] mt-12 lg:mt-0 h-52 overflow-hidden">
              <img 
                src="/shop-library/library-b.webp" 
                alt="The Second Famous Library"
                loading="lazy" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
          </div>          
          <div className={styleCard}>
            <div className="flex flex-col text-white mb-3">
              <h2 className="text-2xl font-serif mb-3">The Third Famous Library</h2>
              <p>Unde quo odit explicabo. Magni dolores corrupti error, unde eaque, minus sint incidunt esse saepe pariatur accusamus. Sint amet voluptatibus aut maxime voluptatum doloribus iusto, rem repudiandae voluptatem culpa. Id? Facere odio voluptas veniam ad, quis, adipisci doloremque harum necessitatibus beatae placeat fuga amet velit nihil veritatis eligendi ipsam et perspiciatis accusamus itaque. Ipsam, minima.</p>
            </div>
            <div className="relative w-full min-w-[12rem] mt-12 lg:mt-0 h-52 overflow-hidden">
              <img 
                src="/shop-library/library-c.webp"
                alt="The Third Famous Library"
                className="w-full object-cover h-full brightness-75 contrast-200 invert mix-blend-screen opacity-90 transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 pointer-events-none"></div>
            </div>            
          </div>
        </div>
      </Container>
      <Footer />
    </div>

  );
}
