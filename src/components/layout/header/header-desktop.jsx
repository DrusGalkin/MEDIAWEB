import {useState} from "react";
import {Nav} from "../../../store/nav.jsx";
import Button from "../../ui/button.jsx";

export default function HeaderDesktop(){
    const [hoveredSvg, setHoveredSvg] = useState(null);

    return (
        <div className='text-[#2A2367] bg-white items-center flex justify-between w-full p-10'>
            <h1 className='montserrat font-bold text-[#2A2367] text-[36px]'>
                MEDIAWEB
            </h1>

            <nav className='flex text-[15px] gap-4'>
                {
                    Nav.map((item, index) => (
                        <p
                            className='font-bold transition-all hover:text-[#2A2367] cursor-pointer hover:scale-125'
                            key={index}
                        >
                            {item.title}
                        </p>
                    ))
                }
            </nav>
            <div className='flex gap-5'>
                <div className='flex flex-col'>
                    <div className='flex justify-center items-center gap-4'>
                        <div className='flex gap-4'>
                            <svg
                                className={`transition-all duration-300 cursor-pointer ${
                                    hoveredSvg === 'telegram' ? 'fill-blue-600 scale-110' : 'fill-[#707070] hover:fill-red-600'
                                }`}
                                width="24"
                                height="24"
                                viewBox="0 0 18 18"
                                onMouseEnter={() => setHoveredSvg('telegram')}
                                onMouseLeave={() => setHoveredSvg(null)}
                            >
                                <g clipPath="url(#clip0_184_19)">
                                    <path d="M9 18C13.9706 18 18 13.9706 18 9C18 4.02944 13.9706 0 9 0C4.02944 0 0 4.02944 0 9C0 13.9706 4.02944 18 9 18Z" />
                                    <path d="M4.1182 8.805L12.7957 5.45925C13.1985 5.31375 13.5502 5.5575 13.4197 6.1665L13.4205 6.16575L11.943 13.1265C11.8335 13.62 11.5402 13.74 11.13 13.5075L8.87995 11.8493L7.7947 12.8948C7.6747 13.0148 7.57345 13.116 7.34095 13.116L7.5007 10.8263L11.6707 7.059C11.8522 6.89925 11.6302 6.80925 11.391 6.96825L6.2377 10.2128L4.0162 9.51975C3.53395 9.36675 3.52345 9.0375 4.1182 8.805Z" fill="white"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_184_19">
                                        <rect width="18" height="18" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>

                            <svg
                                className={`transition-all duration-300 cursor-pointer ${
                                    hoveredSvg === 'whatsapp' ? 'fill-green-500 scale-110' : 'fill-[#707070] hover:fill-green-500'
                                }`}
                                width="24"
                                height="24"
                                viewBox="0 0 18 18"
                                onMouseEnter={() => setHoveredSvg('whatsapp')}
                                onMouseLeave={() => setHoveredSvg(null)}
                            >
                                <g clipPath="url(#clip0_184_22)">
                                    <path d="M9.00225 0H8.99775C4.03538 0 0 4.0365 0 9C0 10.9688 0.6345 12.7935 1.71337 14.2751L0.59175 17.6186L4.05113 16.5128C5.47425 17.4555 7.17188 18 9.00225 18C13.9646 18 18 13.9624 18 9C18 4.03763 13.9646 0 9.00225 0Z" />
                                    <path d="M14.2391 12.7091C14.022 13.3222 13.1602 13.8307 12.4729 13.9792C12.0026 14.0794 11.3884 14.1592 9.32062 13.302C6.67575 12.2062 4.9725 9.51861 4.83975 9.34424C4.71262 9.16986 3.771 7.92111 3.771 6.62961C3.771 5.33811 4.42687 4.70924 4.69125 4.43924C4.90837 4.21761 5.26725 4.11636 5.6115 4.11636C5.72287 4.11636 5.823 4.12199 5.913 4.12649C6.17737 4.13774 6.31012 4.15349 6.4845 4.57086C6.70162 5.09399 7.23037 6.38549 7.29337 6.51824C7.3575 6.65099 7.42162 6.83099 7.33162 7.00536C7.24725 7.18536 7.173 7.26524 7.04025 7.41824C6.9075 7.57124 6.7815 7.68824 6.64875 7.85249C6.52725 7.99536 6.39 8.14836 6.543 8.41274C6.696 8.67149 7.22475 9.53436 8.00325 10.2274C9.00787 11.1217 9.82237 11.4075 10.1137 11.529C10.3309 11.619 10.5896 11.5976 10.7482 11.4289C10.9496 11.2117 11.1982 10.8517 11.4514 10.4974C11.6314 10.2431 11.8586 10.2116 12.0971 10.3016C12.3401 10.386 13.626 11.0216 13.8904 11.1532C14.1547 11.286 14.3291 11.349 14.3932 11.4604C14.4562 11.5717 14.4562 12.0949 14.2391 12.7091Z" fill="#FAFAFA"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_184_22">
                                        <rect width="18" height="18" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>

                        </div>

                        <div>
                            <h1 className='montserrat font-bold text-[#2A2367] text-[36px]'>
                                +7 (909) 333 19 04
                            </h1>
                        </div>

                    </div>
                    <p className='text-end font-medium'>Ежедневно с 10:00 до 18:00</p>
                </div>

                <div className=' max-w-[200px]'>
                    <Button text={"Оставить заявку"}/>
                </div>
            </div>


        </div>
    )
}