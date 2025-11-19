import Button from "../../ui/button.jsx";
import RoundInRound from "../../ui/round-in-round.jsx";
import {Fade} from "react-awesome-reveal";
import {useEffect, useState} from "react";
import HeaderMobile from "../header/header-mobile.jsx";
import HeaderDesktop from "../header/header-desktop.jsx";
import MainBlockDesktop from "./main-block-desktop.jsx";
import MainBlockMobile from "./main-block-mobile.jsx";

export default function MainBlock() {
    const [width, setWidth] = useState(window.innerWidth)
    useEffect(() => {

       const handleResize = () => {
           setWidth(window.innerWidth)
       }

       handleResize()

        window.addEventListener("resize", handleResize)

        return () => window.removeEventListener("resize", handleResize)

    },[])

    return (
        <div className='w-full relative mb-[300px]'>
            {
                width <= 1182
                    ?
                    <MainBlockMobile/>
                    :
                    <MainBlockDesktop/>
            }

            <div className='animate-bounce transition-all hover:scale-125 cursor-pointer absolute top-[170%] left-[45%]'>
                <svg width="24" height="15" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23.6164 1.18479L22.8302 0.393174C22.5828 0.145953 22.2536 0.0097564 21.9018 0.0097564C21.5502 0.0097564 21.2207 0.145953 20.9732 0.393174L12.0054 9.36144L3.02715 0.383223C2.78012 0.136001 2.45056 0 2.09894 0C1.74733 0 1.41757 0.136001 1.17035 0.383223L0.384003 1.16996C-0.128001 1.68157 -0.128001 2.51495 0.384003 3.02656L11.0737 13.7546C11.3207 14.0017 11.6499 14.1757 12.0046 14.1757H12.0087C12.3605 14.1757 12.6897 14.0015 12.9367 13.7546L23.6164 3.05563C23.8638 2.80861 23.9996 2.46948 24 2.11787C24 1.76606 23.8638 1.43162 23.6164 1.18479Z" fill="#6B5AF9"/>
                </svg>

            </div>
        </div>
    )
}