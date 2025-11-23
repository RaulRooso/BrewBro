/* 
For following calculations: Tinseth utilization, IBU for every hop, sum
Input: hops (g, alpha %, time), pre-boil SG, batch size
Output: collected IBU
*/

// Tinseth utilization is formula for calculating the estimate of how much bitterness (IBU) hops will contribute.
// Utilization refers to the percentage of alpha acids in hops that actually dissolve and isomerize into the wort during boiling.
// Factors considered: boil time, wort gravity, hop alpha acid %.
function tinsethUtilization(time_min = 60, wortGravity = 1.050) {
    const fG = 1.65 * Math.pow(0.000125, (wortGravity - 1));
    const fT = (1 - Math.exp(-0.04 * time_min)) / 4.15;
    return fG * fT;
}

function calculateIBU(recipe) {
    const hops = recipe.ingredients?.hops || [];
    if (hops.length === 0) {
        console.warn('⚠️ Recipe has no hops defined, using empty array.');
    }

    const batchLiters = recipe.batch_l || 20; //default 20 L
    const gravity = recipe.OG ?? 1.050;       //default OG, kui veel arvutamata

    let totalIBU = 0;

    hops.forEach(hop => {
        const alpha = hop.alpha_percent ?? hop.alpha_acid ?? 5; //default 5%
        const time = hop.boilTime_min ?? 60;                     //default 60 min
        const amount = hop.amount_g ?? 10;                       //default 10 g

        const U = tinsethUtilization(time, gravity);

        //SI: g / L
        const IBU = (alpha * amount * U * 10) / batchLiters;
        totalIBU += IBU;
    });

    return totalIBU;
}

module.exports = calculateIBU;
