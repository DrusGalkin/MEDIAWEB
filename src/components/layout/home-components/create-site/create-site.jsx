import {Fade, Slide} from "react-awesome-reveal";
import InfoBlock from "./info-block.jsx";

export default function CreateSite() {
    const blocks = [
        {
            title: 'Удобный интерфейс',
            description: 'Блоковая подача информации, удобные кнопки, карточки товаров, понятное меню и легкая навигация по многостраничному сайту.'
        },
        {
            title: 'Продающая структура',
            description: 'Делаем анализ вашей целевой аудитории и вашего предложения. Опираясь на анализ прописываем продающую структуру сайта.'
        },
        {
            title: 'Адаптивность',
            description: 'Сайт корректно отображается на различных устройствах, элементы динамически подстраиваются под различные разрешения экрана, что повышает конверсию сайта в покупку.'
        },
        {
            title: 'Уникальный дизайн',
            description: 'Не пользуемся шаблонными решениями. Под каждый проект разрабатывается индивидуальный дизайн который подчеркнет имидж компании'
        },
        {
            title: 'Защита и безопасность',
            description: 'Подключаем HTTPS протокол, защиту от DDOS атак, чтобы данные клиентов были в безопасности.'
        },
        {
            title: 'SEO оптимизация',
            description: 'Сайты соответствуют требованиям поисковой оптимизации, они без труда покоряют топы поисковой выдачи Яндекс и Google.'
        },
    ]

    return (
        <Slide>
            <div className="montserrat text-[#2A2367]">
                <h1 className='text-[35px] mb-6 font-bold'>
                    Мы разрабатываем сайты, <span className='text-[#6B5AF9]'>которые продают</span>
                </h1>

                <Fade cascade duration={1000}>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                        {blocks.map((item, index) => (
                            <InfoBlock
                                index={index+1}
                                title={item.title}
                                description={item.description}
                                key={index}
                            />
                        ))}
                    </div>
                </Fade>
            </div>
        </Slide>
    )
}