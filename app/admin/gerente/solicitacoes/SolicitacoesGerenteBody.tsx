'use client'

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SolicitacaoListagem } from '@/services/getSolicitacoes';
import { FaEye, FaCalendarAlt, FaMapPin, FaUser } from 'react-icons/fa';

type StatusFiltro = 'todas' | 'pendente' | 'em_analise' | 'devolvida' | 'concluida';

interface SolicitacoesGerenteBodyProps {
    solicitacoesIniciais: SolicitacaoListagem[];
}

const STATUS_BLOQUEADOS = ['em_analise', 'concluida', 'cancelada'];

const OPCOES_FILTRO: { valor: StatusFiltro; rotulo: string }[] = [
    { valor: 'todas', rotulo: 'TODAS' },
    { valor: 'pendente', rotulo: 'PENDENTES' },
    { valor: 'em_analise', rotulo: 'EM ANDAMENTO' },
    { valor: 'devolvida', rotulo: 'DEVOLVIDAS' },
    { valor: 'concluida', rotulo: 'CONCLUÍDAS' },
];

export default function SolicitacoesGerenteBody({ solicitacoesIniciais }: SolicitacoesGerenteBodyProps) {
    const [filtro, setFiltro] = useState<StatusFiltro>('todas');

    const contagemPorStatus = useMemo(() => {
        const contagens: Record<StatusFiltro, number> = {
            todas: solicitacoesIniciais.length,
            pendente: 0,
            em_analise: 0,
            devolvida: 0,
            concluida: 0,
        };
        for (const sol of solicitacoesIniciais) {
            if (sol.status in contagens) {
                contagens[sol.status as StatusFiltro] += 1;
            }
        }
        return contagens;
    }, [solicitacoesIniciais]);

    const solicitacoesFiltradas = useMemo(() => {
        return solicitacoesIniciais.filter((sol) => {
            const matchesStatus = filtro === 'todas' ? true : sol.status === filtro;
            return matchesStatus;
        });
    }, [solicitacoesIniciais, filtro]);

    const formatarStatus = (status: string) => {
        const mapa: Record<string, { rotulo: string; classe: string }> = {
            pendente: { rotulo: 'PENDENTE', classe: 'bg-warning text-gray-900' },
            em_analise: { rotulo: 'EM ANDAMENTO', classe: 'bg-blue-600 text-white' },
            devolvida: { rotulo: 'DEVOLVIDA', classe: 'bg-orange-600 text-white' },
            concluida: { rotulo: 'CONCLUÍDA', classe: 'bg-secundaria text-white' },
            cancelada: { rotulo: 'CANCELADA', classe: 'bg-error text-white' },
        };
        return mapa[status] ?? { rotulo: status.toUpperCase(), classe: 'bg-gray-500 text-white' };
    };

    const formatarCategoria = (cat: string) => {
        const mapa: Record<string, string> = {
            poda: 'Poda',
            plantio: 'Plantio',
            erradicacao: 'Erradicação',
            rocagem: 'Roçagem',
        };
        return mapa[cat] ?? cat;
    };

    return (
        <>
            <header className="flex flex-col sm:flex-row mx-4 sm:mx-6 md:mx-12 mt-8 sm:mt-12 mb-6 sm:mb-8 pb-6 border-b border-gray-200 justify-between items-start sm:items-end gap-4">
                <div className="flex flex-col gap-1.5">
                    <p className="text-xs sm:text-sm text-secundaria font-semibold tracking-wider uppercase">CENTRAL DE OPERAÇÕES</p>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl text-preta font-bold tracking-tight">Gestão de Solicitações</h1>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                    {solicitacoesFiltradas.length} {solicitacoesFiltradas.length === 1 ? 'solicitação exibida' : 'solicitações exibidas'}
                </p>
            </header>

            <main className="mx-4 sm:mx-6 md:mx-12 pb-16">
                {/* Opções de filtro por status */}
                <nav aria-label="Filtrar solicitações por status" className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pb-5 mb-6 border-b border-gray-200">
                    {OPCOES_FILTRO.map(({ valor, rotulo }) => {
                        const ativo = filtro === valor;
                        const quantidade = contagemPorStatus[valor];
                        return (
                            <button
                                key={valor}
                                type="button"
                                onClick={() => setFiltro(valor)}
                                className={`flex items-center justify-between sm:justify-center gap-2 px-3.5 py-2.5 sm:py-2 rounded-xs text-xs sm:text-sm font-semibold cursor-pointer transition-all duration-150 ${
                                    valor === 'todas' ? 'col-span-2 sm:col-span-1' : ''
                                } ${
                                    ativo
                                        ? 'bg-secundaria text-primaria shadow-xs'
                                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                            >
                                <span>{rotulo}</span>
                                <span
                                    className={`px-1.5 py-0.5 rounded-xs text-[11px] font-bold ${
                                        ativo ? 'bg-white/20 text-primaria' : 'bg-gray-100 text-gray-600'
                                    }`}
                                >
                                    {quantidade}
                                </span>
                            </button>
                        );
                    })}
                </nav>
                {/* Lista de Solicitações */}
                <section>
                    {solicitacoesFiltradas.length === 0 ? (
                        <div className="bg-white p-12 text-center border border-gray-200 rounded-xs">
                            <p className="text-gray-500 text-base">Nenhuma solicitação encontrada com os filtros selecionados.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4">
                            {solicitacoesFiltradas.map((sol) => {
                                const st = formatarStatus(sol.status);
                                const desabilitado = STATUS_BLOQUEADOS.includes(sol.status);
                                return (
                                    <div
                                        key={sol.protocolo}
                                        className="bg-white border border-gray-200 rounded-xs p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 items-start md:items-center justify-between"
                                    >
                                        {/* Imagem miniatura */}
                                        <div className="relative w-full md:w-36 h-28 shrink-0 bg-gray-100 rounded-xs overflow-hidden border border-gray-200">
                                            {sol.imagem ? (
                                                <Image
                                                    src={`/repository/${sol.imagem}`}
                                                    alt={`Solicitação #${sol.protocolo}`}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                                                    Sem foto
                                                </div>
                                            )}
                                        </div>

                                        {/* Informações centrais */}
                                        <div className="flex-1 flex flex-col gap-2 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="font-bold text-gray-700 bg-gray-100 text-xs px-2.5 py-1 rounded-xs">
                                                    #{sol.protocolo}
                                                </span>
                                                <span className={`text-xs px-2.5 py-1 rounded-xs font-semibold ${st.classe}`}>
                                                    {st.rotulo}
                                                </span>
                                                <span className={`text-xs px-2.5 py-1 rounded-xs font-medium border ${sol.categoria === "poda" || sol.categoria === "rocagem"  ? ("border-warning bg-warning/40 text-yellow-800") : sol.categoria === "erradicacao" ? "border-red-200 bg-red-50 text-red-800" : ("border-green-200 bg-green-50 text-secundaria")} `}>
                                                    {formatarCategoria(sol.categoria)}
                                                </span>
                                            </div>

                                            <p className="text-sm text-gray-800 font-medium line-clamp-2">
                                                {sol.observacao}
                                            </p>

                                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mt-1">
                                                <span className="flex items-center gap-1">
                                                    <FaMapPin className="text-secundaria" />
                                                    <span className="truncate max-w-xs">{sol.endereco}</span>
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <FaUser className="text-gray-400" />
                                                    <span>{sol.nomeUsuario}</span>
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <FaCalendarAlt className="text-gray-400" />
                                                    <span>
                                                        {new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' }).format(new Date(sol.data))}
                                                    </span>
                                                </span>
                                                {sol.nomeFiscal && (
                                                    <span className="text-blue-700 font-medium">
                                                        Fiscal: {sol.nomeFiscal}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Botão de direcionamento para visualização específica */}
                                        <div className="w-full md:w-auto shrink-0 flex items-center">
                                            {desabilitado ? (
                                                <button
                                                    type="button"
                                                    disabled
                                                    className="w-full md:w-auto flex items-center justify-center gap-2 bg-gray-300 text-gray-500 font-semibold px-5 py-2.5 rounded-xs cursor-not-allowed text-sm"
                                                    title="Não é possível averiguar solicitações com este status"
                                                >
                                                    <FaEye />
                                                    <span>Averiguar Detalhes</span>
                                                </button>
                                            ) : (
                                                <Link
                                                    href={`/admin/gerente/solicitacoes/${sol.protocolo}`}
                                                    className="w-full md:w-auto flex items-center justify-center gap-2 bg-secundaria text-primaria font-semibold px-5 py-2.5 rounded-xs hover:brightness-125 transition-all cursor-pointer text-sm"
                                                >
                                                    <FaEye />
                                                    <span>Averiguar Detalhes</span>
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}
