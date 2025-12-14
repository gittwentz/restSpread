/* Task 1: Track Animal Sightings */
// Rest parameters (...) let a function accept ANY number of arguments and collect them into an array.
function trackSightings(...animals) {
  // If they didn’t pass anything, handle it nicely
  if (animals.length === 0) {
    console.log("No animal sightings reported.");
    return;
  }

  console.log("Animal sightings in the sanctuary:");
  for (const animal of animals) {
    console.log(`- ${animal}`);
  }
}

/* Task 2: Merge Habitat Areas */
const forestHabitats = ["Forest A", "Forest B"];
const savannahHabitats = ["Savannah C", "Savannah D"];

// Spread (...) takes items OUT of arrays and “spreads” them into a new array.
const protectedAreas = [...forestHabitats, ...savannahHabitats];
console.log("\nProtected Areas:", protectedAreas);

/* Task 3: Update Conservation Status */
const rhinoStatus = {
  population: 500,
  status: "Endangered"
};

// Spread (...) copies an object’s top-level properties into a NEW object.
// Then we can override or add new ones.
const updatedRhinoStatus = {
  ...rhinoStatus,
  population: 550,       // overwrite population
  habitat: "Savannah C"  // add a new property
};

console.log("\nOriginal rhinoStatus:", rhinoStatus);
console.log("Updated rhinoStatus:", updatedRhinoStatus);

/* Task 4: Catalog Genetic Diversity */
const lionProfile = {
  name: "Leo",
  age: 5,
  species: "Lion"
};

// Shallow copy of the lionProfile:
const lionProfileCopy = { ...lionProfile };

// Add a nested object (this will help show shallow-copy behavior later)
lionProfileCopy.genetics = {
  diversityScore: 82,
  markers: ["A1", "B3"]
};

// Change a nested value in the copy:
lionProfileCopy.genetics.diversityScore = 90;

// Print both:
console.log("\nOriginal lionProfile:", lionProfile);
console.log("Copied lionProfileCopy:", lionProfileCopy);

/*
 * Observations:
 * Shallow copy means:
 * - Top-level properties are copied into a new object.
 * - BUT nested objects/arrays are shared (same “inside” reference) IF they existed at copy time.
 *
 * In this specific example:
 * - The original lionProfile did NOT have genetics.
 * - We added genetics ONLY to the copy.
 * - So the original doesn’t change at all, because it never shared that nested object.
 */

/* Task 5: Analyze Ecosystem Health */
const ecosystemHealth = {
  waterQuality: "Good",
  foodSupply: {
    herbivores: "Abundant",
    carnivores: "Sufficient"
  }
};

// Shallow copy:
const ecosystemCopy = { ...ecosystemHealth };

// Modify a nested property (foodSupply is nested):
ecosystemCopy.foodSupply.carnivores = "Low";

// Print both:
console.log("\nOriginal ecosystemHealth:", ecosystemHealth);
console.log("Copied ecosystemCopy:", ecosystemCopy);

/*
 * Observations:
 * This shows the REAL shallow-copy “gotcha”:
 * - ecosystemCopy is a new object on the outside.
 * - BUT foodSupply is a nested object, and shallow copy does NOT clone that nested object.
 * - So both ecosystemHealth.foodSupply and ecosystemCopy.foodSupply point to the SAME object.
 * - That’s why changing ecosystemCopy.foodSupply.carnivores also changes ecosystemHealth.
 */

/* ---------- Quick tests / demo calls ---------- */
console.log("\n--- Demo Calls ---");
trackSightings("Elephant", "Giraffe", "Rhino");
trackSightings(); // test empty call
