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

export const create = (reviewData) => {
    const { washroom_id, author_name, rating, comment } = reviewData;
    const db = getDb();
    
    try {
        const result = db.prepare(`
            INSERT INTO reviews (washroom_id, author_name, rating, comment)
            VALUES (?, ?, ?, ?)
        `).run(washroom_id, author_name, rating, comment);
        
        return {
            id: result.lastInsertRowid,
            washroom_id,
            author_name,
            rating,
            comment,
            created_at: new Date().toISOString()
        };
    } catch (error) {
        throw new Error(`Failed to create review: ${error.message}`);
    }
};

export const findById = (reviewId) => {
    const db = getDb();
    
    try {
        return db.prepare(`
            SELECT 
                id,
                washroom_id,
                author_name,
                rating,
                comment,
                created_at
            FROM reviews
            WHERE id = ?
        `).get(reviewId);
    } catch (error) {
        throw new Error(`Failed to fetch review: ${error.message}`);
    }
};

export const findByWashroomId = (washroomId) => {
    const db = getDb();
    
    try {
        return db.prepare(`
            SELECT 
                id,
                washroom_id,
                author_name,
                rating,
                comment,
                created_at
            FROM reviews
            WHERE washroom_id = ?
            ORDER BY created_at DESC
        `).all(washroomId);
    } catch (error) {
        throw new Error(`Failed to fetch reviews: ${error.message}`);
    }
};

export const update = (reviewId, updateData) => {
    const db = getDb();
    
    try {
        // Build dynamic UPDATE query based on provided fields
        const fields = [];
        const values = [];
        
        if (updateData.author_name !== undefined) {
            fields.push('author_name = ?');
            values.push(updateData.author_name);
        }
        
        if (updateData.rating !== undefined) {
            fields.push('rating = ?');
            values.push(updateData.rating);
        }
        
        if (updateData.comment !== undefined) {
            fields.push('comment = ?');
            values.push(updateData.comment);
        }
        
        // If no fields to update, return null
        if (fields.length === 0) {
            return null;
        }
        
        // Add reviewId for WHERE clause
        values.push(reviewId);
        
        const query = `
            UPDATE reviews
            SET ${fields.join(', ')}
            WHERE id = ?
        `;
        
        const result = db.prepare(query).run(...values);
        
        if (result.changes === 0) {
            return null;
        }
        
        return findById(reviewId);
    } catch (error) {
        throw new Error(`Failed to update review: ${error.message}`);
    }
};

