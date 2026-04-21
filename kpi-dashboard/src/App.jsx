import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  ReferenceLine
} from 'recharts';
import axios from 'axios';
import './App.css'

/**
 * StatusBadge Component
 * Renders the colored status indicator for the table
 */
const StatusBadge = ({ status }) => {
  const styles = {
    'On Target': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'Watch': 'bg-amber-50 text-amber-700 border-amber-100',
    'Off Target': 'bg-red-50 text-red-700 border-red-100',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${styles[status] || 'bg-slate-50 text-slate-600'}`}>
      {status}
    </span>
  );
};

/**
 * DeptBadge Component
 * Renders the departmental category tag
 */
const DeptBadge = ({ dept }) => {
  const styles = {
    'PRODUCTION': 'bg-emerald-50 text-emerald-600',
    'OPERATIONS': 'bg-blue-50 text-blue-600',
    'PLANT QUALITY': 'bg-orange-50 text-orange-600',
  };
  return (
    <span className={`px-1.5 py-0.5 rounded text-[9px] font-black tracking-wider ${styles[dept] || 'bg-slate-100 text-slate-500'}`}>
      {dept}
    </span>
  );
};

/**
 * KPICard Component for top-level metrics
 */
const KPICard = ({ title, value, description, accentColor, textColor, loading }) => {
  if (loading) {
    return (
      <div className="flex bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden min-h-[140px] w-full animate-pulse">
        <div className="w-1.5 bg-slate-200" />
        <div className="flex flex-col justify-between p-5 py-6 w-full">
          <div className="h-3 w-24 bg-slate-100 rounded mb-4" />
          <div className="h-8 w-16 bg-slate-100 rounded" />
          <div className="h-3 w-32 bg-slate-100 rounded mt-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden min-h-[140px] w-full transition-all hover:shadow-md">
      <div className={`w-1.5 ${accentColor}`} />
      <div className="flex flex-col justify-between p-5 py-6">
        <div>
          <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">{title}</h3>
          <p className={`text-4xl font-bold ${textColor} tracking-tight`}>{value}</p>
        </div>
        <div className="text-sm text-slate-500 mt-2 font-medium">{description}</div>
      </div>
    </div>
  );
};

export default function App() {
  const [scorecardData, setScorecardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Data Fetching Logic
   * Assumes your PostgreSQL table structure is returned as an array of objects
   */
  // const fetchDashboardData = async () => {
  //   try {
  //     setLoading(true);
      
  //     /** * REPLACE THIS BLOCK WITH YOUR ACTUAL API CALL:
  //      * const response = await fetch('/api/get-kpi-table'); // Your PostgreSQL endpoint
  //      * const data = await response.json();
  //      * setScorecardData(data);
  //      */
      
  //     // MOCK DATA: Simulating a single table result from a SELECT * query
  //     const mockTableFromPgSql = [
  //       { id: 1, dept: 'PRODUCTION', kpi: 'First Pass Yield (FPY)', unit: '%', target: 92, jan: 70, feb: 75, mar: 95.7, avg: 88.2, vsTgt: 96, status: 'Watch' },
  //       { id: 2, dept: 'PRODUCTION', kpi: 'Production Plan Adherence', unit: '%', target: 92, jan: 100, feb: 100, mar: 100, avg: 100, vsTgt: 109, status: 'On Target' },
  //       { id: 3, dept: 'PRODUCTION', kpi: 'Machine Utilisation Rate', unit: '%', target: 82, jan: 15, feb: 13, mar: 50, avg: 26, vsTgt: 32, status: 'Off Target' },
  //       { id: 4, dept: 'OPERATIONS', kpi: 'OTIF — On-Time In-Full Delivery', unit: '%', target: 95, jan: 100, feb: 100, mar: 100, avg: 100, vsTgt: 105, status: 'On Target' },
  //       { id: 5, dept: 'OPERATIONS', kpi: 'Capacity Utilisation', unit: '%', target: 70, jan: 60, feb: 70, mar: 75, avg: 68, vsTgt: 97, status: 'Watch' },
  //       { id: 6, dept: 'PLANT QUALITY', kpi: 'Internal DPPM', unit: 'PPM', target: 2000, jan: 2643, feb: 992, mar: 988, avg: 1541, vsTgt: 130, status: 'Off Target' },
  //       { id: 7, dept: 'PLANT QUALITY', kpi: 'Customer DPPM (0 km)', unit: 'PPM', target: 320, jan: 0, feb: 1500, mar: 0, avg: 500, vsTgt: 156, status: 'Off Target' },
  //       { id: 8, dept: 'PLANT QUALITY', kpi: 'Customer Complaint Rate', unit: 'Count', target: 0, jan: 0, feb: 0, mar: 0, avg: 0, vsTgt: 100, status: 'On Target' },
  //       { id: 9, dept: 'PLANT QUALITY', kpi: '8D / Corrective Action Closure', unit: '%', target: 100, jan: 100, feb: 100, mar: 100, avg: 100, vsTgt: 100, status: 'On Target' },
  //     ];

  //     await new Promise(resolve => setTimeout(resolve, 800)); // Simulating DB latency
  //     setScorecardData(mockTableFromPgSql);
  //     setError(null);
  //   } catch (err) {
  //     console.error("Database Error:", err);
  //     setError("Failed to connect to PostgreSQL backend.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };


const fetchDashboardData = async () => {
  try {
    setLoading(true);

    // ✅ REAL API CALL (replace mock)
    const response = await axios.get("http://localhost:5000/api/getkpi");

    // backend already returns formatted data OR raw DB rows
    const data = response.data;

    setScorecardData(data);
    setError(null);

  } catch (err) {
    console.error("Database Error:", err);

    setError("Failed to connect to PostgreSQL backend.");
  } finally {
    setLoading(false);
  }
};  

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // DERIVED DATA: Dynamically calculating summary metrics from the table data
  const onTargetCount = scorecardData.filter(item => item.status === 'On Target').length;
  const offTargetCount = scorecardData.filter(item => item.status === 'Off Target').length;
  const machineUtil = scorecardData.find(item => item.id === 3); // Finding specific row for Card
  const planAdherence = scorecardData.find(item => item.id === 2); // Finding specific row for Card

  // TREND DATA: Formatting table months for the charts
  const trendData = [
    { name: 'Jan', fpy: scorecardData[0]?.jan, adherence: scorecardData[1]?.jan, utilisation: scorecardData[2]?.jan, dppm: scorecardData[5]?.jan },
    { name: 'Feb', fpy: scorecardData[0]?.feb, adherence: scorecardData[1]?.feb, utilisation: scorecardData[2]?.feb, dppm: scorecardData[5]?.feb },
    { name: 'Mar', fpy: scorecardData[0]?.mar, adherence: scorecardData[1]?.mar, utilisation: scorecardData[2]?.mar, dppm: scorecardData[5]?.mar },
  ];

  // RAG DATA: Grouping by department from the table
  const getRagByDept = (deptName) => {
    const items = scorecardData.filter(i => i.dept === deptName);
    return {
      name: deptName.charAt(0) + deptName.slice(1).toLowerCase(),
      green: items.filter(i => i.status === 'On Target').length,
      amber: items.filter(i => i.status === 'Watch').length,
      red: items.filter(i => i.status === 'Off Target').length,
    };
  };

  const ragStatusData = scorecardData.length > 0 ? [
    getRagByDept('PRODUCTION'),
    getRagByDept('OPERATIONS'),
    getRagByDept('PLANT QUALITY')
  ] : [];

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto space-y-8 pb-20">
        
        {/* Header */}
        <div className="flex justify-between items-end border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">KPI Scorecard — Live Database Detail</h1>
            <p className="text-slate-500 text-sm font-medium italic">Connected to PostgreSQL Production Table</p>
          </div>
          <button onClick={fetchDashboardData} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:shadow-sm transition-all flex items-center gap-2">
            <span className={loading ? 'animate-spin' : ''}>↻</span>
            REFRESH TABLE
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm font-medium">
            ⚠️ {error}
          </div>
        )}

        {/* Top Section: Dynamic KPIs */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="KPIs On Target" value={`${onTargetCount} / ${scorecardData.length}`} description={`${Math.round((onTargetCount/scorecardData.length)*100 || 0)}% of metrics meeting plan`} accentColor="bg-emerald-600" textColor="text-emerald-600" loading={loading} />
          <KPICard title="KPIs Off Target" value={`${offTargetCount} / ${scorecardData.length}`} description="Requires management attention" accentColor="bg-red-500" textColor="text-red-500" loading={loading} />
          <KPICard title="Machine Utilisation" value={`${machineUtil?.avg || 0}%`} description={`Target ${machineUtil?.target}% · Gap of ${parseFloat(machineUtil?.target) - parseFloat(machineUtil?.avg) || 0} pts`} accentColor="bg-orange-400" textColor="text-orange-400" loading={loading} />
          <KPICard title="Plan Adherence" value={`${planAdherence?.avg || 0}%`} description="Performance against production schedule" accentColor="bg-emerald-600" textColor="text-emerald-600" loading={loading} />
        </section>

        {/* Middle Section: Visualisations */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider text-center">Production Trend</h2>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                  <Tooltip />
                  <Legend wrapperStyle={{fontSize: '11px', paddingTop: '20px'}} />
                  <Line name="FPY (%)" dataKey="fpy" stroke="#1e3a8a" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line name="Plan Adherence (%)" dataKey="adherence" stroke="#10b981" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 4 }} />
                  <Line name="Utilisation (%)" dataKey="utilisation" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider text-center">Departmental RAG Status</h2>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ragStatusData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Legend iconType="rect" wrapperStyle={{fontSize: '11px', paddingTop: '20px'}} />
                  <Bar name="Green" dataKey="green" stackId="a" fill="#10b981" barSize={50} />
                  <Bar name="Amber" dataKey="amber" stackId="a" fill="#f59e0b" barSize={50} />
                  <Bar name="Red" dataKey="red" stackId="a" fill="#ef4444" barSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Bottom Section: The Main PostgreSQL Table */}
        <section className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Source Table: production_kpi_metrics</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase">#</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase">Dept</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase">KPI</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase text-center">Unit</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase text-right">Target</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase text-right">Jan</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase text-right">Feb</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase text-right">Mar</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase text-right bg-slate-100/50">YTD Avg</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase text-right">% vs Tgt</th>
                  <th className="px-4 py-3 text-[10px] font-black text-blue-900 uppercase text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scorecardData.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-4 py-3 text-xs text-slate-400 font-medium">{row.id}</td>
                    <td className="px-4 py-3"><DeptBadge dept={row.dept} /></td>
                    <td className="px-4 py-3 text-xs font-bold text-slate-700">{row.kpi}</td>
                    <td className="px-4 py-3 text-xs text-slate-500 text-center">{row.unit}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-slate-600 text-right">{row.target}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 text-right group-hover:text-blue-600 transition-colors">{row.jan}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 text-right group-hover:text-blue-600 transition-colors">{row.feb}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 text-right group-hover:text-blue-600 transition-colors">{row.mar}</td>
                    <td className="px-4 py-3 text-xs font-black text-slate-800 bg-slate-50/30 text-right italic">{row.avg}</td>
                    <td className="px-4 py-3 text-xs font-medium text-slate-600 text-right">{row.vsTgt}%</td>
                    <td className="px-4 py-3 text-center"><StatusBadge status={row.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}