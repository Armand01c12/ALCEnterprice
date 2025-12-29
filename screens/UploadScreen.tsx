
import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const TipItem = ({ icon, color, title, desc }) => {
    const colorMap: Record<string, string> = {
        blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
        yellow: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
        purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
    };
    return (
        <div className="flex items-center gap-4 p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10">
            <span className={`flex items-center justify-center size-8 rounded-full ${colorMap[color]}`}>
                <span className="material-symbols-outlined text-[18px]">{icon}</span>
            </span>
            <div className="flex-1">
                <p className="text-slate-900 dark:text-white text-sm font-medium">{title}</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">{desc}</p>
            </div>
        </div>
    );
};

const UploadScreen: React.FC = () => {
    const navigate = useNavigate();
    const { setOriginalImage } = useApp();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setOriginalImage(event.target.result as string);
                    navigate('/generate');
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto overflow-hidden bg-background-light dark:bg-background-dark">
            <div className="flex items-center p-4 justify-between z-10">
                <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-slate-900 dark:text-white text-[24px]">arrow_back</span>
                </button>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold">Subir Espacio</h2>
                <div className="size-10"></div>
            </div>

            <div className="flex-1 flex flex-col overflow-y-auto pb-32 no-scrollbar">
                <div className="px-6 pt-2 pb-6 text-center">
                    <h1 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight mb-2">Rediseñemos tu habitación</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-base font-normal">Sube una foto para generar 4 estilos de IA únicos.</p>
                </div>

                <div className="px-4 mb-8">
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                    <div onClick={() => fileInputRef.current?.click()} className="group relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-primary bg-white/50 dark:bg-white/5 px-6 py-12 transition-all duration-300 cursor-pointer">
                        <div className="relative size-20 flex items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20 text-primary">
                            <span className="material-symbols-outlined text-[40px]">add_a_photo</span>
                            <div className="absolute inset-0 rounded-full animate-ping bg-primary/20 opacity-20"></div>
                        </div>
                        <div className="flex flex-col items-center gap-1 text-center">
                            <p className="text-slate-900 dark:text-white text-lg font-bold">Toca para subir</p>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Soporta JPG, PNG, HEIC</p>
                        </div>
                    </div>
                </div>

                <div className="px-6 mb-8">
                    <h3 className="text-slate-900 dark:text-white text-sm font-bold uppercase tracking-wider mb-4 opacity-70">Para mejores resultados</h3>
                    <div className="grid gap-3">
                        <TipItem icon="center_focus_weak" color="blue" title="Mantenlo firme" desc="Evita el desenfoque para detalles nítidos" />
                        <TipItem icon="lightbulb" color="yellow" title="Enciende las luces" desc="Asegura que el cuarto esté bien iluminado" />
                        <TipItem icon="panorama_wide_angle" color="purple" title="Usa gran angular" desc="Captura la mayor parte del espacio" />
                    </div>
                </div>

                <div className="pl-6 pb-6">
                    <div className="flex items-center justify-between pr-6 mb-3">
                        <h3 className="text-slate-900 dark:text-white text-sm font-bold uppercase tracking-wider opacity-70">Fotos recientes</h3>
                        <button className="text-primary text-sm font-medium hover:underline">Ver todas</button>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-4 pr-6 no-scrollbar snap-x">
                        {[
                            "https://lh3.googleusercontent.com/aida-public/AB6AXuBoLivxnWkujKSfGXTcSHRoGyMfHq1cAsy6S3RPoxT3Yu3hFoGkpoj_8daxilFKl6oQkY5FQN54z3suC2cSEIJZQ8ftrAUzmN3U5M3w210fA5IGbBoZcosFgA9_akNnFi32NzWD3K8Ir-HaT-VBI7N01c37Tf2afbUrxcnr15w1gK_MANv4YnpQpewab1dkeltIIjyK6Qqimsi-qXQPkJAa7j4m4fGsdcQazbLXLwHqTC01qn4HMViuXq-CC0M7drm_ktCBfnJ5MRpk",
                            "https://lh3.googleusercontent.com/aida-public/AB6AXuBZKvfSU9I567wmDSJvJAZUdVzvMnVdnq-VrBMVnDzWTBBe3FM6HamaqCimhpC5OrHyxecjZqlHUBzYP7OiJ2L017nTA39z4HRqydCTLZD-rwaSFCDdDulxVPzFMUfsc0ENYH9-OVG33-O0X0w4Yvy96mVZ6DgBymC_mCqbDA7wIn7u9AqzXCNE-3Kr-Ni_O8AXiF5GD95NhsMnUpN_6Xf2rBBfcm5EMO_8OKizqEdWhYPUtRNO9G_9uAlN-Q-OH_xqysslyXL82RtT",
                            "https://lh3.googleusercontent.com/aida-public/AB6AXuCrcS5hJvtMs--w1Qysg3ycVk5IkSBeTrmUsNaPzRf4XJsrYJA-EGcADv1wxodHZbpv_8XG0mnleDung-j2vLZLjO-x0Qjs_UfgoH01AmjfRmTYlSKaYzNhWSKpYi7S4oqOj_QLKCOLnPHk2fEbgA2tEnA8gewQkXeEuGMNjkROp_8T4Ypg9k3gNdTAn5C5H80x3t1J9-plZbxEw7ef3YJyK-2CBntAJsja6_A9r5bhCpnN6dWk-CahtjzEqQm6A2vAkOAl7BbmKjaA"
                        ].map((src, i) => (
                            <button key={i} className="snap-start shrink-0 relative size-24 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 hover:ring-2 hover:ring-primary transition-all">
                                <img className="h-full w-full object-cover" src={src} />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark dark:to-transparent pt-12">
                <div className="flex gap-3">
                    <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 h-14 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                        <span className="material-symbols-outlined">photo_library</span>
                        Galería
                    </button>
                    <button onClick={() => fileInputRef.current?.click()} className="flex-[2] flex items-center justify-center gap-2 h-14 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/25 hover:bg-blue-600 transition-colors">
                        <span className="material-symbols-outlined">camera_alt</span>
                        Tomar foto
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UploadScreen;
