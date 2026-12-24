
import Rating from "../../components/icons/Rating";


export default function DepartmentRecommends() {
    
  return (

    <div className="flex flex-col gap-10 xl:grid xl:grid-cols-12 xl:gap-1 mt-5 py-5 sm:px-2">
        <div className="flex flex-col md:flex-row md:gap-10 xl:col-start-1 xl:col-span-6 w-full xl:mx-0 sm:px-5">
            <div className="w-auto aspect-[3/5] sm:w-[260px] md:w-[400px] transition-all duration-300 mx-auto overflow-hidden">
                <img src="/department-recommend/recommend1.jpg"
                    alt="Red Stars by Denise Muir"
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="w-full text-center md:text-left pt-3 sm:pt-7">
                <h2 className="sm:text-xl md:text-2xl text-blue-800 font-latoText font-semibold">
                Red Stars
                </h2>
                <p className="text-sm sm:text-lg font-latoText">Denise Muir</p>
                <div className="flex justify-center md:justify-start">
                <Rating />
                </div>
                <p className="sm:text-xl lg:text-2xl text-red-900 font-semibold font-latoText">£7.99</p>
                <p className="text-sm font-latoText leading-relaxed text-justify lg:text-start mt-3">
                Leningrad 1941. Evacuated from the city for safety, two
                siblings plan to jointly record their story; early on in the journey they are separated but they plan to put their
                stories together wh...
                </p>
            </div>
        </div>
        <hr className="border border-yellow-600 mx-8 xl:hidden"/>
        <div className="flex flex-col md:gap-8 md:flex-row xl:col-start-7 xl:col-span-6 xl:mx-0 sm:px-5">
            <div className="w-auto aspect-[3/5] mx-auto sm:w-[260px] md:w-[400px] overflow-hidden">
                <img src="/department-recommend/recoment2.jpg"
                    alt="Dogs of the Deadlands by Anthony McGowan"
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="w-full text-center md:text-left pt-3 sm:pt-7">
                <h2 className="sm:text-xl md:text-2xl text-blue-800 font-latoText font-semibold">
                Dogs of the Deadlands
                </h2>
                <p className="text-sm sm:text-lg font-latoText">Anthony McGowan</p>
                <div className="flex justify-center md:justify-start">
                <Rating />
                </div>
                <p className="sm:text-xl lg:text-2xl text-red-900 font-semibold font-latoText">£12.99</p>
                <p className="text-sm font-latoText leading-relaxed text-justify lg:text-start mt-3">
                Set in the aftermath of the 1986 Chernobyl nuclear disaster, Dogs of the Deadlands is a emotion heartwrenching tale of the bond between humans and animals, and of escaping and being left behind, fro...
                </p>
            </div>
        </div>              
    </div>
    
  )
}
