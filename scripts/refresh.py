"""Refresh the active creator catalog from the public Thunderstore REPO API."""
import json, pathlib, urllib.request, datetime, sys
ROOT=pathlib.Path(__file__).resolve().parent.parent
API="https://thunderstore.io/c/repo/api/v1/package/"
def read_catalog():
    text=(ROOT/"catalog.js").read_text(encoding="utf-8")
    return json.loads(text.removeprefix("window.PORTFOLIO = ").strip().removesuffix(";"))
def refresh(raw, old):
    mods=[]
    for p in raw:
        if p.get("owner","").casefold()!="omniscye" or p.get("is_deprecated") is not False: continue
        v=next((v for v in p.get("versions",[]) if v.get("is_active") is True),None)
        if not v: continue
        mods.append(dict(name=p["name"],title=p["name"].replace("_"," "),description=v["description"],icon=v["icon"],version=v["version_number"],download=v["download_url"],url=p["package_url"],downloads=sum(vv["downloads"] for vv in p["versions"]),rating=p.get("rating_score",0),categories=sorted(p["categories"]),updated=p["date_updated"]))
    return dict(old,mods=sorted(mods,key=lambda p:p["updated"],reverse=True),modDate=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d UTC"))
def main():
    old=read_catalog()
    if len(sys.argv)>1:
        raw=json.loads(pathlib.Path(sys.argv[1]).read_text())
    else:
        req=urllib.request.Request(API,headers={"User-Agent":"Omniscye-Portfolio/1.0"})
        with urllib.request.urlopen(req, timeout=90) as r:raw=json.load(r)
    out=refresh(raw,old)
    if not out["mods"]:raise RuntimeError("Refusing to replace catalog with an empty result; check API response.")
    (ROOT/"catalog.js").write_text("window.PORTFOLIO = "+json.dumps(out,ensure_ascii=False,indent=2)+";\n",encoding="utf-8")
if __name__=="__main__":main()
