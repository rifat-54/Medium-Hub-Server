
import fs from "node:fs";
import path from "node:path";

const SRC_DIR = "./src";

function processDirectory(directory) {
  const files = fs.readdirSync(directory, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.join(directory, file.name);

    if (file.isDirectory()) {
      processDirectory(fullPath);
      continue;
    }

    if (!file.name.endsWith(".ts") && !file.name.endsWith(".tsx")) {
      continue;
    }

    let content = fs.readFileSync(fullPath, "utf8");

    const updatedContent = content.replace(
      /((?:from\s*|import\s*)["'])(\.\.?\/[^"']+)(["'])/g,
      (match, prefix, importPath, suffix) => {
        if (/\.(js|ts|jsx|tsx|json)$/.test(importPath)) {
          return match;
        }

        return `${prefix}${importPath}.js${suffix}`;
      }
    );

    if (content !== updatedContent) {
      fs.writeFileSync(fullPath, updatedContent);
      console.log(`Updated: ${fullPath}`);
    }
  }
}

processDirectory(SRC_DIR);

console.log("Import extensions fixed successfully!");
