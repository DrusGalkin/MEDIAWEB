import {Route, Routes} from "react-router-dom";
import Header from "./components/layout/header/header.jsx";
import Footer from "./components/layout/footer.jsx";
import Home from "./pages/home.jsx";

function App() {

  return (
    <div className="flex flex-col items-center justify-center ">
        <div className='flex-col flex w-full max-w-[1440px] items-center justify-center'>
            <Header/>
            <Routes>
                <Route path="/" element={<Home/>} />
            </Routes>

            <Footer/>
        </div>
    </div>
  )
}

export default App
