import middleImg from './../../assets/middle-img.png'
import {Fade} from "react-awesome-reveal";

export default function RoundInRound() {
    return (
        <div className='relative w-full max-w-[90vw] mx-auto'>
            <div className='animate-pulse flex justify-center items-center'>
                <div className='
                    w-[300px] h-[300px]
                    sm:w-[500px] sm:h-[500px]
                    md:w-[700px] md:h-[700px]
                    lg:w-[900px] lg:h-[900px]
                    border-gray-400 rounded-full
                    flex justify-center items-center border
                    animate-[fadeIn_0.6s_ease-out_forwards]
                    transition-all duration-300
                '>
                    <div className='
                        w-[200px] h-[200px]
                        sm:w-[350px] sm:h-[350px]
                        md:w-[500px] md:h-[500px]
                        lg:w-[700px] lg:h-[700px]
                        border-gray-300 rounded-full
                        flex justify-center items-center border
                        animate-[fadeIn_0.6s_ease-out_0.3s_forwards]
                        opacity-0
                        transition-all duration-300
                    '>
                        <div className='
                            w-[120px] h-[120px]
                            sm:w-[250px] sm:h-[250px]
                            md:w-[350px] md:h-[350px]
                            lg:w-[500px] lg:h-[500px]
                            border-gray-200 rounded-full
                            flex justify-center items-center border
                            animate-[fadeIn_0.6s_ease-out_0.6s_forwards]
                            opacity-0
                            transition-all duration-300
                        '>
                            <div className='animate-[fadeIn_0.6s_ease-out_0.9s_forwards] opacity-0'>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='
                absolute
                top-1/2 left-1/2
                transform -translate-x-1/2 -translate-y-1/2
                w-full
                flex justify-center items-center
            '>
                <img
                    className='w-full h-full object-contain'
                    src={middleImg}
                    alt="center"
                />
            </div>
        </div>
    )
}