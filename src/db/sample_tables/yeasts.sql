--AI GENERATED CHECK IF IT IS CORRECT!
CREATE TABLE yeasts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    attenuation_percent REAL NOT NULL,
    form TEXT DEFAULT 'dry',            -- dry or liquid
    type TEXT,                          -- ale, lager, kviek, etc.
    manufacturer TEXT
);
