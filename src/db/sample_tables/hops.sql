--AI GENERATED CHECK IF IT IS CORRECT!
CREATE TABLE hops (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    alpha_acid_percent REAL NOT NULL,
    form TEXT DEFAULT 'pellet',         -- pellet, leaf, extract
    origin TEXT
);
