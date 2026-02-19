import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, LogIn, UserPlus } from 'lucide-react';
import { authService } from '../services/api';
import { toast } from 'sonner';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let response;
            if (isLogin) {
                response = await authService.login({
                    email: formData.email,
                    password: formData.password,
                });
                toast.success(`Bem-vindo de volta, ${response.data.name}!`);
            } else {
                response = await authService.register(formData);
                toast.success('Conta criada com sucesso!');
            }

            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data));
            onClose();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Ocorreu um erro. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="p-8">
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 bg-[#2D5016]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    {isLogin ? (
                                        <LogIn className="w-8 h-8 text-[#2D5016]" />
                                    ) : (
                                        <UserPlus className="w-8 h-8 text-[#2D5016]" />
                                    )}
                                </div>
                                <h2 className="text-2xl font-bold text-[#2C2C2C]">
                                    {isLogin ? 'Iniciar Sessão' : 'Criar Conta'}
                                </h2>
                                <p className="text-gray-500 mt-2">
                                    {isLogin
                                        ? 'Aceda à sua área de doador e histórico.'
                                        : 'Junte-se à nossa causa hoje mesmo.'}
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {!isLogin && (
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Nome completo"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-[#2D5016] transition-all outline-none"
                                        />
                                    </div>
                                )}

                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="email"
                                        placeholder="E-mail"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-[#2D5016] transition-all outline-none"
                                    />
                                </div>

                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="password"
                                        placeholder="Palavra-passe"
                                        required
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-[#2D5016] transition-all outline-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 bg-[#F4C430] text-[#2C2C2C] font-bold rounded-xl hover:bg-[#e5b52a] transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                                >
                                    {loading ? 'A processar...' : isLogin ? 'Entrar' : 'Registar'}
                                </button>
                            </form>

                            <div className="mt-8 text-center text-sm">
                                <p className="text-gray-500">
                                    {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
                                    <button
                                        type="button"
                                        onClick={() => setIsLogin(!isLogin)}
                                        className="ml-2 text-[#2D5016] font-bold hover:underline"
                                    >
                                        {isLogin ? 'Registe-se agora' : 'Inicie sessão'}
                                    </button>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
