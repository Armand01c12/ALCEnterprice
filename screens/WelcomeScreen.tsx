
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const CarouselCard = ({ img, title, subtitle }) => (
    <div className="flex-shrink-0 snap-center w-[85vw] max-w-[320px] flex flex-col gap-3 group">
        <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-2xl shadow-primary/10 border border-slate-200 dark:border-slate-800">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{backgroundImage: `url("${img}")`}}></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">{subtitle}</span>
                <p className="text-white font-medium">{title}</p>
            </div>
        </div>
    </div>
);

const WelcomeScreen: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden justify-between">
            {/* TopAppBar */}
            <div className="flex items-center justify-between p-4 z-10">
                <div className="w-8"></div>
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-3xl">architecture</span>
                    <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Concepto Central</h2>
                </div>
                <div className="w-8"></div>
            </div>

            {/* Main Scrollable Content Area */}
            <div className="flex-1 flex flex-col justify-center overflow-y-auto no-scrollbar">
                <div className="w-full py-4">
                    <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 gap-4 pb-4">
                        <CarouselCard 
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuDajGZanbc206G3eL5QAqOo8cipl-qXnnJp_v4rETLT-q5pJqPP7zA_znoAeegrS8FQX1PRxa1lqXMefGnuDn-F4jLX4oySyijEOBVT4ssEGjH6bvVU-Xk_wXm6OG5NVDmSIsVzz2RTWVY6Vpqeeb7cn8ki9b6BGPGkeEmt0BaSY-Cz8llX0O5Fnkbi-MAf3z_nx8mrLCgqvqLPMZeu4dk8avunjyZEKqlmun0bbkHgUAQs7L1DISKu9uJg9Yv2MBbCPOS8tNeWVDel"
                            title="Mínimo Moderno"
                            subtitle="Propuesta 1"
                        />
                        <CarouselCard 
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuAh284mm8gdUKFCkjYSVKn_5xYtLQ5GQFRpU5XOhuVbSp7qpRXYdtvPSRhfqU0IqE_lPvepDK6ZUeOehgXwFhWR0iF2q6v5IgmIEkpgs_knNAVbE2Q1Fdi1Bk80LZUUzoKXES46n_mR_dsL0NoOJRcyQKRBEa8dPwERSVIPZwzYqw97YDLp6y395_qtgdl2xjDKgespxZ53dXhQa6rXpK7mjRT0WNU33e8rGo7SviojcVjpVDBFOOGviPWefaGTUWDcr6mEMJ3KtZDK"
                            title="Contemporáneo Urbano"
                            subtitle="Propuesta 2"
                        />
                        <CarouselCard 
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuDYMI0QVqv1z3_WE5nGE8DhgjqtqXjQHTDTXhs9jAlNw81Tj_zHzySVVvU7n3O9p7jvj6l941WcEgisGxWf9Zbc9A36_XV9agKuBzd0n0s83M2jnauBfhh7KVVRgoOrfR1-kU1uJ9lfxZRVpJc-Plwjw6099dAKbW5prj-ETCvSvitoPvYneKVsUKF_T_alfqV1DkIqdcEw0jlWYVrvy1ai72QBsHcEvV7E9pc_MdDgoK2UGnLUg4LOS4wdNDMB5EwILXjHwbczvZco"
                            title="Rústico Bohemio"
                            subtitle="Propuesta 3"
                        />
                    </div>
                    {/* PageIndicators */}
                    <div className="flex w-full flex-row items-center justify-center gap-2 py-4">
                        <div className="h-1.5 w-6 rounded-full bg-primary"></div>
                        <div className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                        <div className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                    </div>
                </div>

                <div className="px-6 pb-2">
                    <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight text-center mb-3">
                        Reimagina tu realidad
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-relaxed text-center font-body max-w-sm mx-auto">
                        Sube una foto y deja que nuestra IA genere 4 conceptos únicos de interiores al instante. Potenciado por Arquitectura IA.
                    </p>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 pb-8 bg-background-light dark:bg-background-dark/95 backdrop-blur-sm z-10 w-full max-w-md mx-auto">
                <div className="flex flex-col gap-4">
                    <button onClick={() => navigate('/upload')} className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary h-14 text-white font-bold text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined">auto_awesome</span>
                        Empezar a diseñar
                    </button>
                    <div className="text-center">
                        <span className="text-slate-500 dark:text-slate-400 text-sm">¿Ya tienes una cuenta? </span>
                        <Link to="/history" className="text-primary font-medium text-sm hover:underline">Iniciar sesión</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomeScreen;
