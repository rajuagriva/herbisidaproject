import { createClient } from 'contentful';

export const client = createClient({
    space: 'lzrcv6amg3fd',
    accessToken: 'ALfWp2mwqhcLXZfs3zRZ9v2vSMSw8xubfjSw3IBbcSg',
});

export interface TypeHerbicide {
    contentTypeId: 'herbisida';
    fields: {
        nama: string;
        deskripsi: any; // Rich text or string, assuming generic for now, will refine
        harga: number;
        kategori: string;
        gambar: string;
        featured: boolean;
    }
}

export const getProducts = async (): Promise<TypeHerbicide['fields'][]> => {
    const response = await client.getEntries({
        content_type: 'herbisida',
    });

    return response.items.map((item: any) => item.fields);
};
