
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const ShareIcon: React.FC<{ icon: string; color: string; label: string; customBg?: boolean; darkText?: boolean }> = ({ icon, color, label, customBg, darkText }) => (
    <button className="flex flex-col items-center gap-2 min-w-[72px] snap-start group">
        <div 
            className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform ${darkText ? 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-white' : 'text-white'}`}
            style={customBg ? { background: color } : { backgroundColor: color }}
        >
            <span className="material-symbols-outlined text-[28px]">{icon}</span>
        </div>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</span>
    </button>
);

const ShareScreen: React.FC = () => {
    const navigate = useNavigate();
    const { state } = useApp();
    const proposal = state.proposals[0];

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display flex flex-col min-h-screen">
            <div className="relative flex flex-1 w-full flex-col overflow-x-hidden">
                <div className="flex flex-col items-stretch pt-2">
                    <button onClick={() => navigate(-1)} className="flex h-6 w-full items-center justify-center cursor-grab">
                        <div className="h-1.5 w-12 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                    </button>
                </div>
                <div className="px-5 pt-4 pb-2 text-center">
                    <h2 className="tracking-tight text-2xl font-bold">Exportar y Compartir</h2>
                </div>
                <div className="p-5">
                    <div className="flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-surface-light dark:bg-surface-dark overflow-hidden border border-slate-200 dark:border-slate-800">
                        <div 
                            className="w-full aspect-video bg-cover bg-center" 
                            style={{backgroundImage: `url('${proposal?.imageUrl || "https://picsum.photos/400/225"}')`}}
                        ></div>
                        <div className="flex flex-col gap-1 p-4">
                            <div className="flex justify-between items-start">
                                <p className="text-lg font-bold">Sala de estar {state.selectedStyle}</p>
                                <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20">V1</span>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Generado hace un momento • Alta resolución</p>
                        </div>
                    </div>
                </div>
                
                <div className="px-5 pb-6">
                    <button className="flex w-full items-center justify-center rounded-lg h-14 bg-primary text-white gap-3 px-6 hover:bg-blue-600 transition-colors">
                        <span className="material-symbols-outlined">download</span>
                        <span className="text-base font-bold tracking-wide">Guardar en Fotos</span>
                    </button>
                </div>

                <hr className="border-slate-200 dark:border-slate-800 mx-5 mb-6 opacity-50"/>

                <div className="flex flex-col gap-4 px-5 pb-6">
                    <h3 className="text-base font-bold">Compartir directamente</h3>
                    <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
                        <ShareIcon icon="push_pin" color="#E60023" label="Pinterest" />
                        <ShareIcon 
                            icon="photo_camera" 
                            color="linear-gradient(45deg, #FFDC80, #FD1D1D, #833AB4)" 
                            label="Instagram" 
                            customBg 
                        />
                        <ShareIcon icon="chat_bubble" color="#34C759" label="Mensaje" />
                        <ShareIcon icon="mail" color="#cbd5e1" label="Correo" darkText />
                    </div>
                </div>

                <div className="px-5 pb-6">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-base font-bold">Enlace público</h3>
                        <span className="text-xs text-primary font-medium cursor-pointer hover:underline">Ajustes</span>
                    </div>
                    <div className="flex items-center p-1.5 rounded-lg bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700">
                        <div className="flex-1 px-3 py-2 overflow-hidden">
                            <p className="truncate text-sm text-slate-500 dark:text-slate-400 font-mono">https://app.ai/diseno/p/8x92m...</p>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-bold text-slate-900 dark:text-white transition-colors">
                            <span className="material-symbols-outlined text-[18px]">content_copy</span>
                            <span>Copiar</span>
                        </button>
                    </div>
                </div>

                <div className="px-5 pb-8">
                    <div className="flex items-center justify-between py-3 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-slate-400">water_drop</span>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold">Incluir marca de agua</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">Agregar logo en la esquina</span>
                            </div>
                        </div>
                        <div className="w-11 h-6 bg-primary rounded-full relative">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                    </div>
                </div>

                <div className="p-6 text-center mt-auto">
                    <p className="text-xs text-slate-400 dark:text-slate-600">Generado con Concepto Central IA</p>
                </div>
            </div>
        </div>
    );
};

export default ShareScreen;
