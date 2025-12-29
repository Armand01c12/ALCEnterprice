
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../App';

// Fixed type error: explicitly typed props and made 'active' optional to handle missing property errors
const DetailThumb = ({ img, v, active }: { img: string; v: string; active?: boolean }) => (
    <button className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden group snap-start transition-opacity ${active ? 'border-2 border-primary ring-2 ring-primary/20' : 'border border-white/10 opacity-60 hover:opacity-100'}`}>
        <div className="absolute inset-0 bg-center bg-cover" style={{backgroundImage: `url('${img}')`}}></div>
        <div className={`absolute bottom-0 w-full backdrop-blur-sm py-1 text-center ${active ? 'bg-primary/90' : 'bg-black/60'}`}>
            <span className="text-[9px] font-bold text-white block uppercase">{v}</span>
        </div>
    </button>
);

const DetailsScreen: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { state } = useApp();
    const [isComparing, setIsComparing] = useState(false);

    const proposal = state.proposals.find(p => p.id === id) || state.proposals[0];

    if (!proposal) return <div className="p-8 text-center">Propuesta no encontrada.</div>;

    return (
        <div className="bg-background-light dark:bg-background-dark font-display antialiased overflow-hidden h-screen w-full flex flex-col relative text-slate-900 dark:text-white">
            <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 pt-6 bg-gradient-to-b from-black/60 to-transparent">
                <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors">
                    <span className="material-symbols-outlined">arrow_back_ios_new</span>
                </button>
                <h2 className="text-white text-base font-bold tracking-tight drop-shadow-md">Propuesta 2 de 4</h2>
                <button className="flex items-center justify-center w-10 h-10 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors">
                    <span className="material-symbols-outlined">favorite</span>
                </button>
            </header>

            <main className="flex-grow relative w-full h-full bg-background-dark">
                <div 
                    className="w-full h-full bg-center bg-cover bg-no-repeat transition-transform duration-300 ease-out cursor-pointer"
                    style={{ backgroundImage: `url('${isComparing && state.originalImage ? state.originalImage : proposal.imageUrl}')` }}
                    onMouseDown={() => setIsComparing(true)}
                    onMouseUp={() => setIsComparing(false)}
                    onTouchStart={() => setIsComparing(true)}
                    onTouchEnd={() => setIsComparing(false)}
                ></div>

                <div className="absolute top-24 left-0 right-0 z-20 flex justify-center pointer-events-none">
                    <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg flex items-center gap-2">
                        <span className="material-symbols-outlined text-white/80 text-sm">touch_app</span>
                        <span className="text-white text-xs font-medium tracking-wide">Mantén presionado para comparar</span>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-background-dark via-background-dark/90 to-transparent pt-20 pb-8 px-5 rounded-t-3xl">
                    <div className="flex flex-col gap-2 mb-6">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">Sala de estar {state.selectedStyle}</h1>
                            <div className="flex gap-2">
                                <span className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold uppercase tracking-wider text-white border border-white/10">V2</span>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm font-light truncate">Acabados en madera clara, paleta neutra y luz natural.</p>
                    </div>

                    <div className="grid grid-cols-4 gap-3 mb-8">
                        <button onClick={() => navigate('/share')} className="col-span-3 flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white h-12 rounded-xl font-bold shadow-lg shadow-blue-900/20 active:scale-95 transition-all">
                            <span className="material-symbols-outlined text-[20px]">download</span>
                            <span>Guardar en Fotos</span>
                        </button>
                        <button onClick={() => navigate('/share')} className="col-span-1 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white h-12 rounded-xl border border-white/10 active:scale-95 transition-all">
                            <span className="material-symbols-outlined">ios_share</span>
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-end px-1">
                            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Variaciones</span>
                            <button className="text-primary text-xs font-bold flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px]">autorenew</span> Regenerar
                            </button>
                        </div>
                        <div className="flex overflow-x-auto no-scrollbar gap-3 pb-2 snap-x">
                            <DetailThumb img={proposal.imageUrl} v="V1" />
                            <DetailThumb active img={proposal.imageUrl} v="V2" />
                            <DetailThumb img={proposal.imageUrl} v="V3" />
                            <DetailThumb img={proposal.imageUrl} v="V4" />
                            <button className="relative flex-shrink-0 w-20 h-20 rounded-lg bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-1 snap-start text-white/40 hover:text-white hover:bg-white/10 transition-colors">
                                <span className="material-symbols-outlined text-2xl">add</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DetailsScreen;
