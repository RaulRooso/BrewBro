// AI GENERATED CHECK IF IT IS CORRECT!

// new tying to convert code into metric system
export class Fermentable {
    constructor({
        name,
        weightKg,
        extractDryBasisPercent, // e.g. 81.5
        moisturePercent,        // e.g. 4.5
        colorEBC,               // optional
    }) {
        this.name = name;
        this.weightKg = weightKg;
        this.extractDryBasisPercent = extractDryBasisPercent;
        this.moisturePercent = moisturePercent;
        this.colorEBC = colorEBC;
    }

    /**
     * Calculate the °Bx (sugar concentration) contributed by this fermentable
     * given batch volume (L) and brewhouse efficiency (%).
     */
    brixContribution(volumeL, efficiencyPercent) {
        // 1. Extract as-is (fraction)
        const extractAsIs = (this.extractDryBasisPercent / 100) * (1 - this.moisturePercent / 100);

        // 2. Effective extract per kg malt (account for efficiency)
        const effectiveExtractFraction = extractAsIs * (efficiencyPercent / 100);

        // 3. Total extract mass (kg)
        const extractKg = this.weightKg * effectiveExtractFraction;

        // 4. Extract concentration (kg extract per L wort)
        const extractPerL = extractKg / volumeL;

        // 5. Convert to °Bx (approx = mass % sugar)
        const brix = (extractPerL / (extractPerL + 1)) * 100;

        return brix;
    }

    /**
     * Color contribution using Morey approximation, accepts EBC directly.
     * (Optionally keep Lovibond conversion for compatibility)
     */
    colorContribution(volumeL) {
        if (!this.colorEBC) return 0;
        // EBC to SRM
        const srm = this.colorEBC / 1.97;
        // MCU approximation in SI (using kg/L ratios)
        const MCU = (srm * this.weightKg * 1000) / (volumeL * 8.3454);
        const SRM = 1.4922 * Math.pow(MCU, 0.6859);
        return SRM * 1.97; // return as EBC again
    }
}


//old
export class Fermentable {
    constructor({ name, weightKg, potentialGravity, colorLovibond }) {
        this.name = name;
        this.weightKg = weightKg;
        this.potentialGravity = potentialGravity; // e.g. 1.037
        this.colorLovibond = colorLovibond; // grain color in °L
    }

    // Convert °L → SRM color contribution (Morey formula)
    colorContribution(volumeL) {
        const weightLb = this.weightKg * 2.20462;
        const volumeGal = volumeL * 0.264172;
        const MCU = (this.colorLovibond * weightLb) / volumeGal;
        const SRM = 1.4922 * Math.pow(MCU, 0.6859);
        return SRM;
    }

    // Gravity contribution (in "points")
    gravityPoints(volumeL, efficiencyPercent) {
        // Convert volumeL → gallons
        const volumeGal = volumeL * 0.264172; A
        const weightLb = this.weightKg * 2.20462;
        const ppg = (this.potentialGravi - 1) * 1000; // e.g. 1.037 → 37
        const totalPoints = (ppg * weightLb * (efficiencyPercent / 100)) / volumeGal;
        return totalPoints;
    }
}
