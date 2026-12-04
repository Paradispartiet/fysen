import { fetchBassoPackageCandidate } from "./basso-package-intake.js";
import { writeFile } from "node:fs/promises";
const output=process.argv[2];
if(!output) throw new Error("Usage: node dist/basso-package-probe.js <candidate-output.json>");
try {
  const offers=await fetchBassoPackageCandidate();
  // Diagnostic output only. No write to public archive, catalog or DB.
  await writeFile(output,JSON.stringify({status:"candidate",offers},null,2)+"\n",{flag:"wx"});
  console.log("Basso package candidate:",offers.length,"verified source-bound observations; promotion review required.");
} catch(error) {
  console.error("Basso package probe rejected:",error instanceof Error?error.message:"unknown");
  process.exitCode=1;
}
