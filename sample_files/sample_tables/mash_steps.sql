--AI GENERATED CHECK IF IT IS CORRECT!
CREATE TABLE mash_steps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    recipe_id INTEGER NOT NULL,
    step_name TEXT,
    temperature_c REAL NOT NULL,
    duration_min INTEGER NOT NULL,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
);
