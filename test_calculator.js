/*
For testing how the calculator works, currently using recipes_sample.json.
For testing use following command in root directory: node test_calculator.js
*/


const fs = require('fs');
const path = require('path');

//Import calculator (index.js)
const calculateRecipe = require('./src/calculations/index');

//Use sample recipe
const sampleRecipe = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'sample_files/recipes_sample.json'), 'utf8')
).recipes[1]; //change number for different recipes

//Run calculations
const results = calculateRecipe(sampleRecipe);

//Log results
console.log('🍺 Kalkulatsiooni tulemused:');
console.log('--- Gravity ---');
console.log(`OG: ${results.gravity.OG.toFixed(3)}`);
console.log(`FG: ${results.gravity.FG.toFixed(3)}`);
// ABV
if (results.yeast.ABVsimple !== undefined) {
    console.log(`ABV simple: ${results.yeast.ABVsimple.toFixed(2)}%`);
    console.log(`ABV accurate: ${results.yeast.ABVaccurate.toFixed(2)}%`);
} else {
    console.log('ABV: undefined (yeast data missing)');
}
// Bitterness
console.log('--- Bitterness ---');
console.log(`IBU: ${results.bitterness.toFixed(2)}`);
// Yeast
console.log('--- Yeast ---');
console.log(`FG: ${results.yeast.FG.toFixed(3)}`);
// Color
console.log('--- Color ---');
console.log(`MCU: ${results.color.MCU.toFixed(2)}`);
console.log(`SRM: ${results.color.SRM.toFixed(2)}`);
console.log(`EBC: ${results.color.EBC.toFixed(2)}`);
