--AI GENERATED CHECK IF IT IS CORRECT!
CREATE TABLE recipe_other_ingredients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    recipe_id INTEGER NOT NULL,
    ingredient_id INTEGER NOT NULL,
    amount_g REAL,
    amount_ml REAL,
    addition_stage TEXT,                -- mash, boil, fermenter, etc.
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
    FOREIGN KEY (ingredient_id) REFERENCES other_ingredients(id) ON DELETE RESTRICT
);
