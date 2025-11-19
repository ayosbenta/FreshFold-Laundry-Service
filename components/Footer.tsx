import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-transparent border-t border-slate-800 mt-auto">
            <div className="container mx-auto py-6 px-4">
                <p className="text-center text-sm text-slate-400">
                    &copy; {new Date().getFullYear()} FreshFold Laundry Service. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;