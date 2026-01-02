import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, LogOut, Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { api } from '../services/api';
import Sidebar from './Sidebar';
import CreateDrawer from './CreateDrawer';

const Dashboard = () => {
    const { token, logout, user } = useAuth();
    const [actions, setActions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showDrawer, setShowDrawer] = useState(false);
    const [activeMenu, setActiveMenu] = useState('categories');
    const [searchTerm, setSearchTerm] = useState('');
    const pageSize = 10;

    const loadActions = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await api.getActions(token, page, pageSize);
            const items = data.items || data.data || data;
            setActions(Array.isArray(items) ? items : []);
            setTotalPages(data.totalPages || Math.ceil((data.total || 10) / pageSize));
        } catch (err) {
            setError(err.message);
            setActions([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadActions();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    const handleCreateSuccess = () => {
        setShowDrawer(false);
        setPage(1);
        loadActions();
    };

    const filteredActions = actions.filter(action => {
        if (!searchTerm) return true;
        const title = action.title || action.name || '';
        const description = action.description || '';
        return title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            description.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white border-b px-8 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Categorías</h1>
                        <div className="flex gap-4 mt-2 text-sm">
                            <button className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">
                                Categorías
                            </button>
                            <button className="text-gray-500 hover:text-gray-700">
                                Tipos
                            </button>
                            <button className="text-gray-500 hover:text-gray-700">
                                Evidencias
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">👤 {user?.username}</span>
                        <button
                            onClick={logout}
                            className="p-2 hover:bg-gray-100 rounded-lg"
                            title="Cerrar sesión"
                        >
                            <LogOut className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-auto p-8">
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b flex items-center justify-between">
                            <div className="flex items-center gap-4 flex-1">
                                <div className="relative flex-1 max-w-md">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Buscar..."
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    />
                                </div>
                                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                                    <Filter className="w-4 h-4 text-gray-600" />
                                </button>
                            </div>
                            <button
                                onClick={() => setShowDrawer(true)}
                                className="ml-4 bg-[#1e1548] text-white px-6 py-2.5 rounded-lg hover:bg-[#2a1d5f] transition-colors font-medium text-sm flex items-center gap-2"
                            >
                                <Plus className="w-4 h-4" />
                                Crear nueva categoría
                            </button>
                        </div>

                        {error && (
                            <div className="p-6 bg-red-50 border-l-4 border-red-500">
                                <p className="text-sm text-red-800">{error}</p>
                            </div>
                        )}

                        {loading ? (
                            <div className="p-12 flex flex-col items-center justify-center">
                                <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
                                <p className="text-gray-600">Cargando categorías...</p>
                            </div>
                        ) : filteredActions.length === 0 ? (
                            <div className="p-12 text-center">
                                <p className="text-gray-600 mb-4">
                                    {searchTerm ? 'No se encontraron resultados' : 'No hay categorías disponibles'}
                                </p>
                                <button
                                    onClick={() => setShowDrawer(true)}
                                    className="text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    Crear la primera categoría
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 border-b">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                    Nombre de categoría
                                                </th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                    Logo
                                                </th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                    Estado
                                                </th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                    Descripción
                                                </th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                    Fecha de creación
                                                </th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                    Acciones
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {filteredActions.map((action, idx) => (
                                                <tr key={action.id || idx} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {action.title || action.name || 'Sin título'}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                                                            <span className="text-pink-600 text-xl">🌸</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
                                                            Activo
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm text-gray-600 max-w-xs truncate">
                                                            {action.description || 'Descripción breve con toda la información...'}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm text-gray-600">
                                                            {new Date().toLocaleDateString('es-ES')}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <button className="p-1.5 hover:bg-gray-100 rounded" title="Editar">
                                                                <Edit2 className="w-4 h-4 text-gray-600" />
                                                            </button>
                                                            <button className="p-1.5 hover:bg-gray-100 rounded" title="Eliminar">
                                                                <Trash2 className="w-4 h-4 text-gray-600" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="px-6 py-4 border-t flex items-center justify-between">
                                    <div className="text-sm text-gray-600">
                                        Mostrando {Math.min((page - 1) * pageSize + 1, filteredActions.length)} -{' '}
                                        {Math.min(page * pageSize, filteredActions.length)} de {filteredActions.length} resultados
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => setPage(p => Math.max(1, p - 1))}
                                            disabled={page === 1}
                                            className="px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                        >
                                            Anterior
                                        </button>
                                        <div className="flex gap-1">
                                            {[...Array(Math.min(5, totalPages))].map((_, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => setPage(i + 1)}
                                                    className={`px-3 py-1.5 rounded text-sm ${page === i + 1
                                                        ? 'bg-[#1e1548] text-white'
                                                        : 'border border-gray-300 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    {i + 1}
                                                </button>
                                            ))}
                                        </div>
                                        <button
                                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                            disabled={page === totalPages}
                                            className="px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                        >
                                            Siguiente
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </main>
            </div>

            {showDrawer && (
                <CreateDrawer
                    onClose={() => setShowDrawer(false)}
                    onSuccess={handleCreateSuccess}
                />
            )}
        </div>
    );
};

export default Dashboard;