import fs from "fs";
import path from "path";

// Get feature name from CLI arguments
const featureName = process.argv[2];

if (!featureName) {
  console.error("Error: Please provide a feature name.");
  process.exit(1);
}

// In ESM, we use process.cwd() to get the project root
const root = process.cwd();
const featurePath = path.join(root, "src", "features", featureName);

const directories = ["components", "hooks", "services", "types", "api"];

try {
  // Create the base directory and subdirectories
  directories.forEach((dir) => {
    const fullPath = path.join(featurePath, dir);
    fs.mkdirSync(fullPath, { recursive: true });
  });

  console.log(`Successfully scaffolded: src/features/${featureName}`);
} catch (error) {
  console.error(`Failed to create directories: ${error.message}`);
  process.exit(1);
}
