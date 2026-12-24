

export default function ShopTitle() {

  return (

    <div>
      <div className="relative flex justify-center w-full h-32 bg-shopTitle">
        <div className="flex justify-center items-center w-48 sm:w-48 md:w-52">
          <img 
            src="/logo/logo-2.jpg" 
            alt="Web site logo" 
            className="object-cover w-full"
          />
        </div>
        <div className="hidden sm:flex justify-end items-start sm:absolute right-2 top-2 w-14 rounded-full ">
          <img 
            src="/logo/logo-1.jpg" 
            alt="quality mark"  
            className="w-full h-14 object-cover rounded-full"/>
        </div>
      </div>
    </div>

  )
}
