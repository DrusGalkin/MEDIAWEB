export default function Button({text, setState, state}) {
    return (
        <button
            onClick={()=>setState(!state)}
            className='bg-[#6B5AF9] transition hover:bg-[#543ae8] cursor-pointer p-5 text-white font-medium rounded w-full'>
            {text}
        </button>
    )
}