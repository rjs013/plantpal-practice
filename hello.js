console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

// Fern has moisture exactly 30. I decided it should NOT need water
// because 30 is the borderline, and the rule says dry means BELOW 30.
// So I kept < instead of <=.
const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Fern", moisture: 30 },
  { name: "Cactus", moisture: 8 },
  { name: "Peace Lily", moisture: 45 },
];

// The AI used > so it picked plants with wet soil. I changed it to <
// because dry soil means moisture is below 30.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));