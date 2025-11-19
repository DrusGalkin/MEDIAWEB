import {Nav} from "../../../store/nav.jsx";
import {useEffect, useState} from "react";
import HeaderDesktop from "./header-desktop.jsx";
import HeaderMobile from "./header-mobile.jsx";

export default function Header(){
    const [width, setWidth] = useState(0);

    useEffect(() => {

        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        handleResize()

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [])

    return (
        <div className='w-full bg-white z-9999 shadow shadow-white'>
            {
                width <= 1182
                  ?
                    <HeaderMobile/>
                  :
                    <HeaderDesktop/>
            }

        </div>
    )
}