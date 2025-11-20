import middleImg from './../../assets/middle-img.png'
import {Fade} from "react-awesome-reveal";

export default function RoundInRound() {
    return (
        <div className='relative overflow-hidden '>
            <div className='animate-pulse flex justify-center items-center '>
                <div className='
                w-[900px] h-[900px] border-gray-400 rounded-full
                flex justify-center items-center border
                animate-[fadeIn_0.6s_ease-out_forwards]
            '>
                    <div className='
                    w-[700px] h-[700px] border-gray-300 rounded-full
                    flex justify-center items-center border
                    animate-[fadeIn_0.6s_ease-out_0.3s_forwards]
                    opacity-0
                '>
                        <div className='
                        w-[500px] h-[500px] border-gray-200 rounded-full
                        flex justify-center items-center border
                        animate-[fadeIn_0.6s_ease-out_0.6s_forwards]
                        opacity-0
                    '>
                            <div className=' animate-[fadeIn_0.6s_ease-out_0.9s_forwards] opacity-0'>



                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div >

                <img className='absolute top-1/6' src={middleImg} alt=""/>
            </div>
        </div>

    )
}