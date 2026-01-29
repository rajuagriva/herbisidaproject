
import { SectionWrapper } from '../ui/SectionWrapper';
import { Button } from '../ui/Button';
import { Phone, MessageCircle } from 'lucide-react';

export const CTA = () => {
    return (
        <SectionWrapper id="cta" background="primary" className="bg-primary-600 text-white">
            <div className="text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white max-w-3xl mx-auto">
                    Siap Meningkatkan Hasil Panen Anda?
                </h2>
                <p className="text-xl text-primary-50 mb-10 max-w-2xl mx-auto">
                    Konsultasikan masalah pertanian Anda dengan ahli kami dan dapatkan solusi herbisida terbaik sekarang juga.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-green-500 text-white hover:bg-green-600 border-none shadow-xl">
                        <MessageCircle size={20} className="mr-2" />
                        Chat WhatsApp
                    </Button>
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-primary-700 hover:border-transparent">
                        <Phone size={20} className="mr-2" />
                        Hubungi Kami
                    </Button>
                </div>

                <p className="mt-8 text-sm text-primary-200 opacity-80">
                    Tim kami siap melayani Senin - Jumat, 08.00 - 17.00 WIB
                </p>
            </div>
        </SectionWrapper>
    );
};
