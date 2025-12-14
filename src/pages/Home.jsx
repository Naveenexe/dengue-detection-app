import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Home() {
    return (
        <div className="space-y-20">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl px-4"
                >
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary mb-8 border border-primary/20 backdrop-blur-sm">
                        <span className="text-sm font-semibold uppercase tracking-wider">AI-Powered Diagnostics</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 mb-6 drop-shadow-sm">
                        Detect Dengue Early with Precision
                    </h1>
                    <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Leverage machine learning to analyze CBC data for rapid dengue fever screening.
                        Fast, accessible, and designed for early intervention.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/predict"
                            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-primary rounded-full hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-slate-900 overflow-hidden"
                        >
                            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
                            <span className="relative flex items-center">
                                Start Analysis <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                        <Link
                            to="/about"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-slate-300 transition-all duration-200 bg-slate-800 border border-slate-700 rounded-full hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-900"
                        >
                            Learn More
                        </Link>
                    </div>
                </motion.div>

                {/* Decorative background elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-screen opacity-50" />
            </section>

            {/* Features Grid */}
            <section className="max-w-5xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Zap className="w-8 h-8 text-yellow-400" />}
                        title="Instant Results"
                        description="Get immediate risk assessment based on key hematological parameters from standard CBC tests."
                        delay={0.2}
                    />
                    <FeatureCard
                        icon={<Activity className="w-8 h-8 text-primary" />}
                        title="Data-Driven"
                        description="Utilizes patterns in Platelet count, Hematocrit, and WBC to predict dengue probability."
                        delay={0.4}
                    />
                    <FeatureCard
                        icon={<ShieldCheck className="w-8 h-8 text-green-400" />}
                        title="Secure & Private"
                        description="Analysis is performed client-side (demo). Your health data never leaves your browser."
                        delay={0.6}
                    />
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, description, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800 hover:border-slate-600 transition-all duration-300 group"
        >
            <div className="mb-4 bg-slate-900 rounded-xl p-3 w-fit group-hover:scale-110 transition-transform duration-300 border border-slate-800">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-slate-400 leading-relaxed">
                {description}
            </p>
        </motion.div>
    );
}
