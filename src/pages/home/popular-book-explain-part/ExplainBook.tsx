
import FeaturesList from "./FeaturesList";

interface IPopularItems {
  id: number;
  title: string;
  imageUrl: string;
  imageUrlS: string;
  author: string;
  description: string;
  price: number;
}

interface IExplainBookProps {
  popular: IPopularItems | null;
  features: string[];
}


export default function ExplainBook({ popular, features }: IExplainBookProps) {

  if(!popular) return <p>No book available!</p>

  const textDescription = popular?.description 
    ? popular.description.split(" ").slice(0, 7).join(" ") + "..." : "";

    
  return (

    <div className="mt-0 sm:mt-10 leading-9 flex flex-col items-center m-auto space-y-2 sm:space-y-4">
      <p className="text-center w-28 py-0.5 bg-orange text-xs rounded-lg">
        MOST POPULAR
      </p>
      <p className="font-semibold text-xl mt-3 sm:text-4xl">{popular.title}</p>
      <p className="text-sm sm:text-base text-texts font-semibold">
        <span 
          className="text-sm text-textp">By&nbsp;
        </span>
        {popular.author}
      </p>
      <p className="text-sm text-textp text-center">Narrated by
        <span className="text-texts font-semibold line-clamp-1">
          {popular.author} 
        </span>
      </p>
      <p className="text-sm sm:text-base text-texts font-semibold text-center">
        <span className="text-sm text-textp text-center">
          Description&nbsp;
        </span>
        {textDescription}
      </p>
      <p className="text-sm sm:text-base sm:mb-3 mx-3 sm:mx-20 text-center">
        Non-Fiction, Computing & Internet, Science, Study & Work, Popular Science
      </p>
      <p>4.1
        <span className="text-yellow-500 ml-2">
          {'★'.repeat(4)}{'☆'.repeat(1)}
        </span>
        <span className="ml-1 text-sm text-gray-600">
          79 ratings
        </span>
      </p>
      <FeaturesList features={features} />
    </div>

  )
}
