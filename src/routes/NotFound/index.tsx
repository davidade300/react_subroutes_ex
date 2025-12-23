import Header from "../../components/Header";
import Card from "../../components/Card";

export default function NotFound() {

    return (
        <>
            <Header/>
            <main>
                <section>
                    <div className="container">
                        <div className=" mb30 mt30">
                            <Card title="Nao Encontrado!"/>
                        </div>

                    </div>
                </section>
            </main>
        </>
    )
}