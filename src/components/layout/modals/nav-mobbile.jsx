import { Nav } from "../../../store/nav.jsx";

export default function MobileNav({ setModal }) {

    const handleNavClick = (item) => {
        setModal(false);
    };

    return (
        <div className='fixed inset-0 bg-slate-900 bg-opacity-80 z-50'>
            <div className='w-full h-full bg-white flex flex-col'>

                <div className='p-6 bg-[#6B5AF9] flex justify-between items-center shadow-lg'>
                    <h2 className='text-white text-2xl font-bold'>Меню</h2>
                    <button
                        onClick={() => setModal(false)}
                        className='
                            w-10 h-10
                            bg-white bg-opacity-20
                            rounded-full
                            text-black
                            flex items-center justify-center
                            transition-all duration-200
                            hover:bg-opacity-30
                            hover:scale-110
                        '
                    >
                        ✕
                    </button>
                </div>

                <div className='flex-1 p-6'>
                    <div className='space-y-3'>
                        {Nav.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => handleNavClick(item)}
                                className='
                                    w-full py-4 px-6
                                    bg-blue-50
                                    rounded-xl
                                    border border-blue-200
                                    text-blue-900 text-lg font-semibold
                                    transition-all duration-200
                                    hover:bg-blue-100
                                    hover:border-blue-300
                                    hover:shadow-md
                                    hover:translate-x-2
                                    active:bg-blue-200
                                    flex items-center
                                '
                            >
                                <div className='w-2 h-8 bg-blue-500 rounded-full mr-4'></div>
                                {item.title}
                            </button>
                        ))}
                    </div>

                    <div className='mt-8 p-4 rounded-xl '>
                        <p className='text-blue-800 text-sm text-center'>
                            Выберите раздел для перехода
                        </p>
                    </div>
                </div>

                <div className='p-6 bg-slate-50 border-t border-slate-200'>
                    <div className='text-center space-y-2'>
                        <p className='text-slate-600 text-sm'>Нужна помощь?</p>
                        <button className='
                            py-3 px-6
                            bg-[#6B5AF9]
                            rounded-xl
                            text-white font-semibold
                            transition-all duration-200
                            hover:bg-blue-700
                            hover:shadow-lg
                            w-full
                        '>
                            Связаться с нами
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}