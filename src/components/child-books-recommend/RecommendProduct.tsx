
type RecommendProductProps = {
  title?: string;
  author?: string;
  description?: string;
  price: number;
  imageUrl?: string;
};

export default function RecommendProduct({ title, author, description, price, imageUrl, }: RecommendProductProps) {

  const fallbackImage = "/recommend.avif";
  

  return (

    <div className="w-44 h-auto md:w-48 bg-gray-100 hover:bg-gray-200 rounded-md cursor-pointer">
      <img src={imageUrl || fallbackImage} 
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = fallbackImage;
        }}
        alt={title ?? "Product image"} 
        className="w-full h-56 md:h-64 p-2 rounded-md object-cover" 
      />
      <div className="px-3 text-sm">
        {title && <p className="font-semibold line-clamp-1">{title}</p>}
        {author && <p className="text-gray-700">{author}</p>}
        {description && <p className="line-clamp-1 text-gray-700">{description}</p>}
        <p className="text-gray-700">
          <span>price:</span>
          <span className="text-lg ml-7 font-bold text-blue-700">
            £{price.toFixed(2)}
          </span>
        </p>
      </div>
    </div>

  )
}
