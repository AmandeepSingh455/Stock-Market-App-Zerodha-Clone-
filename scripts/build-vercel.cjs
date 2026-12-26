const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const frontendDir = path.join(rootDir, "frontend");
const dashboardDir = path.join(rootDir, "dashboard");
const backendDir = path.join(rootDir, "backend");
const outputDir = path.join(rootDir, "public");

const run = (cmd, cwd, extraEnv = {}) => {
  console.log(`\n> ${cmd} (${path.relative(rootDir, cwd) || "."})`);
  execSync(cmd, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
  });
};

// Always install backend production dependencies
run("npm ci --omit=dev --no-audit --no-fund", backendDir);

// Always install devDependencies for frontend & dashboard so Vite is available
// even when NODE_ENV=production is set in Vercel Environment Variables.
run("npm ci --include=dev --no-audit --no-fund", frontendDir);
run("npm ci --include=dev --no-audit --no-fund", dashboardDir);

const sharedEnv = {
  VITE_API_URL:
    process.env.VITE_API_URL !== undefined ? process.env.VITE_API_URL : "",
  VITE_FRONTEND_URL: process.env.VITE_FRONTEND_URL || "/",
  VITE_DASHBOARD_URL: process.env.VITE_DASHBOARD_URL || "/dashboard",
  VITE_DEMO_MODE: process.env.VITE_DEMO_MODE || "true",
};

run("npm run build", frontendDir, sharedEnv);
run("npm run build", dashboardDir, {
  ...sharedEnv,
  VITE_BASE: process.env.VITE_DASHBOARD_BASE || "/dashboard/",
});

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

fs.cpSync(path.join(frontendDir, "dist"), outputDir, { recursive: true });
fs.cpSync(
  path.join(dashboardDir, "dist"),
  path.join(outputDir, "dashboard"),
  { recursive: true }
);

console.log("\nShared static output assembled in ./public");
