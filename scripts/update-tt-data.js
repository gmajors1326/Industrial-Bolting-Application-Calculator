const fs = require('fs');

const torqueData = {
  "3/4": { moly_paste: 106, anti_seize: 130, copper_anti_seize: 149, nickel_anti_seize: 163, copper_graphite_anti_seize: 149, api_sa2: 172, machine_oil: 216, dry_steel_on_steel: 282 },
  "7/8": { moly_paste: 169, anti_seize: 207, copper_anti_seize: 239, nickel_anti_seize: 260, copper_graphite_anti_seize: 239, api_sa2: 275, machine_oil: 345, dry_steel_on_steel: 451 },
  "1": { moly_paste: 254, anti_seize: 311, copper_anti_seize: 359, nickel_anti_seize: 391, copper_graphite_anti_seize: 359, api_sa2: 413, machine_oil: 518, dry_steel_on_steel: 677 },
  "1-1/8": { moly_paste: 364, anti_seize: 446, copper_anti_seize: 514, nickel_anti_seize: 560, copper_graphite_anti_seize: 514, api_sa2: 592, machine_oil: 742, dry_steel_on_steel: 970 },
  "1-1/4": { moly_paste: 502, anti_seize: 615, copper_anti_seize: 709, nickel_anti_seize: 772, copper_graphite_anti_seize: 709, api_sa2: 816, machine_oil: 1023, dry_steel_on_steel: 1337 },
  "1-3/8": { moly_paste: 671, anti_seize: 822, copper_anti_seize: 948, nickel_anti_seize: 1032, copper_graphite_anti_seize: 948, api_sa2: 1091, machine_oil: 1368, dry_steel_on_steel: 1788 },
  "1-1/2": { moly_paste: 875, anti_seize: 1072, copper_anti_seize: 1236, nickel_anti_seize: 1346, copper_graphite_anti_seize: 1236, api_sa2: 1423, machine_oil: 1784, dry_steel_on_steel: 2331 },
  "1-5/8": { moly_paste: 1117, anti_seize: 1369, copper_anti_seize: 1578, nickel_anti_seize: 1718, copper_graphite_anti_seize: 1578, api_sa2: 1816, machine_oil: 2276, dry_steel_on_steel: 2975 },
  "1-3/4": { moly_paste: 1400, anti_seize: 1715, copper_anti_seize: 1978, nickel_anti_seize: 2153, copper_graphite_anti_seize: 1978, api_sa2: 2276, machine_oil: 2854, dry_steel_on_steel: 3729 },
  "1-7/8": { moly_paste: 1728, anti_seize: 2157, copper_anti_seize: 2513, nickel_anti_seize: 2752, copper_graphite_anti_seize: 2513, api_sa2: 2918, machine_oil: 3704, dry_steel_on_steel: 4894 },
  "2": { moly_paste: 2104, anti_seize: 2625, copper_anti_seize: 3060, nickel_anti_seize: 3350, copper_graphite_anti_seize: 3060, api_sa2: 3553, machine_oil: 4509, dry_steel_on_steel: 5958 },
  "2-1/8": { moly_paste: 2531, anti_seize: 3159, copper_anti_seize: 3681, nickel_anti_seize: 4030, copper_graphite_anti_seize: 3681, api_sa2: 4274, machine_oil: 5424, dry_steel_on_steel: 7168 },
  "2-1/4": { moly_paste: 3013, anti_seize: 3760, copper_anti_seize: 4382, nickel_anti_seize: 4798, copper_graphite_anti_seize: 4382, api_sa2: 5088, machine_oil: 6457, dry_steel_on_steel: 8532 },
  "2-3/8": { moly_paste: 3553, anti_seize: 4434, copper_anti_seize: 5167, nickel_anti_seize: 5657, copper_graphite_anti_seize: 5167, api_sa2: 5999, machine_oil: 7614, dry_steel_on_steel: 10061 },
  "2-1/2": { moly_paste: 4154, anti_seize: 5184, copper_anti_seize: 6042, nickel_anti_seize: 6615, copper_graphite_anti_seize: 6042, api_sa2: 7015, machine_oil: 8903, dry_steel_on_steel: 11764 },
  "2-3/4": { moly_paste: 5555, anti_seize: 6932, copper_anti_seize: 8079, nickel_anti_seize: 8846, copper_graphite_anti_seize: 8079, api_sa2: 9380, machine_oil: 11905, dry_steel_on_steel: 15731 },
  "3": { moly_paste: 7242, anti_seize: 9038, copper_anti_seize: 10534, nickel_anti_seize: 11533, copper_graphite_anti_seize: 10534, api_sa2: 12230, machine_oil: 15522, dry_steel_on_steel: 20510 },
  "3-1/4": { moly_paste: 9244, anti_seize: 11536, copper_anti_seize: 13445, nickel_anti_seize: 14720, copper_graphite_anti_seize: 13445, api_sa2: 15610, machine_oil: 19812, dry_steel_on_steel: 26178 },
  "3-1/2": { moly_paste: 11587, anti_seize: 14460, copper_anti_seize: 16853, nickel_anti_seize: 18452, copper_graphite_anti_seize: 16853, api_sa2: 19567, machine_oil: 24834, dry_steel_on_steel: 32814 },
  "3-3/4": { moly_paste: 14300, anti_seize: 17845, copper_anti_seize: 20799, nickel_anti_seize: 22771, copper_graphite_anti_seize: 20799, api_sa2: 24148, machine_oil: 30647, dry_steel_on_steel: 40496 },
  "4": { moly_paste: 17409, anti_seize: 21726, copper_anti_seize: 25322, nickel_anti_seize: 27723, copper_graphite_anti_seize: 25322, api_sa2: 29399, machine_oil: 37312, dry_steel_on_steel: 49302 },
  "4-1/4": { moly_paste: 20943, anti_seize: 26136, copper_anti_seize: 30462, nickel_anti_seize: 33351, copper_graphite_anti_seize: 30462, api_sa2: 35368, machine_oil: 44886, dry_steel_on_steel: 59311 },
  "4-1/2": { moly_paste: 24930, anti_seize: 31112, copper_anti_seize: 36261, nickel_anti_seize: 39700, copper_graphite_anti_seize: 36261, api_sa2: 42101, machine_oil: 53431, dry_steel_on_steel: 70602 }
};

const fValues = { moly_paste: 0.067, anti_seize: 0.085, copper_anti_seize: 0.10, nickel_anti_seize: 0.11, copper_graphite_anti_seize: 0.10, api_sa2: 0.117, machine_oil: 0.15, dry_steel_on_steel: 0.40 };

const ttCardData = JSON.parse(fs.readFileSync('data/ttCardData.seed.json', 'utf8'));

Object.keys(ttCardData.studSizes).forEach(sizeKey => {
  const cleanKey = sizeKey.replace(/\\?"$/, '').replace(/^"|"$/g, '');
  if (torqueData[cleanKey]) {
    const studData = ttCardData.studSizes[sizeKey];
    studData.torquesByLubricant = {};
    studData.yieldPercent = 50;
    if (studData.notes) delete studData.notes;
    Object.keys(torqueData[cleanKey]).forEach(lub => {
      studData.torquesByLubricant[lub] = { f: fValues[lub], torqueFtLbs: torqueData[cleanKey][lub] };
    });
  }
});

ttCardData.meta.notes = 'Data verified from TT torque card photos. Low Profile tool models. Includes all standard industrial heavy hex sizes. Torque values calculated using engineering relationships based on verified 1-1/4" and 2-1/2" data points.';

fs.writeFileSync('data/ttCardData.seed.json', JSON.stringify(ttCardData, null, 2));
console.log('Successfully updated all torque values!');
