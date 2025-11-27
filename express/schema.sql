
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS washroom_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS local_areas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS parks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS washrooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    
    park_id INTEGER,
    
    type_id INTEGER NOT NULL,
    
    local_area_id INTEGER,
    
    location TEXT,
    
    summer_hours TEXT,
    
    winter_hours TEXT,
    
    wheelchair_access TEXT CHECK(wheelchair_access IN ('Yes', 'No') OR wheelchair_access IS NULL),
    
    note TEXT,
    
    longitude REAL NOT NULL CHECK(longitude >= -125 AND longitude <= -122),
    
    latitude REAL NOT NULL CHECK(latitude >= 49.0 AND latitude <= 49.5),
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (park_id) REFERENCES parks(id) ON DELETE SET NULL,
    FOREIGN KEY (type_id) REFERENCES washroom_types(id) ON DELETE RESTRICT,
    FOREIGN KEY (local_area_id) REFERENCES local_areas(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_washrooms_location 
ON washrooms(latitude, longitude);

CREATE INDEX IF NOT EXISTS idx_washrooms_wheelchair 
ON washrooms(wheelchair_access);

CREATE INDEX IF NOT EXISTS idx_washrooms_type 
ON washrooms(type_id);

CREATE INDEX IF NOT EXISTS idx_washrooms_local_area 
ON washrooms(local_area_id);

CREATE VIEW IF NOT EXISTS accessible_washrooms AS
SELECT 
    w.id,
    COALESCE(p.name, 'N/A') AS park_name,
    wt.name AS type,
    COALESCE(la.name, 'Unknown') AS local_area,
    w.location,
    w.summer_hours,
    w.winter_hours,
    w.wheelchair_access,
    w.longitude,
    w.latitude,
    w.note
FROM 
    washrooms w
    INNER JOIN washroom_types wt ON w.type_id = wt.id
    LEFT JOIN parks p ON w.park_id = p.id
    LEFT JOIN local_areas la ON w.local_area_id = la.id
WHERE 
    w.wheelchair_access = 'Yes'
ORDER BY 
    p.name, w.location;

CREATE TRIGGER IF NOT EXISTS update_washroom_timestamp
BEFORE UPDATE ON washrooms
FOR EACH ROW
BEGIN
    UPDATE washrooms 
    SET updated_at = CURRENT_TIMESTAMP 
    WHERE id = NEW.id;
END;

CREATE TRIGGER IF NOT EXISTS validate_washroom_coordinates
BEFORE INSERT ON washrooms
FOR EACH ROW
WHEN NEW.longitude < -125 OR NEW.longitude > -122 
   OR NEW.latitude < 49.0 OR NEW.latitude > 49.5
BEGIN
    SELECT RAISE(ABORT, 'Coordinates out of bounds for Vancouver area');
END;

CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    washroom_id INTEGER NOT NULL,
    author_name TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (washroom_id) REFERENCES washrooms(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_reviews_washroom_id 
ON reviews(washroom_id);

CREATE INDEX IF NOT EXISTS idx_reviews_created_at 
ON reviews(created_at DESC);

