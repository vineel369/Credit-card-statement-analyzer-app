import React, { useState, useEffect } from 'react';
import { CategoryBreakdown, ForecastPoint } from '../types';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import { 
  TrendingUp, Sparkles, Calendar, PieChart as PieIcon, Layers, Orbit, 
  ArrowLeft, Play, Pause, RotateCcw
} from 'lucide-react';

interface VisualCoreProps {
  categories: CategoryBreakdown[];
  forecast: ForecastPoint[];
  currencySymbol?: string;
}

interface CustomCategoryDetails {
  healthIndex: number; // 0-100 (percentage safe)
  avgDaily: number;
  velocity: 'High' | 'Steady' | 'Nominal';
  icon: string;
  transactions: { date: string; merchant: string; amount: number; isFlagged?: boolean }[];
  aiRecommendation: string;
}

// Pre-packaged dynamic generator for interactive slice analytics
const getCategoryMeta = (categoryName: string, amount: number): CustomCategoryDetails => {
  const nameLower = categoryName.toLowerCase();
  
  if (nameLower.includes('food') || nameLower.includes('dining') || nameLower.includes('restaurant') || nameLower.includes('groceries')) {
    return {
      healthIndex: 68,
      avgDaily: amount / 30,
      velocity: 'High',
      icon: '🍕',
      transactions: [
        { date: 'Jul 28', merchant: 'UberEats Prime Delivery', amount: 42.50 },
        { date: 'Jul 26', merchant: 'Whole Foods Market', amount: 112.40 },
        { date: 'Jul 25', merchant: 'Blue Bottle Coffee Craft', amount: 14.20 },
      ],
      aiRecommendation: 'Weekend luxury deliveries are driving 40% of this category. Converted to a local meal-prep model, you could reclaim roughly $180/mo.'
    };
  } else if (nameLower.includes('tech') || nameLower.includes('gear') || nameLower.includes('software') || nameLower.includes('digital') || nameLower.includes('equipment')) {
    return {
      healthIndex: 82,
      avgDaily: amount / 30,
      velocity: 'Steady',
      icon: '💻',
      transactions: [
        { date: 'Jul 29', merchant: 'AWS Cloud Console billing', amount: 124.90 },
        { date: 'Jul 24', merchant: 'Apple Store Digital Services', amount: 29.99 },
        { date: 'Jul 18', merchant: 'Github Copilot Subscription', amount: 10.00 },
      ],
      aiRecommendation: 'Unused software assets detected. Consolidating standard developer tiers to cloud student plans shaves off $35/month immediately.'
    };
  } else if (nameLower.includes('health') || nameLower.includes('fitness') || nameLower.includes('medical') || nameLower.includes('wellness')) {
    return {
      healthIndex: 94,
      avgDaily: amount / 30,
      velocity: 'Nominal',
      icon: '🌿',
      transactions: [
        { date: 'Jul 27', merchant: 'Equinox Fitness Club', amount: 180.00 },
        { date: 'Jul 22', merchant: 'Target Pharmacy RX', amount: 35.00 },
        { date: 'Jul 15', merchant: 'Sprouts Farmers Market organic', amount: 89.30 },
      ],
      aiRecommendation: 'Your fitness allocation is highly optimized. Maintain current wellness subscription schedules; velocity matches standard health indexes.'
    };
  } else if (nameLower.includes('entertainment') || nameLower.includes('media') || nameLower.includes('recreation') || nameLower.includes('fun')) {
    return {
      healthIndex: 55,
      avgDaily: amount / 30,
      velocity: 'High',
      icon: '🎬',
      transactions: [
        { date: 'Jul 28', merchant: 'LiveNation Ticket Sales', amount: 145.00 },
        { date: 'Jul 20', merchant: 'Steam Games Winter Bundle', amount: 59.99 },
        { date: 'Jul 15', merchant: 'Netflix premium subscription', amount: 22.99 },
      ],
      aiRecommendation: 'Multiple redundant entertainment streams detected. Retaining only active watch channels can redirect $45/mo to compounding capital.'
    };
  } else if (nameLower.includes('travel') || nameLower.includes('transport') || nameLower.includes('fuel') || nameLower.includes('automotive') || nameLower.includes('gas')) {
    return {
      healthIndex: 74,
      avgDaily: amount / 30,
      velocity: 'Steady',
      icon: '🚗',
      transactions: [
        { date: 'Jul 27', merchant: 'Chevron Fuel Depot', amount: 62.10 },
        { date: 'Jul 24', merchant: 'Uber Ride City Dispatch', amount: 24.50 },
        { date: 'Jul 12', merchant: 'Airbnb Booking Deposit', amount: 350.00 },
      ],
      aiRecommendation: 'Fuel velocity is scaling alongside seasonal travel. Ride-share pooling for local commuter paths can curb costs by up to 18%.'
    };
  } else if (nameLower.includes('utilities') || nameLower.includes('rent') || nameLower.includes('housing') || nameLower.includes('bills')) {
    return {
      healthIndex: 89,
      avgDaily: amount / 30,
      velocity: 'Nominal',
      icon: '⚡',
      transactions: [
        { date: 'Jul 01', merchant: 'Core Housing Rent Wire', amount: 1850.00 },
        { date: 'Jul 14', merchant: 'Verizon Wireless Mobile', amount: 85.00 },
        { date: 'Jul 16', merchant: 'Pacific Gas & Electric Utility', amount: 114.50 },
      ],
      aiRecommendation: 'Utility patterns align with standard summer grid ratings. Smart-thermostat automation can trim electric demand, netting $15/mo in savings.'
    };
  } else {
    // Default fallback category meta
    return {
      healthIndex: 78,
      avgDaily: amount / 30,
      velocity: 'Steady',
      icon: '📊',
      transactions: [
        { date: 'Jul 25', merchant: 'Standard Retailer Merchant', amount: 45.00 },
        { date: 'Jul 20', merchant: 'Miscellaneous Subscription Service', amount: 12.00 },
        { date: 'Jul 10', merchant: 'Secure Electronic Wire Transfer', amount: 120.00 },
      ],
      aiRecommendation: 'General expenses are in normal limits. Categorizing unlabeled transactions can elevate forecasting accuracy by an extra 8%.'
    };
  }
};

export default function VisualCore({ categories, forecast, currencySymbol = '$' }: VisualCoreProps) {
  const [activeChartTab, setActiveChartTab] = useState<'spending' | 'forecast'>('spending');
  const [dimensionMode, setDimensionMode] = useState<'2d' | '3d'>('3d');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number | null>(null);
  
  // 3D Matrix Camera States
  const [spinZ, setSpinZ] = useState(-15);
  const [tiltX, setTiltX] = useState(55);
  const [isAutoSpinning, setIsAutoSpinning] = useState(true);

  // Auto-spin logic for 3D view
  useEffect(() => {
    if (!isAutoSpinning || dimensionMode !== '3d' || activeChartTab !== 'spending') return;
    
    let animationFrameId: number;
    const tick = () => {
      setSpinZ((prev) => (prev + 0.2) % 360);
      animationFrameId = requestAnimationFrame(tick);
    };
    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isAutoSpinning, dimensionMode, activeChartTab]);

  // Pause spinning when a section is actively chosen
  useEffect(() => {
    if (selectedCategoryIndex !== null) {
      setIsAutoSpinning(false);
    }
  }, [selectedCategoryIndex]);

  // Custom Tooltip for Recharts that adapts to light/dark themes
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel-glow-cyan p-3 rounded-xl border border-cyan-500/20 text-xs font-mono shadow-xl bg-white dark:bg-slate-950">
          <p className="font-bold text-slate-800 dark:text-slate-200 mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color || '#0284c7' }} className="font-semibold">
              <span className="capitalize">{entry.name}</span>: {currencySymbol}{entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const totalSpent = categories.reduce((acc, c) => acc + c.amount, 0);

  // Calculate cumulative mid-angles and radial unit vectors for dynamic 3D pop-out displacement
  let accumulatedPercent = 0;
  const categoriesWithAngles = categories.map((cat) => {
    const startPercent = accumulatedPercent;
    accumulatedPercent += cat.percentage;
    const midPercent = startPercent + cat.percentage / 2;
    const midAngle = (midPercent / 100) * 360; // in degrees
    
    // Convert to radians to compute displacement vector
    const angleRad = (midAngle * Math.PI) / 180;
    const dx = Math.cos(angleRad);
    const dy = Math.sin(angleRad);
    
    return {
      ...cat,
      midAngle,
      dx,
      dy
    };
  });

  return (
    <div className="glass-panel rounded-xl border border-slate-200/80 dark:border-white/5 overflow-hidden mb-6 flex flex-col h-[520px]">
      {/* HEADER CONTROLS */}
      <div className="px-5 py-4 border-b border-slate-200/80 dark:border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 dark:bg-slate-950/30">
        <div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-widest block font-semibold">VISUAL CORE</span>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400 animate-pulse" />
            Interactive Visualization Core
          </h2>
        </div>
        
        {/* TAB & DIMENSION CONTROLS */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* TAB BUTTONS */}
          <div className="flex bg-slate-200/50 dark:bg-slate-900/60 p-1 rounded-lg border border-slate-300/40 dark:border-white/5 text-xs font-mono flex-1 sm:flex-none">
            <button
              onClick={() => {
                setActiveChartTab('spending');
                setSelectedCategoryIndex(null);
              }}
              className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeChartTab === 'spending' 
                  ? 'bg-white dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-slate-300/60 dark:border-cyan-500/20 shadow-sm font-bold' 
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <PieIcon className="w-3.5 h-3.5" />
              Allocation Matrix
            </button>
            <button
              onClick={() => setActiveChartTab('forecast')}
              className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeChartTab === 'forecast' 
                  ? 'bg-white dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-slate-300/60 dark:border-cyan-500/20 shadow-sm font-bold' 
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              AI Trend Horizon
            </button>
          </div>

          {/* 2D/3D SELECTOR BUTTON */}
          {activeChartTab === 'spending' && (
            <div className="flex bg-slate-200/50 dark:bg-slate-900/60 p-1 rounded-lg border border-slate-300/40 dark:border-white/5 text-xs font-mono w-full sm:w-auto">
              <button
                onClick={() => setDimensionMode('2d')}
                className={`flex-1 sm:flex-none px-3 py-1 rounded-md transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  dimensionMode === '2d'
                    ? 'bg-white dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-slate-300/60 dark:border-cyan-500/20 shadow-sm font-bold'
                    : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                <Layers className="w-3 h-3" />
                2D Flat
              </button>
              <button
                onClick={() => setDimensionMode('3d')}
                className={`flex-1 sm:flex-none px-3 py-1 rounded-md transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  dimensionMode === '3d'
                    ? 'bg-white dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-slate-300/60 dark:border-cyan-500/20 shadow-sm font-bold'
                    : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                <Orbit className="w-3 h-3 text-cyan-600 dark:text-cyan-400 animate-spin [animation-duration:12s]" />
                3D Volumetric
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CHART DISPLAYS */}
      <div className="flex-1 p-5 flex flex-col lg:flex-row gap-6 relative overflow-hidden" id="chart-display-container">
        {activeChartTab === 'spending' ? (
          <>
            {/* PIE CHART VISUAL - STATIC LAYOUT, NO SHIFTING */}
            <div className="w-full lg:w-[58%] flex-1 relative flex flex-col items-center justify-center min-h-[300px]" id="pie-chart-visual-wrapper">
              
              <div className="absolute inset-0 bg-radial-gradient from-cyan-500/5 to-transparent blur-2xl pointer-events-none" />
              
              {/* Volumetric Holographic Shadow Base when 3D is active */}
              {dimensionMode === '3d' && (
                <div className="absolute w-[240px] h-[30px] bg-slate-950/20 dark:bg-cyan-950/45 rounded-full blur-lg translate-y-16 pointer-events-none transition-all duration-300" />
              )}

              {/* Tilted & Rotating Container Wrapper */}
              <div 
                className="w-full h-[300px] lg:h-full transition-all duration-500"
                style={dimensionMode === '3d' ? {
                  perspective: '1200px',
                  transform: `rotateX(${tiltX}deg) rotateZ(${spinZ}deg)`,
                  transformStyle: 'preserve-3d',
                } : {}}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    {/* 3D Extrusion Layer 1 - Bottom Base */}
                    {dimensionMode === '3d' && (
                      <Pie
                        data={categoriesWithAngles}
                        cx="50%"
                        cy="54%"
                        innerRadius={68}
                        outerRadius={103}
                        paddingAngle={3}
                        dataKey="amount"
                        nameKey="category"
                        stroke="none"
                      >
                        {categoriesWithAngles.map((entry, index) => {
                          const isSelected = selectedCategoryIndex === index;
                          const isHovered = activeIndex === index;
                          const offset = isSelected ? 4 : (isHovered ? 2 : 0);
                          const tx = entry.dx * offset;
                          const ty = entry.dy * offset;
                          const opacityValue = isSelected ? 1 : (activeIndex !== null ? (isHovered ? 0.95 : 0.25) : 0.85);

                          return (
                            <Cell 
                              key={`cell-ext-1-${index}`} 
                              fill={entry.color} 
                              fillOpacity={opacityValue}
                              style={{
                                filter: 'brightness(0.35) contrast(1.2)',
                                transform: `translate(${tx}px, ${ty}px)`,
                                transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease',
                                pointerEvents: 'none'
                              }}
                            />
                          );
                        })}
                      </Pie>
                    )}

                    {/* 3D Extrusion Layer 2 - Mid Extrusion Wall */}
                    {dimensionMode === '3d' && (
                      <Pie
                        data={categoriesWithAngles}
                        cx="50%"
                        cy="52%"
                        innerRadius={68}
                        outerRadius={103}
                        paddingAngle={3}
                        dataKey="amount"
                        nameKey="category"
                        stroke="none"
                      >
                        {categoriesWithAngles.map((entry, index) => {
                          const isSelected = selectedCategoryIndex === index;
                          const isHovered = activeIndex === index;
                          const offset = isSelected ? 4 : (isHovered ? 2 : 0);
                          const tx = entry.dx * offset;
                          const ty = entry.dy * offset;
                          const opacityValue = isSelected ? 1 : (activeIndex !== null ? (isHovered ? 0.95 : 0.25) : 0.85);

                          return (
                            <Cell 
                              key={`cell-ext-2-${index}`} 
                              fill={entry.color} 
                              fillOpacity={opacityValue}
                              style={{
                                filter: 'brightness(0.6)',
                                transform: `translate(${tx}px, ${ty}px)`,
                                transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease',
                                pointerEvents: 'none'
                              }}
                            />
                          );
                        })}
                      </Pie>
                    )}

                    {/* Main Core Top Surface Cap */}
                    <Pie
                      data={categoriesWithAngles}
                      cx="50%"
                      cy="50%"
                      innerRadius={68}
                      outerRadius={103}
                      paddingAngle={3}
                      dataKey="amount"
                      nameKey="category"
                      onMouseEnter={(_, index) => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)}
                    >
                      {categoriesWithAngles.map((entry, index) => {
                        const isSelected = selectedCategoryIndex === index;
                        const isHovered = activeIndex === index;
                        const offset = isSelected ? 4 : (isHovered ? 2 : 0);
                        const tx = entry.dx * offset;
                        const ty = entry.dy * offset;
                        const opacityValue = isSelected ? 1 : (activeIndex !== null ? (isHovered ? 0.95 : 0.2) : 0.9);

                        return (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.color} 
                            fillOpacity={opacityValue}
                            stroke={dimensionMode === '3d' ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.8)"} 
                            strokeWidth={1.5}
                            onClick={() => setSelectedCategoryIndex(isSelected ? null : index)}
                            style={{
                              transform: `translate(${tx}px, ${ty}px)`,
                              transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1), filter 300ms ease, opacity 300ms ease',
                              cursor: 'pointer',
                              filter: isHovered || isSelected ? `brightness(1.1) drop-shadow(0 4px 12px ${entry.color}50)` : 'none'
                            }}
                          />
                        );
                      })}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* CENTER DISPLAY INSIDE DONUT - SHOWS CORRESPONDING VALUES THERE ITSELF */}
              {(() => {
                const activeIdx = activeIndex !== null ? activeIndex : selectedCategoryIndex;
                const hasActive = activeIdx !== null;
                const activeCat = hasActive ? categoriesWithAngles[activeIdx] : null;

                return (
                  <div className="absolute flex flex-col items-center text-center pointer-events-none transition-all duration-300 z-0" id="donut-center-overlay">
                    {hasActive && activeCat ? (
                      <>
                        <span className="text-[10px] font-mono tracking-widest font-black uppercase" style={{ color: activeCat.color }}>
                          {activeCat.category}
                        </span>
                        <span className="text-xl font-black text-slate-800 dark:text-white font-mono leading-none my-0.5 animate-pulse">
                          {currencySymbol}{activeCat.amount.toLocaleString()}
                        </span>
                        <span className="text-[9px] text-slate-500 dark:text-slate-400 font-mono font-bold tracking-wider">
                          {activeCat.percentage}% OF EXPENSE
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono tracking-widest font-bold">TOTAL EXPENSE</span>
                        <span className="text-xl font-black text-slate-800 dark:text-white font-mono leading-none my-0.5">
                          {currencySymbol}{totalSpent.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                        </span>
                        <span className="text-[9px] text-cyan-600 dark:text-cyan-400 font-mono font-semibold tracking-wider bg-cyan-500/10 dark:bg-cyan-500/5 px-1.5 py-0.5 rounded border border-cyan-500/10">
                          {dimensionMode === '3d' ? '3D Cylinder' : '2D Classic'}
                        </span>
                      </>
                    )}
                  </div>
                );
              })()}

              {/* FLOATING 3D MODEL CONTROLS PANEL */}
              {dimensionMode === '3d' && (
                <div className="absolute bottom-1 left-2 right-2 flex flex-col sm:flex-row gap-2.5 items-center justify-between bg-slate-100/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-200/50 dark:border-white/5 text-[9px] font-mono z-10 shadow-lg" id="camera-controls-panel">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-500 dark:text-cyan-400 flex items-center gap-1 shrink-0">
                      <Orbit className="w-3 h-3 text-cyan-500 animate-spin [animation-duration:15s]" />
                      ORBIT ENGINE:
                    </span>
                    <button 
                      onClick={() => setIsAutoSpinning(!isAutoSpinning)}
                      className={`px-1.5 py-0.5 rounded border flex items-center gap-1 cursor-pointer font-bold transition-all ${
                        isAutoSpinning 
                          ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-600 dark:text-cyan-400' 
                          : 'bg-slate-200 dark:bg-slate-800 border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                      id="spin-toggle-button"
                    >
                      {isAutoSpinning ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
                      {isAutoSpinning ? 'SPINNING' : 'PAUSED'}
                    </button>
                    <button 
                      onClick={() => { setSpinZ(-15); setTiltX(55); }}
                      className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-white/5 bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-0.5 cursor-pointer font-semibold"
                      id="reset-cam-button"
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                      RESET
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-3.5 w-full sm:w-auto justify-end">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-400 shrink-0">TILT:</span>
                      <input 
                        type="range" 
                        min="25" 
                        max="75" 
                        value={tiltX} 
                        onChange={(e) => { setTiltX(Number(e.target.value)); setIsAutoSpinning(false); }}
                        className="w-12 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        id="tilt-input-range"
                      />
                      <span className="text-slate-500 text-[8px] w-5 text-right">{tiltX}°</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-400 shrink-0">SPIN:</span>
                      <input 
                        type="range" 
                        min="0" 
                        max="360" 
                        value={Math.round(spinZ)} 
                        onChange={(e) => { setSpinZ(Number(e.target.value)); setIsAutoSpinning(false); }}
                        className="w-16 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        id="spin-input-range"
                      />
                      <span className="text-slate-500 text-[8px] w-6 text-right">{Math.round(spinZ)}°</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* STATIC SIDEBAR: UNIFIED MATRIX LIST AND DYNAMIC NEURAL AUDIT CARD */}
            <div className="w-full lg:w-[42%] lg:max-w-[340px] flex flex-col justify-between gap-3 h-full" id="unified-sidebar-wrapper">
              
              {/* ALLOCATION MATRIX LIST */}
              <div className="flex flex-col flex-1">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-wider mb-1.5 block font-semibold">ALLOCATION MATRIX</span>
                <div className="space-y-1.5 overflow-y-auto max-h-[210px] pr-0.5" id="allocation-matrix-scroller">
                  {categoriesWithAngles.map((cat, idx) => {
                    const isSelected = selectedCategoryIndex === idx;
                    const isHovered = activeIndex === idx;
                    const isActive = isSelected || isHovered;

                    return (
                      <div 
                        key={idx} 
                        onClick={() => setSelectedCategoryIndex(isSelected ? null : idx)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onMouseLeave={() => setActiveIndex(null)}
                        className={`bg-white/50 dark:bg-slate-900/40 border p-2.5 rounded-xl flex items-center justify-between hover:border-cyan-500/30 dark:hover:border-cyan-500/20 cursor-pointer hover:shadow-sm transition-all ${
                          isActive ? 'border-cyan-500/40 dark:border-cyan-500/30 bg-cyan-500/5 dark:bg-cyan-500/2 shadow-sm' : 'border-slate-200/60 dark:border-white/5'
                        }`}
                        id={`matrix-item-${idx}`}
                      >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0 pr-2">
                          <div className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm" style={{ backgroundColor: cat.color }} />
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 leading-snug">{cat.category}</span>
                        </div>
                        <div className="text-right ml-2 shrink-0">
                          <span className="text-xs font-extrabold text-slate-800 dark:text-white font-mono block">{currencySymbol}{cat.amount.toLocaleString()}</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block font-semibold">{cat.percentage}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* STATIC DYNAMIC NEURAL AUDIT CARD */}
              <div className="bg-white/75 dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/5 p-3.5 rounded-2xl relative overflow-hidden shadow-sm flex flex-col gap-2.5 min-h-[175px] justify-center" id="static-neural-audit-card">
                {/* Laser scanline effect when slice is active */}
                {(activeIndex !== null || selectedCategoryIndex !== null) && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-cyan-500/25 dark:bg-cyan-500/40 animate-pulse pointer-events-none" />
                )}

                {(() => {
                  const activeIdx = activeIndex !== null ? activeIndex : selectedCategoryIndex;
                  if (activeIdx !== null) {
                    const selectedCategory = categoriesWithAngles[activeIdx];
                    const meta = getCategoryMeta(selectedCategory.category, selectedCategory.amount);
                    return (
                      <div className="flex flex-col gap-2 animate-fade-in">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xl filter drop-shadow">{meta.icon}</span>
                            <div>
                              <h3 className="text-xs font-black text-slate-800 dark:text-white leading-none">{selectedCategory.category}</h3>
                              <span className="text-[8px] text-slate-400 dark:text-slate-500 font-mono font-bold uppercase tracking-wider">TARGET ID: #{selectedCategory.category.substring(0,3).toUpperCase()}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-black text-slate-800 dark:text-white font-mono block">{currencySymbol}{selectedCategory.amount.toLocaleString()}</span>
                            <span className="text-[8px] text-cyan-600 dark:text-cyan-400 font-mono font-bold block">{selectedCategory.percentage}% BUDGET SHARE</span>
                          </div>
                        </div>
                        
                        {/* HEALTH RISK METER */}
                        <div className="bg-slate-100/50 dark:bg-slate-900/40 p-2 rounded-lg border border-slate-200/60 dark:border-white/5">
                          <div className="flex justify-between items-center text-[8px] font-mono mb-1 text-slate-500 dark:text-slate-400 font-bold">
                            <span>RISK & EFFICIENCY SCORE:</span>
                            <span className={meta.healthIndex > 80 ? 'text-emerald-500' : meta.healthIndex > 60 ? 'text-amber-500' : 'text-rose-500'}>
                              {meta.healthIndex}% {meta.healthIndex > 80 ? 'EXCELLENT' : meta.healthIndex > 60 ? 'MODERATE' : 'HIGH RISK'}
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                meta.healthIndex > 80 ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.3)]' : 'bg-amber-500'
                              }`}
                              style={{ width: `${meta.healthIndex}%` }}
                            />
                          </div>
                        </div>

                        {/* AI RECO BOX */}
                        <div className="bg-cyan-500/5 dark:bg-cyan-500/2 border border-cyan-500/10 p-2 rounded-xl text-[9px] text-slate-600 dark:text-slate-300 font-mono leading-relaxed">
                          <span className="text-cyan-600 dark:text-cyan-400 font-black block mb-0.5 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 animate-pulse text-cyan-500" />
                            NEURAL AUDIT DECISION:
                          </span>
                          <p>{meta.aiRecommendation}</p>
                        </div>
                      </div>
                    );
                  } else {
                    // Overall dynamic report summary
                    const overallHealth = Math.round(categoriesWithAngles.reduce((acc, c) => {
                      const meta = getCategoryMeta(c.category, c.amount);
                      return acc + (meta.healthIndex * (c.amount / totalSpent));
                    }, 0));

                    return (
                      <div className="flex flex-col gap-2 text-center py-2 px-1">
                        <div className="flex items-center justify-center gap-1.5 text-cyan-500 font-mono text-[9px] font-extrabold uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                          <span>NEURAL AUDIT ENGINE ACTIVE</span>
                        </div>
                        
                        <div className="my-1">
                          <p className="text-[9px] text-slate-400 dark:text-slate-500 font-mono font-semibold">OVERALL HEALTH FACTOR</p>
                          <span className="text-2xl font-black text-slate-800 dark:text-white font-mono">{overallHealth}%</span>
                        </div>

                        <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 rounded-full overflow-hidden max-w-[160px] mx-auto">
                          <div 
                            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                            style={{ width: `${overallHealth}%` }}
                          />
                        </div>

                        <p className="text-[9px] text-slate-500 dark:text-slate-400 font-mono mt-1 leading-relaxed">
                          Hover or click any 3D sector or Allocation Matrix row above to isolate real-time segment analytics and neural recommendations.
                        </p>
                      </div>
                    );
                  }
                })()}
              </div>

            </div>
          </>
        ) : (
          /* FORECAST ENGINE AREA CHART */
          <div className="flex-1 w-full min-h-[300px] flex flex-col relative justify-between">
            <div className="absolute inset-0 bg-radial-gradient from-purple-500/5 to-transparent blur-2xl pointer-events-none" />
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 px-3 py-1 rounded-md text-xs font-mono font-bold">
                <Calendar className="w-3.5 h-3.5 animate-pulse" />
                <span>Predictive Horizon: 3 Months</span>
              </div>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono hidden sm:block font-bold">BASED ON MARKOV AUTOREGRESSIVE MODELS</span>
            </div>
            
            <div className="flex-1 w-full min-h-[280px]">
              <ResponsiveContainer width="100%" height="95%">
                <AreaChart
                  data={forecast}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPredict" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.08)" />
                  <XAxis 
                    dataKey="month" 
                    stroke="rgba(148, 163, 184, 0.5)" 
                    tick={{ fontSize: 10, fontFamily: 'monospace', fontWeight: 'bold' }}
                  />
                  <YAxis 
                    stroke="rgba(148, 163, 184, 0.5)" 
                    tick={{ fontSize: 10, fontFamily: 'monospace', fontWeight: 'bold' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    verticalAlign="top" 
                    height={36} 
                    iconSize={10}
                    wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', color: '#64748b', fontWeight: '600' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="actualAmount" 
                    name="Actual Spend" 
                    stroke="#0ea5e9" 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#colorActual)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="predictedAmount" 
                    name="AI Forecasted" 
                    stroke="#a855f7" 
                    strokeWidth={2.5}
                    strokeDasharray="5 5"
                    fillOpacity={1} 
                    fill="url(#colorPredict)" 
                  />
                  <Area
                    type="monotone"
                    dataKey="rangeHigh"
                    name="Model Upper Bound"
                    stroke="transparent"
                    fill="#a855f7"
                    fillOpacity={0.04}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
