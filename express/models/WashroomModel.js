import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// db connection
const getDb = () => {
    return new DatabaseSync(
        path.join(__dirname, '..', 'data.db'),
        { enableForeignKeyConstraints: true }
    );
};

export const findAll = (filters = {}) => {
    const { wheelchair, area, search } = filters;
    const db = getDb();
    
    let query = `
        SELECT 
            w.id,
            COALESCE(p.name, 'N/A') AS park_name,
            wt.name AS type,
            COALESCE(la.name, 'Unknown') AS local_area,
            w.location,
            w.summer_hours,
            w.winter_hours,
            w.wheelchair_access,
            w.note,
            w.longitude,
            w.latitude
        FROM 
            washrooms w
            INNER JOIN washroom_types wt ON w.type_id = wt.id
            LEFT JOIN parks p ON w.park_id = p.id
            LEFT JOIN local_areas la ON w.local_area_id = la.id
        WHERE 1=1
    `;
    
    const params = [];
    
    if (wheelchair === 'true') {
        query += ' AND w.wheelchair_access = ?';
        params.push('Yes');
    }
    
    if (area && area !== 'all') {
        query += ' AND la.name = ?';
        params.push(area);
    }
    
    if (search) {
        query += ' AND (p.name LIKE ? OR w.location LIKE ? OR la.name LIKE ?)';
        const searchTerm = `%${search}%`;
        params.push(searchTerm, searchTerm, searchTerm);
    }
    
    query += ' ORDER BY p.name, w.location';
    
    try {
        return db.prepare(query).all(...params);
    } catch (error) {
        throw new Error(`Failed to fetch washrooms: ${error.message}`);
    }
};

