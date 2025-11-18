// AI GENERATED CHECK IF IT IS CORRECT!

import { Fermentable } from './fermentable.js';
import { Hop } from './hop.js';
import { Yeast } from './yeast.js';

export class Recipe {
    constructor({ name, volumeL, efficiencyPercent = 75 }) {
        this.name = name;
        this.volumeL = volumeL;
        this.efficiencyPercent = efficiencyPercent;
        this.fermentables = [];
        this.hops = [];
        this.yeast = null;
    }

    addFermentable(f) {
        this.fermentables.push(f);
    }

    addHop(h) {
        this.hops.push(h);
    }

    setYeast(y) {
        this.yeast = y;
    }

    calculate() {
        // --- OG ---
        const totalPoints = this.fermentables.reduce(
            (sum, f) => sum + f.gravityPoints(this.volumeL, this.efficiencyPercent),
            0
        );
        const og = 1 + totalPoints / 1000;

        // --- FG ---
        const fg = this.yeast ? this.yeast.calculateFG(og) : null;

        // --- ABV ---
        const abv = fg ? (og - fg) * 131 : null;

        // --- IBU ---
        const ibu = this.hops.reduce(
            (sum, h) => sum + h.bitterness(og, this.volumeL),
            0
        );

        // --- SRM ---
        const srm =
            this.fermentables.reduce(
                (sum, f) => sum + f.colorContribution(this.volumeL),
                0
            ) / this.fermentables.length || 0;

        return { og, fg, abv, ibu, srm };
    }
}
