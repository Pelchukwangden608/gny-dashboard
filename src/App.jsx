import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, Target, BarChart3, Zap, Award } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [floatingElements, setFloatingElements] = useState([]);

  useEffect(() => {
    const elements = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
    }));
    setFloatingElements(elements);
  }, []);

  const kpiData = [
    {
      title: "Annual Revenue from Treasury Management",
      target: "75,552,437.08",
      achieved: "69,207,282.99",
      achievementPercent: "-8%",
      color: "from-blue-500 to-blue-700",
      chartColor: "#3B82F6",
      accentColor: "#1E40AF",
      icon: DollarSign,
      chartType: "bar",
      quarterlyData: [
        { quarter: 'Q1', target: 18888109.27, actual: 35360859.74, achievement: 87 },
        { quarter: 'Q2', target: 37776218.54, actual: 47571870.17, achievement: 25.93 },
        { quarter: 'Q3', target: 56664327.81, actual: 61605980.17, achievement: 9 },
        { quarter: 'Q4', target: 75552437.08, actual: 69207282.99, achievement: -8 }
      ]
    },
    {
      title: "Revenue Per Employee",
      target: "21,586,410.59",
      achieved: "23,069,094.33",
      achievementPercent: "7%",
      color: "from-purple-500 to-purple-700",
      chartColor: "#A855F7",
      accentColor: "#581C87",
      icon: Users,
      chartType: "line",
      quarterlyData: [
        { quarter: 'Q1', target: 5396602.65, actual: 11786953.25, achievement: 118 },
        { quarter: 'Q2', target: 10793205.30, actual: 15857290.06, achievement: 46.92 },
        { quarter: 'Q3', target: 16189807.95, actual: 20535326.72, achievement: 27 },
        { quarter: 'Q4', target: 21586410.59, actual: 23069094.33, achievement: 7 }
      ]
    },
    {
      title: "Operating Efficiency",
      target: "73.20%",
      achieved: "36.64%",
      achievementPercent: "100%",
      color: "from-pink-500 to-rose-600",
      chartColor: "#EC4899",
      accentColor: "#831843",
      icon: TrendingUp,
      chartType: "area",
      isPercentage: true,
      quarterlyData: [
        { quarter: 'Q1', target: 18.30, actual: 16.02, achievement: 100 },
        { quarter: 'Q2', target: 36.60, actual: 27.76, achievement: 100 },
        { quarter: 'Q3', target: 54.90, actual: 33.92, achievement: 100 },
        { quarter: 'Q4', target: 73.20, actual: 36.64, achievement: 100 }
      ]
    },
    {
      title: "Profit Before CSD Overhead",
      target: "20,246,370.79",
      achieved: "43,850,583.62",
      achievementPercent: "117%",
      color: "from-green-500 to-emerald-600",
      chartColor: "#10B981",
      accentColor: "#065F46",
      icon: Target,
      chartType: "pie",
      quarterlyData: [
        { quarter: 'Q1', value: 29695012.61, fill: '#06B6D4' },
        { quarter: 'Q2', value: 34365584.28, fill: '#8B5CF6' },
        { quarter: 'Q3', value: 40710319.21, fill: '#EC4899' },
        { quarter: 'Q4', value: 43850583.62, fill: '#10B981' }
      ]
    }
  ];

  const formatNumber = (num) => {
    if (typeof num === 'string') return num;
    return num.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  };

  const CustomTooltip = ({ active, payload, isPercentage = false }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-4 rounded-xl shadow-2xl border border-purple-500/50 text-xs backdrop-blur-xl">
          <p className="font-bold text-white mb-2 flex items-center gap-2">
            <Zap className="w-3 h-3 text-yellow-400 animate-pulse" />
            {payload[0].payload.quarter}
          </p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: '#ffffff' }} className="font-semibold text-sm">
              {entry.name}: {isPercentage ? `${entry.value}%` : `Nu ${formatNumber(entry.value)}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-3 rounded-lg shadow-2xl border border-purple-500/50 text-xs backdrop-blur-xl">
          <p className="font-bold text-white">{payload[0].payload.quarter}</p>
          <p className="text-white font-semibold">Nu {formatNumber(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  const renderChart = (kpi) => {
    const isPercentage = kpi.isPercentage || kpi.title.includes('%');
    
    switch(kpi.chartType) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={kpi.quarterlyData} margin={{ top: 15, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={kpi.chartColor} stopOpacity={0.9} />
                  <stop offset="100%" stopColor={kpi.chartColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#4b5563" opacity={0.3} />
              <XAxis dataKey="quarter" tick={{ fill: '#ffffff', fontWeight: 'bold', fontSize: 11 }} stroke="#4b5563" />
              <YAxis tick={{ fill: '#ffffff', fontSize: 10 }} width={50} stroke="#4b5563" />
              <Tooltip content={<CustomTooltip isPercentage={isPercentage} />} cursor={{ stroke: kpi.chartColor, strokeWidth: 2 }} />
              <Legend wrapperStyle={{ paddingTop: '10px', fontWeight: 'bold', fontSize: '11px', color: '#ffffff' }} />
              <Line type="linear" dataKey="target" stroke={kpi.chartColor} strokeWidth={2} opacity={0.4} dot={{ fill: kpi.chartColor, r: 5 }} activeDot={{ r: 8, shadow: '0 0 10px rgba(0,0,0,0.5)' }} />
              <Line type="linear" dataKey="actual" stroke={kpi.chartColor} strokeWidth={3.5} dot={{ fill: kpi.chartColor, r: 6, shadow: '0 0 10px rgba(0,0,0,0.3)' }} activeDot={{ r: 10 }} />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'area':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={kpi.quarterlyData} margin={{ top: 15, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={kpi.chartColor} stopOpacity={0.9} />
                  <stop offset="100%" stopColor={kpi.chartColor} stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#4b5563" opacity={0.3} />
              <XAxis dataKey="quarter" tick={{ fill: '#ffffff', fontWeight: 'bold', fontSize: 11 }} stroke="#4b5563" />
              <YAxis tick={{ fill: '#ffffff', fontSize: 10 }} width={50} stroke="#4b5563" />
              <Tooltip content={<CustomTooltip isPercentage={isPercentage} />} cursor={{ fill: 'rgba(0,0,0,0.2)' }} />
              <Legend wrapperStyle={{ paddingTop: '10px', fontWeight: 'bold', fontSize: '11px', color: '#ffffff' }} />
              <Area type="linear" dataKey="target" fill="url(#areaGradient)" stroke={kpi.chartColor} strokeWidth={2} opacity={0.4} />
              <Area type="linear" dataKey="actual" fill="url(#areaGradient)" stroke={kpi.chartColor} strokeWidth={3} opacity={0.8} />
            </AreaChart>
          </ResponsiveContainer>
        );
      
      case 'pie':
        const pieColors = ['#06B6D4', '#8B5CF6', '#EC4899', '#10B981'];
        const pieData = kpi.quarterlyData.map((item, idx) => ({
          ...item,
          fill: pieColors[idx]
        }));
        
        return (
          <div className="w-full h-full flex flex-col">
            <ResponsiveContainer width="100%" height="70%">
              <PieChart>
                <defs>
                  {pieData.map((entry, idx) => (
                    <filter key={`shadow-${idx}`} id={`shadow-pie-${idx}`}>
                      <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.5" floodColor={entry.fill} />
                    </filter>
                  ))}
                </defs>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={85}
                  fill={kpi.chartColor}
                  dataKey="value"
                  isAnimationActive={true}
                  animationDuration={800}
                  animationEasing="ease-out"
                >
                  {pieData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.fill}
                      filter={`url(#shadow-pie-${index})`}
                      style={{ cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-around px-2 py-2">
              {pieData.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full shadow-lg" 
                    style={{ backgroundColor: entry.fill }}
                  ></div>
                  <span className="text-xs font-semibold text-gray-300">{entry.quarter}</span>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={kpi.quarterlyData} margin={{ top: 15, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id={`barGradient-${kpiData.indexOf(kpi)}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={kpi.chartColor} stopOpacity={1} />
                  <stop offset="100%" stopColor={kpi.chartColor} stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#4b5563" opacity={0.3} />
              <XAxis dataKey="quarter" tick={{ fill: '#ffffff', fontWeight: 'bold', fontSize: 11 }} stroke="#4b5563" />
              <YAxis tick={{ fill: '#ffffff', fontSize: 10 }} width={50} stroke="#4b5563" />
              <Tooltip content={<CustomTooltip isPercentage={isPercentage} />} cursor={{ fill: 'rgba(59, 130, 246, 0.15)' }} />
              <Legend wrapperStyle={{ paddingTop: '10px', fontWeight: 'bold', fontSize: '11px', color: '#ffffff' }} />
              <Bar dataKey="target" fill={kpi.chartColor} radius={[8, 8, 0, 0]} opacity={0.4} />
              <Bar dataKey="actual" fill={`url(#barGradient-${kpiData.indexOf(kpi)})`} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden">
      {/* Animated 3D Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-20">
        {/* Large Orbs */}
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/2 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" style={{animationDelay: '2s'}}></div>
        <div className="absolute -bottom-40 left-1/3 w-80 h-80 bg-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" style={{animationDelay: '4s'}}></div>
        
        {/* Grid Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-purple-900/10"></div>
      </div>

      <div style={{ width: '100%', maxWidth: '1400px', margin: '0 auto', padding: '30px 20px', position: 'relative', zIndex: 10 }}>
        {/* Header Section */}
        <div className="relative mb-8 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
          
          <div className="bg-gradient-to-br from-gray-900/95 to-slate-900/95 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-gray-700/50 group overflow-hidden relative">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl"></div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '30px', position: 'relative', zIndex: 10, flexWrap: 'wrap' }}>
              {/* Logo Section */}
              <div className="group/logo relative flex-shrink-0" style={{ width: '120px', height: '120px' }}>
                <div className="absolute -inset-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-xl opacity-75 group-hover/logo:opacity-100 group-hover/logo:blur-2xl transition-all duration-500 animate-pulse"></div>
                <div style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  boxShadow: '0 0 40px rgba(139, 92, 246, 0.6)',
                  transition: 'all 0.5s',
                  border: '2px solid rgba(255,255,255,0.15)',
                  position: 'relative',
                  background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2))'
                }} className="group-hover/logo:shadow-2xl group-hover/logo:scale-110 group-hover/logo:drop-shadow-2xl relative z-10">
                  <img 
                    src="/Group-29-1-1700x956.png" 
                    alt="GNY Logo" 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s'
                    }}
                    className="group-hover/logo:scale-125 filter drop-shadow-lg"
                  />
                </div>
              </div>

              {/* Title Section */}
              <div style={{ flex: 1, minWidth: '280px' }}>
                <h1 style={{ fontSize: '42px', fontWeight: 900, marginBottom: '8px', lineHeight: 1.2 }} className="relative">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient-shift">
                    GNY Treasury & Investment
                  </span>
                  <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full mt-2 animate-pulse"></div>
                </h1>
                <p style={{ color: '#a0aec0', fontSize: '15px', fontWeight: 600 }} className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-yellow-400" />
                  Q4 2025 - Quarterly Performance Report
                </p>
              </div>

              {/* Score Section */}
              <div style={{ textAlign: 'right', position: 'relative' }} className="group/score flex-shrink-0">
                <div className="absolute -inset-6 bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 rounded-2xl blur-2xl opacity-0 group-hover/score:opacity-50 transition-opacity duration-500"></div>
                <div style={{ fontSize: '12px', color: '#cbd5e1', fontWeight: 700, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }} className="relative z-10">Overall Score</div>
                <div style={{
                  fontSize: '56px',
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, #4ade80 0%, #10b981 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }} className="group-hover/score:scale-110 relative z-10 transition-transform duration-300 animate-pulse">
                  84.74%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          {kpiData.map((kpi, index) => {
            const Icon = kpi.icon;
            const isNegative = kpi.achievementPercent.includes('-');
            
            return (
              <div
                key={index}
                className="group relative"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Animated Gradient Border */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-gradient"></div>
                
                <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/40 p-6 relative overflow-hidden group-hover:border-purple-500/50 transition-all duration-500 group-hover:shadow-2xl group-hover:scale-[1.02]">
                  
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-2xl"></div>
                  </div>

                  <div className="relative z-10">
                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
                      <div className="relative" style={{ flexShrink: 0 }}>
                        <div className={`absolute -inset-3 bg-gradient-to-br ${kpi.color} rounded-xl blur-lg opacity-0 group-hover:opacity-75 transition-opacity duration-500`}></div>
                        <div className={`p-4 bg-gradient-to-br ${kpi.color} rounded-xl shadow-lg transform transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 relative z-10 hover:shadow-2xl`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontWeight: 800, color: '#f1f5f9', fontSize: '16px', marginBottom: '8px', lineHeight: 1.3 }}>{kpi.title}</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all duration-300 backdrop-blur-sm ${
                            isNegative ? 'bg-red-500/20 text-red-300 border border-red-400/50 group-hover:bg-red-500/30 group-hover:shadow-lg group-hover:shadow-red-500/50' : 'bg-green-500/20 text-green-300 border border-green-400/50 group-hover:bg-green-500/30 group-hover:shadow-lg group-hover:shadow-green-500/50'
                          }`}>
                            {isNegative ? <TrendingDown className="w-3.5 h-3.5" /> : <TrendingUp className="w-3.5 h-3.5" />}
                            {kpi.achievementPercent}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Target & Achieved */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
                      <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 p-4 rounded-xl border border-blue-500/30 transition-all duration-300 group-hover:border-blue-400/60 group-hover:shadow-lg group-hover:shadow-blue-500/20 hover:scale-105 group-hover:bg-blue-500/30">
                        <div style={{ fontSize: '11px', color: '#ffffff', fontWeight: 700, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Target</div>
                        <div style={{ fontSize: '14px', fontWeight: 900, color: '#ffffff', wordBreak: 'break-word' }}>
                          {kpi.isPercentage || kpi.title.includes('%') ? kpi.target : `Nu ${kpi.target}`}
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 p-4 rounded-xl border border-purple-500/30 transition-all duration-300 group-hover:border-purple-400/60 group-hover:shadow-lg group-hover:shadow-purple-500/20 hover:scale-105 group-hover:bg-purple-500/30">
                        <div style={{ fontSize: '11px', color: '#ffffff', fontWeight: 700, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Achieved</div>
                        <div style={{ fontSize: '14px', fontWeight: 900, color: '#ffffff', wordBreak: 'break-word' }}>
                          {kpi.isPercentage || kpi.achieved.includes('%') ? kpi.achieved : `Nu ${kpi.achieved}`}
                        </div>
                      </div>
                    </div>

                    {/* Chart */}
                    <div className="bg-gradient-to-br from-gray-700/30 to-gray-800/50 p-4 rounded-xl border border-gray-600/30 transition-all duration-300 group-hover:border-purple-500/40 group-hover:shadow-lg group-hover:shadow-purple-500/10 hover:from-gray-700/50 hover:to-gray-800/70" style={{ height: '300px' }}>
                      {renderChart(kpi)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Section */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
          
          <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/50 p-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"></div>

            <h2 style={{ fontSize: '24px', fontWeight: 900, color: '#f1f5f9', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 10 }}>
              <div className="relative p-3 rounded-lg group/icon">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg blur-lg opacity-0 group-hover/icon:opacity-75 transition-opacity duration-500"></div>
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-3 relative z-10 transition-transform duration-500 group-hover/icon:scale-110 group-hover/icon:rotate-6 shadow-lg">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
              </div>
              <span>Performance Overview</span>
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', position: 'relative', zIndex: 10 }}>
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 p-5 rounded-xl border border-blue-500/30 transition-all duration-300 hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-105 group/card">
                <div style={{ fontSize: '12px', color: '#93c5fd', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>Financial Perspectives</div>
                <div style={{ fontSize: '28px', fontWeight: 900, color: '#e0f2fe', marginBottom: '4px' }} className="group-hover/card:scale-110 transition-transform duration-300">53.24/60</div>
                <div style={{ fontSize: '12px', color: '#bfdbfe', fontWeight: 600 }}>88.73% Achievement</div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 p-5 rounded-xl border border-purple-500/30 transition-all duration-300 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-105 group/card">
                <div style={{ fontSize: '12px', color: '#e9d5ff', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>Stakeholder's Perspectives</div>
                <div style={{ fontSize: '28px', fontWeight: 900, color: '#f3e8ff', marginBottom: '4px' }} className="group-hover/card:scale-110 transition-transform duration-300">25.00/31</div>
                <div style={{ fontSize: '12px', color: '#ddd6fe', fontWeight: 600 }}>80.65% Achievement</div>
              </div>
              
              <div className="bg-gradient-to-br from-pink-500/20 to-pink-600/10 p-5 rounded-xl border border-pink-500/30 transition-all duration-300 hover:border-pink-400/60 hover:shadow-lg hover:shadow-pink-500/20 hover:scale-105 group/card">
                <div style={{ fontSize: '12px', color: '#fbcfe8', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>Organizational Management</div>
                <div style={{ fontSize: '28px', fontWeight: 900, color: '#fce7f3', marginBottom: '4px' }} className="group-hover/card:scale-110 transition-transform duration-300">6.50/9</div>
                <div style={{ fontSize: '12px', color: '#fbcfe8', fontWeight: 600 }}>72.22% Achievement</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-40px) translateX(-10px); }
          75% { transform: translateY(-20px) translateX(10px); }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;