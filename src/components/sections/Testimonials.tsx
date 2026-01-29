
import { SectionWrapper } from '../ui/SectionWrapper';
import { Star, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export const Testimonials = () => {
    const testimonials = [
        {
            name: "Budi Santoso",
            role: "Petani Padi, Jawa Tengah",
            content: "Sejak menggunakan herbisida dari Delta Agro Prima, hasil panen saya meningkat drastis. Gulma hilang, padi tumbuh subur.",
            rating: 5
        },
        {
            name: "Siti Aminah",
            role: "Perkebunan Sawit, Sumatera",
            content: "Sangat ampuh membasmi gulma berkayu. Hemat biaya dan tenaga kerja. Pelayanan sangat memuaskan.",
            rating: 5
        },
        {
            name: "Agus Wijaya",
            role: "Petani Jagung, Jawa Timur",
            content: "Produk berkualitas dengan harga yang masuk akal. Tim teknisnya juga sangat membantu memberikan konsultasi.",
            rating: 4
        },
        {
            name: "Rudi Hartono",
            role: "Petani Cabai, Jawa Barat",
            content: "Sudah coba berbagai merek, tapi Delta Agro Prima yang paling efektif untuk rumput lulangan.",
            rating: 5
        },
        {
            name: "Wayan Gede",
            role: "Petani Kopi, Bali",
            content: "Pengiriman cepat, barang original. Sangat membantu untuk kebun kopi saya yang luas.",
            rating: 5
        },
        {
            name: "Hendra Gunawan",
            role: "Perkebunan Karet, Kalimantan",
            content: "Efektifitasnya tinggi, sekali semprot gulma mati sampai ke akar. Sangat well recommended!",
            rating: 5
        },
        {
            name: "Sri Wahyuni",
            role: "Petani Sayur, Sulawesi",
            content: "Aman untuk tanaman utama tapi ganas ke gulma. Tim sales juga ramah menjelaskan dosisnya.",
            rating: 4
        },
        {
            name: "Joko Anwar",
            role: "Petani Tebu, Lampung",
            content: "Solusi terbaik untuk lahan tebu saya. Gulma bersih, rendemen tebu aman.",
            rating: 5
        },
        {
            name: "Ahmad Dahlan",
            role: "Petani Kedelai, NTB",
            content: "Harga bersahabat untuk petani kecil seperti kami. Kualitas tidak kalah dengan merek mahal.",
            rating: 5
        },
        {
            name: "Bambang Sutrisno",
            role: "Petani Bawang, Brebes",
            content: "Delta Agro Prima menjadi andalan saya setiap musim tanam. Sukses terus!",
            rating: 5
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(3);

    // Responsive items per page
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setItemsPerPage(1);
            } else {
                setItemsPerPage(3);
            }
        };

        handleResize(); // Initial check
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Auto slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
        }, 3000); // Slide every 3 seconds

        return () => clearInterval(interval);
    }, [testimonials.length]);

    // Calculate visible testimonials (with wrap-around)
    const visibleTestimonials = [];
    for (let i = 0; i < itemsPerPage; i++) {
        const index = (currentIndex + i) % testimonials.length;
        visibleTestimonials.push(testimonials[index]);
    }

    return (
        <SectionWrapper id="testimonials" background="white">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Kata Mereka</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Kepuasan petani adalah bukti nyata kualitas kami.
                </p>
            </div>

            <div className="relative overflow-hidden w-full">
                <div className="flex gap-8 justify-center">
                    <AnimatePresence mode="popLayout">
                        {visibleTestimonials.map((testi, i) => (
                            <motion.div
                                key={`${testi.name}-${currentIndex + i}`} // Unique key for animation
                                layout
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5 }}
                                className={`flex-shrink-0 ${itemsPerPage === 1 ? 'w-full' : 'w-[calc(33.333%-1.33rem)]'}`}
                            >
                                <div
                                    className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative hover:shadow-md transition-shadow h-full"
                                >
                                    <div className="flex gap-1 text-yellow-500 mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={18} fill={i < testi.rating ? "currentColor" : "none"} className={i < testi.rating ? "" : "text-gray-300"} />
                                        ))}
                                    </div>

                                    <p className="text-gray-700 italic mb-6">"{testi.content}"</p>

                                    <div className="flex items-center gap-4 mt-auto">
                                        <div className="bg-primary-100 p-2 rounded-full text-primary-600">
                                            <User size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{testi.name}</h4>
                                            <div className="text-sm text-gray-500">{testi.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Optional: Add indicators or manual controls if requested later */}
            <div className="flex justify-center mt-8 gap-2">
                {testimonials.map((_, idx) => (
                    <div
                        key={idx}
                        className={`h-2 w-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-primary-600' : 'bg-gray-300'}`}
                    />
                ))}
            </div>
        </SectionWrapper>
    );
};
