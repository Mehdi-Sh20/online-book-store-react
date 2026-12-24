
export default function Delivery() {

  return (

    <div>
        <div className="mt-5">
            <div>
                <i
                className="fas fa-truck"
                style={{
                    transform: "scaleX(1)",
                    display: "inline-block",
                    fontSize: "20px",
                    color: "#1a374c",
                    marginRight: "7px",
                }}
                ></i>
                <span className="text-sm sm:text-lg text-gray-800">
                Includes delivery to the Europe
                </span>
            </div>
            <span className="text-sm text-gray-800">Temporarily out of stock</span>
            <span className="text-sm text-gray-800">
                {" "}
                - Order now for expected dispatch 25 Nov 2025
            </span>
        </div>
        <div className="w-4/5 md:w-5/6 lg:w-4/5 xl:w-3/5 bg-deleveryBack h-12 mt-4 sm:mt-10 flex justify-center items-center mx-auto md:mx-0 rounded-full text-sm lg:text-base sm:font-semibold">
            <span className="text-xs font-semibold sm:text-base sm:font-normal">
                Please note, this item is limited to one per customer
            </span>
        </div>
    </div>

  )
}
