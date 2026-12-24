
import axios from "axios";
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import ProductItem from "../../components/product-item/ProductItem";
import Container from "../../components/container/Container";
import Footer from "../../components/footer/Footer";
import SortDropdown from "./SortDropdown";
import FilterSidebar from "./FilterSideBar";

interface IPopularItems {
  id: number;
  title: string;
  imageUrl: string;
  author: string;
  description: string;
  price: number;
}

type SearchItemType = IPopularItems & {
  sourceType: "product" | "child" | "recommend" | "popular";
};


export default function SearchItems() {

  const [items, setItems] = useState<SearchItemType[]>([]);
  const [searchParams] = useSearchParams();
  const rawTitle = searchParams.get("title") || "";
  const title = rawTitle.toLowerCase().trim().replace(/\s+/g, " ");


  useEffect(() => {
    const fetchAllUrl = async () => {

      const endPoints = [
        axios.get("http://localhost:3001/products"),
        axios.get("http://localhost:3001/childproducts"),
        axios.get("http://localhost:3001/recommendbooks"),
        axios.get("http://localhost:3001/popular"),
      ];

      const [p1, p2, p3, p4] = await Promise.all(endPoints);

      const merged = [
        ...p1.data.map((item: IPopularItems) => ({...item, sourceType: "product"})),
        ...p2.data.map((item: IPopularItems) => ({...item, sourceType: "child"})),
        ...p3.data.map((item: IPopularItems) => ({...item, sourceType: "recommend"})),
        ...p4.data.map((item: IPopularItems) => ({...item, sourceType: "popular"})),
      ]

      const filtered = title.length > 0 ? merged.filter((item) => 
        item.title.toLowerCase().includes(title)
      ) : merged;

      setItems(filtered);
    };

    fetchAllUrl(); 
  }, [title]);


  return (
    
    <div className="w-full min-h-screen bg-black">
      <Container>
        <div className="p-5 mt-5 pt-40 pb-40">
          <div className="flex flex-col xl:flex xl:flex-row xl:justify-between mt-10  mb-5">
            <h1 className="text-gray-300 text-lg sm:text-2xl md:text-3xl font-seriThinFont pb-5 xl:pb-0">
              Search Results / <strong className="text-white font-latoText">{title}</strong>
            </h1>
            <div className="flex justify-end gap-2 mt-4 xl:mt-0">
              <SortDropdown />
              <FilterSidebar />
            </div>
          </div>

          {items.length === 0 ? (
            <div className="text-center mt-20">
              <p className="sm:text-2xl text-center text-red-500 mt-20">
                No results found!
              </p>
              <p className="sm:text-xl text-gray-400 mt-2">
                We couldn’t find any books matching 
                <span className="text-white font-medium">
                  &nbsp;"{rawTitle}"
                </span>.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-5">
              {items.map((item: SearchItemType) => {
                let fallback = "/childrens.jpg";

                if(item.sourceType === "recommend") fallback = "/recommend.avif";
                if(item.sourceType === "child") fallback = "/child.jpg";
                if(item.sourceType === "product") fallback = "/childrens.jpg";
                if(item.sourceType === "popular") fallback = "/popular.jpg";

                return (

                  <Link key={item.id}
                    aria-label={`View details for ${item.title}`} 
                    to={item.sourceType === "popular" 
                      ? `/homepopularbooks/${item.id}` 
                      : `/childproductexplain/${item.sourceType}/${item.id}`}
                  >
                    <ProductItem {...item} fallbackImage={fallback} />
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </Container>
      <Footer />
    </div>

  );
}
