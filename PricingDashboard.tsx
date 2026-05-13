
import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, ReferenceArea 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, AlertTriangle, ShieldCheck, Calendar, Info, ChevronDown, ChevronUp, 
  ArrowUpRight, Users, Star, DollarSign, Clock, MessageSquare, Briefcase, Globe
} from 'lucide-react';
import { PRICING_DATA, UNIT_TOTALS, PORTFOLIO_TOTAL, PricingRow } from './pricingData';
import { TRANSLATIONS, DATA_TRANSLATIONS } from './translations';

const PRIMARY_TURQUOISE = '#0F8B8C';
const DEEP_TURQUOISE = '#075F60';

// Color map for unit types
const TYPE_COLORS: Record<string, string> = {
  'Studio': '#CFE2F3',
  '1 Bedroom': '#FCD9A8',
  '2 Bedroom': '#FFE699',
  '3 Bedroom': '#F4B6B6',
};

const TIER_COLORS: Record<string, string> = {
  'PEAK 1': '#F4B6B6',
  'PEAK 2': '#F4B6B6',
  'DIP': '#FFE699',
  'EARLY': '#FCD9A8',
  'WAVE': '#FCD9A8',
  'TRANS': '#FCD9A8',
  'RETURN': '#FCD9A8',
  'SUST': '#FCD9A8',
  'TAPER': '#CFE2F3',
  'SUMMER': '#CFE2F3',
};

const PricingDashboard: React.FC<{ language: 'en' | 'ar'; onToggleLanguage: () => void }> = ({ language, onToggleLanguage }) => {
  const t = TRANSLATIONS[language];
  const dt = DATA_TRANSLATIONS;

  const [isMatrixExpanded, setIsMatrixExpanded] = useState(false);
  const [filterUnit, setFilterUnit] = useState<string>('All');
  const [filterTier, setFilterTier] = useState<string>('All');

  // Chart Data Preparation
  const chartData = useMemo(() => {
    const dates = Array.from(new Set(PRICING_DATA.map(d => d.dateRange)));
    return dates.map(date => {
      const entry: any = { date };
      const types = ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom'];
      types.forEach(type => {
        // Average new price for this type in this date range
        const matching = PRICING_DATA.filter(d => d.dateRange === date && d.type === type);
        if (matching.length > 0) {
          const avg = matching.reduce((sum, d) => sum + d.newPrice, 0) / matching.length;
          entry[t.unitTypes[type as keyof typeof t.unitTypes] || type] = Math.round(avg);
        }
      });
      return entry;
    });
  }, [language, t.unitTypes]);

  const [summarySort, setSummarySort] = useState<{ key: keyof typeof UNIT_TOTALS[0]; dir: 'asc' | 'desc' }>({ key: 'revAdd', dir: 'desc' });
  const [matrixSort, setMatrixSort] = useState<{ key: keyof PricingRow; dir: 'asc' | 'desc' }>({ key: 'dateRange', dir: 'asc' });

  const sortedSummary = useMemo(() => {
    return [...UNIT_TOTALS].sort((a, b) => {
      const valA = a[summarySort.key];
      const valB = b[summarySort.key];
      if (valA < valB) return summarySort.dir === 'asc' ? -1 : 1;
      if (valA > valB) return summarySort.dir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [summarySort]);

  const filteredMatrix = useMemo(() => {
    return PRICING_DATA.filter(row => {
      const unitMatch = filterUnit === 'All' || row.unit === filterUnit;
      const tierMatch = filterTier === 'All' || row.tierLabel === filterTier;
      return unitMatch && tierMatch;
    }).sort((a, b) => {
      if (matrixSort.key === 'dateRange') {
        const months = { 'May': 5, 'Jun': 6, 'Jul': 7 };
        const parseDate = (s: string) => {
          const match = s.match(/([A-Z][a-z]+) (\d+)/);
          if (!match) return 0;
          return (months[match[1] as keyof typeof months] * 100) + parseInt(match[2]);
        };
        const valA = parseDate(a.dateRange);
        const valB = parseDate(b.dateRange);
        return matrixSort.dir === 'asc' ? valA - valB : valB - valA;
      }
      const valA = a[matrixSort.key];
      const valB = b[matrixSort.key];
      if (valA < valB) return matrixSort.dir === 'asc' ? -1 : 1;
      if (valA > valB) return matrixSort.dir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filterUnit, filterTier, matrixSort]);

  const handleSummarySort = (key: keyof typeof UNIT_TOTALS[0]) => {
    setSummarySort(prev => ({
      key,
      dir: prev.key === key && prev.dir === 'desc' ? 'asc' : 'desc'
    }));
  };

  const handleMatrixSort = (key: keyof PricingRow) => {
    setMatrixSort(prev => ({
      key,
      dir: prev.key === key && prev.dir === 'desc' ? 'asc' : 'desc'
    }));
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans leading-relaxed">
      {/* Header Bar */}
      <header className="bg-[#0F8B8C] text-white py-8 px-6 shadow-md border-b-4 border-[#075F60]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <div className="flex-1">
            <h1 className="text-2xl md:text-4xl font-bold tracking-tight">{t.title}</h1>
            <p className="text-sm md:text-lg opacity-90 mt-1 uppercase tracking-widest font-medium">{t.subtitle}</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={onToggleLanguage}
              className="flex items-center gap-2 bg-[#075F60] hover:bg-[#054a4b] px-4 py-2 rounded-lg border border-white/20 transition-colors text-sm font-bold"
            >
              <Globe size={18} />
              {language === 'en' ? 'العربية' : 'English'}
            </button>
            <div className="bg-[#075F60] px-6 py-2 rounded-full border border-white/20 shadow-inner">
              <span className="font-bold text-xl">MATHWAA</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-12">
        
        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard title={t.kpiUnits} value="8" subValue={language === 'en' ? "All Portfolios" : "جميع المحافظ الاستثمارية"} icon={<Briefcase className="text-[#0F8B8C]" />} />
          <KPICard title={t.kpiNights} value="62" subValue={language === 'en' ? "May 11 - July 11" : "١١ مايو - ١١ يوليو"} icon={<Calendar className="text-[#0F8B8C]" />} />
          <KPICard 
            title={t.kpiMaxRev} 
            value={`SR ${PORTFOLIO_TOTAL.totalRevAdd.toLocaleString()}`} 
            subValue={t.occupancy100} 
            icon={<TrendingUp className="text-[#0F8B8C]" />}
            positive 
          />
          <KPICard 
            title={t.kpiExpectedRev} 
            value={`SR ${(PORTFOLIO_TOTAL.totalRevAdd * 0.7).toLocaleString()}`} 
            subValue={t.occupancy70} 
            icon={<ArrowUpRight className="text-[#0F8B8C]" />}
            highlight
          />
        </section>

        {/* Insight Banner */}
        <div className="bg-[#CFE2F3] border-l-8 border-[#0F8B8C] p-6 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <Info className="flex-shrink-0 text-[#0F8B8C] mt-1" />
            <p className="text-lg font-medium text-[#075F60]">
              "{t.insight}"
            </p>
          </div>
        </div>

        {/* How Prices Change Chart Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-[#0F8B8C] rounded-full"></div>
            <h2 className="text-2xl font-bold text-[#075F60]">{t.chartTitle}</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm min-h-[450px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" tick={{fontSize: 12}} />
                  <YAxis tick={{fontSize: 12}} label={{ value: language === 'en' ? 'SR / Night' : 'ر.س / ليلة', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend verticalAlign="top" height={36}/>
                  
                  {/* Peak Regions Highlights */}
                  <ReferenceArea x1="May 21 to 23" x2="May 21 to 23" fill="#F4B6B6" fillOpacity={0.3} label={{ position: 'top', value: 'PEAK 1', fontSize: 10 }} />
                  <ReferenceArea x1="May 30 to Jun 2" x2="May 30 to Jun 2" fill="#F4B6B6" fillOpacity={0.3} label={{ position: 'top', value: 'PEAK 2', fontSize: 10 }} />
                  <ReferenceArea x1="May 26 to 27" x2="May 26 to 27" fill="#FFE699" fillOpacity={0.3} label={{ position: 'top', value: 'DIP', fontSize: 10 }} />

                  <Area type="monotone" dataKey={t.unitTypes['Studio']} stroke="#CFE2F3" fill="#CFE2F3" fillOpacity={0.4} strokeWidth={3} />
                  <Area type="monotone" dataKey={t.unitTypes['1 Bedroom']} stroke="#FCD9A8" fill="#FCD9A8" fillOpacity={0.4} strokeWidth={3} />
                  <Area type="monotone" dataKey={t.unitTypes['2 Bedroom']} stroke="#FFE699" fill="#FFE699" fillOpacity={0.4} strokeWidth={3} />
                  <Area type="monotone" dataKey={t.unitTypes['3 Bedroom']} stroke="#F4B6B6" fill="#F4B6B6" fillOpacity={0.4} strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-[#075F60] uppercase text-sm tracking-widest">{t.demandTiers}</h3>
              <div className="space-y-3">
                <TierLegendItem label={t.tiers['Pre-Hajj wave']} color="#FCD9A8" desc={language === 'en' ? "Early pilgrim arrivals" : "وصول مبكر للحجاج"} />
                <TierLegendItem label={t.tiers['Peak 1']} color="#F4B6B6" desc={language === 'en' ? "Max surge before Arafah" : "أقصى زيادة قبل يوم عرفة"} />
                <TierLegendItem label={t.tiers['Arafah dip']} color="#FFE699" desc={language === 'en' ? "Pilgrims move to Makkah" : "انتقال الحجاج إلى مكة"} />
                <TierLegendItem label={t.tiers['Peak 2']} color="#F4B6B6" desc={language === 'en' ? "Post-Hajj return wave" : "موجة العودة بعد الحج"} />
                <TierLegendItem label={t.tiers['Summer Umrah']} color="#CFE2F3" desc={language === 'en' ? "Sustained summer demand" : "طلب مستمر في الصيف"} />
              </div>
              <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100 italic text-sm text-gray-500">
                {language === 'en' ? "Data shows the visual progression of prices per unit type across the entire override period." : "تظهر البيانات التطور المرئي للأسعار لكل نوع وحدة خلال فترة التجاوز الكاملة."}
              </div>
            </div>
          </div>
        </section>

        {/* Per Unit Summary Table */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-[#0F8B8C] rounded-full"></div>
            <h2 className="text-2xl font-bold text-[#075F60]">{t.summaryTitle}</h2>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-sm border border-gray-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#075F60] text-white">
                  <th onClick={() => handleSummarySort('unit')} className="p-4 px-6 font-bold uppercase tracking-wider text-sm cursor-pointer hover:bg-[#0F8B8C] transition-colors">{t.tableUnit}</th>
                  <th onClick={() => handleSummarySort('type')} className="p-4 px-6 font-bold uppercase tracking-wider text-sm cursor-pointer hover:bg-[#0F8B8C] transition-colors">{t.tableType}</th>
                  <th onClick={() => handleSummarySort('oldAvg')} className="p-4 px-6 font-bold uppercase tracking-wider text-sm text-right cursor-pointer hover:bg-[#0F8B8C] transition-colors">{t.tableOldAvg}</th>
                  <th onClick={() => handleSummarySort('newAvg')} className="p-4 px-6 font-bold uppercase tracking-wider text-sm text-right cursor-pointer hover:bg-[#0F8B8C] transition-colors">{t.tableNewAvg}</th>
                  <th onClick={() => handleSummarySort('revAdd')} className="p-4 px-6 font-bold uppercase tracking-wider text-sm text-right cursor-pointer hover:bg-[#0F8B8C] transition-colors">{t.tableRevAdd}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {sortedSummary.map((u, i) => (
                  <tr 
                    key={i} 
                    className="hover:bg-gray-50 transition-colors"
                    style={{ backgroundColor: `${TYPE_COLORS[u.type]}33` }}
                  >
                    <td className="p-4 px-6 font-bold">{dt.units[u.unit as keyof typeof dt.units]?.[language] || u.unit}</td>
                    <td className="p-4 px-6">
                      <span className="px-2 py-0.5 rounded text-xs font-bold uppercase" style={{ backgroundColor: TYPE_COLORS[u.type], color: '#333' }}>
                        {t.unitTypes[u.type as keyof typeof t.unitTypes] || u.type}
                      </span>
                    </td>
                    <td className="p-4 px-6 text-right font-mono">{u.oldAvg}</td>
                    <td className="p-4 px-6 text-right font-mono font-bold text-[#0F8B8C]">{u.newAvg}</td>
                    <td className="p-4 px-6 text-right font-mono font-bold">{language === 'en' ? 'SR' : 'ر.س'} {u.revAdd.toLocaleString()}</td>
                  </tr>
                ))}
                <tr className="bg-[#0F8B8C] text-white font-bold text-lg">
                  <td className="p-5 px-6" colSpan={2}>{t.portfolioTotal}</td>
                  <td className="p-5 px-6 text-right font-mono">{language === 'en' ? 'SR' : 'ر.س'} {PORTFOLIO_TOTAL.avgOld}</td>
                  <td className="p-5 px-6 text-right font-mono">{language === 'en' ? 'SR' : 'ر.س'} {PORTFOLIO_TOTAL.avgNew}</td>
                  <td className="p-5 px-6 text-right font-mono underline decoration-2">{language === 'en' ? 'SR' : 'ر.س'} {PORTFOLIO_TOTAL.totalRevAdd.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Pricing Matrix (Collapsible) */}
        <section className="space-y-6">
          <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-8 bg-gray-400 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-700 uppercase tracking-wide">{t.matrixTitle}</h2>
            </div>
            <button 
              onClick={() => setIsMatrixExpanded(!isMatrixExpanded)}
              className="flex items-center gap-2 bg-[#0F8B8C] text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-[#075F60] transition-all transform hover:scale-105 active:scale-95 text-sm"
            >
              {isMatrixExpanded ? (
                <>{t.hideMatrix} <ChevronUp size={20}/></>
              ) : (
                <>{t.showMatrix} <ChevronDown size={20}/></>
              )}
            </button>
          </div>

          <AnimatePresence>
            {isMatrixExpanded && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 bg-gray-50 border border-t-0 border-gray-100 rounded-b-2xl space-y-6">
                  {/* Filters */}
                  <div className="flex flex-wrap gap-4 items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-500 uppercase tracking-tighter">{t.filterUnit}</span>
                      <select 
                        value={filterUnit} 
                        onChange={(e) => setFilterUnit(e.target.value)}
                        className="bg-white border border-gray-200 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-[#0F8B8C] outline-none"
                      >
                        <option value="All">{language === 'en' ? 'All Units' : 'جميع الوحدات'}</option>
                        {Array.from(new Set(PRICING_DATA.map(d => d.unit))).map(u => (
                          <option key={u} value={u}>{dt.units[u as keyof typeof dt.units]?.[language] || u}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="text-sm font-bold text-gray-500 uppercase tracking-tighter">{t.filterTier}</span>
                      <select 
                        value={filterTier} 
                        onChange={(e) => setFilterTier(e.target.value)}
                         className="bg-white border border-gray-200 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-[#0F8B8C] outline-none"
                      >
                        <option value="All">{language === 'en' ? 'All Tiers' : 'جميع المستويات'}</option>
                        {Array.from(new Set(PRICING_DATA.map(d => d.tierLabel))).map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="max-h-[600px] overflow-y-auto rounded-xl border border-gray-200 shadow-inner">
                    <table className="w-full text-left border-separate border-spacing-0">
                      <thead className="sticky top-0 bg-white shadow-sm z-10">
                        <tr>
                          <th onClick={() => handleMatrixSort('unit')} className="p-3 px-4 text-xs font-black uppercase text-gray-500 border-b cursor-pointer hover:text-[#0F8B8C]">{t.tableUnit}</th>
                          <th onClick={() => handleMatrixSort('dateRange')} className="p-3 px-4 text-xs font-black uppercase text-gray-500 border-b cursor-pointer hover:text-[#0F8B8C]">{t.tableDateRange}</th>
                          <th onClick={() => handleMatrixSort('demandTier')} className="p-3 px-4 text-xs font-black uppercase text-gray-500 border-b cursor-pointer hover:text-[#0F8B8C]">{t.tableDemandTier}</th>
                          <th onClick={() => handleMatrixSort('days')} className="p-3 px-4 text-xs font-black uppercase text-gray-500 border-b text-center cursor-pointer hover:text-[#0F8B8C]">{t.tableDays}</th>
                          <th onClick={() => handleMatrixSort('currentPrice')} className="p-3 px-4 text-xs font-black uppercase text-gray-500 border-b text-right cursor-pointer hover:text-[#0F8B8C]">{t.tableCurrentPrice} / {language === 'en' ? 'Night' : 'ليلة'}</th>
                          <th onClick={() => handleMatrixSort('newPrice')} className="p-3 px-4 text-xs font-black uppercase text-gray-500 border-b text-right cursor-pointer hover:text-[#0F8B8C]">{t.tableNewAvg} / {language === 'en' ? 'Night' : 'ليلة'}</th>
                          <th onClick={() => handleMatrixSort('increment')} className="p-3 px-4 text-xs font-black uppercase text-gray-500 border-b text-right cursor-pointer hover:text-[#0F8B8C]">{t.tableIncrement}</th>
                          <th onClick={() => handleMatrixSort('revenueAdd')} className="p-3 px-4 text-xs font-black uppercase text-gray-500 border-b text-right cursor-pointer hover:text-[#0F8B8C]">{t.tableRevAdd}</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white text-xs">
                        {filteredMatrix.map((row, i) => (
                          <tr 
                            key={i} 
                            style={{ backgroundColor: `${TIER_COLORS[row.tierLabel]}33` }}
                            className="hover:brightness-95 transition-all"
                          >
                            <td className="p-3 px-4 border-b border-white whitespace-nowrap font-medium">{dt.units[row.unit as keyof typeof dt.units]?.[language] || row.unit}</td>
                            <td className="p-3 px-4 border-b border-white whitespace-nowrap">{row.dateRange}</td>
                            <td className="p-3 px-4 border-b border-white">
                              <span className="font-bold">{row.tierLabel}</span> - <span className="opacity-70">{dt.demandTiers[row.demandTier as keyof typeof dt.demandTiers]?.[language] || row.demandTier}</span>
                            </td>
                            <td className="p-3 px-4 border-b border-white text-center">{row.days}</td>
                            <td className="p-3 px-4 border-b border-white text-right font-medium opacity-60">{language === 'en' ? 'SR' : 'ر.س'} {row.currentPrice}</td>
                            <td className="p-3 px-4 border-b border-white text-right font-bold">{language === 'en' ? 'SR' : 'ر.س'} {row.newPrice}</td>
                            <td className="p-3 px-4 border-b border-white text-right font-mono">+{row.increment}</td>
                            <td className="p-3 px-4 border-b border-white text-right font-bold font-mono underline decoration-1">{language === 'en' ? 'SR' : 'ر.س'} {row.revenueAdd.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Risk Monitoring Section */}
        <section className="space-y-10 pt-6">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-red-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-red-900 uppercase tracking-tight">{t.riskTitle}</h2>
          </div>

          {/* Early Warning Signals */}
          <div className="space-y-4">
             <h3 className="text-lg font-bold text-gray-700 flex items-center gap-2">
               <AlertTriangle className="text-red-600" /> {t.earlyWarning}
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
               <SignalCard 
                 title={dt.risk.signals.s1.t[language]} 
                 target={dt.risk.signals.s1.tar[language]} 
                 warning={dt.risk.signals.s1.warn[language]} 
               />
               <SignalCard 
                 title={dt.risk.signals.s2.t[language]} 
                 target={language === 'en' ? dt.risk.signals.s2.t.en_tar : dt.risk.signals.s2.t.ar_tar} 
                 warning={language === 'en' ? dt.risk.signals.s2.t.en_warn : dt.risk.signals.s2.t.ar_warn} 
               />
               <SignalCard 
                 title={dt.risk.signals.s3.t[language]} 
                 target={language === 'en' ? dt.risk.signals.s3.t.en_tar : dt.risk.signals.s3.t.ar_tar} 
                 warning={language === 'en' ? dt.risk.signals.s3.t.en_warn : dt.risk.signals.s3.t.ar_warn} 
               />
               <SignalCard 
                 title={dt.risk.signals.s4.t[language]} 
                 target={language === 'en' ? dt.risk.signals.s4.t.en_tar : dt.risk.signals.s4.t.ar_tar} 
                 warning={language === 'en' ? dt.risk.signals.s4.t.en_warn : dt.risk.signals.s4.t.ar_warn} 
               />
             </div>
          </div>

          {/* Response Tiers */}
          <div className="space-y-4">
             <h3 className="text-lg font-bold text-gray-700 flex items-center gap-2">
               <TrendingUp className="text-amber-600 rotate-180" /> {t.responseActions}
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ResponseCard 
                  tier={dt.risk.responses.soft.tier[language]} 
                  condition={dt.risk.responses.soft.cond[language]} 
                  actions={dt.risk.responses.soft.actions[language]}
                  variant="soft"
                  language={language}
                />
                <ResponseCard 
                  tier={dt.risk.responses.medium.tier[language]} 
                  condition={dt.risk.responses.medium.cond[language]} 
                  actions={dt.risk.responses.medium.actions[language]}
                  variant="medium"
                  language={language}
                  floorData={[
                    {t: 'Studio', p: 420}, {t: '1BR', p: 580}, {t: '2BR', p: 850}, {t: '3BR', p: 1170}
                  ]}
                  translatedUnitTypes={t.unitTypes}
                />
                <ResponseCard 
                  tier={dt.risk.responses.strong.tier[language]} 
                  condition={dt.risk.responses.strong.cond[language]} 
                  actions={dt.risk.responses.strong.actions[language]}
                  variant="strong"
                  language={language}
                  floorData={[
                    {t: 'Studio', p: 380}, {t: '1BR', p: 520}, {t: '2BR', p: 780}, {t: '3BR', p: 1050}
                  ]}
                  translatedUnitTypes={t.unitTypes}
                />
             </div>
          </div>

          {/* Hard Floors */}
          <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-8 shadow-inner">
             <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="bg-red-600 text-white p-6 rounded-2xl flex items-center justify-center flex-col text-center shadow-lg">
                   <ShieldCheck size={48} />
                   <h3 className="font-black text-xl mt-2 tracking-tighter uppercase">{t.hardFloors}</h3>
                </div>
                <div className="flex-1 space-y-4">
                  <div className="overflow-hidden rounded-xl border border-red-200 shadow-sm bg-white">
                    <table className="w-full text-left">
                       <thead>
                         <tr className="bg-red-600 text-white">
                            <th className="p-3 px-4 font-bold uppercase text-xs">{t.tableType}</th>
                            <th className="p-3 px-4 font-bold uppercase text-xs text-right">{language === 'en' ? 'Absolute Floor (SR)' : 'الحد الأدنى المطلق (ر.س)'}</th>
                         </tr>
                       </thead>
                       <tbody className="divide-y divide-red-100 text-sm">
                          <tr><td className="p-3 px-4 font-bold">{t.unitTypes['Studio']}</td><td className="p-3 px-4 text-right font-mono font-bold text-red-600">{language === 'en' ? 'SR' : 'ر.س'} 320</td></tr>
                          <tr><td className="p-3 px-4 font-bold">{t.unitTypes['1 Bedroom']}</td><td className="p-3 px-4 text-right font-mono font-bold text-red-600">{language === 'en' ? 'SR' : 'ر.س'} 420</td></tr>
                          <tr><td className="p-3 px-4 font-bold">{t.unitTypes['2 Bedroom']}</td><td className="p-3 px-4 text-right font-mono font-bold text-red-600">{language === 'en' ? 'SR' : 'ر.س'} 620</td></tr>
                          <tr><td className="p-3 px-4 font-bold">{t.unitTypes['3 Bedroom']}</td><td className="p-3 px-4 text-right font-mono font-bold text-red-600">{language === 'en' ? 'SR' : 'ر.س'} 850</td></tr>
                       </tbody>
                    </table>
                  </div>
                  <p className="text-red-900 font-bold text-sm">
                    ⚠️ {t.hardFloorsNote}
                  </p>
                </div>
             </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-20 pb-10 text-center border-t border-gray-100 flex flex-col items-center gap-2">
          <p className="text-gray-400 font-medium tracking-wide uppercase text-xs">{t.preparedBy}</p>
          <p className="text-[#0F8B8C] font-black text-lg tracking-tighter">{t.footerDate}</p>
          <div className="mt-4 opacity-30 invert">
            {/* Branding placeholder */}
            <span className="font-black text-2xl tracking-tighter">MATHWAA</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

/* Helper Components */

const KPICard: React.FC<{ title: string; value: string; subValue: string; icon: React.ReactNode; positive?: boolean; highlight?: boolean }> = ({ title, value, subValue, icon, positive, highlight }) => (
  <div className={`p-6 rounded-3xl shadow-sm border ${highlight ? 'bg-[#0F8B8C] text-white border-[#075F60] shadow-lg' : 'bg-white border-gray-100 hover:shadow-md transition-shadow'}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-xl ${highlight ? 'bg-white/20' : 'bg-[#E3F2FD]'}`}>
        {icon}
      </div>
      {positive && <div className="text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full uppercase tracking-widest">+100%</div>}
    </div>
    <div className="space-y-1">
      <p className={`text-xs font-bold uppercase tracking-widest ${highlight ? 'text-white/70' : 'text-gray-400'}`}>{title}</p>
      <h3 className="text-3xl font-black tracking-tighter">{value}</h3>
      <p className={`text-xs font-medium ${highlight ? 'text-white/60' : 'text-gray-500'}`}>{subValue}</p>
    </div>
  </div>
);

const TierLegendItem: React.FC<{ label: string; color: string; desc: string }> = ({ label, color, desc }) => (
  <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors group">
    <div className="w-4 h-4 rounded shadow-inner flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: color }}></div>
    <div>
      <p className="text-sm font-bold text-gray-700">{label}</p>
      <p className="text-xs text-gray-400 font-medium">{desc}</p>
    </div>
  </div>
);

const SignalCard: React.FC<{ title: string; target: string; warning: string }> = ({ title, target, warning }) => (
  <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm space-y-3 hover:translate-y--1 transition-transform">
    <h4 className="font-bold text-[#075F60] border-b pb-2 text-sm uppercase tracking-wider">{title}</h4>
    <div className="space-y-2">
      <div className="flex items-start gap-2 text-xs">
        <Star className="text-green-500 flex-shrink-0" size={14} />
        <p className="font-medium text-gray-600">{target}</p>
      </div>
      <div className="flex items-start gap-2 text-xs">
        <AlertTriangle className="text-orange-500 flex-shrink-0" size={14} />
        <p className="font-bold text-red-500">{warning}</p>
      </div>
    </div>
  </div>
);

const ResponseCard: React.FC<{ 
  tier: string; 
  condition: string; 
  actions: string[]; 
  variant: 'soft' | 'medium' | 'strong';
  floorData?: {t: string, p: number}[];
  language: 'en' | 'ar';
  translatedUnitTypes?: any;
}> = ({ tier, condition, actions, variant, floorData, language, translatedUnitTypes }) => {
  const themes = {
    soft: 'bg-green-50 border-green-200 text-green-900 accent-green-600',
    medium: 'bg-amber-50 border-amber-200 text-amber-900 accent-amber-600',
    strong: 'bg-red-50 border-red-200 text-red-900 accent-red-600'
  };

  return (
    <div className={`border-2 rounded-3xl overflow-hidden shadow-sm flex flex-col ${themes[variant]}`}>
      <div className={`p-4 font-black uppercase tracking-tighter flex items-center justify-between opacity-90 ${variant === 'soft' ? 'bg-green-100' : variant === 'medium' ? 'bg-amber-100' : 'bg-red-100'}`}>
        {tier}
        <ShieldCheck size={18} />
      </div>
      <div className="p-6 flex-1 space-y-4">
        <div className="space-y-1 text-xs">
          <p className="uppercase font-bold opacity-60">{language === 'en' ? 'Trigger Condition' : 'شرط التفعيل'}</p>
          <p className="font-bold leading-tight underline decoration-2">{condition}</p>
        </div>
        <div className="space-y-2 text-xs">
          <p className="uppercase font-bold opacity-60">{language === 'en' ? 'Required Actions' : 'الإجراءات المطلوبة'}</p>
          <ul className="space-y-2">
            {actions.map((a, i) => (
              <li key={i} className="flex items-start gap-2">
                <div className={`w-1 h-1 rounded-full mt-1.5 flex-shrink-0 ${variant === 'soft' ? 'bg-green-600' : variant === 'medium' ? 'bg-amber-600' : 'bg-red-600'}`}></div>
                <span className="font-medium">{a}</span>
              </li>
            ))}
          </ul>
        </div>

        {floorData && (
          <div className="mt-4 pt-4 border-t border-black/5">
             <p className="text-xs uppercase font-bold opacity-60 mb-2">{language === 'en' ? 'Adjusted Floor Prices (SR)' : 'أسعار الحد الأدنى المعدلة (ر.س)'}</p>
             <div className="grid grid-cols-2 gap-2">
               {floorData.map((f, i) => (
                 <div key={i} className="flex justify-between items-center text-[10px] font-bold bg-white/40 px-2 py-1 rounded">
                   <span>{translatedUnitTypes?.[f.t] || f.t}</span>
                   <span>{language === 'en' ? 'SR' : 'ر.س'} {f.p}</span>
                 </div>
               ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PricingDashboard;
