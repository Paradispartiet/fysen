import { mkdir,readFile,writeFile,realpath } from "node:fs/promises";
import { join,resolve,dirname } from "node:path";
import { preparePackageArchiveCandidate,bassoReviewPlanAt } from "./free-package-archive-candidate.js";
import type { FreeManifest } from "./free-static-refresh-core.js";

async function main(){
 const [archiveDir,probePath,coordinatePath,outputDir]=process.argv.slice(2);
 if(!archiveDir||!probePath||!coordinatePath||!outputDir)throw new Error("Usage: node dist/basso-package-archive-candidate.js <read-only-archive-dir> <probe.json> <coordinate.json> <new-output-dir>");
 const input=await realpath(archiveDir);
 const parent=await realpath(dirname(resolve(outputDir)));
 const target=join(parent,resolve(outputDir).split("/").pop()!);
 if(target===input||target.startsWith(input+"/"))throw new Error("Output must be outside the input archive");
 const [compressed,metadata,probe,coordinate]=await Promise.all([
  readFile(join(input,"index.json.gz")),readFile(join(input,"manifest.json"),"utf8"),readFile(probePath,"utf8"),readFile(coordinatePath,"utf8"),
 ]);
 const asOf=new Date();
 const result=preparePackageArchiveCandidate(compressed,JSON.parse(metadata) as FreeManifest,bassoReviewPlanAt(asOf),JSON.parse(probe),asOf,JSON.parse(coordinate));
 // Exclusive new directory: never modify the checked-out public data branch.
 await mkdir(target,{recursive:false});
 await writeFile(join(target,"index.json.gz"),result.compressed,{flag:"wx"});
 await writeFile(join(target,"manifest.json"),JSON.stringify(result.manifest,null,2)+"\n",{flag:"wx"});
 await writeFile(join(target,"package-candidate-proof.json"),JSON.stringify(result.proof,null,2)+"\n",{flag:"wx"});
 console.log("Candidate archive prepared; publication: none");
}
void main().catch(error=>{console.error("Package candidate rejected:",error instanceof Error?error.message:"unknown");process.exitCode=1;});
