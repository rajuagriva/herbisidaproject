import { createClient } from 'contentful';

const client = createClient({
    space: 'lzrcv6amg3fd',
    accessToken: 'ALfWp2mwqhcLXZfs3zRZ9v2vSMSw8xubfjSw3IBbcSg',
});

async function run() {
    try {
        console.log("Fetching entries...");
        const response = await client.getEntries({
            content_type: 'herbisida',
        });

        console.log("Entries found:", response.items.length);


        if (response.items.length > 0) {
            const firstItem = response.items[0];
            const gambar = firstItem.fields.gambar;
            console.log("Type of gambar:", typeof gambar);
            console.log("Is Array?", Array.isArray(gambar));

            if (typeof gambar === 'object') {
                console.log("Gambar keys:", Object.keys(gambar));
                if (gambar.fields) {
                    console.log("Gambar fields keys:", Object.keys(gambar.fields));
                    if (gambar.fields.file) {
                        console.log("Gambar file:", JSON.stringify(gambar.fields.file, null, 2));
                    }
                }
            } else {
                console.log("Gambar value:", gambar);
            }
        }
    } else {
        console.log("No entries found.");
    }
} catch (error) {
    console.error("Error fetching:");
    console.error(error);
}
}

run();
