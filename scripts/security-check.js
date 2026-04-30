const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const blockedDirs = new Set([".git", "node_modules"]);
const findings = [];

const patterns = [
  { name: "old brand", regex: /GrainTrust|graintrust/ },
  { name: "mojibake", regex: /â|₹/ },
  { name: "private key", regex: /-----BEGIN (RSA |EC |OPENSSH |)PRIVATE KEY-----/ },
  { name: "aws access key", regex: /AKIA[0-9A-Z]{16}/ },
  { name: "generic secret assignment", regex: /(client_secret|api_key|secret|password)\s*[:=]\s*['"][^'"]{12,}['"]/i },
];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (blockedDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(js|json|html|css|md|toml|sql|svg|webmanifest|example|gitignore)$/i.test(entry.name)) continue;
    const text = fs.readFileSync(full, "utf8");
    for (const pattern of patterns) {
      if (pattern.regex.test(text)) {
        const rel = path.relative(root, full);
        if (rel === ".env.example" && pattern.name === "generic secret assignment") continue;
        if (rel === path.join("scripts", "security-check.js") && ["old brand", "mojibake"].includes(pattern.name)) continue;
        findings.push(`${pattern.name}: ${rel}`);
      }
    }
  }
}

walk(root);

if (findings.length) {
  console.error("Security check failed:");
  for (const finding of findings) console.error(`- ${finding}`);
  process.exit(1);
}

console.log("Security check passed.");
