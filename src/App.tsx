/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Calendar, 
  LogOut, 
  Bell, 
  Settings, 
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
  Cloud,
  Eye,
  Mail,
  Lock,
  ArrowRight,
  Save,
  CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewType, Client, Activity, WaitingClient } from './types';
import { MOCK_CLIENTS, MOCK_ACTIVITIES, MOCK_WAITING_LIST } from './constants';

export default function App() {
  const [view, setView] = useState<ViewType>('login');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  if (view === 'login') {
    return <LoginView onLogin={() => setView('dashboard')} />;
  }

  return (
    <div className="min-h-screen flex text-on-surface">
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full bg-primary text-on-primary w-sidebar-width flex flex-col justify-between transition-all duration-300 z-50`}>
        <div>
          <div className="px-6 py-8 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
              <Gavel size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold leading-none tracking-tight">LexNotary</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Legal Management</p>
            </div>
          </div>

          <nav className="mt-4 px-3 space-y-1">
            <NavItem 
              active={view === 'dashboard'} 
              onClick={() => setView('dashboard')}
              icon={<LayoutDashboard size={20} />}
              label="Dashboard"
            />
            <NavItem 
              active={view === 'clients' || view === 'add-client'} 
              onClick={() => setView('clients')}
              icon={<Users size={20} />}
              label="Data Klien"
            />
            <NavItem 
              active={false} 
              onClick={() => {}}
              icon={<FileText size={20} />}
              label="Dokumen"
            />
             <NavItem 
              active={false} 
              onClick={() => {}}
              icon={<Calendar size={20} />}
              label="Penjadwalan"
            />
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBt-ITMB0HjSWnBzwxe6TUrvpha4IFuUa25nnIvbYrL7v69GJcXeUVWTI7q3aB3BKQLGoQNzNhNsQamTdraYKnoej1VKxHfYL_a2KO4BI13yb2-d3zqyy8aqms1tce5H9480teCMNZb7EF6C6VsHQJHwmV_G2CE3qIl5O0k0jP8y0-iVJ9ldU77f_gKmVeoRfiTZTw8qTSvUvZnU9gpspQbiFRCSH0974X8BJnl9Dae6nTHS5ar_UHTuuLzxSR2PY2KjkD13EHA18M"
              alt="Bambang Wijaya"
              className="w-10 h-10 rounded-full border-2 border-slate-700"
            />
            <div className="overflow-hidden">
              <p className="font-medium truncate text-white">Bambang Wijaya</p>
              <p className="text-slate-500 text-xs truncate">Notaris Senior</p>
            </div>
          </div>
          <button 
            onClick={() => setView('login')}
            className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg w-full transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-sidebar-width flex-1 flex flex-col bg-surface overflow-x-hidden min-h-screen">
        {/* Header */}
        <header className="h-16 bg-white border-b border-outline-variant flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-primary">
              {view === 'dashboard' ? 'Dashboard' : view === 'clients' ? 'Data Klien' : 'Tambah Klien Baru'}
            </h2>
            <div className="h-4 w-px bg-outline-variant" />
            <p className="text-on-surface-variant text-sm font-medium">
              {view === 'add-client' ? 'Manajemen Rekor Hukum' : 'LexNotary System v1.2'}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative w-72 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" size={16} />
              <input 
                placeholder="Cari klien atau dokumen..."
                className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-all relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white" />
              </button>
              <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-all">
                <Settings size={20} />
              </button>
            </div>
            <div className="h-8 w-px bg-outline-variant" />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuARBdOQdXNDu60iuVRd6HQJLh-LH7BJSqOwpB8O_hSyf1hlML-DI9CcsbhxY_uDNiOKIHAViCXPWsgOzfqfBNj5uUkA9t4v-foMiE1faE412Hw1hrdcN4P1KJa3Ma7KFaNlEBwTrUovyLUrN6zZHzFcaP3ebWoFGGO0PgL9KbhLdFZ2cyLDMswckvOU4tnK_rH_WJ242FHka40ivpZ3Ddaz7NGkULDkuQRgLgwQgctkyxXtYDVWAniLz7aSmx-L7OkTm7MlKtTe_f0"
              className="w-8 h-8 rounded-full border border-outline-variant"
              alt="Profile"
            />
          </div>
        </header>

        <div className="p-8 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {view === 'dashboard' && <DashboardView onNewClient={() => setView('add-client')} />}
              {view === 'clients' && <ClientsListView onAddClient={() => setView('add-client')} />}
              {view === 'add-client' && <AddClientView onCancel={() => setView('clients')} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="px-8 py-4 border-t border-outline-variant bg-white text-center">
          <p className="text-xs text-on-surface-variant">© 2023 LexNotary Digital Systems. Seluruh hak cipta dilindungi. Versi Enterprise 1.2.0</p>
        </footer>
      </main>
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

function LoginView({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-[440px] flex flex-col gap-8">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="flex items-center gap-2 mb-2">
            <Gavel size={32} className="text-primary" />
            <span className="text-2xl font-bold tracking-tight text-primary">LexNotary</span>
          </div>
          <h1 className="text-2xl font-bold text-on-surface">Welcome Back</h1>
          <p className="text-on-surface-variant font-medium">Access your secure notary management dashboard</p>
        </div>

        <main className="login-card bg-surface-container-lowest border border-outline-variant p-8 rounded-xl">
          <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-on-surface" htmlFor="email">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={20} />
                <input 
                  type="email" 
                  id="email" 
                  placeholder="name@firm.com"
                  className="w-full pl-11 pr-4 py-3 border border-outline-variant rounded-lg focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline-variant"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-on-surface" htmlFor="password">Password</label>
                <a href="#" className="text-sm font-semibold text-primary hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={20} />
                <input 
                  type="password" 
                  id="password" 
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 border border-outline-variant rounded-lg focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline-variant"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary" />
              <label htmlFor="remember" className="text-sm text-on-surface-variant select-none">Remember this device for 30 days</label>
            </div>

            <button 
              type="submit"
              className="w-full bg-primary text-on-primary font-semibold py-3 rounded-lg hover:bg-primary-container transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <span>Login</span>
              <ArrowRight size={18} />
            </button>
          </form>
        </main>

        <footer className="flex justify-center gap-6 py-4">
          <a href="#" className="text-xs text-outline hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-outline hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="text-xs text-outline hover:text-primary transition-colors">Help Center</a>
        </footer>
      </div>
    </div>
  );
}

function DashboardView({ onNewClient }: { onNewClient: () => void }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-primary">Ringkasan Operasional</h2>
          <p className="text-on-surface-variant mt-1">Selamat datang kembali, berikut perkembangan kantor Anda hari ini.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onNewClient}
            className="bg-primary text-on-primary px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 shadow-lg active:scale-95 transition-all"
          >
            <Plus size={18} />
            Klien Baru
          </button>
          <button className="border border-outline text-on-surface-variant px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 hover:bg-white transition-all">
            <LogOut size={18} className="rotate-180" />
            Laporan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Users size={24} />} 
          label="Total Klien" 
          value="1,248" 
          trend="+12%" 
          color="bg-secondary-container" 
          iconColor="text-on-secondary-container" 
          progress={70}
        />
        <StatCard 
          icon={<Plus size={24} />} 
          label="Klien Baru" 
          value="34" 
          trend="+5%" 
          color="bg-tertiary-container" 
          iconColor="text-on-tertiary-container" 
          subtitle="Bulan ini dibandingkan bulan lalu"
        />
        <StatCard 
          icon={<CheckCircle2 size={24} />} 
          label="Layanan Aktif" 
          value="156" 
          trend="Aktif" 
          color="bg-primary-container" 
          iconColor="text-on-primary-container"
          avatars={true}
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
          <div className="h-[300px] w-full relative">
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
              
              {[133, 266, 399, 532, 665].map((x, i) => {
                const ys = [220, 150, 180, 80, 110];
                return <circle key={i} cx={x} cy={ys[i]} r="4" fill="#1a2b3c" />;
              })}
              <circle cx="800" cy="40" r="5" fill="#1a2b3c" stroke="white" strokeWidth="2" />
            </svg>
            <div className="flex justify-between mt-4 text-xs font-semibold text-on-surface-variant">
              <span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-primary">Aktivitas Terakhir</h3>
            <button className="text-sm font-semibold text-blue-600 hover:underline">Lihat Semua</button>
          </div>
          <div className="space-y-6">
            {MOCK_ACTIVITIES.map((activity, i) => (
              <div key={activity.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-2 h-2 ${activity.color} rounded-full mt-2`} />
                  {i !== MOCK_ACTIVITIES.length - 1 && <div className="w-px h-full bg-outline-variant mt-1" />}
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

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-4 bg-primary text-on-primary p-8 rounded-xl shadow-lg relative overflow-hidden group">
          <div className="relative z-10">
            <h4 className="text-lg font-bold">Upgrade Cloud</h4>
            <p className="text-sm opacity-80 mt-2">Sisa penyimpanan: 12GB dari 100GB. Segera perbarui paket Anda.</p>
            <button className="mt-8 bg-white text-primary px-6 py-2.5 rounded-lg font-bold w-full hover:bg-surface-bright transition-all active:scale-95 shadow-lg">
              Perbarui Sekarang
            </button>
          </div>
          <Cloud className="absolute -right-8 -bottom-8 w-40 h-40 opacity-10 group-hover:scale-110 transition-transform duration-700" />
        </div>
        
        <div className="col-span-12 md:col-span-8 bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
          <div className="p-6 border-b border-outline-variant">
            <h3 className="text-lg font-semibold text-primary">Daftar Tunggu Tanda Tangan</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                  <th className="px-6 py-4">Klien</th>
                  <th className="px-6 py-4">Jenis Dokumen</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {MOCK_WAITING_LIST.map((item) => (
                  <tr key={item.id} className="group hover:bg-surface-container-low transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-xs text-primary">
                          {item.initials}
                        </div>
                        <span className="font-semibold text-sm">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-on-surface-variant">{item.docType}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${item.status === 'MENDESAK' ? 'bg-error-container text-on-error-container' : 'bg-secondary-container text-on-secondary-container'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-primary hover:bg-surface-container rounded-lg transition-all">
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

function ClientsListView({ onAddClient }: { onAddClient: () => void }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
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
              {MOCK_CLIENTS.map((client) => (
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
                      <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-all">
                        <Settings size={18} />
                      </button>
                      <button className="p-2 text-error hover:bg-error-container rounded-lg transition-all">
                        <FileText size={18} className="text-error" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-between">
          <span className="text-xs font-medium text-on-surface-variant">Menampilkan 1-5 dari 42 klien</span>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-outline-variant rounded-lg hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-1">
              <button className="w-10 h-10 bg-primary text-on-primary rounded-lg font-bold text-sm shadow-md">1</button>
              <button className="w-10 h-10 hover:bg-white border border-transparent hover:border-outline-variant rounded-lg font-semibold text-sm text-secondary transition-all">2</button>
              <button className="w-10 h-10 hover:bg-white border border-transparent hover:border-outline-variant rounded-lg font-semibold text-sm text-secondary transition-all">3</button>
              <span className="px-2 text-secondary">...</span>
              <button className="w-10 h-10 hover:bg-white border border-transparent hover:border-outline-variant rounded-lg font-semibold text-sm text-secondary transition-all">9</button>
            </div>
            <button className="p-2 border border-outline-variant rounded-lg hover:bg-white transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard icon={<Users size={24} />} bg="bg-primary-container" iconColor="text-on-primary-container" label="TOTAL KLIEN" value="1,284" />
        <SummaryCard icon={<ShieldCheck size={24} />} bg="bg-secondary-container" iconColor="text-on-secondary-container" label="TERVERIFIKASI" value="98%" />
        <SummaryCard icon={<History size={24} />} bg="bg-tertiary-container" iconColor="text-on-tertiary-container" label="KLIEN BARU (BULAN INI)" value="+24" />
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

function AddClientView({ onCancel }: { onCancel: () => void }) {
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
        
        <form className="p-8 space-y-8" onSubmit={(e) => { e.preventDefault(); onCancel(); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Nama Lengkap</label>
              <input 
                className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none transition-all"
                placeholder="Contoh: Budi Santoso"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">No. Telepon</label>
              <input 
                className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none transition-all"
                placeholder="0812 XXXX XXXX"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Email</label>
              <input 
                className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none transition-all"
                placeholder="budi.santoso@email.com"
                type="email"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface block">Jenis Layanan</label>
              <select className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none appearance-none cursor-pointer">
                <option disabled selected>Pilih Layanan</option>
                <option>Akta Jual Beli</option>
                <option>Pendirian PT</option>
                <option>Legalitas Dokumen</option>
                <option>Warisan</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface block">Alamat Lengkap</label>
            <textarea 
              className="w-full border border-outline-variant rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary bg-surface-container-lowest text-sm font-medium outline-none transition-all"
              placeholder="Jl. Sudirman No. 123, Jakarta Selatan"
              rows={4}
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

