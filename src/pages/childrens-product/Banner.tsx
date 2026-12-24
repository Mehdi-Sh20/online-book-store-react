
export default function Banner() {

  return (

    <div className="relative w-full max-w-[900px] sm:max-w-full mt-8 sm:mt-20 px-5 sm:px-10 mx-auto">
        <div className="relative w-full aspect-[5/1] sm:aspect-[6/2] md:aspect-[7/2] lg:aspect-[8/2] overflow-hidden rounded-xl shadow-md group">
            <img src="https://cdn.sanity.io/images/bct7esy7/eden/ac056991d43111ad78df4a1989dc09daa3226432-1240x698.png?w=900&q=75&auto=format"
                alt="New Year and Christmas children's book promotion"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <p className="absolute inset-0 flex justify-center items-center sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white text-center px-4">
                New Year & New Christmas Book
            </p>
        </div>
    </div>

  )
}
