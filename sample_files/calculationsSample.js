// sample calculation for SMASH lager 

// malt - CHÂTEAU PILSEN 2RS
const grainWeight = 11.02311; //lb (pounds) for 5kg
const batchSize = 5.28344105; // in US gallons for 20L after boil
const FGDB = 81.5 / 100; //Extract dry basis percent
const moisture = 4.5 / 100; //percent of muisture in the grain
const EBC = 4;
const lovibond = 2.1;

// yeast - Fermentis SafLager S-23
const attenution = 82 / 100; //precent

// hop Cascade (US)
const alpha = 6 / 100; //percent Alpha Acid Composition
const hopWeight = 1.763698 // Ounces for 50g
const utilization = 0.231; //from table depends from time and SG (60min, 1.05)

const sucroseSG = 46; // gravity points of sucrose

// Brewhouse spesifics
//need to calculate boil off, pre-boil SG,
//calculation for diferent efficiencys
//const wortToFermenter
//const botteledBeer
//const spargeWater
const efficiency = 75 / 100; //percent of brew equipment effictivnes (75% is typical)




// NB! This has to be calculated for each malt seperately and the results will be added
// gravity points per pound per gallon

// const PPG = (sucroseSG * FGDB) / (1 - moisture);

// Potential Extract = (Extract Dry Basis / 100) * (1 - Moisture) ! Must check if these formulas are correct !
const potentialExtract = FGDB * (1 - moisture);
const PPG = sucroseSG * potentialExtract;

// const PPG = sucroseSG * FGDB; // Uncomment if using extract
console.log('PPG for pilsner malt:', PPG)

// OG = Amount of Extract * PPG * Efficiency / Batch Size
// Step 1: total gravity points from grain
const maltPoints = grainWeight * PPG * efficiency;
console.log('Malt points:', maltPoints);
// Step 2: points per gallon
const gravityPoints = maltPoints / batchSize;
console.log('Calculated gravity points for malt:', gravityPoints);
// Step 3: SUM all gravityPoints from malts used

// Step 4: convert to OG
const OG = 1 + (gravityPoints / 1000);
console.log('Original gravity after boil:', OG.toFixed(3));
//-------------------------------------------------------------------------------------------------

// Attenuation = ((OG - FG) / (OG - 1)) * 100 - calculation when yeast manufacturer  has not defined it FG taken from test patch

// FG = 1 + ((TotalGravityPoints * (1 - AttenuationPercent)) / 1000)
// const OGpoints = (OG - 1) * 1000;
// const FG = 1 + ((OGpoints * (1 - attenuation)) / 1000);
// above formulas will be used when more than one malt has been used

// const FG = 1 + (OGpoints * (1 - attenuation)) / 1000;
const FG = 1 + ((gravityPoints * (1 - attenution)) / 1000)
console.log('Final gravity after fermentation:', FG.toFixed(3));
//-------------------------------------------------------------------------------------------------

//Simple alcohol content formula - ABV = (OG – FG) * 131.25
const ABVsimple = (OG - FG) * 131.25;
console.log('Alcohol content (simple formula):', ABVsimple);
//Accurate alcohol content formula - ABV = (76.08 * (OG - FG) / (1.775 - OG)) * (FG / 0.794)
const ABVaccurate = (76.08 * (OG - FG) / (1.775 - OG)) * (FG / 0.794);
console.log('Alcohol content (accurate):', ABVaccurate);

// ABW = ((OG - FG) *  1.05) / FG - alcohol by weight
// 1.05g - approximation of alcohol left after fermentation
// const ABW = ((OG - FG) * 1.05) / FG;
// console.log('Alcohol by weight:', ABW);
// ABV = (((OG - FG) * 105) / FG) / 0.79 - alcohol by volume
// 0.97 - density of ethyl alcohol
// const ABV = (((OG - FG) * 1.05) / FG) / 0.97;
// console.log('Alcohol by volume:', ABV);
//-------------------------------------------------------------------------------------------------

// MCU =(GrainColor * GrainWeight) / Volume
const MCU = (lovibond * grainWeight) / batchSize;
console.log('Malt colour unit:', MCU);
// Morey's Formula to calculate: SRMcolor = 1.4922 * (MCU ** 0.6859)
const SRM = 1.4922 * (MCU ** 0.6859);
console.log('Colour in Standard Reference Method :', SRM.toFixed(2));
// SRM values over 40 are reported as black
// Would be nice to have to Hex color conversion
//-------------------------------------------------------------------------------------------------

// IBU =(U% * Alpha% * Woz * 0.7489) / (Vgal * Cgrav) - actually metric system formula
//Cgrav = 1 if pre-boil gravity is below 1.05
// Must be calculated for each hop and addition time separately and then added together
// Cgrav = 1 + [(BoilGravity – 1.050) ÷ 0.2]
// const Cgrav = 1;
// const IBU = (utilization * alpha * hopWeight * 0.7489) / (batchSize * Cgrav);

// AAU = Weight of hops (oz) x % Alpha Acid rating of the hops.
const AAU = hopWeight * alpha * 100;
// IBU = AAU x U x 75 / Vol - 75 (74.89) is a constant for the conversion of Imperial units to Metric.
const IBU = AAU * utilization * 74.89 / batchSize;

console.log('Bitterness of the beer:', IBU);
//-------------------------------------------------------------------------------------------------

// calories in beer calculation - not confirmed if it is correct
// CalsAlco = 1881.22 * FG * (OG * FG) / (1.775 - OG)
const calsAlco = 188.22 * FG * (OG * FG) / (1.775 - OG);
// CalsCarb = 3550.0  * FG * ((0.1808 * OG) + (0.8192 * FG) - 1,0004)
const calsCarb = 3550.0 * FG * ((0.1808 * OG) + (0.8192 * FG) - 1.0004);
// Total = CalsAlco + CalsCarb
const totalCals = calsAlco + calsCarb;
console.log('Calories in final beer:', totalCals);
//-------------------------------------------------------------------------------------------------