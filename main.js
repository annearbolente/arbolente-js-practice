import { daysLeft } from "./careUtils.js";

const plants = [
  { name: "Monstera", daysSinceWater: 5, every: 7 },
  { name: "Snake Plant", daysSinceWater: 10, every: 14 },
  { name: "Pothos", daysSinceWater: 3, every: 4 },
];

plants.forEach((p) => {
  console.log(`${p.name}: ${daysLeft(p)} day(s) left until watering`);
});