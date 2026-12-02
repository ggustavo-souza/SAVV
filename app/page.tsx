import { checarAutenticacao } from "@/services/AuthCheck";
import { redirect } from "next/navigation";
import { getSolicitacoes } from "../services/getSolicitacoes";
import ContainerMapaHome from "./ContainerMapaHome";
import GuiaFluxo from "../components/GuiaFluxo";

export const dynamic = 'force-dynamic';

export default async function Home() {

    // funcionamento real para pegar solicitacoes de fato presentes no banco e colocá-las como marcadores
    const marcadores = await getSolicitacoes();

    // checagem pra ver se tem token de login e se tiver redirecionar pra página correta
    const auth = await checarAutenticacao();

    if (auth && auth.cargo === 'diretor') {
        redirect('/admin/diretor');
    } else if (auth && auth.cargo === 'gerente') {
        redirect('/admin/gerente');
    } else if (auth && auth.cargo === 'fiscal') {
        redirect('/admin/fiscal')
    }

    return (
        <>
            <div className="relative min-h-[85vh] sm:h-screen w-full flex flex-col items-center justify-center gap-5 sm:gap-6 px-6 sm:px-10 py-16 overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/foto-de-floresta.jpg')] bg-cover shadow-2xl bg-center bg-no-repeat brightness-50 grayscale group-hover:grayscale-0 transition-all duration-1000 z-0" />
                <h1 className="text-3xl sm:text-5xl md:text-6xl text-center font-extrabold text-white z-10 select-none max-w-2xl leading-tight">Solicite Serviços Ambientais</h1>
                <p className="text-base sm:text-lg md:text-xl text-center font-normal text-primaria z-10 select-none max-w-2xl">Uma plataforma para a solicitação de serviços ambientais. Transparência total para o cidadão.</p>
                <button className="bg-primaria z-10 mt-2 sm:mt-4 cursor-pointer text-secundaria font-bold py-3 px-8 sm:px-10 rounded-xs hover:scale-105 hover:brightness-90 transition-transform duration-200 text-sm sm:text-base">Solicitar Serviço</button>
            </div>
            <section className="w-full h-fit bg-primaria grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 py-12 sm:py-16 md:py-20 mx-auto px-6 sm:px-10 lg:px-16">
                <div className="h-fit flex flex-col items-center md:items-start justify-center gap-1 sm:gap-2 w-full">
                    <p className="text-base sm:text-lg lg:text-xl z-10 font-bold text-center md:text-left text-gray-500">Serviços Solicitados</p>
                    <h1 className="text-5xl sm:text-6xl lg:text-8xl mt-1 sm:mt-2 font-extrabold text-center md:text-left text-secundaria">87</h1>
                </div>

                <div className="h-fit flex flex-col items-center md:items-start justify-center gap-1 sm:gap-2 w-full">
                    <p className="text-base sm:text-lg lg:text-xl z-10 font-bold text-center md:text-left text-gray-500">Serviços Concluídos</p>
                    <h1 className="text-5xl sm:text-6xl lg:text-8xl mt-1 sm:mt-2 font-extrabold text-center md:text-left text-secundaria">72</h1>
                </div>

                <div className="h-fit flex flex-col items-center md:items-start justify-center gap-1 sm:gap-2 w-full">
                    <p className="text-base sm:text-lg lg:text-xl z-10 font-bold text-center md:text-left text-gray-500">Usuários Cadastrados</p>
                    <h1 className="text-5xl sm:text-6xl lg:text-8xl mt-1 sm:mt-2 font-extrabold text-center md:text-left text-secundaria">150</h1>
                </div>
            </section>
            <GuiaFluxo />
            <article className="flex flex-col sm:flex-row mx-6 sm:mx-16 my-6 border border-gray-300 rounded-sm">
                <ContainerMapaHome marcadores={marcadores} />
                <aside className="sm:w-1/4 my-6 sm:my-0 self-center">
                    <div className="flex flex-col px-8">
                        <h1 className="border-b border-gray-400 font-semibold mb-6 pb-2">PARÂMETROS DE EXIBIÇÃO</h1>
                        <div className="gap-3 flex-col flex">
                            <div className="flex flex-row justify-between">
                                <p>Poda de Árvores</p>
                                <input type="checkbox" defaultChecked className="w-4 accent-secundaria checkboxSavv"></input>
                            </div>
                            <div className="flex flex-row justify-between">
                                <p>Erradicação</p>
                                <input type="checkbox" defaultChecked className="w-4 accent-secundaria checkboxSavv" />
                            </div>
                            <div className="flex flex-row justify-between">
                                <p>Plantio</p>
                                <input type="checkbox" defaultChecked className="w-4 accent-secundaria checkboxSavv" />
                            </div>
                        </div>
                    </div>
                </aside>
            </article>
        </>
    )
}
