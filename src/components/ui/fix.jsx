import {useEffect, useState} from "react";

export default function Fix() {
    const [width, setWidth] = useState(window.innerWidth)
    useEffect(() => {

        const handleResize = () => {
            setWidth(window.innerWidth)
        }

        handleResize()

        window.addEventListener("resize", handleResize)

        return () => window.removeEventListener("resize", handleResize)

    },[])

    let margin =
        width <= 1182
            ?  'mt-[150px]'
            :  'mt-[300px]'


    return (
        <div className={margin}>

        </div>
    )
}