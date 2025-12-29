
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { generateInteriorDesign } from '../services/geminiService';
import { Proposal } from '../types';

const GenerateScreen: React.FC = () => {
    const navigate = useNavigate();
    const { state, setSelectedStyle, setIsGenerating, setProposals } = useApp();

    const handleGenerate = async () => {
        if (!state.originalImage) return;
        setIsGenerating(true);
        try {
            const urls = await generateInteriorDesign(state.originalImage, state.selectedStyle);
            const proposals: Proposal[] = urls.map((url, index) => ({
                id: `p-${index}`,
                imageUrl: url,
                style: state.selectedStyle,
                optionLabel: `Opción ${String.fromCharCode(65 + index)}`,
                variations: [url]
            }));
            setProposals(proposals);
            navigate('/proposals');
        } catch (error) {
            alert("No se pudo generar el diseño. Inténtalo de nuevo.");
        } finally {
            setIsGenerating(false);
        }
    };

    const styles = ["Moderno", "Industrial", "Cyberpunk", "Minimalista", "Escandinavo", "Bohemio"];

    if (!state.originalImage) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">image_not_supported</span>
                <h2 className="text-xl font-bold mb-2">No se encontró foto</h2>
                <p className="text-slate-500 mb-6">Regresa y sube una foto de tu habitación.</p>
                <button onClick={() => navigate('/upload')} className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Subir foto</button>
            </div>
        );
    }

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-slate-900 dark:text-white overflow-x-hidden selection:bg-primary selection:text-white">
            <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-lg font-bold tracking-tight">Revisar y Generar</h1>
                <div className="w-10"></div>
            </header>

            <main className="flex-1 flex flex-col gap-6 p-4 pb-32 max-w-lg mx-auto w-full">
                <section className="flex flex-col gap-2">
                    <div className="relative group overflow-hidden rounded-xl shadow-lg bg-card-light dark:bg-card-dark border border-slate-200 dark:border-slate-800">
                        <div className="relative w-full aspect-[4/3] bg-slate-200 dark:bg-slate-800">
                            <img src={state.originalImage} className="absolute inset-0 w-full h-full object-cover" alt="Original" />
                            <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                Listo para análisis
                            </div>
                        </div>
                        <div className="p-4 flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold leading-tight">Espacio Original</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Sala de estar • 24m²</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">image</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="flex items-center justify-between mb-3 px-1">
                        <h3 className="text-xl font-bold tracking-tight">Estilos objetivo</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {styles.map((style) => (
                            <div 
                                key={style} 
                                onClick={() => setSelectedStyle(style)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all active:scale-95 border ${
                                    state.selectedStyle === style 
                                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20" 
                                    : "bg-card-light dark:bg-card-dark text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary/50"
                                }`}
                            >
                                {state.selectedStyle === style && <span className="material-symbols-outlined text-[18px]">check</span>}
                                <span className="text-sm font-bold">{style}</span>
                            </div>
                        ))}
                        <div className="flex items-center justify-center w-10 h-[38px] rounded-lg border border-dashed border-slate-300 dark:border-slate-600 text-slate-400 hover:text-primary hover:border-primary cursor-pointer transition-colors">
                            <span className="material-symbols-outlined text-[20px]">add</span>
                        </div>
                    </div>
                </section>

                <section>
                    <h3 className="text-xl font-bold tracking-tight mb-3 px-1">Configuración</h3>
                    <div className="flex flex-col gap-3">
                        <div className="p-4 rounded-xl bg-card-light dark:bg-card-dark border border-slate-200 dark:border-slate-800">
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">psychology</span>
                                    <span className="font-bold text-sm">Creatividad de IA</span>
                                </div>
                                <span className="text-xs font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-primary">Equilibrado</span>
                            </div>
                            <div className="relative h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
                                <div className="absolute top-0 left-0 h-full w-[60%] bg-primary rounded-full"></div>
                            </div>
                            <div className="flex justify-between mt-2 text-xs text-slate-400">
                                <span>Conservador</span>
                                <span>Atrevido</span>
                            </div>
                        </div>
                        <div className="p-4 rounded-xl bg-card-light dark:bg-card-dark border border-slate-200 dark:border-slate-800 flex items-center justify-between cursor-pointer hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">palette</span>
                                <div className="flex flex-col">
                                    <span className="font-bold text-sm">Paleta de Colores</span>
                                    <span className="text-xs text-slate-500 dark:text-slate-400">Basado en imagen</span>
                                </div>
                            </div>
                            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                        </div>
                    </div>
                </section>
            </main>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 z-40">
                <div className="max-w-lg mx-auto w-full flex flex-col gap-3">
                    <button 
                        onClick={handleGenerate} 
                        disabled={state.isGenerating}
                        className="relative w-full h-14 bg-primary hover:bg-primary/90 active:bg-primary/95 text-white rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(19,109,236,0.4)] flex items-center justify-center gap-2 transition-all overflow-hidden group disabled:opacity-70"
                    >
                        <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine"></div>
                        <span className={`material-symbols-outlined ${state.isGenerating ? 'animate-spin' : 'animate-pulse'}`}>
                            {state.isGenerating ? 'hourglass_top' : 'auto_awesome'}
                        </span>
                        <span>{state.isGenerating ? 'Generando...' : 'Generar 4 propuestas'}</span>
                    </button>
                    <p className="text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <span className="material-symbols-outlined text-[14px] align-middle mr-1">timer</span>
                        Este proceso suele tardar de 10 a 15 segundos
                    </p>
                </div>
            </div>
        </div>
    );
};

export default GenerateScreen;
