 recipes ───< recipe_malts >─── malts
      │
      ├──< recipe_hops >─────── hops
      │
      ├──< recipe_yeasts >───── yeasts
      │
      ├──< recipe_other_ingredients >── other_ingredients
      │
      └──< mash_steps


Legend:

< = “many to one” direction

A recipe can use many ingredients, and an ingredient can belong to many recipes.

Cascading deletes remove recipe links, but not master ingredient records.