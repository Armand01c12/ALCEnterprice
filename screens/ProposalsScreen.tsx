
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

// Fixed type error: added 'any' type to allow reserved props like 'key' in JSX calls
const ProposalCard = ({ img, tag, option, onClick, selected = false }: any) => (
    <div onClick={onClick} className={`group relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-800 cursor-pointer ring-2 transition-all ${selected ? 'ring-primary' : 'ring-transparent hover:ring-primary'}`}>
        {selected && <div className="absolute inset-0 bg-primary/20 z-10 pointer-events-none"></div>}
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: `url("${img}")`}}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
        <div className="absolute top-3 left-3 z-20">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${selected ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white/20 backdrop-blur-md text-white border border-white/10'}`}>{tag}</span>
        </div>
        {selected && (
            <div className="absolute top-3 right-3 z-20">
                <div className="size-6 rounded-full bg-primary flex items-center justify-center shadow-lg ring-2 ring-white/20">
                    <span className="material-symbols-outlined text-white" style={{fontSize: '16px'}}>check</span>
                </div>
            </div>
        )}
        <div className="absolute bottom-3 left-3 right-3 z-20">
            <div className="flex items-center justify-between">
                <span className={`text-xs font-medium uppercase tracking-wider ${selected ? 'text-white font-bold' : 'text-slate-300'}`}>{option}</span>
                <span className="material-symbols-outlined text-white" style={{fontSize: '20px'}}>arrow_forward</span>
            </div>
        </div>
    </div>
);

const ProposalsScreen: React.FC = () => {
    const navigate = useNavigate();
    const { state } = useApp();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display antialiased overflow-x-hidden text-slate-900 dark:text-white">
            <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200/10 dark:border-white/5">
                <button onClick={() => navigate('/generate')} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back_ios_new</span>
                </button>
                <h1 className="text-lg font-bold flex-1 text-center">Propuestas IA</h1>
                <button onClick={() => navigate('/generate')} className="flex size-10 shrink-0 items-center justify-center rounded-full text-primary">
                    <span className="material-symbols-outlined" style={{fontSize: '24px'}}>autorenew</span>
                </button>
            </header>

            <main className="flex-1 flex flex-col w-full max-w-md mx-auto pb-24">
                <div className="px-5 pt-6 pb-2">
                    <h2 className="text-[28px] font-bold leading-tight tracking-tight mb-2">Aquí están tus nuevos cuartos</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-base">
                        Selecciona un estilo a continuación para ver detalles o personalizar más.
                    </p>
                </div>

                <div className="px-5 py-4">
                    <div className="flex items-center justify-center bg-gray-200 dark:bg-[#1C2632] rounded-full p-1 w-full max-w-[280px] mx-auto relative">
                        <button className="flex-1 rounded-full py-2 text-sm font-bold text-slate-500 dark:text-slate-400">Original</button>
                        <button className="flex-1 bg-primary shadow-lg text-white rounded-full py-2 text-sm font-bold">Propuestas</button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 px-4 mt-2">
                    {state.proposals.map((p, idx) => (
                        <ProposalCard 
                            key={p.id}
                            img={p.imageUrl}
                            tag={p.style}
                            option={p.optionLabel}
                            selected={idx === 2} // Mock selection matching image
                            onClick={() => navigate(`/details/${p.id}`)}
                        />
                    ))}
                </div>

                <div className="px-5 mt-6">
                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 flex gap-3 items-start">
                        <span className="material-symbols-outlined text-primary shrink-0 mt-0.5">auto_awesome</span>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Perspectiva de IA</h3>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                El estilo "{state.selectedStyle}" (Opción C) es el que mejor se adapta a la iluminación de tu foto original.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-light/80 dark:bg-[#101822]/90 backdrop-blur-xl border-t border-gray-200 dark:border-white/5 z-40">
                <div className="flex gap-3 max-w-md mx-auto">
                    <button onClick={() => navigate('/share')} className="flex items-center justify-center size-12 shrink-0 rounded-xl bg-slate-200 dark:bg-[#1C2632] text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-[#25303f] transition-colors">
                        <span className="material-symbols-outlined">ios_share</span>
                    </button>
                    <button onClick={() => navigate(`/details/${state.proposals[0]?.id || ''}`)} className="flex-1 h-12 flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-blue-600 text-white font-bold text-base tracking-wide shadow-lg shadow-primary/25 transition-all active:scale-[0.98]">
                        <span>Seleccionar y Editar</span>
                        <span className="material-symbols-outlined" style={{fontSize: '20px'}}>arrow_forward</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProposalsScreen;
