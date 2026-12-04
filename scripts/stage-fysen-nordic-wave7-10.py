#!/usr/bin/env python3
"""Build an append-only, explicitly scoped historical archive candidate, waves 7–14.

Only whole reviewed service menus with exact source evidence are accepted.
No release authorization, no network access, no writes to input archive.
Unknown metadata, missing evidence or any verification failure holds a restaurant.
"""
import argparse, copy, gzip, hashlib, json, re, subprocess, unicodedata
from datetime import datetime, timezone, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
# Each tuple pins wave, restaurant, service, expected reviewed row count.
SCOPE = [
 (7,"messinn-laekjargata-reykjavik","a-la-carte",22),
 (8,"kopar-geirsgata-reykjavik","a-la-carte-and-set-menus",27),
 (8,"zetor-mannerheimintie-helsinki","a-la-carte",42),
 (8,"amalie-amaliegade-kobenhavn","lunch",30),
 (8,"hantverket-sturegatan-stockholm","dinner",17),
 (9,"fiskmarkadurinn-adalstraeti-reykjavik","dinner",52),
 (9,"lasipalatsi-mannerheimintie-helsinki","a-la-carte",17),
 (9,"knut-regeringsgatan-stockholm","a-la-carte",20),
 (10,"islenski-barinn-ingolfsstraeti-reykjavik","a-la-carte",48),
 (10,"zinnkeller-meritullinkatu-helsinki","a-la-carte",40),
 (10,"grodan-grev-ture-stockholm","a-la-carte",53),
 (11,"kol-skolavordustigur-reykjavik","dinner",41),
 (11,"palaegade-kobenhavn","lunch",27),
 (11,"den-gyldene-freden-osterlanggatan-stockholm","lunch",11),
 (12,"bastard-brew-food-reykjavik","a-la-carte",29),
 (12,"kanalen-wilders-plads-kobenhavn","lunch-and-dinner",32),
 (12,"bistro-bestick-bryggargatan-stockholm","a-la-carte",21),
 (12,"bistro-bestick-bryggargatan-stockholm","lunch-classics",12),
 (13,"vltava-elielinaukio-helsinki","a-la-carte",36),
 (13,"konstnarsbaren-smalandsgatan-stockholm","lunch",14),
 (14,"snaps-bistro-thorsgata-reykjavik","dinner",29),
 (14,"snaps-bistro-thorsgata-reykjavik","brunch",16),
]
LABEL = {"a-la-carte":"À la carte","a-la-carte-and-set-menus":"À la carte og sammensatte menyer","lunch":"Lunsjmeny","dinner":"Middagsmeny","brunch":"Brunsj","lunch-classics":"Faste lunsjretter","lunch-and-dinner":"Lunsj og middag"}
ZONES = {"ISK":"Atlantic/Reykjavik","EUR":"Europe/Helsinki","DKK":"Europe/Copenhagen","SEK":"Europe/Stockholm"}
ROW_FIELDS = {"section","name","priceMinor","publishEligible","portion","note","page","variant"}
MENU_FIELDS = {"service","source","sourcePage","validFrom","validUntil","items","localService","sourceFreshness"}
def require(ok,message):
    if not ok: raise ValueError(message)
def load(p): return json.loads(p.read_text(encoding="utf-8"))
def sha(b): return hashlib.sha256(b).hexdigest()
def norm(s): return " ".join(re.sub(r"[\W_]+"," ",unicodedata.normalize("NFKC",s).lower()).split())
def write(path,obj):
    with path.open("x",encoding="utf-8") as f:
        json.dump(obj,f,ensure_ascii=False,indent=2); f.write("\n")
def archive(path):
    meta=load(path/"manifest.json"); raw=(path/"index.json.gz").read_bytes()
    require(len(raw)==meta["bytes"] and sha(raw)==meta["sha256"],"Archive digest mismatch")
    index=json.loads(gzip.decompress(raw))
    require(meta["version"]==index["version"]==2 and meta["archiveDate"]==index["archiveDate"],"Invalid archive version/date")
    for k,n in (("restaurants","restaurants"),("sources","sources"),("items","dishes")):
        require(len(index[k])==meta[n],"Invalid archive count")
    require(all(len(x)==9 for x in index["items"]),"Invalid archive items")
    return meta,index

def review(wave,slug,service):
    path=ROOT/"docs"/f"nordic-wave-{wave}-food-review-2026-12-{'01' if wave<11 else '03'}.json"
    if slug=="fiskmarkadurinn-adalstraeti-reykjavik":
        path=ROOT/"docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json"
    data=load(path)
    require(data["status"]=="manual-source-review-only-not-production","Review state changed")
    matches=[r for r in data["restaurants"] if r["restaurantSlugCandidate"]==slug]
    require(len(matches)==1,"Restaurant identity missing or ambiguous")
    r=matches[0]
    menus=[m for m in r["menus"] if m["service"]==service]
    require(len(menus)==1,"Reviewed service missing or ambiguous")
    return r,menus[0],path.name

def evidence(directory,wave,slug,menu,currency,city):
    hits=[]
    for p in sorted(directory.glob(f"wave-{wave}-probe-*.json")):
        data=load(p)
        if data.get("status")!="reviewed-subset-not-published" or data.get("publication")!="none" or data.get("errors"):
            continue
        for r in data.get("restaurants",[]):
            if r.get("restaurantSlug")==slug and r.get("service")==menu["service"]:
                hits.append((p,r))
    require(len(hits)==1,"Missing or ambiguous successful source proof")
    p,q=hits[0]
    require(q["city"]==city and q["currency"]==currency and q["sourceUrl"]==menu["source"],"Proof source or identity mismatch")
    require(re.fullmatch(r"[0-9a-f]{64}",q["rawSha256"]),"Missing source hash")
    t=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00")); now=datetime.now(timezone.utc)
    require(t.tzinfo is not None and timedelta(0)<=now-t<=timedelta(hours=2),"Stale or future source proof")
    day=now.astimezone(ZoneInfo(ZONES[currency])).date().isoformat()
    require(menu.get("validFrom","0001-01-01")<=day<=menu.get("validUntil","9999-12-31"),"Reviewed menu outside date range")
    for k in ("validFrom","validUntil"):
        if k in menu: require(q.get(k)==menu[k],"Proof validity mismatch: "+k)
    return p,q

def row_key(row):
    return (row["section"],row["name"],row["priceMinor"],row.get("portion"),row.get("variant"))
def compare(menu,q,count):
    require(set(menu)<=MENU_FIELDS,"Unreviewed menu metadata")
    expected=menu["items"]; actual=q["items"]
    require(len(expected)==len(actual)==count,"Unexpected source count")
    require(all(set(row)<=ROW_FIELDS and row["publishEligible"] is False and type(row["priceMinor"]) is int and row["priceMinor"]>0 for row in expected),"Invalid or unsupported reviewed row")
    bykey={row_key(r):r for r in actual}
    require(len(bykey)==count and len({row_key(r) for r in expected})==count,"Duplicate or ambiguous row")
    for row in expected:
        observed=bykey.get(row_key(row))
        require(observed is not None and all(k in observed and observed[k]==v for k,v in row.items()),"Reviewed row changed: "+row["name"])
    return expected

def labels(menu,row,observed):
    result=[LABEL[menu["service"]],row["section"]]
    if row.get("portion"): result.append("Porsjon/variant: "+row["portion"])
    if row.get("variant"): result.append("Variant: "+row["variant"])
    if row.get("note"): result.append("Menyvilkår: "+row["note"])
    # Keep only freshly checked service information, not historical crawl claims.
    local=observed.get("localService")
    if isinstance(local,dict):
        if local.get("start") and local.get("end") not in (None,"unverified"):
            result.append("Servering: "+local["start"]+"–"+local["end"])
        elif local.get("start"):
            result.append("Servering fra "+local["start"])
        if isinstance(local.get("weekdays"),dict) and isinstance(local.get("weekend"),dict):
            result.append("Hverdager "+local["weekdays"]["start"]+"–"+local["weekdays"]["end"]+"; helg "+local["weekend"]["start"]+"–"+local["weekend"]["end"])
    if row.get("page"): result.append("Menyside "+str(row["page"]))
    if "validFrom" in menu: result.append("Meny fra "+menu["validFrom"])
    if "validUntil" in menu: result.append("Meny til "+menu["validUntil"])
    # All candidates are historical menu observations, not service guarantees.
    result.append("Sjekk sesongmeny og tilgjengelighet med restauranten")
    return "; ".join(result)

def stage(base,target,reviewed,menus):
    meta,old=archive(base); new=copy.deepcopy(old); slug=reviewed["restaurantSlugCandidate"]
    city=reviewed["city"]; address=reviewed["address"]; currency=reviewed["currency"]; name=reviewed["name"]
    require(all(isinstance(x,str) and x.strip() for x in (slug,name,city,address)),"Incomplete restaurant identity")
    require(not any(x[1]==slug or (x[3]==city and (norm(x[0])==norm(name) or (x[2] and norm(x[2])==norm(address)))) for x in old["restaurants"]),"Possible existing restaurant; no automatic replacement")
    ri=len(new["restaurants"])
    new["restaurants"].append([name,slug,address,city,""])
    checks=[]; evidence=[]; sources={}
    times=[]
    for menu,rows,q,p,review_name in menus:
        times.append(datetime.fromisoformat(q["observedAt"].replace("Z","+00:00")))
        source=menu["source"]
        require(not any(x[1]==source for x in old["sources"]),"Existing source")
        if source in sources:
            si,previous_hash,previous_time=sources[source]
            require(previous_hash==q["rawSha256"] and previous_time==q["observedAt"],"Conflicting shared source snapshots")
        else:
            si=len(new["sources"])
            sources[source]=(si,q["rawSha256"],q["observedAt"])
            new["sources"].append([ri,source,q["observedAt"]])
        observed={row_key(row):row for row in q["items"]}
        for row in rows:
            proof_row=observed[row_key(row)]
            note=labels(menu,row,proof_row)
            if menu.get("localService") and q.get("localService")==menu["localService"]:
                note+="; Servering: "+menu["localService"]
            new["items"].append([si,row["name"],norm(row["name"]),row["priceMinor"],"exact",None,note,"",currency])
            checks.append({"restaurantSlug":slug,"city":city,"sourceUrl":source,"name":row["name"],"currency":currency,"priceMinor":row["priceMinor"],"priceNote":note})
        evidence.append({"service":menu["service"],"sourceUrl":source,"review":review_name,"evidenceFile":p.name,"rawSha256":q["rawSha256"],"observedAt":q["observedAt"]})
    require(max(times)-min(times)<=timedelta(minutes=10),"Incoherent restaurant source snapshots")
    require(len({(x["sourceUrl"],x["name"],x["priceMinor"],x["priceNote"]) for x in checks})==len(checks),"Duplicate archive offer")
    for k,n in (("restaurants",1),("sources",len(sources)),("items",len(checks))):
        require(len(new[k])==len(old[k])+n and new[k][:len(old[k])]==old[k],"Append invariant failed")
    raw=gzip.compress(json.dumps(new,ensure_ascii=False,separators=(",",":")).encode(),compresslevel=9,mtime=0)
    require(len(raw)<=4*1024*1024,"Archive reader limit")
    prior=meta["sha256"]
    meta.update(restaurants=len(new["restaurants"]),sources=len(new["sources"]),dishes=len(new["items"]),bytes=len(raw),sha256=sha(raw))
    target.mkdir()
    (target/"index.json.gz").write_bytes(raw)
    write(target/"manifest.json",meta)
    write(target/"proof.json",{"status":"staged-not-published","publication":"none","baseArchiveSha256":prior,"sourceCount":len(sources),"evidence":evidence,"checks":checks})
    proc=subprocess.run(["node",str(ROOT/"scripts/verify-fysen-nordic-staged-menu.mjs"),str(base),str(target)],cwd=ROOT,capture_output=True,text=True,timeout=300)
    require(proc.returncode==0,"Reader verification failed: "+(proc.stderr or proc.stdout)[-2000:])

def main():
    p=argparse.ArgumentParser(description=__doc__)
    for arg in ("archive","evidence","output"): p.add_argument(arg,type=Path)
    args=p.parse_args(); base,evidence_dir,out=(x.resolve() for x in (args.archive,args.evidence,args.output))
    require(out!=base and base not in out.parents and out!=evidence_dir and evidence_dir not in out.parents,"Do not write into input paths")
    out.mkdir(parents=True,exist_ok=False); current=base; meta,_=archive(base); results=[]; staged=0
    grouped={}
    for wave,slug,service,count in SCOPE:
        grouped.setdefault((wave,slug),[]).append((service,count))
    for (wave,slug),services in grouped.items():
        count=sum(n for _,n in services)
        record={"wave":wave,"restaurantSlug":slug,"services":[s for s,_ in services],"expectedOffers":count}
        target=out/slug
        try:
            menus=[]; identity=None
            for service,n in services:
                r,m,review_name=review(wave,slug,service)
                require(identity is None or identity==r,"Inconsistent restaurant identity")
                identity=r
                path,q=evidence(evidence_dir,wave,slug,m,r["currency"],r["city"])
                rows=compare(m,q,n)
                menus.append((m,rows,q,path,review_name))
            stage(current,target,identity,menus)
            current=target; staged+=count
            record.update(status="staged-reader-verified-not-published",candidate=target.name)
        except (ValueError,KeyError,OSError,TypeError,subprocess.SubprocessError) as exc:
            record.update(status="held",reason=str(exc)[:2500])
            if target.exists(): target.rename(out/("rejected-"+slug))
        results.append(record)
    expected=sum(x[3] for x in SCOPE)
    summary={"status":"staging-not-published" if staged==expected else "partial-staging-not-published","publication":"none","activationAllowed":False,"expectedOffers":expected,"stagedOffers":staged,"heldOffers":expected-staged,"baseArchiveSha256":meta["sha256"],"finalCandidate":current.name if current!=base else None,"groups":results}
    write(out/"summary.json",summary)
    print(json.dumps(summary,ensure_ascii=False))
    if staged!=expected: raise SystemExit(1)

if __name__=="__main__": main()
