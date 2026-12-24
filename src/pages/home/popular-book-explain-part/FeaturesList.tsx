
interface IFeaturesListProps {
    features: string[];
}


export default function FeaturesList({ features }: IFeaturesListProps) {
    

  return (

    <div className="flex flex-col space-y-3 mt-3 sm:mt-10 leading-normal mx-2 sm:mx-0">
        {features.map((text, index) => (
            <p key={index} className="flex items-start">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5 text-green-600 mr-2 mt-1 flex-shrink-0"
            >
                <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.707-4.707a1 1 0 011.414-1.414L8.414 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
                />
            </svg>
            <span className="text-sm sm:text-base whitespace-pre-line">{text}</span>
            </p>
        ))}
    </div>
    
  )
}
