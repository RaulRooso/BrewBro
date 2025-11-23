/*
Conversions for SI metric system, might not need as currently conversions are included in functions.
PPG table is imperial. Functions do not accept imperial, using inner conversions.
*/

/**
 * Convert grams to kilograms
 * @param {number} grams 
 * @returns {number} kilograms
 */
function gramsToKg(grams) {
    return grams / 1000;
}

/**
 * Convert milliliters to liters
 * @param {number} ml 
 * @returns {number} liters
 */
function mlToLiters(ml) {
    return ml / 1000;
}

/**
 * Convert ounces to grams (if needed for imported recipes)
 * @param {number} oz 
 * @returns {number} grams
 */
function ouncesToGrams(oz) {
    return oz * 28.3495;
}

/**
 * Convert pounds to kilograms (if needed for imported recipes)
 * @param {number} lb 
 * @returns {number} kg
 */
function lbToKg(lb) {
    return lb * 0.453592;
}

module.exports = {
    gramsToKg,
    mlToLiters,
    ouncesToGrams,
    lbToKg
};

