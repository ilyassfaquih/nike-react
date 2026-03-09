import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                <p className="text-sm border-t border-gray-800 pt-8 mt-8">
                    &copy; {new Date().getFullYear()} My Project. All rights reserved. Built with Tailwind CSS.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
