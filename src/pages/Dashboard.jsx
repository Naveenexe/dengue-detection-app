import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const dataTrend = [
    { name: 'Mon', positive: 4, negative: 10 },
    { name: 'Tue', positive: 7, negative: 12 },
    { name: 'Wed', positive: 5, negative: 15 },
    { name: 'Thu', positive: 12, negative: 8 },
    { name: 'Fri', positive: 18, negative: 11 },
    { name: 'Sat', positive: 25, negative: 15 },
    { name: 'Sun', positive: 30, negative: 20 },
];

const dataSeverity = [
    { name: 'Low Risk', value: 45 },
    { name: 'Moderate', value: 30 },
    { name: 'High Risk', value: 25 },
];

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
                    <p className="text-slate-400">Overview of screening statistics and trends (Demo Data).</p>
                </div>
                <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
                    <span className="text-slate-400 text-sm">Total Analyzed: </span>
                    <span className="text-xl font-bold text-white ml-2">1,248</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Trend Chart */}
                <TiltCard className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-2xl shadow-xl transform-gpu">
                    <h2 className="text-lg font-semibold text-white mb-6">Weekly Screening Trends</h2>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dataTrend}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="positive" name="Positive Signs" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="negative" name="Normal" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </TiltCard>

                {/* Severity Distribution */}
                <TiltCard className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-2xl shadow-xl transform-gpu">
                    <h2 className="text-lg font-semibold text-white mb-6">Risk Distribution</h2>
                    <div className="h-[300px] w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={dataSeverity}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {dataSeverity.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="ml-4 space-y-2">
                            {dataSeverity.map((entry, index) => (
                                <div key={entry.name} className="flex items-center text-sm text-slate-300">
                                    <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index] }} />
                                    {entry.name} ({entry.value}%)
                                </div>
                            ))}
                        </div>
                    </div>
                </TiltCard>

            </div>
        </div>
    );
}
