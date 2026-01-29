
import { SectionWrapper } from '../ui/SectionWrapper';
import { Star, User } from 'lucide-react';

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
        }
    ];

    return (
        <SectionWrapper id="testimonials" background="white">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Kata Mereka</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Kepuasan petani adalah bukti nyata kualitas kami.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testi, index) => (
                    <div
                        key={index}
                        className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-1 text-yellow-500 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={18} fill={i < testi.rating ? "currentColor" : "none"} className={i < testi.rating ? "" : "text-gray-300"} />
                            ))}
                        </div>

                        <p className="text-gray-700 italic mb-6">"{testi.content}"</p>

                        <div className="flex items-center gap-4">
                            <div className="bg-primary-100 p-2 rounded-full text-primary-600">
                                <User size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">{testi.name}</h4>
                                <div className="text-sm text-gray-500">{testi.role}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};
