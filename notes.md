Folder	    Purpose
db/     	Database schema, seeds, and SQLite connection file.
models/	    Data classes — mirror tables and encapsulate logic.
services/	Middle layer that connects models and DB queries.
utils/	    Math formulas, conversions, and helper functions.
routes/	    Only needed if you add an Express API later.
views/      GUI parts, renders
tests/	    Unit tests for calculations and database integrity.




ORM - db tööriist , vahekiht
https://www.prisma.io/docs/orm
https://orm.drizzle.team/docs/overview


formulas for calculation

0Plato  = grams/100ml

Hop Utilization Equation Details
For those of you who are comfortable with the math, the following equations were determined by Tinseth* from curve fitting a lot of test data and were used to generate Table 7.
The degree of utilization is composed of a Gravity Factor and a Time Factor. The gravity factor accounts for reduced utilization due to higher wort gravities.
The boil time factor accounts for the change in utilization due to boil time:
Utilization = ƒ(G) x ƒ(T)
where:	ƒ(G) = 1.65 x 0.000125^(Gb - 1)
		ƒ(T) = [1 - e^(-0.04 x T)] / 4.15

        Design great beer p.151
        IBU = P grams x U% x A% x 1,000 (V liters x C density)


DB Category structure
Category 1 — Independent tables

malts
hops
yeasts
other_ingredients
mash_steps
water_profiles

Category 2 — Parent entities

recipes
mash_profiles

Category 3 — Junction / relationship tables

recipe_malts
recipe_hops
recipe_yeasts
recipe_other_ingredients
recipe_mash_steps