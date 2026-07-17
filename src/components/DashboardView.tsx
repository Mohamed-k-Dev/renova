import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  TrendingUp, TrendingDown, DollarSign, ShoppingBasket, UserPlus, 
  ChevronRight, MoreVertical, LayoutDashboard, Archive, ShoppingBag, 
  BarChart3, Users, Settings, LifeBuoy, LogOut, FileText, Calendar, Truck 
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface DashboardViewProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

export default function DashboardView({ orders, setOrders }: DashboardViewProps) {
  const [selectedYear, setSelectedYear] = useState('Current Year');
  const [reportGenerated, setReportGenerated] = useState(false);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  // Dynamic KPIs calculations based on actual orders
  const totalRevenueVal = orders
    .filter(o => o.status !== 'rejected' && o.status !== 'Cancelled')
    .reduce((acc, o) => acc + o.subtotal, 0);

  const activeOrdersCount = orders
    .filter(o => o.status === 'pending' || o.status === 'Processing')
    .length;

  const uniqueCustomersCount = new Set(orders.map(o => o.fullName)).size;

  // Stats data
  const kpis = [
    {
      id: 'total-revenue',
      title: 'Total Revenue',
      value: `$${totalRevenueVal.toLocaleString()}`,
      change: '+12.5%',
      isPositive: true,
      icon: DollarSign,
      color: 'text-primary bg-primary/10 border-primary/20'
    },
    {
      id: 'active-orders',
      title: 'Active Orders',
      value: activeOrdersCount.toString(),
      change: '+8.2%',
      isPositive: true,
      icon: ShoppingBasket,
      color: 'text-secondary bg-secondary/10 border-secondary/20'
    },
    {
      id: 'new-customers',
      title: 'New Customers',
      value: uniqueCustomersCount.toString(),
      change: '+5.4%',
      isPositive: true,
      icon: UserPlus,
      color: 'text-tertiary bg-tertiary/10 border-tertiary/20'
    }
  ];

  // Recharts Monthly growth data
  const monthlyData = [
    { name: 'Jan', revenue: 42000 },
    { name: 'Feb', revenue: 58000 },
    { name: 'Mar', revenue: 49000 },
    { name: 'Apr', revenue: 78000 },
    { name: 'May', revenue: 63000 },
    { name: 'Jun', revenue: 94000 },
    { name: 'Jul', revenue: Math.max(82000, totalRevenueVal) }
  ];

  // Recharts pie chart data with High Density colors matching Sky, Emerald, and Purple
  const pieData = [
    { name: 'Educational', value: 60, color: '#0ea5e9' }, // Sky 500
    { name: 'Industrial', value: 25, color: '#10b981' },  // Emerald 500
    { name: 'Support', value: 15, color: '#a855f7' }     // Purple 500
  ];

  const handleGenerateReport = () => {
    setReportGenerated(true);
    setTimeout(() => setReportGenerated(false), 5000);
  };

  const handleUpdateStatus = (id: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case 'Completed':
      case 'delivered':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Processing':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case 'Cancelled':
      case 'rejected':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      case 'pending':
      default:
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
    }
  };

  return (
    <div id="dashboard-view" className="bg-brand-bg text-brand-dark min-h-screen pt-20 flex flex-col md:flex-row">
      
      {/* SECONDARY SIDEBAR: EcoAdmin system navigation */}
      <aside id="dashboard-sidebar" className="w-full md:w-64 bg-brand-card border-r border-brand-border flex flex-col justify-between py-6 shrink-0 md:sticky md:top-20 h-auto md:h-[calc(100vh-80px)] overflow-y-auto z-40">
        
        <div>
          {/* Admin title */}
          <div className="px-6 pb-6 border-b border-brand-border">
            <h1 className="font-display text-lg font-extrabold text-primary flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
              EcoAdmin
            </h1>
            <p className="text-brand-muted font-sans text-xs mt-1">System Controller</p>
          </div>

          {/* Nav groups */}
          <nav className="space-y-1.5 px-3 pt-6" id="dashboard-nav-group">
            <a href="#dashboard" className="flex items-center px-4 py-2.5 text-brand-muted hover:bg-brand-bg rounded-lg transition-all text-xs font-semibold">
              <LayoutDashboard className="w-4 h-4 mr-3" />
              <span>Dashboard</span>
            </a>
            <a href="#inventory" className="flex items-center px-4 py-2.5 text-brand-muted hover:bg-brand-bg rounded-lg transition-all text-xs font-semibold">
              <Archive className="w-4 h-4 mr-3" />
              <span>Inventory</span>
            </a>
            <a href="#orders" className="flex items-center px-4 py-2.5 text-brand-muted hover:bg-brand-bg rounded-lg transition-all text-xs font-semibold">
              <ShoppingBag className="w-4 h-4 mr-3" />
              <span>Orders</span>
            </a>
            
            {/* Active page (Analytics) colored in Mint Green / Emerald theme */}
            <a href="#analytics" className="flex items-center px-4 py-2.5 bg-primary/10 text-primary border-l-4 border-primary rounded-r-lg transition-all text-xs font-bold">
              <BarChart3 className="w-4 h-4 mr-3 text-primary animate-pulse" />
              <span>Analytics</span>
            </a>

            <a href="#customers" className="flex items-center px-4 py-2.5 text-brand-muted hover:bg-brand-bg rounded-lg transition-all text-xs font-semibold">
              <Users className="w-4 h-4 mr-3" />
              <span>Customers</span>
            </a>
            <a href="#settings" className="flex items-center px-4 py-2.5 text-brand-muted hover:bg-brand-bg rounded-lg transition-all text-xs font-semibold">
              <Settings className="w-4 h-4 mr-3" />
              <span>Settings</span>
            </a>
          </nav>
        </div>

        {/* Bottom Sidebar actions */}
        <div className="px-3 space-y-3 pt-6 border-t border-brand-border">
          <button
            onClick={handleGenerateReport}
            className="w-full bg-primary text-white py-3 rounded-xl font-display text-xs font-bold hover:bg-primary-dark hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            Generate Report
          </button>

          <div className="space-y-1">
            <a href="#help" className="flex items-center px-4 py-2 text-brand-muted hover:bg-brand-bg rounded-lg transition-all text-xs font-semibold">
              <LifeBuoy className="w-4 h-4 mr-3" />
              Help Center
            </a>
            <button 
              onClick={() => alert('Logout simulated.')}
              className="w-full flex items-center px-4 py-2 text-brand-muted hover:bg-rose-500/10 hover:text-rose-600 dark:hover:bg-rose-950/30 dark:hover:text-rose-400 rounded-lg transition-all text-xs font-semibold text-left cursor-pointer"
            >
              <LogOut className="w-4 h-4 mr-3" />
              Logout
            </button>
          </div>
        </div>

      </aside>

      {/* MAIN CANVAS: Analytics content area */}
      <main className="flex-1 p-6 md:p-10 space-y-8" id="dashboard-canvas">
        
        {/* Header toolbar */}
        <header id="dashboard-header" className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-dark tracking-tight">
              Performance Analytics
            </h2>
            <p className="text-brand-muted font-sans text-xs md:text-sm mt-1">
              Real-time overview of EcoCycle operations and growth.
            </p>
          </div>

          <div className="flex items-center gap-3.5" id="dashboard-toolbar-right">
            <div className="flex items-center bg-brand-card border border-brand-border px-4 py-2 rounded-full shadow-2xs font-sans text-xs font-semibold text-brand-dark">
              <Calendar className="w-4 h-4 text-primary mr-2" />
              <span>Jan 01 - Jan 31, 2024</span>
            </div>
            
            {/* User Profile Avatar */}
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 shrink-0 shadow-xs cursor-pointer hover:border-primary transition-colors">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB53ouPYG1gzXJMeaZZzNQ6rzcHEAYF3OqqzvCZlmmjkasFD0mM6pl45RoYfgpE2qs7Xw8a1Z9SoA5g6_LPnvBwpt0MJrrbT6dTCz77gONhGWj1k9layumrJLJdX6YsA95iCpRooEDbx662u0VwrftEJ2sCyWa3D_rUSgN_mFLc9FM4bA2PzQ21xjV5GUwqBEaWU4b-YG_6-zNUMqX6nd0IHKNQOGosHVDfLmurTEoOacztVyQyLfpiK41SiMFHj5Pfwgltp1t-Bg" 
                alt="EcoAdmin user avatar portrait" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Feedback for report generation */}
        {reportGenerated && (
          <motion.div 
            id="report-toast"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary font-sans text-xs font-semibold flex items-center justify-between"
          >
            <span>📈 A comprehensive Excel sheet was successfully generated and filed to administrative reports database.</span>
            <button className="underline cursor-pointer" onClick={() => setReportGenerated(false)}>Dismiss</button>
          </motion.div>
        )}

        {/* KPI Cards section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6" id="dashboard-kpi-grid">
          {kpis.map((kpi) => (
            <div 
              key={kpi.id}
              id={`kpi-${kpi.id}`}
              className="bg-brand-card rounded-2xl p-6 border border-brand-border shadow-2xs relative overflow-hidden group hover:border-primary/40 transition-all"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-brand-muted font-sans text-xs font-bold uppercase tracking-wider">
                    {kpi.title}
                  </p>
                  <h3 className="font-display text-3xl font-extrabold text-brand-dark mt-2">
                    {kpi.value}
                  </h3>
                </div>
                <div className={`p-3 rounded-xl border shrink-0 ${kpi.color}`}>
                  <kpi.icon className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1.5 font-sans text-xs">
                <span className={`font-bold flex items-center gap-0.5 ${kpi.isPositive ? 'text-primary' : 'text-rose-400'}`}>
                  {kpi.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  {kpi.change}
                </span>
                <span className="text-brand-muted">vs last month</span>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </section>

        {/* CHARTS CONTAINER: Sales Growth (Bar) & Revenue Share (Donut) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="dashboard-charts-container">
          
          {/* Monthly Sales Growth Bar Chart */}
          <div className="lg:col-span-8 bg-brand-card rounded-2xl p-6 md:p-8 border border-brand-border shadow-2xs flex flex-col justify-between min-h-[420px]" id="sales-growth-chart-panel">
            
            <div className="flex justify-between items-center mb-6">
              <div>
                <h4 className="font-display text-base md:text-lg font-bold text-brand-dark">
                  Monthly Sales Growth
                </h4>
                <p className="text-brand-muted font-sans text-xs mt-1">
                  Revenue trends across major quarters.
                </p>
              </div>
              <select
                id="chart-year-select"
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  alert(`Filter updated: chart values loaded for ${e.target.value}.`);
                }}
                className="bg-brand-bg border border-brand-border rounded-lg px-3 py-1.5 font-sans text-xs font-semibold text-brand-dark focus:outline-none"
              >
                <option>Current Year</option>
                <option>2023</option>
                <option>2022</option>
              </select>
            </div>

            {/* Recharts Bar chart */}
            <div className="flex-1 min-h-[260px] w-full" id="monthly-sales-chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--brand-border)" />
                  <XAxis dataKey="name" stroke="var(--brand-muted)" fontSize={11} tickLine={false} />
                  <YAxis stroke="var(--brand-muted)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                  <Tooltip 
                    formatter={(val) => [`$${val.toLocaleString()}`, 'Revenue']}
                    contentStyle={{ background: 'var(--brand-card)', borderRadius: '8px', border: '1px solid var(--brand-border)', color: 'var(--brand-dark)' }}
                  />
                  <Bar dataKey="revenue" fill="#0ea5e9" radius={[4, 4, 0, 0]} maxBarSize={36}>
                    {monthlyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 5 ? '#10b981' : '#0ea5e9'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

          </div>

          {/* Revenue Share Donut Chart */}
          <div className="lg:col-span-4 bg-brand-card rounded-2xl p-6 md:p-8 border border-brand-border shadow-2xs flex flex-col justify-between min-h-[420px]" id="revenue-share-chart-panel">
            
            <div>
              <h4 className="font-display text-base md:text-lg font-bold text-brand-dark">
                Revenue Share
              </h4>
              <p className="text-brand-muted font-sans text-xs mt-1">
                By product category.
              </p>
            </div>

            {/* Recharts Pie Donut Chart */}
            <div className="relative w-44 h-44 mx-auto my-6" id="revenue-donut-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => [`${val}%`, 'Share']} contentStyle={{ background: 'var(--brand-card)', borderRadius: '8px', border: '1px solid var(--brand-border)', color: 'var(--brand-dark)' }} />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Central absolute label matching original layout */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-display text-2xl font-extrabold text-brand-dark">100%</span>
                <span className="text-brand-muted font-sans text-[10px] uppercase font-bold tracking-wider">Total</span>
              </div>
            </div>

            {/* Legend Labels */}
            <div className="space-y-2.5 pt-4 border-t border-brand-border" id="donut-legend">
              {pieData.map((item, index) => (
                <div key={index} className="flex items-center justify-between font-sans text-xs">
                  <div className="flex items-center">
                    <span className="w-2.5 h-2.5 rounded-full mr-2 shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-brand-muted font-semibold">{item.name}</span>
                  </div>
                  <span className="font-bold text-brand-dark">{item.value}%</span>
                </div>
              ))}
            </div>

          </div>

        </section>

        {/* RECENT ORDERS TABLE */}
        <section className="bg-brand-card rounded-2xl border border-brand-border shadow-2xs overflow-hidden" id="recent-orders-panel">
          
          <div className="p-6 md:p-8 border-b border-brand-border flex justify-between items-center">
            <div>
              <h4 className="font-display text-base md:text-lg font-bold text-brand-dark">
                Recent Orders
              </h4>
              <p className="text-brand-muted font-sans text-xs mt-1">Latest transactions logs.</p>
            </div>
            <button 
              onClick={() => alert('Viewing all administrative transaction ledgers.')}
              className="text-primary hover:text-primary-dark font-display text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left" id="orders-table">
              <thead className="bg-brand-bg border-b border-brand-border font-sans text-[11px] font-bold text-brand-muted uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-xs md:text-sm font-sans" id="orders-tbody">
                {orders.map((o) => {
                  const initials = o.fullName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
                  const isExpanded = expandedOrderId === o.id;
                  
                  return (
                    <React.Fragment key={o.id}>
                      <tr 
                        onClick={() => setExpandedOrderId(isExpanded ? null : o.id)}
                        className="hover:bg-brand-bg transition-colors cursor-pointer border-b border-brand-border"
                      >
                        <td className="px-6 py-4.5 font-bold text-brand-dark">
                          #{o.id}
                        </td>
                        <td className="px-6 py-4.5">
                          <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-3 font-display font-bold text-xs shadow-xs">
                              {initials}
                            </div>
                            <div>
                              <span className="font-bold text-brand-dark block">{o.fullName}</span>
                              <span className="text-[10px] text-brand-muted block">{o.email || o.phone}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4.5">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusStyle(o.status)}`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="px-6 py-4.5 text-brand-muted font-medium">
                          {o.date}
                        </td>
                        <td className="px-6 py-4.5 font-bold text-brand-dark">
                          ${o.subtotal.toLocaleString()}
                        </td>
                        <td className="px-6 py-4.5 text-right">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedOrderId(isExpanded ? null : o.id);
                            }}
                            className="text-primary hover:text-white dark:hover:text-white bg-brand-bg hover:bg-primary px-3 py-1.5 rounded-lg transition-all text-xs font-bold cursor-pointer border border-brand-border"
                          >
                            {isExpanded ? 'Hide' : 'Manage'}
                          </button>
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="bg-brand-bg/40">
                          <td colSpan={6} className="px-6 py-6 border-t border-b border-brand-border">
                            <div className="space-y-6 text-brand-dark">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Customer Details Block */}
                                <div className="space-y-3 bg-brand-bg p-5 rounded-2xl border border-brand-border">
                                  <h5 className="font-display text-xs font-extrabold text-primary uppercase tracking-wider flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                                    Customer & Shipping Profile
                                  </h5>
                                  <div className="grid grid-cols-1 gap-y-2.5 text-xs font-sans">
                                    <div>
                                      <span className="text-brand-muted font-bold block mb-0.5">Full Name</span>
                                      <span className="text-brand-dark font-semibold text-sm">{o.fullName}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <span className="text-brand-muted font-bold block mb-0.5">Email</span>
                                        <span className="text-brand-dark font-semibold">{o.email || 'N/A'}</span>
                                      </div>
                                      <div>
                                        <span className="text-brand-muted font-bold block mb-0.5">Phone</span>
                                        <span className="text-brand-dark font-semibold">{o.phone}</span>
                                      </div>
                                    </div>
                                    <div>
                                      <span className="text-brand-muted font-bold block mb-0.5">Shipping Address</span>
                                      <span className="text-brand-dark font-semibold leading-relaxed">{o.address}, {o.city}</span>
                                    </div>
                                    {o.notes && (
                                      <div>
                                        <span className="text-amber-500 font-bold block mb-0.5">Delivery Notes</span>
                                        <span className="text-amber-700 font-medium leading-relaxed bg-amber-500/10 px-2.5 py-1.5 rounded-lg border border-amber-500/20 block italic">
                                          "{o.notes}"
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Action and Status Change Block */}
                                <div className="space-y-4 bg-brand-bg p-5 rounded-2xl border border-brand-border">
                                  <h5 className="font-display text-xs font-extrabold text-primary uppercase tracking-wider flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    Management Actions
                                  </h5>
                                  
                                  <div className="space-y-2">
                                    <p className="text-xs font-sans text-brand-muted font-bold">Update Order Status</p>
                                    <div className="flex flex-wrap gap-2 pt-1">
                                      {(['pending', 'delivered', 'rejected', 'Completed', 'Processing', 'Cancelled'] as OrderStatus[]).map((status) => {
                                        const isActive = o.status === status;
                                        return (
                                          <button
                                            key={status}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleUpdateStatus(o.id, status);
                                            }}
                                            className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                                              isActive
                                                ? getStatusStyle(status)
                                                : 'bg-brand-card text-brand-muted border-brand-border hover:text-brand-dark hover:border-primary'
                                            }`}
                                          >
                                            {status}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>

                                  <div className="pt-3 border-t border-brand-border">
                                    <p className="text-xs font-sans text-brand-muted font-bold">Logistics Verification</p>
                                    <div className="text-xs font-sans text-brand-dark font-semibold mt-1 flex items-center gap-2">
                                      <Truck className="w-4 h-4 text-emerald-500 shrink-0" />
                                      <span>Cash on Delivery (COD) to carrier</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Products List Block */}
                              <div className="bg-brand-card rounded-2xl border border-brand-border overflow-hidden">
                                <div className="bg-brand-bg px-4 py-3 border-b border-brand-border flex justify-between items-center">
                                  <h5 className="font-display text-xs font-extrabold text-brand-dark">Purchased Items ({o.items.length})</h5>
                                  <span className="text-[10px] text-brand-muted font-mono font-bold">Order Subtotal: ${o.subtotal.toLocaleString()}</span>
                                </div>
                                <div className="divide-y divide-brand-border">
                                  {o.items.map((item, idx) => (
                                    <div key={idx} className="p-4 flex items-center justify-between gap-4 flex-wrap md:flex-nowrap">
                                      <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-brand-bg border border-brand-border shrink-0">
                                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                          <p className="text-xs font-bold text-brand-dark">{item.name}</p>
                                          <p className="text-[10px] text-brand-muted mt-0.5">Configuration: {item.configuration}</p>
                                        </div>
                                      </div>

                                      <div className="flex items-center gap-6 text-xs text-right shrink-0">
                                        <div>
                                          <p className="text-[10px] text-brand-muted font-bold uppercase">Qty</p>
                                          <p className="text-brand-dark font-bold mt-0.5">{item.quantity}x</p>
                                        </div>
                                        <div>
                                          <p className="text-[10px] text-brand-muted font-bold uppercase">Unit Price</p>
                                          <p className="text-brand-dark font-bold mt-0.5">${item.price.toLocaleString()}</p>
                                        </div>
                                        <div>
                                          <p className="text-[10px] text-primary font-bold uppercase">Subtotal</p>
                                          <p className="text-primary font-bold mt-0.5">${(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

        </section>

      </main>

    </div>
  );
}
