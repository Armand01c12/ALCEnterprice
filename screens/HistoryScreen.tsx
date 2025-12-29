
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../App';

const HistoryCard = ({ img, title, style, time, vars, thumbs }) => (
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-white dark:bg-[#1c2027] shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md cursor-pointer">
        <div className="relative aspect-video w-full overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: `url("${img}")`}}></div>
            <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wide">Después</div>
            <div className="absolute bottom-3 right-3 flex -space-x-2">
                {thumbs.map((t, i) => (
                    <div key={i} className="h-6 w-6 rounded-full border border-white dark:border-[#1c2027] bg-cover bg-center" style={{backgroundImage: `url("${t}")`}}></div>
                ))}
                <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white dark:border-[#1c2027] bg-gray-800 text-[9px] font-bold text-white">+1</div>
            </div>
        </div>
        <div className="flex flex-col p-4">
            <div className="flex items-start justify-between">
                <div>
                    <h4 className="text-lg font-bold leading-tight">{title}</h4>
                    <p className="text-sm text-primary font-medium mt-0.5">{style}</p>
                </div>
                <button className="text-gray-400 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">more_horiz</span>
                </button>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-[#9da8b9]">
                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                    <span>{time}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-[#9da8b9]">
                    <span className="material-symbols-outlined text-[14px]">grid_view</span>
                    <span>{vars} Variaciones</span>
                </div>
            </div>
        </div>
    </article>
);

const HistoryScreen: React.FC = () => {
    const navigate = useNavigate();
    const { resetState } = useApp();

    return (
        <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md p-4 pb-2 flex items-center justify-between border-b border-gray-200 dark:border-gray-800">
                <h2 className="text-xl font-bold leading-tight tracking-tight flex-1">Mis Proyectos</h2>
                <div className="flex items-center gap-2">
                    <button onClick={() => { resetState(); navigate('/'); }} className="flex items-center justify-center rounded-full w-10 h-10 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-white">
                        <span className="material-symbols-outlined">logout</span>
                    </button>
                    <button className="flex items-center justify-center rounded-full w-10 h-10 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-white">
                        <span className="material-symbols-outlined">settings</span>
                    </button>
                </div>
            </header>

            <section className="p-4 pt-2">
                <div className="flex items-center gap-4 bg-white dark:bg-[#1c2027] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <div className="relative">
                        <div className="bg-center bg-no-repeat bg-cover rounded-full h-16 w-16 ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-[#1c2027]" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC7YkZ31poJPPurpa1fc6oyomcTDMy8QckuyrWs7zgSSpO3mOIf5GoQRQc63i_LY4HTUVO1jOWf_B2FH05J6-bdTeKbx7Vo5VKk3XiwTvNOHRLStQWuqVOKqMsqjBk2PNxulGmbPPYw5EMUndC7hw8sVMgMIxxeXcL5DA9D_8WuPGgUUgmTfty0uucmbCnlh_5V7wwrouEh5M91EpiwKwvwxjBc7gEKHp4AUTL-1EwGEgfztUmw8ORYv_OEclIKotiAflKQIM7CFIEP')"}}></div>
                        <div className="absolute bottom-0 right-0 h-4 w-4 bg-green-500 rounded-full border-2 border-white dark:border-[#1c2027]"></div>
                    </div>
                    <div className="flex flex-col justify-center flex-1">
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-bold leading-tight">Alex Diseñador</p>
                            <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">Pro</span>
                        </div>
                        <p className="text-gray-500 dark:text-[#9da8b9] text-sm mt-1">120 Créditos restantes</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2 overflow-hidden">
                            <div className="bg-primary h-1.5 rounded-full" style={{width: '75%'}}></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full overflow-x-auto no-scrollbar pl-4 pr-4 pb-2">
                <div className="flex gap-2 min-w-max">
                    <button className="flex h-9 items-center justify-center px-4 rounded-full bg-primary text-white text-sm font-medium shadow-lg shadow-primary/25 transition-all">Todos los espacios</button>
                    {["Sala de estar", "Cocina", "Recámara", "Moderno", "Scandi"].map(filter => (
                        <button key={filter} className="flex h-9 items-center justify-center px-4 rounded-full bg-white dark:bg-[#282f39] border border-gray-200 dark:border-transparent text-gray-600 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-[#323b47] transition-all">{filter}</button>
                    ))}
                </div>
            </section>

            <main className="flex-1 px-4 py-2 space-y-4 pb-24">
                <div className="flex items-center justify-between pt-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Generaciones recientes</h3>
                    <span className="text-xs text-gray-400">12 espacios transformados</span>
                </div>
                <HistoryCard 
                    img="https://lh3.googleusercontent.com/aida-public/AB6AXuDj0lJWvvBokkcNH2D6dGs8NW8GhgKDXE7XkyoggwuGhPJw926j2HP_pZJbjoNaTQ0GO5lW9xNzh1wbn_nQ5zLzo0RpOWwRFcZGEQMfuy51Ah8xGzqJtnopTC5xkXHxaSyqi0t6nu9q6XubBnsd95xj42DrruNg24ZOlr1IuDRW6yzPXtt6OBhRnT_noqlhf58r34BHfR7e077ApnwpTXsYxDmyKEx5YZsvbxOSQ3mSLXzwZe1mjfA91eHMlA9RySkk9kcAXIARRY0m"
                    title="Recámara Principal"
                    style="Estilo Escandinavo"
                    time="Hace 2 horas"
                    vars="4"
                    thumbs={["https://lh3.googleusercontent.com/aida-public/AB6AXuCjs5IY7P06RKLuTXrYbnV75rrtSX6fywcGLfgc-toA2pCQzWmJ40H_UWzPrcJQGGkLEto5adgOUdtMyMXP3OSquLfCmYmIu-bIQdC6cy2SGLiVP8PTFmz5s2qMVNhC3pF9jK11SMf8wPhnT3a1G-IymH5bApN4WxoCOzzc5BbQXOZWsVIa2U3-h2KSklMVDuS3ORPRY6CQA3IP0Kb1111hV78Q3oqWaAHeY1g41_9XJM-WTbWseb0ssdVxQULxojsuk2C9S92dEkyZ"]}
                />
                <button onClick={() => navigate('/upload')} className="fixed bottom-24 right-4 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:scale-105 active:scale-95 transition-transform md:hidden">
                    <span className="material-symbols-outlined text-2xl">add</span>
                </button>
            </main>

            <nav className="fixed bottom-0 z-30 w-full max-w-md bg-white/90 dark:bg-background-dark/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 pb-safe">
                <div className="flex items-center justify-around h-16 px-2">
                    <Link to="/" className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-400">
                        <span className="material-symbols-outlined text-[26px]">home</span>
                        <span className="text-[10px] font-medium">Inicio</span>
                    </Link>
                    <Link to="/upload" className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-400">
                        <span className="material-symbols-outlined text-[26px]">add_circle</span>
                        <span className="text-[10px] font-medium">Crear</span>
                    </Link>
                    <Link to="/history" className="flex flex-col items-center justify-center w-full h-full space-y-1 text-primary">
                        <span className="material-symbols-outlined text-[26px]">history</span>
                        <span className="text-[10px] font-medium">Historial</span>
                    </Link>
                    <button className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-400">
                        <span className="material-symbols-outlined text-[26px]">person</span>
                        <span className="text-[10px] font-medium">Perfil</span>
                    </button>
                </div>
            </nav>
        </div>
    );
};

export default HistoryScreen;
