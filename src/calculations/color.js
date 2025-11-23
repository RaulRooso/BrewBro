/* 
For following calculations: MCU, SRM (Morey), EBC
*/

function calculateColor(recipe) {
    const grains = recipe.ingredients?.grains || [];
    if (grains.length === 0) {
        console.warn('⚠️ Recipe has no grains defined, using empty array.');
    }

    const batchLiters = recipe.batch_l || 20; //default batch size 20 L
    let MCU = 0;

    grains.forEach(grain => {
        const weightKg = grain.amount_kg ?? 0;   //default 0 kg
        const lovibond = grain.lovibond ?? 5;    //default 5 °Lovibond
        //MCU = (grain color * grain weight) / batch volume
        MCU += (lovibond * weightKg) / batchLiters;
    });

    //SRM = Morey formula
    const SRM = 1.4922 * Math.pow(MCU, 0.6859);
    const EBC = SRM * 1.97; //EBC ≈ SRM * 1.97

    return { MCU, SRM, EBC };
}

module.exports = calculateColor;
