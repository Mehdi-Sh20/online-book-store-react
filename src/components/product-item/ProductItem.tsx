
import type { IProductType } from '../../types/serverType'

type TProductItemProps = IProductType & {
  fallbackImage: string;
};


export default function ProductItem( { title, price, author, description, imageUrl, fallbackImage } : TProductItemProps) {


  return (

    <div className="mt-3 sm:mt-10 max-w-xs sm:w-44 p-1 rounded-md shadow-md bg-background hover:bg-hoverBack mx-auto cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:scale-105 transform-gpu will-change-transform overflow-hidden">

      <img className="w-full aspect-[3/4] object-cover" 
        src={imageUrl || fallbackImage}
        alt={title}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = fallbackImage;
        }} 
      />
      <div className="px-2 pt-1">
        <h3 className='text-sm font-semibold line-clamp-1'>{title}</h3>
        <h3 className='text-sm text-gray-500 line-clamp-1'>
          <span className='text-sm text-gray-800'>{author}</span>&nbsp;(author)
        </h3>
        <p className="text-sm line-clamp-1">{description}</p>
        <p className='text-sm'>price&nbsp;|<span className='text-base ml-5 font-semibold text-blue-800'>${price.toFixed(2)}</span></p>
      </div>
    </div>

  )
};
