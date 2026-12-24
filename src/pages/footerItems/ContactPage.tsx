
import Container from "../../components/container/Container"
import Footer from "../../components/footer/Footer"

export default function ContactPage() {

  return (

    <div className="w-full flex flex-col min-h-screen bg-black">
        <Container className="flex-grow pb-16 sm:pb-32">
            <div className="flex justify-center items-center w-full max-w-6xl mx-auto h-28 md:h-32 bg-backToHome mt-44 md:mt-36">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-seriThinFont font-thin text-white ">Contact Us</h1>
            </div>
            <div className="max-w-6xl px-4 sm:px-6 md:px-8 xl:px-10 pt-10 mx-auto">
                <p className="text-xl sm:text-2xl font-seriThinFont text-white">
                    Contact Our Customer Support Team
                </p>
                <hr className="border-gray-700 my-7"/>
                <h3 className="text-lg sm:text-xl text-white font-seriThinFont">
                    <strong>Email</strong>
                </h3>
                <p className="font-latoText sm:text-lg text-white pt-2">
                    Plea amet consecte&nbsp;
                    <a href="mailto:support-fake-team@fake123.lorem.com" target="_blank"
                    rel="noopener noreferrer" 
                    className="text-contactLink underline">
                        support-wrong-team@fake123.Lorem.com&nbsp;
                    </a>
                        cupiditate reprehenderit ex!&nbsp; 
                    <a href="/childrens" 
                        target="_blank"
                        rel="noopener noreferrer" 
                        className="underline">
                            Dolor,&nbsp;
                    </a>
                    <a href={`/#${'home'}`}
                        target="_blank" 
                        className="underline">
                            our shops
                    </a>, ipsam commodi assumenda ipsa quod enim. Exct <a href="/help/rewards-faq" 
                        target="_blank"
                        rel="noopener noreferrer" 
                        className="underline">Online Shop Store fake Rewards
                    </a> account.
                </p>

                <h3 className="text-lg sm:text-xl text-white font-seriThinFont pt-7">
                    <strong>Phone</strong>
                </h3>
                <p className="sm:text-lg text-white pt-2">You can call us on <a href="tel:012300000000" 
                    className="underline hover:text-contactLink transition">012000000000</a>
                </p>
                <h3 className="text-lg sm:text-xl text-white font-seriThinFont pt-7 pb-2">
                    <strong>Write</strong>
                </h3>
                <p className="inline sm:text-lg hover:underline text-white">Online Shop Store<br/>Lorem ipsum site,<br/>Planet<br/>officia minus</p>
                <hr className="border-gray-700 m-7 pb-7"/>
                <h2 className="text-xl sm:text-2xl font-seriThinFont text-white">
                    Rare Books & First Editions
                </h2>
                <p className="sm:text-lg pt-3 text-white">
                    For enquiries regarding our <a href="https://www.fake123site.loremipsumex.com/rare-books-and-first-editions" 
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="underline">Rare Books & First Editions</a> department, please email secondhand@fack123.Lorem. magni ipsa quos error quas cum cumque veritatis officia possimus iste numquam?
                </p>
            </div>
        </Container>
        <Footer />
    </div>

  )
}
