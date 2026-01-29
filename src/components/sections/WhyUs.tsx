
import { SectionWrapper } from '../ui/SectionWrapper';
import { ShieldCheck, Sprout, Handshake, Truck } from 'lucide-react';

export const WhyUs = () => {
    const features = [
        {
            icon: <ShieldCheck size={40} />,
            title: "Kualitas Terjamin",
            description: "Produk herbisida kami telah melalui uji laboratorium dan lapangan yang ketat untuk memastikan efektivitas maksimal."
        },
        {
            icon: <Sprout size={40} />,
            title: "Solusi Tepat Guna",
            description: "Formula khusus yang dirancang untuk membasmi gulma spesifik tanpa merusak tanaman utama Anda."
        },
        {
            icon: <Handshake size={40} />,
            title: "Mitra Terpercaya",
            description: "Kami telah melayani ribuan petani di seluruh Indonesia dengan rekam jejak kepuasan yang tinggi."
        },
        {
            icon: <Truck size={40} />,
            title: "Distribusi Luas",
            description: "Jaringan distribusi yang kuat menjamin ketersediaan produk dimanapun lahan pertanian Anda berada."
        }
    ];

    return (
        <SectionWrapper id="why-us" background="white">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mengapa Memilih Kami?</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Kami tidak hanya menjual produk, kami memberikan solusi untuk keberhasilan panen Anda.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="group p-6 rounded-xl border border-gray-100 hover:border-primary-100 hover:shadow-xl transition-all duration-300 bg-white"
                    >
                        <div className="mb-6 inline-flex p-4 rounded-lg bg-primary-50 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                        <p className="text-gray-600 leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};
