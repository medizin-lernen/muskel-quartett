#!/usr/bin/env python3
"""Baut aus den Artifact-Dateien (build/src) die offline-fähige Web-App (docs/).

Aufruf:  python3 build/tools/make_app.py
Danach liegt in docs/ alles, was auf GitHub Pages ausgeliefert wird.
Bei jeder Änderung an Seite oder Daten wird die Cache-Version automatisch aus den Inhalten berechnet,
damit installierte Apps das Update beim nächsten Start laden.
"""
import base64, hashlib, json, os, re, shutil, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC, APP = os.path.join(ROOT, "build", "src"), os.path.join(ROOT, "docs")
EXTS = ["arm", "leg", "trunk", "head"]
ICON_SRC = os.path.join(ROOT, "build", "icon-512.png")   # Design v3

def rd(p): return open(p, encoding="utf-8").read()
def wr(p, s): open(p, "w", encoding="utf-8").write(s)

# ---------- Daten: Base64-Teile -> eine Binärdatei pro Region ----------
data_files = []
for ext in EXTS:
    idx = json.load(open(os.path.join(SRC, ext + ".json")))
    old = sorted(f for f in os.listdir(APP) if re.fullmatch(ext + r"(-\d+)?\.bin", f))
    if all(os.path.exists(os.path.join(SRC, p)) for p in idx["parts"]):
        raw = b"".join(base64.b64decode(rd(os.path.join(SRC, p))) for p in idx["parts"])
    elif old:
        # docs/<ext>-N.bin (im Repo eingecheckt) sind die Stammkopie der Modelldaten
        prev = json.load(open(os.path.join(APP, ext + ".json")))["parts"]
        raw = b"".join(open(os.path.join(APP, p), "rb").read() for p in prev)
    else:
        raise SystemExit(f"Weder Base64-Teile in build/src noch Binärdaten in docs/ für {ext} vorhanden")
    for f in old: os.remove(os.path.join(APP, f))
    # Teile unter 9 MB, damit sie per Web-Upload auf GitHub passen
    PART = 9_000_000; parts = []
    for i in range(0, len(raw), PART):
        n = f"{ext}-{len(parts)+1}.bin"; open(os.path.join(APP, n), "wb").write(raw[i:i+PART]); parts.append(n)
    idx["parts"] = parts
    json.dump(idx, open(os.path.join(APP, ext + ".json"), "w"), separators=(",", ":"))
    data_files += [ext + ".json"] + parts
for f in ["arm-lb.json", "leg-lb.json", "trunk-lb.json", "head-lb.json", "trunk-org.json", "head-neuro.json"]:
    shutil.copy(os.path.join(SRC, f), os.path.join(APP, f)); data_files.append(f)

# ---------- Wissen (Lernkarten ohne 3D-Modell) ----------
shutil.copy(os.path.join(SRC, "wissen.js"), os.path.join(APP, "wissen.js"))

# ---------- App-Symbole ----------
for size, name in [(512, "icon-512.png"), (192, "icon-192.png"), (180, "apple-touch-icon.png")]:  # Quelle ist 512 px groß
    subprocess.run(["sips", "-z", str(size), str(size), ICON_SRC, "--out", os.path.join(APP, name)], check=True, capture_output=True)

# ---------- Seite ----------
s = rd(os.path.join(SRC, "index.html"))
s = s.split("\n", 1)[1]                                  # Artifact-Hülle (erste Zeile) entfernen
s = re.sub(r"\s*</body></html>\s*$", "\n", s)
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit(f"Erwartet {n}x, gefunden {c}x: {a[:90]}")
    s = s.replace(a, b)

HEAD = """<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Muskel-Quartett</title>
<meta name="description" content="Anatomie-Lernspiel: Muskeln, Knochen, Gefäße, Nerven, Organe und Durchtrittsstellen im 3D-Atlas, mit Quiz. Läuft offline.">
<meta name="theme-color" content="#eef2f8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#070b14" media="(prefers-color-scheme: dark)">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Muskel-Quartett">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="stylesheet" href="fonts.css">
<style>:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}
.offl{display:inline-flex;align-items:center;gap:6px;font-size:.74rem;color:var(--muted);margin-top:4px}
.offl i{width:8px;height:8px;border-radius:50%;background:var(--line);display:inline-block}
.offl.ok i{background:var(--ok)} .offl.busy i{background:var(--nerve)} .offl.err i{background:var(--bad)}
</style>
</head>
<body>
<div class="splash" id="splash" hidden><span>Tippen zum Start</span><small>3D-Modelle: BodyParts3D © DBCLS (CC BY 4.0) · Z-Anatomy (CC BY-SA 4.0)</small></div>
<script>(function(){try{if(sessionStorage.getItem("mq-splash"))return;sessionStorage.setItem("mq-splash","1");}catch(e){}var s=document.getElementById("splash");s.hidden=false;var t=setTimeout(go,1900);function go(){clearTimeout(t);s.classList.add("out");setTimeout(function(){s.hidden=true},600)}s.addEventListener("click",go);})();</script>
"""
rep('<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>Muskel-Quartett</title>\n', "")
rep('<link rel="preconnect" href="https://fonts.googleapis.com">\n', "")
rep('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,500;0,700;1,500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap">\n', "")
rep('<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js"></script>', '<script src="vendor/three.min.js"></script>')
rep('<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js"></script>', '<script src="vendor/OrbitControls.js"></script>')
# Modelldaten als Binärdatei statt Base64-Text laden (Haupt-Lader und Nachlader für andere Regionen)
rep('return r.text()}).then(t=>{const b=atob(t.replace(/\\s/g,"")),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u})',
    'return f.endsWith(".bin")?r.arrayBuffer().then(b=>new Uint8Array(b)):r.text().then(t=>{const b=atob(t.replace(/\\s/g,"")),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u})})', 2)
# Offline-Status unter dem Untertitel
rep('<p class="sub" id="hsub">', '<p class="offl" id="offl" hidden role="status"><i></i><span>Offline-Modus wird vorbereitet …</span></p>\n    <p class="sub" id="hsub">')
rep('    <p class="sub" id="hsub">Ursprung, Ansatz, Innervation und Funktion, mit Wiederholung nach Lernkurve.</p></div>',
    '    <p class="sub" id="hsub">Ursprung, Ansatz, Innervation und Funktion, mit Wiederholung nach Lernkurve.</p>\n    </div>')
# Fortschritt sichern und übertragen
rep("prog:renderProg,", "prog:()=>{renderProg();renderBackup();},")

PWA = """
// ---------- Web-App: Offline-Daten, Fortschritt sichern ----------
const OFFLINE_FILES=%s;
function renderBackup(){
  const card=document.createElement("div"); card.className="card";
  card.innerHTML=`<div><p class="label">Lernstand sichern und übertragen</p>
    <p class="sub">Dein Fortschritt liegt nur auf diesem Gerät. Mit einer Sicherungsdatei kannst du ihn auf ein anderes Gerät übertragen oder nach dem Löschen der Website-Daten wiederherstellen.</p></div>
    <div class="row"><button class="btn" id="bkExp">Sicherung herunterladen</button>
    <label class="btn ghost" for="bkImp" style="cursor:pointer">Sicherung einspielen</label><input type="file" id="bkImp" accept="application/json,.json" hidden></div>
    <p class="sub" id="bkMsg" role="status"></p>`;
  $("#view").appendChild(card);
  $("#bkExp").onclick=()=>{ const data={}; try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k.startsWith("muskelquartett")) data[k]=localStorage.getItem(k); } }catch(e){}
    const blob=new Blob([JSON.stringify({app:"muskel-quartett",version:1,datum:new Date().toISOString(),data},null,1)],{type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="muskel-quartett-lernstand-"+new Date().toISOString().slice(0,10)+".json"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000); $("#bkMsg").textContent=`${Object.keys(data).length} Speicherbereiche gesichert.`; };
  $("#bkImp").onchange=async e=>{ const f=e.target.files[0]; if(!f) return;
    try{ const j=JSON.parse(await f.text()); if(j.app!=="muskel-quartett"||!j.data) throw 0;
      Object.entries(j.data).forEach(([k,v])=>{ if(k.startsWith("muskelquartett")) localStorage.setItem(k,v); });
      $("#bkMsg").textContent="Lernstand eingespielt. Die App lädt neu …"; setTimeout(()=>location.reload(),900);
    }catch(err){ $("#bkMsg").textContent="Diese Datei ist keine Muskel-Quartett-Sicherung."; } };
}
(function offline(){
  const el=$("#offl"), set=(cls,txt)=>{ el.hidden=false; el.className="offl "+cls; el.querySelector("span").textContent=txt; };
  if(!("serviceWorker" in navigator)||location.protocol==="file:") return;
  navigator.serviceWorker.register("sw.js").catch(()=>set("err","Offline-Modus nicht verfügbar"));
  // Prüfen und fehlende Daten nachladen; nach einem Update (neuer Service Worker übernimmt) erneut, weil dann alte Caches entfernt werden
  let running=false, again=false;
  const check=async()=>{ if(running){ again=true; return; } running=true; try{ await fill(); }finally{ running=false; if(again){ again=false; check(); } } };
  navigator.serviceWorker.addEventListener("controllerchange",()=>setTimeout(check,300));
  navigator.serviceWorker.ready.then(check);
  async function fill(){
    try{ if(navigator.storage&&navigator.storage.persist) await navigator.storage.persist(); }catch(e){}
    let done=0; const missing=[];
    for(const f of OFFLINE_FILES){ if(await caches.match(f)) done++; else missing.push(f); }
    if(!missing.length){ set("ok","Offline bereit"); return; }
    if(!navigator.onLine){ set("err","Offline-Daten unvollständig – einmal mit Internet öffnen"); return; }
    set("busy",`Offline-Modus wird vorbereitet … ${Math.round(done/OFFLINE_FILES.length*100)} %%`);
    for(const f of missing){
      try{ const r=await fetch(f,{cache:"reload"}); if(!r.ok) throw 0; await r.arrayBuffer(); done++; }catch(e){ set("err","Offline-Daten unvollständig – später erneut öffnen"); return; }
      set("busy",`Offline-Modus wird vorbereitet … ${Math.round(done/OFFLINE_FILES.length*100)} %%`);
    }
    set("ok","Offline bereit");
  }
})();
""" % json.dumps(data_files)
rep("\nrender();\n</script>", "\n" + PWA + "\nrender();\n</script>")
rep("  <p><strong>Durchtrittsstellen und Topografie:</strong>",
    "  <p><strong>Web-App:</strong> Three.js 0.147.0 (MIT-Lizenz) und die Schriften Barlow Condensed, Spectral, IBM Plex Sans und IBM Plex Mono (SIL Open Font License) sind lokal enthalten, damit die App ohne Internet läuft.</p>\n  <p><strong>Durchtrittsstellen und Topografie:</strong>")
s = HEAD + s + "</body>\n</html>\n"
wr(os.path.join(APP, "index.html"), s)

# ---------- Manifest ----------
json.dump({
  "name": "Muskel-Quartett", "short_name": "Muskel-Quartett", "lang": "de",
  "description": "Anatomie-Lernspiel mit 3D-Atlas und Quiz, läuft offline.",
  "start_url": "./", "scope": "./", "display": "standalone", "orientation": "any",
  "background_color": "#070b14", "theme_color": "#070b14",
  "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
            {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
            {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]
}, open(os.path.join(APP, "manifest.webmanifest"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# ---------- Service Worker ----------
shell = ["./", "index.html", "manifest.webmanifest", "fonts.css", "vendor/three.min.js", "vendor/OrbitControls.js",
         "icon-192.png", "icon-512.png", "apple-touch-icon.png", "cover-portrait.jpg", "wissen.js"] + ["fonts/" + f for f in sorted(os.listdir(os.path.join(APP, "fonts"))) if f.endswith(".woff2")]
def digest(files):
    h = hashlib.sha256()
    for f in files:
        p = os.path.join(APP, f if f != "./" else "index.html"); h.update(open(p, "rb").read())
    return h.hexdigest()[:10]
SW = """// Muskel-Quartett: Offline-Unterstützung. Wird von build/tools/make_app.py erzeugt.
const SHELL_CACHE="mq-shell-%s", DATA_CACHE="mq-data-%s";
const SHELL=%s, DATA=%s;
self.addEventListener("install",e=>{ e.waitUntil(caches.open(SHELL_CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("mq-")&&k!==SHELL_CACHE&&k!==DATA_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{
  const req=e.request; if(req.method!=="GET") return;
  const url=new URL(req.url); if(url.origin!==location.origin) return;
  if(req.mode==="navigate"){ e.respondWith(caches.match("index.html").then(r=>r||fetch(req))); return; }
  const name=url.pathname.split("/").pop();
  if(DATA.includes(name)){
    e.respondWith(caches.open(DATA_CACHE).then(c=>c.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{ if(res.ok) c.put(req,res.clone()); return res; }))));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req)));
});
""" % (digest(shell[1:]), digest(data_files), json.dumps(shell), json.dumps(data_files))
wr(os.path.join(APP, "sw.js"), SW)

total = sum(os.path.getsize(os.path.join(APP, f)) for f in data_files)
print("App gebaut:", APP)
print(f"Daten: {len(data_files)} Dateien, {total/1e6:.1f} MB; Shell: {len(shell)} Dateien")
