import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// database connection
const getDb = () => {
    return new DatabaseSync(
        path.join(__dirname, '..', 'data.db'),
        { enableForeignKeyConstraints: true }
    );
};

export const findAll = () => {
    const db = getDb();
    const query = `
        SELECT DISTINCT name 
        FROM local_areas
        ORDER BY name
    `;
    
    try {
        const areas = db.prepare(query).all();
        // console.log('areas', areas);
        return areas.map(a => a.name); // returns area names array
    } catch (error) {
        throw new Error(`Failed to fetch areas: ${error.message}`);
    }
};
