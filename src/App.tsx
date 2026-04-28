/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  LogOut, 
  Search, 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Gavel,
  History,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Mail,
  Lock,
  ArrowRight,
  Save,
  CheckCircle,
  FileText,
  Edit,
  Trash2,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewType, Client, Activity } from './types';

export default function App() {
  const [view, setView] = useState<ViewType>('login');
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [user, setUser] = useState<{ uid: string, displayName: string, photoURL?: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize with empty or local storage if needed, but for "revert" we normally just go back to local state
  useEffect(() => {
    // Mock user for dev if needed, but let's keep it clean
  }, []);

  const handleAddClient = (newClient: Omit<Client, 'id' | 'createdAt' | 'initials'>) => {
    const id = Math.random().toString(36).substring(7);
    const initials = newClient.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    const createdAt = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    
    const client: Client = {
      ...newClient,
      id,
      initials,
      createdAt
    };

    setClients(prev => [client, ...prev]);
    
    const activity: Activity = {
      id: Math.random().toString(36).substring(7),
      type: 'Klien Baru Ditambahkan',
      details: `Klien: ${newClient.name}`,
      color: 'bg-primary',
      time: 'Baru saja'
    };
    
    setActivities(prev => [activity, ...prev]);
    setView('clients');
  };

  const handleDeleteClient = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    if (!client) return;

    if (window.confirm(`Apakah Anda yakin ingin menghapus data klien "${client.name}"?`)) {
      setClients(prev => prev.filter(c => c.id !== clientId));
      
      const activity: Activity = {
        id: Math.random().toString(36).substring(7),
        type: 'Klien Dihapus',
        details: `Klien: ${client.name}`,
        color: 'bg-error',
        time: 'Baru saja'
      };
      setActivities(prev => [activity, ...prev]);
    }
  };

  const handleUpdateClient = (updatedClient: Client) => {
    setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
    
    const activity: Activity = {
      id: Math.random().toString(36).substring(7),
      type: 'Data Klien Diperbarui',
      details: `Klien: ${updatedClient.name}`,
      color: 'bg-secondary',
      time: 'Baru saja'
    };
    setActivities(prev => [activity, ...prev]);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (view === 'login') {
    return <LoginView onLoginSuccess={(u) => { setUser(u); setView('dashboard'); }} />;
  }

  return (
    <div className="min-h-screen flex bg-surface text-on-surface overflow-hidden">
      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed lg:relative inset-y-0 left-0 bg-primary text-on-primary w-sidebar-width flex flex-col justify-between transition-transform duration-300 z-50
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div>
          <div className="px-6 py-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <Gavel size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold leading-none tracking-tight">Notaris</h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Legal Management</p>
              </div>
            </div>
            <button className="lg:hidden text-slate-400" onClick={() => setMobileMenuOpen(false)}>
              <ChevronLeft size={24} />
            </button>
          </div>

          <nav className="mt-4 px-3 space-y-1">
            <NavItem 
              active={view === 'dashboard'} 
              onClick={() => { setView('dashboard'); setMobileMenuOpen(false); }}
              icon={<LayoutDashboard size={20} />}
              label="Dashboard"
            />
            <NavItem 
              active={view === 'clients' || view === 'add-client'} 
              onClick={() => { setView('clients'); setMobileMenuOpen(false); }}
              icon={<Users size={20} />}
              label="Data Klien"
            />
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-4">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors">
              <img 
                src={user?.photoURL || "https://lh3.googleusercontent.com/aida-public/AB6AXuBt-ITMB0HjSWnBzwxe6TUrvpha4IFuUa25nnIvbYrL7v69GJcXeUVWTI7q3aB3BKQLGoQNzNhNsQamTdraYKnoej1VKxHfYL_a2KO4BI13yb2-d3zqyy8aqms1tce5H9480teCMNZb7EF6C6VsHQJHwmV_G2CE3qIl5O0k0jP8y0-iVJ9ldU77f_gKmVeoRfiTZTw8qTSvUvZnU9gpspQbiFRCSH0974X8BJnl9Dae6nTHS5ar_UHTuuLzxSR2PY2KjkD13EHA18M"}
                alt={user?.displayName || "Notaris"}
                className="w-10 h-10 rounded-full border-2 border-slate-700"
              />
              <div className="overflow-hidden">
                <p className="font-medium truncate text-white">{user?.displayName || 'Notaris Senior'}</p>
                <p className="text-slate-500 text-xs truncate">Notaris Senior</p>
              </div>
            </div>
            <button 
              onClick={() => {
                setUser(null);
                setView('login');
              }}
              className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg w-full transition-all"
            >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Container */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-outline-variant flex items-center justify-between px-4 lg:px-8 shrink-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 lg:hidden text-primary hover:bg-surface-container rounded-lg"
            >
              <LayoutDashboard size={20} />
            </button>
            <h2 className="text-base lg:text-lg font-semibold text-primary truncate">
              {view === 'dashboard' ? 'Dashboard' : view === 'clients' ? 'Data Klien' : 'Tambah Klien Baru'}
            </h2>
            <div className="hidden sm:block h-4 w-px bg-outline-variant" />
            <p className="hidden sm:block text-on-surface-variant text-sm font-medium">
              {view === 'add-client' ? 'Manajemen Rekor Hukum' : 'Notaris System v1.2'}
            </p>
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            <div className="hidden lg:flex relative w-72 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" size={16} />
              <input 
                placeholder="Cari klien atau dokumen..."
                className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none"
              />
            </div>
            <div className="h-8 w-px bg-outline-variant mx-1" />
            <img 
              src={user?.photoURL || "https://lh3.googleusercontent.com/aida-public/AB6AXuARBdOQdXNDu60iuVRd6HQJLh-LH7BJSqOwpB8O_hSyf1hlML-DI9CcsbhxY_uDNiOKIHAViCXPWsgOzfqfBNj5uUkA9t4v-foMiE1faE412Hw1hrdcN4P1KJa3Ma7KFaNlEBwTrUovyLUrN6zZHzFcaP3ebWoFGGO0PgL9KbhLdFZ2cyLDMswckvOU4tnK_rH_WJ242FHka40ivpZ3Ddaz7NGkULDkuQRgLgwQgctkyxXtYDVWAniLz7aSmx-L7OkTm7MlKtTe_f0"}
              className="w-8 h-8 rounded-full border border-outline-variant"
              alt="Profile"
            />
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {view === 'dashboard' && <DashboardView onNewClient={() => setView('add-client')} clients={clients} activities={activities} />}
                {view === 'clients' && (
                  <ClientsListView 
                    onAddClient={() => setView('add-client')} 
                    clients={clients} 
                    onDeleteClient={handleDeleteClient}
                    onUpdateClient={handleUpdateClient}
                  />
                )}
                {view === 'add-client' && <AddClientView onCancel={() => setView('clients')} onSubmit={handleAddClient} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <footer className="px-8 py-3 border-t border-outline-variant bg-white text-center shrink-0">
          <p className="text-[10px] sm:text-xs text-on-surface-variant">© 2023 Notaris Digital Systems. Seluruh hak cipta dilindungi. Versi Enterprise 1.2.0</p>
        </footer>
      </div>
    </div>
  );
}



function NavItem({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${active ? 'bg-blue-600/10 text-blue-400 border-l-4 border-blue-600' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
    >
      <span className={`${active ? 'text-blue-400' : 'text-slate-400 group-hover:text-white'}`}>{icon}</span>
      <span className="font-medium text-sm">{label}</span>
    </button>
  );
}

function LoginView({ onLoginSuccess }: { onLoginSuccess: (user: any) => void }) {
  const [username, setUsername] = useState('notaris');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;
    
    setIsLoading(true);
    setError('');
    
    // Simple mock login
    setTimeout(() => {
      if (username === 'notaris' && password === '123456') {
        onLoginSuccess({
          uid: 'notaris-1',
          displayName: 'Notaris Senior'
        });
      } else {
        setError('Username atau password salah.');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-[440px] flex flex-col gap-8">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <Gavel size={32} className="text-on-primary" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-primary">Notaris</span>
          </div>
          <h1 className="text-2xl font-bold text-on-surface">Masuk ke Sistem</h1>
          <p className="text-on-surface-variant font-medium">Akses dasbor manajemen notaris Anda</p>
        </div>

        <main className="login-card bg-white border border-outline-variant p-8 rounded-2xl shadow-xl">
          <form className="flex flex-col gap-6" onSubmit={handleLogin}>
            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
               <p className="text-xs text-primary font-medium text-center">
                 💡 Gunakan username bebas. Akun baru akan otomatis dibuat jika belum ada.
               </p>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-lg text-center border border-red-100">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-on-surface" htmlFor="username">Username</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={20} />
                <input 
                  type="text" 
                  id="username" 
                  autoComplete="username"
                  placeholder="Masukkan username..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-outline-variant text-sm font-medium"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-on-surface" htmlFor="password">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={20} />
                <input 
                  type="password" 
                  id="password" 
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-outline-variant text-sm font-medium"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl hover:bg-primary-container transition-all active:scale-[0.98] flex items-center justify-center gap-3 shadow-lg disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Masuk Sekarang</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </main>

        <footer className="flex justify-center py-4">
          <p className="text-xs text-outline italic text-center leading-relaxed">
            Login aman menggunakan infrastruktur Notaris Cloud.<br/>
            Username default: <span className="font-bold underline">notaris</span> | Password: <span className="font-bold underline">123456</span>
          </p>
        </footer>
      </div>
    </div>
  );
}

function DashboardView({ onNewClient, clients, activities }: { onNewClient: () => void, clients: Client[], activities: Activity[] }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-primary tracking-tight">Ringkasan Operasional</h2>
          <p className="text-on-surface-variant mt-1 text-sm sm:text-base">Selamat datang kembali, berikut perkembangan kantor Anda hari ini.</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <button 
            onClick={onNewClient}
            className="flex-1 sm:flex-none bg-primary text-on-primary px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all text-sm"
          >
            <Plus size={18} />
            Klien Baru
          </button>

        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Users size={24} />} 
          label="Total Klien" 
          value={clients.length.toLocaleString()} 
          trend="+0%" 
          color="bg-secondary-container" 
          iconColor="text-on-secondary-container" 
          progress={clients.length > 0 ? 100 : 0}
        />
        <StatCard 
          icon={<Plus size={24} />} 
          label="Klien Baru" 
          value={clients.filter(c => c.createdAt.includes('2026') || c.createdAt.includes('Baru saja') || c.createdAt.includes('Apr 2026')).length.toString()} 
          trend="+0%" 
          color="bg-tertiary-container" 
          iconColor="text-on-tertiary-container" 
          subtitle="Bulan ini"
        />
        <StatCard 
          icon={<CheckCircle2 size={24} />} 
          label="Layanan Aktif" 
          value="0" 
          trend="Aktif" 
          color="bg-primary-container" 
          iconColor="text-on-primary-container"
          avatars={false}
        />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-primary">Pertumbuhan Mingguan Klien</h3>
            <select className="text-sm border-outline-variant rounded-lg bg-surface px-3 py-1.5 outline-none focus:ring-1 focus:ring-primary/20">
              <option>7 Hari Terakhir</option>
              <option>30 Hari Terakhir</option>
            </select>
          </div>
          <div className="h-[300px] w-full relative overflow-hidden">
            {clients.length === 0 ? (
              <div className="h-full flex items-center justify-center flex-col gap-2 opacity-50">
                <LayoutDashboard size={48} className="text-outline" />
                <p className="text-sm font-medium">Belum ada data pertumbuhan</p>
              </div>
            ) : (
              <svg className="w-full h-full" viewBox="0 0 800 300" preserveAspectRatio="none">
                <line x1="0" y1="50" x2="800" y2="50" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="0" y1="125" x2="800" y2="125" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="0" y1="200" x2="800" y2="200" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="0" y1="275" x2="800" y2="275" stroke="#E2E8F0" strokeWidth="2" />
                
                <defs>
                  <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,275 L0,200 L133,220 L266,150 L399,180 L532,80 L665,110 L800,40 L800,275 Z" fill="url(#chartGradient)" />
                <polyline fill="none" stroke="#1a2b3c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points="0,200 133,220 266,150 399,180 532,80 665,110 800,40" />
              </svg>
            )}
            <div className="flex justify-between mt-4 text-xs font-semibold text-on-surface-variant">
              <span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-xl border border-outline-variant shadow-sm h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-primary">Aktivitas Terakhir</h3>
            {activities.length > 0 && <button className="text-sm font-semibold text-blue-600 hover:underline">Lihat Semua</button>}
          </div>
          <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {activities.length === 0 ? (
              <div className="h-full flex items-center justify-center flex-col gap-2 opacity-50">
                <History size={32} className="text-outline" />
                <p className="text-sm font-medium">Belum ada aktivitas</p>
              </div>
            ) : activities.map((activity, i) => (
              <div key={activity.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-2 h-2 ${activity.color} rounded-full mt-2`} />
                  {i !== activities.length - 1 && <div className="w-px h-full bg-outline-variant mt-1" />}
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">{activity.type}</p>
                  <p className="text-sm text-on-surface-variant">{activity.details}</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, color, iconColor, subtitle, progress, avatars }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className={`p-3 ${color} rounded-xl shadow-sm`}>
          <span className={iconColor}>{icon}</span>
        </div>
        <span className={`text-sm font-bold flex items-center gap-1 ${trend.includes('+') ? 'text-green-600' : 'text-primary'}`}>
          {trend.includes('+') && <TrendingUp size={14} />}
          {trend}
        </span>
      </div>
      <div>
        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{label}</p>
        <h3 className="text-3xl font-bold text-primary mt-1">{value}</h3>
      </div>
      {subtitle && <p className="text-xs text-on-surface-variant italic">{subtitle}</p>}
      {progress !== undefined && (
        <div className="w-full bg-surface-container rounded-full h-1.5 mt-1 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="bg-primary h-full rounded-full" 
          />
        </div>
      )}
      {avatars && (
        <div className="flex -space-x-2 mt-2">
          {[1,2,3].map(i => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-white bg-primary text-[10px] flex items-center justify-center text-white font-bold">+12</div>
        </div>
      )}
    </div>
  );
}

function ClientsListView({ onAddClient, clients, onDeleteClient, onUpdateClient }: { onAddClient: () => void, clients: Client[], onDeleteClient: (id: string) => void, onUpdateClient: (client: Client) => void }) {
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <AnimatePresence>
        {editingClient && (
          <EditClientModal 
            client={editingClient} 
            onClose={() => setEditingClient(null)} 
            onSave={(updated) => {
              onUpdateClient(updated);
              setEditingClient(null);
            }} 
          />
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" size={20} />
          <input 
            className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-sm outline-none shadow-sm"
            placeholder="Cari nama, email, atau no. telepon..."
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-3 border border-outline-variant rounded-xl bg-white hover:bg-surface-container transition-all font-semibold text-sm text-secondary shadow-sm active:scale-95">
            <Filter size={18} />
            Filter
          </button>
          <button 
            onClick={onAddClient}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-xl hover:bg-primary-container active:scale-95 transition-all font-semibold text-sm shadow-lg"
          >
            <Plus size={18} />
            Tambah Klien
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Nama</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Alamat</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">No. Telepon</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Jenis Layanan</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Created At</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {clients.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-on-surface-variant italic opacity-50">
                    Belum ada data klien. Silakan tambah klien baru.
                  </td>
                </tr>
              ) : clients.map((client) => (
                <tr key={client.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xs shadow-sm">
                        {client.initials}
                      </div>
                      <span className="font-bold text-sm text-primary">{client.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant max-w-[200px] truncate">{client.address}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{client.phone}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{client.email}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold uppercase tracking-tight shadow-sm border border-secondary-container/50">
                      {client.serviceType}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{client.createdAt}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => setEditingClient(client)}
                        className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-all"
                        title="Edit Data"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => onDeleteClient(client.id)}
                        className="p-2 text-error hover:bg-error/10 rounded-lg transition-all"
                        title="Hapus Klien"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-between">
          <span className="text-xs font-medium text-on-surface-variant">Menampilkan {clients.length === 0 ? 0 : 1}-{clients.length} dari {clients.length} klien</span>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-outline-variant rounded-lg hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-1">
              <button className="w-10 h-10 bg-primary text-on-primary rounded-lg font-bold text-sm shadow-md">1</button>
            </div>
            <button className="p-2 border border-outline-variant rounded-lg hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard icon={<Users size={24} />} bg="bg-primary-container" iconColor="text-on-primary-container" label="TOTAL KLIEN" value={clients.length.toString()} />
        <SummaryCard icon={<ShieldCheck size={24} />} bg="bg-secondary-container" iconColor="text-on-secondary-container" label="TERVERIFIKASI" value="-" />
        <SummaryCard icon={<History size={24} />} bg="bg-tertiary-container" iconColor="text-on-tertiary-container" label="KLIEN BARU (BULAN INI)" value={`+${clients.length}`} />
      </div>
    </div>
  );
}

function SummaryCard({ icon, bg, iconColor, label, value }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm flex items-center gap-4 hover:shadow-md transition-all group">
      <div className={`w-14 h-14 ${bg} rounded-full flex items-center justify-center ${iconColor} shadow-inner group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{label}</p>
        <h4 className="text-2xl font-bold text-primary mt-1">{value}</h4>
      </div>
    </div>
  );
}

function EditClientModal({ client, onClose, onSave }: { client: Client, onClose: () => void, onSave: (updated: Client) => void }) {
  const [formData, setFormData] = useState({ ...client });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden overflow-y-auto max-h-[90vh]"
      >
        <div className="px-8 py-6 border-b border-outline-variant flex items-center justify-between bg-primary text-on-primary">
          <div className="flex items-center gap-3">
            <Edit size={24} />
            <h3 className="text-xl font-bold">Edit Data Klien</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <form className="p-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Nama Lengkap</label>
              <input 
                required
                className="w-full border border-outline-variant rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm outline-none"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">No. Telepon</label>
              <input 
                className="w-full border border-outline-variant rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm outline-none"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Email</label>
              <input 
                className="w-full border border-outline-variant rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm outline-none"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Jenis Layanan</label>
              <select 
                required
                className="w-full border border-outline-variant rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm outline-none"
                value={formData.serviceType}
                onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
              >
                <option value="Akta Jual Beli">Akta Jual Beli</option>
                <option value="Pendirian PT">Pendirian PT</option>
                <option value="Legalitas Dokumen">Legalitas Dokumen</option>
                <option value="Warisan">Warisan</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface block">Alamat Lengkap</label>
            <textarea 
              className="w-full border border-outline-variant rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm outline-none"
              rows={3}
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
          </div>

          <div className="pt-6 border-t border-outline-variant flex items-center justify-end gap-3">
            <button 
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 font-bold text-on-surface-variant hover:text-primary transition-colors text-sm"
            >
              Batal
            </button>
            <button 
              type="submit"
              className="px-8 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-container transition-all shadow-lg active:scale-95 flex items-center gap-2 text-sm"
            >
              <Save size={18} />
              Simpan Perubahan
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function AddClientView({ onCancel, onSubmit }: { onCancel: () => void, onSubmit: (data: any) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: '',
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.serviceType) return;
    onSubmit(formData);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Toast Mockup */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div className="bg-white border border-outline-variant shadow-xl rounded-xl px-5 py-3 flex items-center gap-3 border-l-4 border-l-primary">
          <CheckCircle size={20} className="text-primary" />
          <span className="text-sm font-semibold text-primary">Formulir siap untuk diisi.</span>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-center gap-2 text-on-surface-variant font-bold text-xs mb-3">
          <button onClick={onCancel} className="hover:text-primary transition-colors">Data Klien</button>
          <ChevronRight size={14} className="text-outline" />
          <span className="text-primary">Tambah Klien Baru</span>
        </div>
        <h2 className="text-3xl font-extrabold text-primary tracking-tight">Tambah Klien Baru</h2>
        <p className="text-on-surface-variant font-medium mt-1">Masukkan informasi detail klien untuk proses administrasi kenotariatan.</p>
      </div>

      <div className="bg-white border border-outline-variant shadow-sm rounded-2xl overflow-hidden">
        <div className="px-8 py-5 border-b border-outline-variant bg-surface-container-low flex items-center gap-3">
          <Plus size={20} className="text-primary" />
          <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Informasi Identitas</h3>
        </div>
        
        <form className="p-8 space-y-8" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Nama Lengkap</label>
              <input 
                required
                className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none transition-all"
                placeholder="Contoh: Budi Santoso"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">No. Telepon</label>
              <input 
                className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none transition-all"
                placeholder="0812 XXXX XXXX"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Email</label>
              <input 
                className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none transition-all"
                placeholder="budi.santoso@email.com"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Jenis Layanan</label>
              <select 
                required
                className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none appearance-none cursor-pointer"
                value={formData.serviceType}
                onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
              >
                <option value="" disabled>Pilih Layanan</option>
                <option value="Akta Jual Beli">Akta Jual Beli</option>
                <option value="Pendirian PT">Pendirian PT</option>
                <option value="Legalitas Dokumen">Legalitas Dokumen</option>
                <option value="Warisan">Warisan</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface block">Alamat Lengkap</label>
            <textarea 
              className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none transition-all"
              placeholder="Jl. Sudirman No. 123, Jakarta Selatan"
              rows={4}
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
          </div>

          <div className="pt-8 border-t border-outline-variant flex items-center justify-end gap-4">
            <button 
              type="button"
              onClick={onCancel}
              className="px-8 py-3 font-bold text-slate-500 hover:text-primary transition-colors text-sm"
            >
              Batal
            </button>
            <button 
              type="submit"
              className="px-10 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-container transition-all shadow-lg active:scale-95 flex items-center gap-3 text-sm"
            >
              <Save size={18} />
              Simpan Data
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InfoCard 
          icon={<ShieldCheck size={24} />} 
          title="Keamanan Data" 
          description="Seluruh data klien dienkripsi sesuai standar hukum kenotariatan." 
        />
        <InfoCard 
          icon={<TrendingUp size={24} />} 
          title="Proses Cepat" 
          description="Layanan akan langsung masuk ke antrean verifikasi notaris." 
        />
        <InfoCard 
          icon={<History size={24} />} 
          title="Auto-Archive" 
          description="Sistem akan mengarsipkan dokumen secara otomatis setelah selesai." 
        />
      </div>
    </div>
  );
}

function InfoCard({ icon, title, description }: any) {
  return (
    <div className="p-6 bg-secondary-container/20 rounded-2xl border border-secondary-container flex flex-col gap-3">
      <div className="text-primary">{icon}</div>
      <h4 className="text-sm font-bold text-primary">{title}</h4>
      <p className="text-xs text-on-surface-variant font-medium leading-relaxed">{description}</p>
    </div>
  );
}