import Button from "../../../ui/button.jsx";
import RoundInRound from "../../../ui/round-in-round.jsx";
import {Fade} from "react-awesome-reveal";

export default function MainBlockDesktop() {
    return (
        <div className='w-full montserrat items-center relative  h-auto   flex justify-between text-[#2A2367]'>

            <Fade>
                <div className='flex flex-col top-1/5 absolute w-full max-w-[900px]'>
                    <h1 className='montserrat  font-bold text-[30px]'>
                        Разработка ваших идей <br/> <span className='text-[#6B5AF9]'>в гломабольной сети</span>
                    </h1>


                    <p className='w-full mb-[40px] mt-[30px]'>
                        Разработаем интернет-магазин за 30 дней с уникальным дизайном и <br/>
                        продуманной структурой <span className='text-[#6B5AF9] font-bold'>который выделит вас на фоне конкурентов</span>
                    </p>


                    <div className='w-full mb-[20px] max-w-[250px]'>
                        <Button text={"Узнать стоимость"}/>
                    </div>



                    <p className='text-[13px]'>
                    <span className='text-[#6B5AF9] font-bold'>Оставьте заявку и получите бесплатную консультацию от <br/>
                    специалиста, полный расчет стоимости разработки и бонус: <br/></span>
                        «15 сервисов, которые покажут стратегию продвижения <br/>
                        конкурентов, всё об их выдаче в поиске и не только» <br/>
                    </p>
                </div>
            </Fade>


            <div className=' h-[400px]  relative right-0 z-[-20] -top-[200px]'>
                <RoundInRound/>
            </div>

        </div>
    )
}