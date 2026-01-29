
import { Button } from '../ui/Button';
import { Link } from 'react-scroll';
import { ArrowRight, CheckCircle } from 'lucide-react';

export const Hero = () => {
    return (
        <section id="hero" className="relative bg-gradient-to-b from-primary-50 to-white pt-32 pb-20 lg:pt-40 lg:pb-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                    <div className="lg:w-1/2 ">
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-primary-600 mr-2"></span>
                            Solusi Pertanian Terpercaya
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Lindungi Tanaman,<br />
                            <span className="text-primary-600">Maksimalkan Panen.</span>
                        </h1>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                            Solusi herbisida ampuh dari <span className="font-semibold text-gray-800">CV. DELTA AGRO PRIMA</span> untuk membasmi gulma hingga ke akar. Efektif, efisien, dan ramah lingkungan.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-10">
                            <Link to="products" smooth={true} duration={500}>
                                <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary-500/30 group">
                                    Lihat Produk Unggulan
                                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Link to="why-us" smooth={true} duration={500}>
                                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                    Kenapa Memilih Kami?
                                </Button>
                            </Link>
                        </div>

                        <div className="flex items-center gap-6 text-sm font-medium text-gray-500">
                            <div className="flex items-center">
                                <CheckCircle size={18} className="text-primary-600 mr-2" />
                                Teruji Klinis
                            </div>
                            <div className="flex items-center">
                                <CheckCircle size={18} className="text-primary-600 mr-2" />
                                Harga Kompetitif
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500 group">
                            <img
                                src="/hero-farmer.png"
                                alt="Petani menyemprot herbisida"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-8">
                                <div className="text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className="text-4xl mb-2 block">🌱</span>
                                    <h3 className="text-2xl font-bold">Mitra Petani Sukses</h3>
                                    <p className="mt-2 text-white/90 font-medium">Kualitas Terbaik Untuk Hasil Melimpah</p>
                                </div>
                            </div>
                        </div>
                        {/* Decorative blob */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-200/50 rounded-full blur-3xl -z-10"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};
