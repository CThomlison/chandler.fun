/* Copies the scene art the phone page uses out of the desktop page.
   Run it in the browser console on the desktop site (http://localhost/… or https://chandler.fun/?desktop)
   at any window size; it downloads art.json. Put that file in site/mobile/ and run build.py.
   Order: About, Data & AI, Live Opti, Sparkball, Consulting, Contact. */
(() => {
  const inner = (id, drop) => {
    const svg = document.querySelector(`#${id} svg`).cloneNode(true);
    svg.querySelectorAll(drop).forEach(e => e.remove());
    return svg.innerHTML;
  };
  const clean = s => s
    .replace(/<g class="sbscr"[\s\S]*?<\/foreignObject><\/g>/, "")            // Sparkball jumbotron and its video
    .replace(/<rect x="(673|913)" y="497" width="14" height="93" fill="#7C93A1"\/>/g, "") // its poles
    .replace(/(href|src)="assets\//g, '$1="/assets/');
  const areas = AREAS_FS.map(f => { const a = f(); return { svg: clean(a.svg), fx: a.fx }; });
  const sc = [{ svg: clean(inner("startsvg", "#sw")), fx: 624 }, ...areas, { svg: clean(inner("finsvg", "#fw")), fx: 800 }];
  const art = JSON.stringify({ sc, walk: WALK_SVG });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([art], { type: "application/json" }));
  a.download = "art.json"; a.click();
  return art.length;
})();
