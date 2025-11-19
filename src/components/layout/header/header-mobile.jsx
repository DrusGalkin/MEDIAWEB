import {useState} from "react";
import MobileNav from "../modals/nav-mobbile.jsx";

export default function HeaderMobile() {
    const [modal, setModal] = useState(false);

    return (
        <div className='flex w-full relative justify-between items-center p-5'>
            <svg onClick={() => setModal(!modal)} className='transition hover:scale-125' width="41" height="20"
                 viewBox="0 0 41 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="41" height="4" rx="1" fill="#6B5AF9"/>
                <rect y="8" width="27" height="4" rx="1" fill="#6B5AF9"/>
                <rect y="16" width="15" height="4" rx="1" fill="#6B5AF9"/>
            </svg>

            <h1 className='montserrat font-bold text-[#2A2367] text-[36px]'>
                MEDIAWEB
            </h1>


            <svg className='transition hover:scale-125' width="62" height="39" viewBox="0 0 62 39" fill="none"
                 xmlns="http://www.w3.org/2000/svg">
                <rect width="62" height="38.75" rx="5" fill="#6B5AF9"/>
                <g clip-path="url(#clip0_439_581)">
                    <path
                        d="M40.7881 24.3808L37.9941 21.5868C36.9963 20.589 35.2999 20.9881 34.9008 22.2853C34.6014 23.1834 33.6036 23.6823 32.7055 23.4827C30.7099 22.9838 28.0157 20.3894 27.5167 18.2939C27.2174 17.3958 27.8161 16.398 28.7142 16.0987C30.0114 15.6995 30.4105 14.0032 29.4127 13.0053L26.6187 10.2114C25.8204 9.51288 24.623 9.51288 23.9245 10.2114L22.0286 12.1073C20.1327 14.103 22.2282 19.3915 26.918 24.0814C31.6079 28.7713 36.8965 30.9666 38.8922 28.9709L40.7881 27.075C41.4866 26.2767 41.4866 25.0793 40.7881 24.3808Z"
                        fill="white"/>
                </g>
                <defs>
                    <clipPath id="clip0_439_581">
                        <rect width="20.0208" height="20.0208" fill="white" transform="translate(21.3125 9.6875)"/>
                    </clipPath>
                </defs>
            </svg>

            {
                modal && (
                    <div className='absolute top-0 left-0 flex items-center justify-center'>
                        <MobileNav setModal={setModal} />
                    </div>
                )
            }

        </div>
    )
}