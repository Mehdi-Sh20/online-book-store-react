

export default function ChildProductDescription() {

  return (
    <>
        <div className="w-3/4 lg:w-3/5 h-12 flex justify-center items-center bg-hoverBack rounded-full mx-auto mb-4 sm:mb-10">
            <p className="font-semibold text-xl lg:text-3xl text-texts ">Description</p>
        </div>
        <div className="w-full mb-20 bg-green-50 p-5 sm:p-11 pb-20">
            <div className="flex items-center pb-3">
                <img
                    src="/logo/logo-b.png"
                    alt="Bookshop"
                    className="text-xl w-10 h-10 sm:w-12 sm:h-12 rounded-full"
                />
                <p className="font-semibold text-xl sm:text-2xl ml-2">New book</p>
            </div>
            <div className="flex flex-col lg:grid lg:grid-cols-12 gap-4 sm:gap-7 lg:gap-0 pb-5">
                <div className="lg:col-span-6 sm:px-3 lg:ml-12 text-sm sm:text-base text-textp sm:pr-7 lg:pr-16 sm:text-justify sm:leading-7 text-start">
                    <p>BIC Categories: General fiction (Children's / Teenage),
                    Adventure stories(Children's / Teenage), Fantasy & magical
                    realism(Children's / Teenage), Family & home stories
                    (Children's/Teenage), Animal stories pets (Children's / Teenage), Sporting stories(Children's / Teenage), Science & technology:
                    general interest (Children's / Teenage), Mysteries the
                    supernatural monsters & mythological beings
                    (Children’s / Teenage), Personal & social issues: siblings
                    (Children's / Teenage)
                    </p>
                    <p className="font-semibold text-texts mt-4 sm:mt-7">Don't miss out</p>
                    <p>
                    Join our email list for the latest news on all things Online Book Store,
                    from Rare Books & First Editions and the very latest signed
                    books, to author signings and exciting events
                    </p>
                </div>
                <div className="lg:col-span-6 sm:px-3 lg:ml-12 text-sm sm:text-base text-textp sm:pr-7 lg:pr-16 text-justify sm:leading-7">
                    <p>
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Aliquam sed, dolore architecto quos vero enim expedita facilis
                    molestiae, quibusdam pariatur eveniet? Perspiciatis cumque
                    numquam facere? Fugiat maxime nesciunt corporis nisi! Lorem
                    ipsum dolor sit amet consectetur adipisicing elit. Voluptates
                    debitis suscipit aspernatur atque omnis!
                    </p>
                    <br />
                    <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vitae
                    accusantium at iste asperiores. Quos provident iste earum cum!
                    Accusantium cupiditate amet porro maiores asperiores iusto,
                    minus impedit veniam ad quia? Sequi soluta dolor fugiat animi
                    nisi unde vel numquam illum dolore alias incidunt, architecto
                    quisquam ipsum!
                    </p>
                </div>
            </div>
        </div>
    </>

  )
}
