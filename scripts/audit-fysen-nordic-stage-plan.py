#!/usr/bin/env python3
"""Validate the explicitly scoped Nordic staging plan against versioned reviews.

This is a static inventory check only. No source requests, archive writes,
reader proof, publication authority, or inferred current availability.
"""
import json
import runpy
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit

ROOT=Path(__file__).resolve().parents[1]
stage=runpy.run_path(str(ROOT/"scripts/stage-fysen-nordic-wave7-10.py"))
SCOPE=stage["SCOPE"]
def check(value,message):
    if not value: raise ValueError(message)
def valid_date(value):
    return isinstance(value,str) and date.fromisoformat(value).isoformat()==value
def valid_url(value):
    u=urlsplit(value)
    return u.scheme=="https" and bool(u.hostname) and not u.username and not u.password
def main():
    problems=[]; records=[]; seen=set()
    for wave,slug,service,count,*sources in SCOPE:
        rec={"wave":wave,"slug":slug,"service":service,"expected":count}
        try:
            check(type(count) is int and count>0 and len(sources)<=1,"Invalid declared scope")
            r,m,review_name=stage["review"](wave,slug,service,sources[0] if sources else None)
            check(r["restaurantSlugCandidate"]==slug and m["service"]==service,"Identity mismatch")
            check(all(isinstance(r.get(k),str) and r[k].strip() for k in ("name","city","address","currency")),"Missing reviewed identity")
            check(r["currency"] in stage["ZONES"] and service in stage["LABEL"],"Unsupported currency or service")
            check(valid_url(m["source"]),"Invalid menu source")
            k=(wave,slug,service,m["source"])
            check(k not in seen,"Repeated scope")
            seen.add(k)
            check(set(m)<=stage["MENU_FIELDS"],"Unsupported menu metadata")
            rows=m["items"]
            check(len(rows)==count,"Reviewed row count mismatch")
            check(all(set(row)<=stage["ROW_FIELDS"] and row["publishEligible"] is False and type(row["priceMinor"]) is int and row["priceMinor"]>0 for row in rows),"Unsupported reviewed price or metadata")
            check(len({stage["row_key"](row) for row in rows})==count,"Duplicate row key")
            for f in ("validFrom","validUntil"):
                if f in m: check(valid_date(m[f]),"Invalid reviewed date "+f)
            if "validFrom" in m and "validUntil" in m: check(m["validFrom"]<=m["validUntil"],"Reversed date range")
            if "validIntervals" in m:
                spans=m["validIntervals"]
                check(bool(spans) and all(len(v)==2 and all(valid_date(d) for d in v) and v[0]<=v[1] for v in spans),"Invalid validity intervals")
                check(all(a[1]<b[0] for a,b in zip(spans,spans[1:])),"Overlapping or unordered validity intervals")
            rec.update(status="static-match",actual=len(rows),source=m["source"],review=review_name)
        except (ValueError,KeyError,TypeError,OSError) as e:
            rec.update(status="held",reason=str(e))
            problems.append(rec)
        records.append(rec)
    print(json.dumps({"status":"inventory-with-errors" if problems else "static-inventory-match",
        "publication":"none","activationAllowed":False,"expectedOffers":sum(x[3] for x in SCOPE),
        "matchedOffers":sum(x.get("actual",0) for x in records),"menuScopes":len(SCOPE),
        "restaurants":len({x[1] for x in SCOPE}),"issues":problems,"scopes":records},ensure_ascii=False,indent=2))
    if problems: raise SystemExit(1)
if __name__=="__main__": main()
