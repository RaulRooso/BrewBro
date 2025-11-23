/* 
Connecting all moduls to a single function
*/

//Function for gui:
const calcFermentables = require('./fermentables');
const calcIBU = require('./hops');
const calcYeast = require('./yeast');
const calcColor = require('./color');

function calculateRecipe(recipe) {
    const gravity = calcFermentables(recipe); //OG/FG
    const bitterness = calcIBU({ ...recipe, OG: gravity.OG }); //IBU based on OG
    const yeast = calcYeast(gravity.OG, recipe.attenuation); //ABV based on FG and attenuation
    const color = calcColor(recipe); //color

    return {
        gravity,
        bitterness,
        yeast,
        color
    };
}

module.exports = calculateRecipe;
