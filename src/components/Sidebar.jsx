import React from 'react';

const Sidebar = ({ activeMenu, setActiveMenu }) => {
    const menuItems = [
        { id: 'home', label: 'Home', icon: '🏠' },
        { id: 'impact', label: 'Impacto Social', icon: '💚' },
        { id: 'kpis', label: 'Kpis Totales', icon: '📊' },
        { id: 'volunteers', label: 'Voluntarios', icon: '👥' },
        { id: 'companies', label: 'Empresas', icon: '🏢' },
        { id: 'balances', label: 'Balances', icon: '⚖️' },
        { id: 'community', label: 'Comunidad', icon: '👨‍👩‍👧‍👦' },
        { id: 'categories', label: 'Categorías de acciones', icon: '📋', active: true }
    ];

    return (
        <div className="w-64 bg-[#1e1548] min-h-screen text-white p-4 flex flex-col">
            <div className="mb-8 p-4">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                    <div>
                        <div className="font-bold">be kind</div>
                        <div className="text-xs text-gray-400">network</div>
                    </div>
                </div>
            </div>

            <nav className="flex-1 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveMenu(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-sm transition-colors ${item.active || activeMenu === item.id
                                ? 'bg-white/10 text-white font-medium'
                                : 'text-gray-300 hover:bg-white/5'
                            }`}
                    >
                        <span className="text-lg">{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-white/10">
                <button className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:text-white flex items-center gap-3">
                    <span className="text-lg">⚙️</span>
                    Configuración
                </button>
            </div>
        </div>
    );
};

export default Sidebar;