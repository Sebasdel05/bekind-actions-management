import React, { useState } from 'react';
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        setError('');

        if (!username || !password) {
            setError('Por favor completa todos los campos');
            return;
        }

        setLoading(true);
        try {
            const data = await api.login(username, password);
            onLogin(data.token || data.accessToken, { username });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
            {/* Fondo con círculos de colores pastel */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-pink-200 rounded-full opacity-40 blur-3xl"></div>
                <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-green-200 rounded-full opacity-40 blur-3xl"></div>
                <div className="absolute bottom-[-15%] left-[10%] w-[450px] h-[450px] bg-blue-200 rounded-full opacity-40 blur-3xl"></div>
                <div className="absolute bottom-[10%] right-[15%] w-80 h-80 bg-yellow-200 rounded-full opacity-40 blur-3xl"></div>
                <div className="absolute top-[40%] left-[30%] w-64 h-64 bg-purple-200 rounded-full opacity-30 blur-3xl"></div>
            </div>

            {/* Card de Login */}
            <div className="relative bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md z-10">
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-6">
                        <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
                            <circle cx="20" cy="20" r="8" fill="#10B981" />
                            <text x="35" y="25" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#1F2937">
                                be kind
                            </text>
                            <text x="35" y="32" fontFamily="Arial, sans-serif" fontSize="9" fill="#6B7280">
                                network
                            </text>
                        </svg>
                    </div>
                    <p className="text-gray-600 text-sm">
                        ¡Empieza a conectar tu comunidad ante<br />buenas acciones!
                    </p>
                </div>

                <div className="space-y-5">
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-red-800">{error}</span>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Correo Electrónico*
                        </label>
                        <input
                            type="email"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            placeholder="nombre@email.com"
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Contraseña*
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onKeyPress={handleKeyPress}
                                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                placeholder="Ingresa tu contraseña"
                                disabled={loading}
                            />
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                type="button"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <div className="text-right">
                        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                            Recuperar contraseña
                        </button>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="w-full bg-[#1e1548] text-white py-3.5 rounded-lg font-semibold hover:bg-[#2a1d5f] transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Ingresando...
                            </>
                        ) : (
                            'Ingresar'
                        )}
                    </button>
                </div>

                <div className="mt-6 text-center text-sm text-gray-600">
                    <p>Credenciales de prueba:</p>
                    <p className="font-mono text-xs mt-1">a.berrio@yopmail.com</p>
                </div>
            </div>
        </div>
    );
};

export default Login;