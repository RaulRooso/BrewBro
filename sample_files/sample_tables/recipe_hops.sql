--AI GENERATED CHECK IF IT IS CORRECT!
CREATE TABLE recipe_hops (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    recipe_id INTEGER NOT NULL,
    hop_id INTEGER NOT NULL,
    weight_g REAL NOT NULL,
    boil_time_min INTEGER NOT NULL,
    addition_stage TEXT DEFAULT 'boil', -- boil, whirlpool, dryhop
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
    FOREIGN KEY (hop_id) REFERENCES hops(id) ON DELETE RESTRICT
);
