/* global process, console, fetch */
import { writeFile } from "node:fs/promises";
import { URL } from "node:url";

// Diagnostic only: deliberately use the physical subunit address, not the
// unsuffixed marketing address, post address or an inferred map point.
export function exactBassoAddressPoint(payload) {
  if(!Array.isArray(payload?.adresser)) throw new Error("Invalid Kartverket response");
  const hits=payload.adresser.filter(hit =>
    hit.adressetekst?.normalize("NFKC").trim().toLowerCase()==="storgata 10b" &&
    String(hit.kommunenummer)==="0301" && String(hit.postnummer)==="0155" &&
    hit.poststed?.toLowerCase()==="oslo");
  if(hits.length!==1)throw new Error("Expected one exact Storgata 10B address point");
  const hit=hits[0];
  const latitude=hit.representasjonspunkt?.lat,longitude=hit.representasjonspunkt?.lon;
  if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||latitude<59.7||latitude>60.2||longitude<10.4||longitude>11.1)
    throw new Error("Invalid Oslo point");
  return {provider:"Kartverket Adresser API v1",matchedAddress:hit.adressetekst,
    kommunenummer:"0301",postnummer:"0155",latitude,longitude};
}
async function main(){
  const output=process.argv[2];
  if(!output)throw new Error("Usage: node scripts/probe-basso-package-coordinate.mjs <new-proof.json>");
  const url=new URL("https://ws.geonorge.no/adresser/v1/sok");
  url.searchParams.set("sok","Storgata 10B, 0155 Oslo");
  url.searchParams.set("treffPerSide","10");
  const response=await fetch(url,{signal:AbortSignal.timeout(15000),headers:{"user-agent":"FysenMenuBot/0.1","accept":"application/json"}});
  if(!response.ok)throw new Error("Kartverket HTTP "+response.status);
  const point=exactBassoAddressPoint(await response.json());
  await writeFile(output,JSON.stringify({publication:"none",slug:"basso-social-oslo",checkedAt:new Date().toISOString(),...point},null,2)+"\n",{flag:"wx"});
  console.log("Basso exact address point obtained; admission still requires review.");
}
import { pathToFileURL } from "node:url";
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  void main().catch(error=>{console.error(error instanceof Error?error.message:"Coordinate probe failed");process.exitCode=1;});
