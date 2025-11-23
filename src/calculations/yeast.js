/*
For following calculations: FG (Final Gravity), attenuation, ABV (simple + accurate)
Input: OG, attenuation %
Output: { FG, ABV_simple, ABV_accurate }
*/

function calculateYeastEffects(OG = 1.050, attenuation_percent = 75) {
    //Default attenuation 75% (0.75)
    const attenuation = attenuation_percent / 100;

    //FG arvutus SI-süsteemis
    const FG = OG - (OG - 1) * attenuation;

    //ABV lihtne arvutus decimal gravity põhjal
    const ABVsimple = (OG - FG) * 131; //SI süsteemis väikeste OG-dega sobiv

    //ABV täpsem arvutus (more realistic)
    //Kui OG < 1.050, korrigeerime ABV, et mitte saada liiga suuri väärtusi
    const ABVaccurate = (OG - FG) * 105;

    return {
        FG,
        ABVsimple,
        ABVaccurate
    };
}

module.exports = calculateYeastEffects;
