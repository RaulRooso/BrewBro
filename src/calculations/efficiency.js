/* 
For following calculations: boil-off, mash efficiency, sparge calculations
*/


function calculateBrewhouseEfficiency(theoreticalPoints, actualPoints) {
    return (actualPoints / theoreticalPoints) * 100;
}

//Theoretical PPG = malt kg * malt potential
function calculateTheoreticalPoints(maltArray) {
    let totalPoints = 0;
    maltArray.forEach(grain => {
        const PPG = grain.FGDB || 36; //default potential
        const moisture = grain.moisture || 0;
        const points = PPG * (1 - moisture) * grain.amount_kg;
        totalPoints += points;
    });
    return totalPoints;
}

module.exports = { calculateBrewhouseEfficiency, calculateTheoreticalPoints };
