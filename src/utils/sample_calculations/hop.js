// AI GENERATED CHECK IF IT IS CORRECT!

export class Hop {
    constructor({ name, weightG, alphaAcidPercent, boilTimeMin }) {
        this.name = name;
        this.weightG = weightG;
        this.alphaAcidPercent = alphaAcidPercent;
        this.boilTimeMin = boilTimeMin;
    }

    // Tinseth IBU formula (simplified)
    bitterness(og, volumeL) {
        const weightOz = this.weightG / 28.3495;
        const volumeGal = volumeL * 0.264172;

        // Utilization factor (Tinseth)
        const utilization =
            (1.65 * Math.pow(0.000125, og - 1)) *
            ((1 - Math.exp(-0.04 * this.boilTimeMin)) / 4.15);

        const ibu =
            (this.alphaAcidPercent / 100) *
            weightOz *
            7462 *
            utilization /
            volumeGal;

        return ibu;
    }
}
