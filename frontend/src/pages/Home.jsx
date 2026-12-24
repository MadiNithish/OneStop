import { Link } from "react-router-dom";
import {
    GraduationCap,
    BriefcaseBusiness,
    Compass,
    ArrowRight,
    Sparkles
} from "lucide-react";

function Home() {
    return (
        <div className="min-h-screen bg-slate-50">

            {/* Navbar */}
            <nav className="flex items-center justify-between px-6 md:px-16 py-5 bg-white shadow-sm">

                <h1 className="text-2xl font-bold text-blue-600">
                    One Stop<span className="text-slate-900">.</span>
                </h1>

                <div className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
                    <a href="#home" className="hover:text-blue-600">Home</a>
                    <a href="#features" className="hover:text-blue-600">Features</a>
                    <a href="#about" className="hover:text-blue-600">About</a>
                </div>

                <div className="flex items-center gap-3">
                    <Link to="/login" className="text-slate-700 font-medium">
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
                    >
                        Get Started
                    </Link>
                </div>

            </nav>

            {/* Hero Section */}
            <section id="home" className="px-6 md:px-16 py-24">

                <div className="max-w-4xl mx-auto text-center">

                    <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm mb-8">
                        <Sparkles size={16} />
                        Your Future Starts Here
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
                        Discover Your Future.
                        <span className="text-blue-600"> Build Your Career.</span>
                    </h1>

                    <p className="text-lg text-slate-500 mt-6 max-w-2xl mx-auto leading-8">
                        One Stop helps students discover career opportunities,
                        explore colleges, and find personalized learning paths
                        to achieve their dreams.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-10">

                        <Link
                            to="/register"
                            className="flex items-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                            Get Started <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/login"
                            className="px-7 py-3.5 border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-100 transition"
                        >
                            Login
                        </Link>

                    </div>

                </div>

            </section>

            {/* Features Section */}
            <section id="features" className="px-6 md:px-16 py-20 bg-white">

                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        Everything You Need in One Place
                    </h2>

                    <p className="text-slate-500 mt-4">
                        Explore the tools that help shape your future.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

                    <div className="p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition">
                        <GraduationCap size={38} className="text-blue-600" />

                        <h3 className="text-xl font-bold mt-6">
                            Education Guidance
                        </h3>

                        <p className="text-slate-500 mt-3 leading-7">
                            Explore educational opportunities and discover
                            colleges that match your interests.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition">
                        <BriefcaseBusiness size={38} className="text-blue-600" />

                        <h3 className="text-xl font-bold mt-6">
                            Career Guidance
                        </h3>

                        <p className="text-slate-500 mt-3 leading-7">
                            Discover career options based on your skills,
                            interests, and goals.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition">
                        <Compass size={38} className="text-blue-600" />

                        <h3 className="text-xl font-bold mt-6">
                            Personalized Learning
                        </h3>

                        <p className="text-slate-500 mt-3 leading-7">
                            Find learning paths and resources to improve
                            your knowledge and skills.
                        </p>
                    </div>

                </div>

            </section>

            {/* About Section */}
            <section id="about" className="px-6 md:px-16 py-20 text-center">

                <h2 className="text-3xl font-bold text-slate-900">
                    Your Journey, Our Guidance
                </h2>

                <p className="text-slate-500 max-w-2xl mx-auto mt-5 leading-8">
                    One Stop brings career and education guidance together
                    to help students make informed decisions about their future.
                </p>

            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-white text-center py-8">
                <h2 className="text-xl font-bold">One Stop</h2>

                <p className="text-slate-400 mt-2 text-sm">
                    Personalized Career and Education Advisor
                </p>

                <p className="text-slate-500 mt-4 text-sm">
                    © 2026 One Stop. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default Home;