// AI GENERATED CHECK IF IT IS CORRECT!

export class Yeast {
    constructor({ name, attenuationPercent }) {
        this.name = name;
        this.attenuationPercent = attenuationPercent;
    }

    calculateFG(og) {
        return 1 + (og - 1) * (1 - this.attenuationPercent / 100);
    }
}
