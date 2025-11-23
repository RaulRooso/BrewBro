/* 
For calculating following: ABV (alcohol percentage) and FG (final gravity)
*/

function calculateABV(OG, FG) {
    //Simple formula
    const ABV_simple = (OG - FG) * 131.25;

    //More ccurate formula
    const ABV_accurate = (76.08 * (OG - FG) / (1.775 - OG)) * (FG / 0.794);

    return { ABV_simple, ABV_accurate };
}

function calculateFG(OG, attenuationPercent) {
    //FG = OG - (OG - 1) * attenuation
    const FG = 1 + ((OG - 1) * (1 - attenuationPercent / 100));
    return FG;
}

module.exports = { calculateABV, calculateFG };
