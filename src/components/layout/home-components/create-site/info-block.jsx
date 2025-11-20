export default function InfoBlock({index , title, description}) {
    return (
        <div className='block-shadow montserrat rounded-2xl w-full max-w-[430px] h-auto text-[#2A2367] p-3'>
            <h1 className='font-bold text-shadow text-white text-[64px]'>
                0{index}
            </h1>

            <h3 className='text-[16px] font-bold'>
                {title}
            </h3>

            <div className='w-full max-w-[210px] bg-[#E37575] mt-2 mb-2 h-[1px]'></div>

            <p className='wrap-break-word text-[13px]'>
                {description}
            </p>
        </div>
    )
}