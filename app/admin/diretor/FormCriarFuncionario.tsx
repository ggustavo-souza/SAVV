'use client'

import { criarFuncionarioAction } from "@/app/actions/crudFuncionario";
import { useActionState, useEffect } from "react";

import { IoClose } from "react-icons/io5";

interface FormCriarFuncionarioProps {
    onClose?: () => void;
    onSuccess?: () => void;
}

export default function FormCriarFuncionario({ onClose, onSuccess }: FormCriarFuncionarioProps) {
    const [state, formAction, estaPendente] = useActionState(criarFuncionarioAction, null);

    useEffect(() => {
        if (state?.success && onSuccess) {
            onSuccess()
        }
    }, [state, onSuccess])

    return (
        <main className="flex items-center justify-center flex-col w-full">
            <div className="shadow-lg w-[92vw] max-w-lg bg-primaria flex flex-col p-6 sm:p-10 rounded-md relative max-h-[90vh] overflow-y-auto">
                {onClose && (
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 cursor-pointer transition-colors"
                        aria-label="Fechar"
                    >
                        <IoClose size={24} />
                    </button>
                )}
                <div className="text-center flex flex-col gap-1.5 sm:gap-2 pt-2 sm:pt-0">
                    <p className="text-xs sm:text-sm text-secundaria font-semibold tracking-wider">CADASTRO DE FUNCIONÁRIO</p>
                    <h2 className="text-xl sm:text-2xl font-semibold">Criar nova conta de funcionário</h2>
                </div>

                <form action={formAction} className="flex flex-col mt-3 sm:mt-4 py-2 sm:py-4 pb-2 sm:pb-6">
                    <section className="flex gap-3 sm:gap-4 flex-col">
                        <div className="flex flex-col gap-1.5 sm:gap-2">
                            <label htmlFor="nome" className="text-gray-400 font-medium text-xs">NOME DO FUNCIONÁRIO</label>
                            <input className="w-full border border-gray-300 p-2.5 sm:p-3 text-sm sm:text-base rounded-xs focus:outline-green-800" type="text" name="nome" placeholder="Eng. Exemplo da Silva" />
                        </div>

                        <div className="flex flex-col gap-1.5 sm:gap-2">
                            <label htmlFor="email" className="text-gray-400 font-medium text-xs">ENDEREÇO DE EMAIL</label>
                            <input className="w-full border border-gray-300 p-2.5 sm:p-3 text-sm sm:text-base rounded-xs focus:outline-green-800" type="text" name="email" placeholder="nome@exemplo.com" />
                        </div>

                        <div className="flex flex-col gap-1.5 sm:gap-2">
                            <label htmlFor="cargo" className="text-gray-400 font-medium text-xs">SELECIONE O CARGO</label>
                            <select name="cargo" className="w-full border border-gray-300 p-2.5 sm:p-3 text-sm sm:text-base rounded-xs focus:outline-green-800" >
                                <option value="gerente">Gerente</option>
                                <option value="fiscal">Fiscal</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-1.5 sm:gap-2">
                            <label htmlFor="senha" className="text-gray-400 font-medium text-xs">SENHA</label>
                            <input className="w-full border border-gray-300 p-2.5 sm:p-3 text-sm sm:text-base rounded-xs focus:outline-green-800" type="password" name="senha" placeholder="*********" />
                        </div>
                    </section>

                    {state?.error && <p className="text-red-500 text-sm mt-3">{state.error}</p>}
                    {state?.success && <p className="text-green-500 text-sm mt-3">Cadastro realizado com sucesso!</p>}

                    <div className="flex justify-center items-center">
                        <button disabled={estaPendente} className="px-4 py-3 w-full sm:w-3/4 mt-6 rounded-xs cursor-pointer hover:scale-105 transition-transform duration-100 bg-secundaria text-primaria font-semibold text-sm sm:text-base" type="submit">
                            {estaPendente ? 'Cadastrando...' : 'Cadastrar novo funcionário'}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    )
}