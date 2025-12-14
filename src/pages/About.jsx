import { Link } from 'react-router-dom';
import { ExternalLink, Database, Code, FileText } from 'lucide-react';

export default function About() {
    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <section className="text-center">
                <h1 className="text-4xl font-bold text-white mb-6">About the Project</h1>
                <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
                    DengueDetect allows for early screening of potential dengue fever cases using standard Complete Blood Count (CBC) data.
                    By analyzing key hematological markers like Platelet count, Hematocrit, and WBC, we can identify patterns associated with dengue infection.
                </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
                    <div className="flex items-center mb-6">
                        <div className="p-3 bg-blue-500/10 rounded-lg mr-4">
                            <Database className="w-6 h-6 text-blue-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Datasets</h2>
                    </div>
                    <p className="text-slate-400 mb-6">
                        This project relies on high-quality clinical data. We recommend the following open-source datasets for training and validation:
                    </p>
                    <ul className="space-y-4">
                        <li>
                            <a
                                href="https://www.kaggle.com/datasets/plummye/dengue-hematology-dataset"
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-center justify-between p-4 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800 hover:border-slate-700"
                            >
                                <div>
                                    <span className="block font-medium text-white group-hover:text-blue-400 transition-colors">Dengue Hematology Dataset</span>
                                    <span className="text-xs text-slate-500">Kaggle • CSV Format</span>
                                </div>
                                <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-blue-400" />
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://data.mendeley.com/datasets/2d3kr827j2/1"
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-center justify-between p-4 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800 hover:border-slate-700"
                            >
                                <div>
                                    <span className="block font-medium text-white group-hover:text-blue-400 transition-colors">Clinical Data for Dengue</span>
                                    <span className="text-xs text-slate-500">Mendeley Data</span>
                                </div>
                                <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-blue-400" />
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
                    <div className="flex items-center mb-6">
                        <div className="p-3 bg-purple-500/10 rounded-lg mr-4">
                            <Code className="w-6 h-6 text-purple-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Technology Stack</h2>
                    </div>
                    <p className="text-slate-400 mb-6">
                        Built with modern web technologies for performance and scale.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        {['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'Lucide Icons'].map((tech) => (
                            <div key={tech} className="flex items-center text-slate-300">
                                <div className="w-2 h-2 rounded-full bg-purple-400 mr-2" />
                                {tech}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 text-center">
                <FileText className="w-8 h-8 text-slate-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Disclaimer</h3>
                <p className="text-sm text-slate-500 max-w-2xl mx-auto">
                    The results provided by this application are for demonstration purposes only using heuristic data models.
                    Do not rely on this tool for medical diagnosis. Always consult a certified healthcare professional.
                </p>
            </div>
        </div>
    );
}
