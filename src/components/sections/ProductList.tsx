import { useEffect, useState } from 'react';
import { SectionWrapper } from '../ui/SectionWrapper';
import { getProducts, type TypeHerbicide } from '../../lib/contentful';
import { Button } from '../ui/Button';
import { ShoppingCart } from 'lucide-react';

export const ProductList = () => {
    const [products, setProducts] = useState<TypeHerbicide['fields'][]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const items = await getProducts();
                setProducts(items);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <SectionWrapper id="products" background="gray">
                <div className="text-center">
                    <h2 className="text-3xl font-bold mb-12">Produk Unggulan Kami</h2>
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                    </div>
                </div>
            </SectionWrapper>
        );
    }

    return (
        <SectionWrapper id="products" background="gray">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Produk Unggulan Kami</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Pilihan herbisida terbaik untuk berbagai jenis kebutuhan pertanian Anda.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col"
                    >
                        <div className="h-64 overflow-hidden bg-gray-100 relative group">
                            {product.gambar ? (
                                <img
                                    src={product.gambar}
                                    alt={product.nama}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                            )}
                            {product.featured && (
                                <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                    FEATURED
                                </div>
                            )}
                        </div>

                        <div className="p-6 flex-1 flex flex-col">
                            <div className="mb-4">
                                <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                                    {product.kategori}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{product.nama}</h3>
                            {/* Note: deskripsi might be Rich text, strictly handling string for simple display or generic object */}
                            <p className="text-gray-600 mb-6 line-clamp-3 text-sm flex-1">
                                {/* Basic handling assuming generic string or simple field. 
                     Refine if rich text structure is complex. */}
                                {typeof product.deskripsi === 'string' ? product.deskripsi : 'Deskripsi produk berkualitas tinggi.'}
                            </p>

                            <div className="mt-auto flex items-center justify-between">
                                <div className="text-lg font-bold text-gray-900">
                                    {/* Formatting price IDR */}
                                    Rp {product.harga?.toLocaleString('id-ID')}
                                </div>
                                <Button size="sm" className="gap-2">
                                    <ShoppingCart size={16} />
                                    Beli
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {products.length === 0 && (
                <div className="text-center text-gray-500 py-10">
                    Belum ada produk yang ditampilkan.
                </div>
            )}
        </SectionWrapper>
    );
};
