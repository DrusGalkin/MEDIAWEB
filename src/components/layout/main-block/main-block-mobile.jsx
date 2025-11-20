import Button from "../../ui/button.jsx";
import RoundInRound from "../../ui/round-in-round.jsx";
import {Fade} from "react-awesome-reveal";

export default function MainBlockMobile() {
    return (
        <div className='w-full montserrat flex-col items-center relative  h-auto   flex  text-[#2A2367]'>

            <div className='flex flex-col top-1/5  w-full max-w-[900px]'>
                <h1 className='montserrat  font-bold text-[30px]'>
                    Разработка идей  <span className='text-[#6B5AF9]'>в гломабольной сети</span>
                </h1>
            </div>
            <br/>
            <br/>
            <br/>
            <br/>

            <div className='absolute top-[-200px] z-[-10]'>
                <RoundInRound/>
            </div>

            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>

            <div className='flex flex-col top-1/5  w-full max-w-[900px]'>
                <p className='w-full'>
                    Разработаем интернет-магазин за 30 дней с уникальным дизайном и
                    продуманной структурой <span className='text-[#6B5AF9] font-bold'>который выделит вас на фоне конкурентов</span>
                </p>
                <br/>

                <div className='w-full max-w-[400px]'>
                    <Button text={"Узнать стоимость"}/>
                </div>
                <br/>
                <p className='text-[13px] w-full'>
                    <span
                        className='text-[#6B5AF9] font-bold'>Оставьте заявку и получите бесплатную консультацию от <br/>
                    специалиста, полный расчет стоимости разработки и бонус: <br/></span>
                    «15 сервисов, которые покажут стратегию продвижения <br/>
                    конкурентов, всё об их выдаче в поиске и не только» <br/>
                </p>
            </div>


        </div>
    )
}