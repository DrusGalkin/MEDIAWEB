import MainBlock from "../components/layout/home-components/main-block/main-block.jsx";
import CreateSite from "../components/layout/home-components/create-site/create-site.jsx";
import Fix from "../components/ui/fix.jsx";

export default function Home(){
    return (
        <div className='p-2 w-full h-screen relative max-w-[1350px]'>
            <MainBlock/>
            <Fix/>

            <CreateSite/>
        </div>
    )
}