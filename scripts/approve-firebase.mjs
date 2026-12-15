import { execFileSync } from "node:child_process";

const [runId, sha, mode] = process.argv.slice(2);
if (!/^\d+$/.test(runId) || !/^[a-f0-9]{40}$/.test(sha) || !["--check", "--approve"].includes(mode)) {
  throw new Error("Usage: node scripts/approve-firebase.mjs RUN_ID FULL_MAIN_SHA --check|--approve");
}

const repo = "NasoohOlabi/smile-vault";
function github(path, body) {
  const args = ["api", "--hostname", "github.com", `repos/${repo}/${path}`];
  if (body) args.push("--method", "POST", "--input", "-");
  return JSON.parse(execFileSync("gh", args, { encoding: "utf8", input: JSON.stringify(body) }));
}

const runPath = `actions/runs/${runId}`;
const run = github(runPath);
if (run.path !== ".github/workflows/production.yml" || run.head_branch !== "main" ||
    run.head_sha !== sha || !["push", "workflow_dispatch"].includes(run.event) ||
    run.status !== "waiting" || run.head_repository?.full_name !== repo) {
  throw new Error("Expected a waiting production release for the specified main commit.");
}
const pending = github(`${runPath}/pending_deployments`);
const production = pending.find(item => item.environment.name === "production");
if (!production?.current_user_can_approve) {
  throw new Error("The authenticated GitHub reviewer cannot approve a pending production job.");
}
if (github("commits/main").sha !== sha) throw new Error("main has moved. Review the new release.");
console.log(`Railway backend and Firebase Hosting dama-store: ${sha} • ${run.html_url}`);
if (mode === "--approve") {
  github(`${runPath}/pending_deployments`, {
    environment_ids: [production.environment.id],
    state: "approved",
    comment: `User confirmed the Dama Store Railway and Firebase Hosting release for ${sha} in chat.`,
  });
  console.log("Approved. Verify the deployment and live storefront check in Actions.");
}
