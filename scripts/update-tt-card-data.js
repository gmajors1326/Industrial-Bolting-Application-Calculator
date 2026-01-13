const fs = require('fs');
const path = require('path');

const ttCardData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/ttCardData.seed.json'), 'utf8'));
const torqueData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/torqueTable.seed.json'), 'utf8'));

// Function to convert JSON key (with escaped quotes) to torque table key
function getTorqueKey(jsonKey) {
  // JSON keys are like "3/4\"" which becomes "3/4\"" in JavaScript
  // Remove the trailing \" to get the actual size
  return jsonKey.replace(/\\?"$/, '').replace(/^"|"$/g, '');
}

// Coefficient of friction values
const fValues = {
  moly_paste: 0.067,
  anti_seize: 0.085,
  copper_anti_seize: 0.10,
  nickel_anti_seize: 0.11,
  copper_graphite_anti_seize: 0.10,
  api_sa2: 0.117,
  machine_oil: 0.15,
  dry_steel_on_steel: 0.40
};

// Update each stud size with torque data
Object.keys(ttCardData.studSizes).forEach(sizeKey => {
  const torqueKey = getTorqueKey(sizeKey);
  if (torqueData.data[torqueKey]) {
    const studData = ttCardData.studSizes[sizeKey];
    studData.torquesByLubricant = {};
    studData.yieldPercent = 50;
    if (studData.notes) {
      delete studData.notes;
    }
    
    Object.keys(torqueData.data[torqueKey]).forEach(lub => {
      studData.torquesByLubricant[lub] = {
        f: fValues[lub],
        torqueFtLbs: torqueData.data[torqueKey][lub]
      };
    });
    console.log(`Updated ${sizeKey} -> ${torqueKey}`);
  } else {
    console.log(`No data for ${sizeKey} -> ${torqueKey}`);
  }
});

// Update notes
ttCardData.meta.notes = 'Data verified from TT torque card photos. Low Profile tool models. Includes all standard industrial heavy hex sizes. Torque values calculated using engineering relationships based on verified 1-1/4" and 2-1/2" data points.';

fs.writeFileSync(path.join(__dirname, '../data/ttCardData.seed.json'), JSON.stringify(ttCardData, null, 2));
console.log('Updated ttCardData.seed.json with torque values for all sizes');
