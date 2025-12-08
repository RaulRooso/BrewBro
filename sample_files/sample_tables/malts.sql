--AI GENERATED CHECK IF IT IS CORRECT!
CREATE TABLE malts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    potential_gravity REAL NOT NULL,    -- e.g. 1.037
    color_lovibond REAL,                -- °L color
    origin TEXT,
    type TEXT DEFAULT 'base'            -- base, crystal, roasted, adjunct
);
