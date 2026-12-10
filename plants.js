const plants = [
  { name: "Monstera", daysSinceWater: 5, every: 7 },
  { name: "Snake Plant", daysSinceWater: 10, every: 14 },
  { name: "Pothos", daysSinceWater: 3, every: 4 },
];

// Destructuring the first plant
const { name, daysSinceWater, every } = plants[0];
console.log(name, daysSinceWater, every);

// Spread to add a fourth plant
const allPlants = [...plants, { name: "Fern", daysSinceWater: 2, every: 3 }];
console.log(allPlants);

const names = plants.map((p) => p.name);
const thirsty = plants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log("Names:", names);
console.log("Thirsty:", thirsty);
console.log("Total days:", total);