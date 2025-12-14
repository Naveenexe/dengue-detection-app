import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';
import ParticleBackground from './ParticleBackground';

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col bg-background text-text font-sans selection:bg-primary/30 relative overflow-hidden transition-colors duration-300">
            {/* Medical Grid Pattern (Dark Mode) */}
            <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(#2dd4bf 1px, transparent 1px), linear-gradient(90deg, #2dd4bf 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />
            {/* Dark Radial Vignette */}
            <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0b1221_100%)] pointer-events-none" />
            <ParticleBackground />
            <Navbar />
            <main className="relative z-10 pt-20 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex-grow w-full">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
