import { useState } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Leaf } from 'lucide-react';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: 'Home', to: 'hero' },
        { name: 'Kenapa Kami', to: 'why-us' },
        { name: 'Produk', to: 'products' },
        { name: 'Testimoni', to: 'testimonials' },
    ];

    return (
        <nav className="fixed w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0 flex items-center cursor-pointer">
                        <Link to="hero" smooth={true} duration={500} className="flex items-center gap-2">
                            <div className="bg-primary-600 p-1.5 rounded-lg text-white">
                                <Leaf size={24} />
                            </div>
                            <span className="font-bold text-xl text-gray-900">CV. DELTA AGRO PRIMA</span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.to}
                                    smooth={true}
                                    duration={500}
                                    className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors cursor-pointer"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <Link
                                to="cta"
                                smooth={true}
                                duration={500}
                                className="ml-4 px-4 py-2 rounded-lg text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 transition-colors cursor-pointer"
                            >
                                Hubungi Kami
                            </Link>
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.to}
                                smooth={true}
                                duration={500}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50 cursor-pointer"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            to="cta"
                            smooth={true}
                            duration={500}
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-primary-600 hover:bg-primary-50 cursor-pointer"
                        >
                            Hubungi Kami
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};
