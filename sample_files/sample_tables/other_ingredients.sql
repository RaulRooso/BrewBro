--AI GENERATED CHECK IF IT IS CORRECT!
CREATE TABLE other_ingredients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL,             -- salt, spice, acid, fruit, etc.
    description TEXT
);
