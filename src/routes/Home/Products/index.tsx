import ProductsNav from "../../../components/ProductsNav";
import {Outlet} from "react-router-dom";

export default function Products() {
    return (
        <>
            <main>
                <section>
                    <div className="container">
                        <div className=" mb30 mt30">
                            <ProductsNav/>
                        </div>
                    </div>
                </section>
            </main>
            <Outlet/>
        </>

    );
}
