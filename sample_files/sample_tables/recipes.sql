--AI GENERATED CHECK IF IT IS CORRECT!
CREATE TABLE recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    style TEXT,
    volume_l REAL NOT NULL,             -- Final batch size in litres
    efficiency_percent REAL DEFAULT 75, -- Mash/brew efficiency
    created_at TEXT DEFAULT (datetime('now'))
);
