import publicWashrooms from './data/public-washrooms.json' with { type: 'json' };
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const db = new DatabaseSync(
    path.join(import.meta.dirname, 'data.db'), 
    { enableForeignKeyConstraints: true }
);

// read and execute schema
// console.log('creating schema');

const SCHEMA_PATH = path.join(import.meta.dirname, 'schema.sql');
let schemaSQL = fs.readFileSync(SCHEMA_PATH, 'utf8');
db.exec(schemaSQL);

// console.log('schema created');

// delete all existing tables data
db.prepare('DELETE FROM washrooms;').run();
db.prepare('DELETE FROM parks;').run();
db.prepare('DELETE FROM washroom_types;').run();
db.prepare('DELETE FROM local_areas;').run();

publicWashrooms.forEach((washroom, index) => {
    // get or create park
    let parkId = null;
    if (washroom.park_name) {
        let matchingParks = db.prepare(`
            SELECT * FROM parks WHERE name = ?;
        `).all(washroom.park_name);
        
        if (matchingParks.length !== 0) {
            parkId = matchingParks[0].id;
        } else {
            let newPark = db.prepare(`
                INSERT INTO parks (name) VALUES (?);
            `).run(washroom.park_name);
            parkId = newPark.lastInsertRowid;
        }
    }
    
    let matchingTypes = db.prepare(`
        SELECT * FROM washroom_types WHERE name = ?;
    `).all(washroom.type);
    
    let typeId;
    if (matchingTypes.length !== 0) {
        typeId = matchingTypes[0].id;
    } else {
        let newType = db.prepare(`
            INSERT INTO washroom_types (name) VALUES (?);
        `).run(washroom.type);
        typeId = newType.lastInsertRowid;
    }
    
    // get or create local area
    let localAreaId = null;
    if (washroom.geo_local_area) {
        let matchingAreas = db.prepare(`
            SELECT * FROM local_areas WHERE name = ?;
        `).all(washroom.geo_local_area);
        
        if (matchingAreas.length !== 0) {
            localAreaId = matchingAreas[0].id;
        } else {
            let newArea = db.prepare(`
                INSERT INTO local_areas (name) VALUES (?);
            `).run(washroom.geo_local_area);
            localAreaId = newArea.lastInsertRowid;
        }
    }
    
    // get coordinates
    let longitude = null;
    let latitude = null;
    
    if (washroom.geo_point_2d) {
        longitude = washroom.geo_point_2d.lon;
        latitude = washroom.geo_point_2d.lat;
    } else if (washroom.geom?.geometry?.coordinates) {
        longitude = washroom.geom.geometry.coordinates[0];
        latitude = washroom.geom.geometry.coordinates[1];
    }
    
    // get wheelchair access
    let wheelchairAccess = null;
    if (washroom.wheelchair_access) {
        const value = washroom.wheelchair_access.trim().toLowerCase();
        if (value === 'yes') {
            wheelchairAccess = 'Yes';
        } else if (value === 'no') {
            wheelchairAccess = 'No';
        }
    }
    
    // insert washroom
    db.prepare(`
        INSERT INTO washrooms (
            park_id,
            type_id,
            local_area_id,
            location,
            summer_hours,
            winter_hours,
            wheelchair_access,
            note,
            longitude,
            latitude
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    `).run(
        parkId,
        typeId,
        localAreaId,
        washroom.location || null,
        washroom.summer_hours || null,
        washroom.winter_hours || null,
        wheelchairAccess,
        washroom.note || null,
        longitude,
        latitude
    );
});

// console.log('data imported');