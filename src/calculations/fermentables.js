/*
For following calculations: PRG (grain potential), MaltPoints, OG (Original Gravity), extract potential (FGDB, moisture)
Input: malt array (kg, EBC, FGDB, moisture) + batch size + efficiency
Output { totalPoints, OG } 
*/

function calcPPG(FGDB = 80, moisture = 0.04) {
    // PPG (Points Per Pound per Gallon) - measure of how much potential fermentable sugar a particular malt or fermentable ingredient can contribute to the wort.
    // Gives information about how many "gravity points" one kg of that ingredient will add per liter wort in SI units.
    return FGDB * (1 - moisture); //kg sugar per kg malt
}

function calculateFermentables(recipe) {
    if (!recipe.ingredients || !recipe.ingredients.grains) {
        throw new Error('Recipe has no grains defined!');
    }

    const batchLiters = recipe.batch_l || 20; //default 20L batch
    const grains = recipe.ingredients.grains || [];
    const efficiency = recipe.efficiency_percent != null ? recipe.efficiency_percent / 100 : 0.75; //default 75%

    let totalExtract_kg = 0; //SI units: kg sugar

    grains.forEach(grain => {
        const weightKg = grain.amount_kg || 0;
        const extractPPG = calcPPG(grain.FGDB, grain.moisture);
        totalExtract_kg += weightKg * extractPPG * efficiency;
    });

    //gravityPoints in kg/L
    const gravityPoints = totalExtract_kg / batchLiters;
    const OG = 1 + gravityPoints / 1000; // still as specific gravity (dimensionless)

    //Simple FG estimate (based on existing sugar content and fermentation percentage)
    const attenuation = recipe.attenuation_percent != null ? recipe.attenuation_percent / 100 : 0.75;
    const FG = OG - ((OG - 1) * attenuation);

    //OG (Original Gravity) - specific gravity of the wort before fermentation. 
    //Measures the sugar content that yeast can ferment into alcohol and carbondioxyde. 
    //Expressed as decimal.
    //The higher the OG the more fermentable sugar, so potentially higher alcohol content.
    return {
        OG,
        FG,
        gravityPoints,
        totalExtract_kg
    };
}

module.exports = calculateFermentables;
