import { Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm mt-auto z-10 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="md:flex md:items-center md:justify-between">
                    <div className="flex justify-center md:justify-start space-x-6 md:order-2">
                        <a href="#" className="text-slate-400 hover:text-primary">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-slate-400 hover:text-primary">
                            Terms
                        </a>
                        <a href="#" className="text-slate-400 hover:text-primary">
                            Github
                        </a>
                    </div>
                    <div className="mt-8 md:mt-0 md:order-1">
                        <p className="text-center md:text-left text-base text-slate-500 flex items-center justify-center md:justify-start">
                            &copy; {new Date().getFullYear()} DengueDetect. Built with
                            <Heart className="w-4 h-4 text-accent mx-1 animate-pulse" />
                            for Health.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
