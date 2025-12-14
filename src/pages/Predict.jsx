import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DATASET_FIELDS, simulatePrediction } from '../utils/model';
import { Loader2, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Predict() {
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        try {
            const prediction = await simulatePrediction({
                platelets: formData.platelets || 250000,
                hematocrit: formData.hct || 40,
                wbc: formData.wbc || 6000
            });
            setResult(prediction);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-white mb-2">Dengue Risk Analysis</h1>
                <p className="text-slate-400">Enter patient CBC data to estimate dengue probability.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Form */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 shadow-xl"
                >
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {DATASET_FIELDS.map((field) => (
                            <div key={field.id} className="space-y-1">
                                <label htmlFor={field.id} className="block text-sm font-medium text-slate-300">
                                    {field.label}
                                </label>
                                {field.type === 'select' ? (
                                    <select
                                        id={field.id}
                                        required
                                        onChange={handleChange}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    >
                                        <option value="">Select...</option>
                                        {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                ) : (
                                    <input
                                        type="number"
                                        id={field.id}
                                        placeholder={field.placeholder}
                                        min={field.min}
                                        max={field.max}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                                    />
                                )}
                            </div>
                        ))}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-6 bg-primary hover:bg-primary/90 text-white font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Analyzing...
                                </>
                            ) : (
                                'Run Analysis'
                            )}
                        </button>
                    </form>
                </motion.div>

                {/* Results Panel */}
                <div className="flex flex-col gap-6">
                    <AnimatePresence mode="wait">
                        {!result && !loading && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-full flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-700 rounded-2xl text-slate-500"
                            >
                                <Activity className="w-16 h-16 mb-4 opacity-50" />
                                <p>Fill out the form and click "Analyze" to see results.</p>
                            </motion.div>
                        )}

                        {result && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className={cn(
                                    "p-6 rounded-2xl border shadow-2xl overflow-hidden relative",
                                    result.riskLevel === 'High' ? "bg-red-500/10 border-red-500/50" :
                                        result.riskLevel === 'Moderate' ? "bg-yellow-500/10 border-yellow-500/50" :
                                            "bg-emerald-500/10 border-emerald-500/50"
                                )}
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <Activity className="w-32 h-32" />
                                </div>

                                <div className="relative z-10">
                                    <h2 className="text-lg font-semibold text-slate-300 mb-1">Risk Assessment</h2>
                                    <div className="flex items-baseline space-x-2">
                                        <span className={cn(
                                            "text-4xl font-extrabold",
                                            result.riskLevel === 'High' ? "text-red-400" :
                                                result.riskLevel === 'Moderate' ? "text-yellow-400" : "text-emerald-400"
                                        )}>
                                            {result.riskLevel}
                                        </span>
                                        <span className="text-slate-400">({result.probability}% Probability)</span>
                                    </div>

                                    <div className="my-6 h-4 bg-slate-900/50 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${result.probability}%` }}
                                            transition={{ duration: 1, ease: "easeOut" }}
                                            className={cn(
                                                "h-full rounded-full",
                                                result.riskLevel === 'High' ? "bg-red-500" :
                                                    result.riskLevel === 'Moderate' ? "bg-yellow-500" : "bg-emerald-500"
                                            )}
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-start">
                                            {result.riskLevel === 'High' ?
                                                <AlertTriangle className="w-5 h-5 text-red-400 mr-2 mt-0.5" /> :
                                                <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
                                            }
                                            <p className="text-slate-300 text-sm">
                                                {result.riskLevel === 'High'
                                                    ? "Immediate medical attention recommended. Hematological markers suggest strong indicators of dengue fever."
                                                    : "Indicators are within normal ranges or low risk. Monitor symptoms and consult a doctor if they persist."}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-6 border-t border-white/10 text-xs text-slate-500">
                                        Analysis performed at: {new Date(result.timestamp).toLocaleTimeString()}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Quick Tips & Reference */}
                    <div className="space-y-6">
                        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                            <h3 className="font-semibold text-white mb-4 flex items-center">
                                <Activity className="w-5 h-5 text-primary mr-2" />
                                Normal Reference Ranges
                            </h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between border-b border-white/5 pb-2">
                                    <span className="text-slate-400">Platelets</span>
                                    <span className="text-slate-200 font-mono">150,000 - 450,000 /µL</span>
                                </div>
                                <div className="flex justify-between border-b border-white/5 pb-2">
                                    <span className="text-slate-400">WBC</span>
                                    <span className="text-slate-200 font-mono">4,500 - 11,000 /µL</span>
                                </div>
                                <div className="flex justify-between border-b border-white/5 pb-2">
                                    <span className="text-slate-400">Hematocrit</span>
                                    <div className="text-right">
                                        <div className="text-slate-200 font-mono">M: 40-54%</div>
                                        <div className="text-slate-200 font-mono">F: 36-48%</div>
                                    </div>
                                </div>
                                <div className="flex justify-between border-b border-white/5 pb-2">
                                    <span className="text-slate-400">Hemoglobin</span>
                                    <div className="text-right">
                                        <div className="text-slate-200 font-mono">M: 13.8-17.2 g/dL</div>
                                        <div className="text-slate-200 font-mono">F: 12.1-15.1 g/dL</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                            <h3 className="font-semibold text-white mb-2">Clinical Note</h3>
                            <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
                                <li>This is a screening tool, not a diagnosis.</li>
                                <li>Platelet count below 100,000/µL is a warning sign.</li>
                                <li>Rising Hematocrit (&gt;20% above baseline) indicates leakage.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
