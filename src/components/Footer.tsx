
import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white border-t border-gray-800">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-primary-400">CV. DELTA AGRO PRIMA</h3>
                        <p className="text-gray-400 max-w-xs">
                            Solusi herbisida terpercaya untuk pertanian yang lebih produktif dan efisien.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Kontak</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center text-gray-400 hover:text-white transition-colors">
                                <Phone size={18} className="mr-2" />
                                <span>+62 812-3456-7890</span>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-white transition-colors">
                                <Mail size={18} className="mr-2" />
                                <span>info@deltaagroprima.com</span>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-white transition-colors">
                                <MapPin size={18} className="mr-2" />
                                <span>Jl. Raya Pertanian No. 123, Indonesia</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Ikuti Kami</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                                <Facebook size={24} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                                <Instagram size={24} />
                            </a>
                        </div>
                        <p className="mt-8 text-sm text-gray-500">
                            &copy; {new Date().getFullYear()} CV. Delta Agro Prima. All rights reserved.
                        </p>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-white">
                    <p>Dibuat Oleh Raju Agriva Aritonang</p>
                    <p className="mt-1">Project DevHandal 2026 by CODEPOLITAN</p>
                </div>
            </div>
        </footer>
    );
};
