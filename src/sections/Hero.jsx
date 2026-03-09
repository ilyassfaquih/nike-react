import React from 'react';

const Hero = () => {
    return (
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                    Welcome to our Platform
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
                    We are building something amazing with React, Vite, and Tailwind CSS.
                    Enjoy this beautiful starter template with custom sections.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <button className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all">
                        Get Started
                    </button>
                    <button className="text-sm font-semibold leading-6 text-gray-900 hover:text-indigo-600 transition-colors">
                        Learn more <span aria-hidden="true">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
