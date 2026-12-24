
import { Link } from "react-router-dom";
import Container from "../container/Container";
import { useState } from "react";
import Facebook from "./social-media-icon/Facebook";
import Instagram from "./social-media-icon/Instagram";
import Xmedia from "./social-media-icon/Xmedia";


export default function Footer() {

    const [email, setEmail] = useState("");
    const [isChecked, setIsChecked] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<"error" | "success">("success");

    const shoppingItems = [
        { id: 1, label: "Our Shops (Click here)", path: "/ourshops" },
        { id: 2, label: "Our History" },
        { id: 3, label: "Bookshop Services" },
        { id: 4, label: "Online Book Store Rewards" },
        { id: 5, label: "Library Building Services" },
        { id: 6, label: "Careers at Book Store" },
    ];

    const customerItems = [
        { id: 1, label: "Contact Us", path: "/contactPage" },
        { id: 2, label: "Help" },
        { id: 3, label: "Online Pricing" },
        { id: 4, label: "Delivery & Returns" },
        { id: 5, label: "Click and Collect" },
        { id: 6, label: "Complaints Process" },
    ];

    const legalItems = [
        { id: 1, label: "Terms & Conditions", path: "/termsandconditions" },
        { id: 2, label: "Privacy Notice - How We Use Your Information" },
        { id: 3, label: "Cookie Policy" },
        { id: 4, label: "Manage Cookies" },
        { id: 5, label: "Accessibility" },
        { id: 6, label: "EU General Product Safety Regulation (GPSR)" },
        { id: 7, label: "Book Store Review Policy" },
        { id: 8, label: "Modern Slavery Statement" },
        { id: 9, label: "Gender Pay Gap Report" },
    ];


    const handleSignup = () => {

        if(!email.trim()){
            setMessage("*Please enter your email address!*");
            setMessageType("error");
            return;
        }
        if (!isChecked) {
            setMessage("*You must agree to the Privacy Policy.*");
            setMessageType("error");
            return;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailPattern.test(email)) {
            setMessage("*Please enter a valid email address!*");
            setMessageType("error");
            return;
        }

        setMessage("*We have received your email! Check your inbox for the registration code.*");
        setMessageType("success");
        setEmail("");
        setIsChecked(false);

    };


  return (
    
    <div>
        <Container>
            <div className='flex flex-col items-center text-center text-footertext max-w-[1300px] mx-auto pb-14 bg-footerBack mb-5'>
                <h3 className='text-xl sm:text-2xl mt-10 font-seriThinFont mb-2'>
                    Don't miss out
                </h3>
                <p className='sm:text-lg font-latoText'>
                    Join our email list for the latest news on all things<br /> Online Book Store, from Rare Books & First Editions and the<br /> very latest signed books, to author signings and exciting <br />
                    events
                </p>
                <div className='md:flex md:flex-col lg:flex-row lg:justify-center lg:items-start text-footertext mt-10 space-y-4 lg:space-y-0 lg:space-x-4 mx-3'>

                    <form 
                        className="flex flex-col md:flex-row lg:items-start lg:space-x-4 w-full"
                        onSubmit={(e) => {
                            e.preventDefault(); 
                            handleSignup();
                        }}
                        noValidate 
                    >
                        <div className="flex flex-col items-center md:w-[380px] lg:w-auto px-1 sm:px-2">
                            <input 
                                type="email"
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                }}
                                onFocus={() => setMessage("")}
                                placeholder='Email address...'
                                value={email}
                                className='w-full mx-auto max-w-[380px]  lg:max-w-[400px] p-2 text-lg focus:outline-none border-2 border-footertext bg-black text-white'
                            />
                            <p className={`mt-1 w-full max-w-[380px] lg:w-[400px] break-words min-h-12 mx-auto ${messageType === "error" ? "text-red-600" : "text-green-600"}`}>
                                {message}
                            </p>
                        </div>
                        <div className="mx-1 mt-5 md:mt-0">
                            <label htmlFor="check" 
                                className='flex items-center lg:ml-4 relative cursor-pointer'>
                                <input type="checkbox"
                                    aria-label="Agree to Privacy Policy"
                                    id='check'
                                    checked={isChecked}
                                    onChange={() => setIsChecked(!isChecked)}
                                    className='peer appearance-none bg-black border-2 border-footertext w-6 h-6 mr-3 shrink-0' 
                                />
                                <svg
                                    className="
                                    absolute 
                                    w-5 h-5 
                                    pointer-events-none
                                    opacity-0
                                    peer-checked:opacity-100
                                    top-0
                                    left-0.5
                                    bottom-0
                                    m-auto
                                    text-text-green-600
                                    bg-shopTitle"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M5 13l4 4L19 7" />
                                </svg>

                                <div className="text-left font-latoText text-footertext text-sm">
                                    By subscribing to emails you agree to our&nbsp; 
                                    <Link to="/privacy-policy" 
                                        className="underline "
                                    >
                                        Privacy Policy.
                                    </Link><br />
                                    You can opt out at any time.
                                </div>
                            </label>
                        </div>
                        <button  
                            type="submit" 
                            className="w-24 h-10 mt-5 md:mt-0 md:w-32 md:h-12 bg-footerSignUp text-black text-lg lg:text-xl font-seriThinFont mx-auto">
                                SIGN UP
                        </button>  
                    </form>
                </div>
            </div>
            <div className="max-w-[1350px] h-full md:h-[520px] lg:h-[430px] md:grid md:grid-cols-12 bg-backColor px-8 pt-6 mx-auto flex flex-col transition-all duration-300 ease-in-out">
                <div className="col-start-1 col-span-3">
                    <h2 className="text-lg sm:text-xl font-semibold font-seriThinFont text-checkBoxText mb-4">
                        Shopping With Us
                    </h2>
                    <ul className="text-sm sm:text-base sm:font-normal text-black space-y-2.5"
                        role="list"
                    >
                        {shoppingItems.map((item) => (
                            <li key={item.id}>
                                {item.path ? (
                                    <Link to={item.path}
                                        className="text-blue-800 font-medium">
                                            {item.label}
                                    </Link>
                                ) : (
                                    item.label
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="mt-8 md:mt-0 text-black sm:font-normal col-start-4 col-span-3">
                    <h2 className="text-lg sm:text-xl font-semibold font-seriThinFont text-checkBoxText mb-4">
                        Customer Services
                    </h2>
                    <ul className="text-sm sm:text-base space-y-2.5"
                        role="list"
                    >
                        {customerItems.map((item) => (
                            <li key={item.id}>
                                {item.path ? (
                                    <Link to={item.path}
                                        className="text-blue-800 font-medium"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    item.label
                                )}
                            </li>
                        ))}

                    </ul>
                </div>
                <div className="mt-8 md:mt-0 text-black sm:font-normal col-start-7 col-span-3">
                    <h2 className="text-lg sm:text-xl font-semibold font-seriThinFont text-checkBoxText mb-4">
                        Legal
                    </h2>
                    <ul className="text-sm sm:text-base space-y-2.5"
                        role="list"
                    >
                        {legalItems.map((item) => (
                            <li key={item.id}>
                                {item.path ? (
                                    <Link to={item.path}
                                        className="text-blue-800 font-medium"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    item.label
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="relative flex flex-col items-end justify-end col-start-10 col-span-3 pb-5">
                    <div className="absolute bottom-0 left-0 sm:left-auto sm:bottom-16 sm:right-0 pb-5 sm:pb-1">
                        <img 
                            src="/logo/logo-1.jpg"  
                            alt="Online Book Store logo" 
                            className="w-10 h-10 rounded-full"
                        />
                    </div>
                    <div className="flex gap-4 mt-5 sm:mt-0">
                        <Facebook />
                        <Instagram />
                        <Xmedia />
                    </div>
                </div>
            </div>
            <div className="max-w-[1350px] mx-auto bg-backColor text-center pb-0.5">
                <p className="text-sm sm:text-sm font-semibold text-white">&copy;2025 Mehdi Sh,{" "}
                    <a href="mailto:mehdi.sh20@yahoo.com?subject=Bookstore%20App%20Enquiry" 
                    className="underline transition-colors duration-300 hover:text-[#d9f1fc] active:text-[#7dfdfd]"> mehdi.sh20@yahoo.com
                    </a>
                    <span className="block sm:inline"><span className="hidden sm:inline">{" "} - </span>All Rights Reserved</span>
                </p>
            </div>  
        </Container>
    </div>

  )
}
