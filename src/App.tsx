import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import Home from "./routes/Home";
import HomeBody from "./routes/Home/HomeBody";
import Products from "./routes/Home/Products";
import AboutUs from "./routes/Home/AboutUs";
import NotFound from "./routes/NotFound";
import Computers from "./routes/Home/Products/components/Computers";
import Eletronics from "./routes/Home/Products/components/Eletronics";
import Books from "./routes/Home/Products/components/Books";

function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home/>}>
                        <Route index element={<Navigate to={"/home"}/>}/>
                        <Route path="home" element={<HomeBody/>}/>
                        <Route path="products" element={<Products/>}>
                            <Route path="computers" element={<Computers/>}/>
                            <Route path="eletronics" element={<Eletronics/>}/>
                            <Route path="books" element={<Books/>}/>
                        </Route>


                        <Route path="about" element={<AboutUs/>}/>
                    </Route>
                    <Route path={"*"} element={<NotFound/>}></Route>
                </Routes>
            </BrowserRouter>
        </>
    )
        ;
}

export default App;
