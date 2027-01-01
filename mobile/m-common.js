/* Phone layout: stop data, icons, scene art and the stop content.
   ART (scene SVG + walker, from art.json) is injected by build.py. */
window.M=(()=>{
  const IC={
    home:'<path d="M2 8.2L8 3l6 5.2V14h-4v-3.6H6V14H2z" fill="currentColor"/>',
    data:'<rect x="1.6" y="2.4" width="3.2" height="11.2" rx=".7" fill="currentColor"/><rect x="5.9" y="2.4" width="3.2" height="11.2" rx=".7" fill="currentColor"/><path d="M10.2 3.6l2.9-.8 2.6 10.6-2.9.8z" fill="currentColor"/>',
    opti:'<path d="M7 14.2L2.3 9.6A3.1 3.1 0 0 1 7 5.6a3.1 3.1 0 0 1 4.7 4z" fill="currentColor"/><path d="M13 .8l.75 2.15 2.15.75-2.15.75L13 6.6l-.75-2.15-2.15-.75 2.15-.75z" fill="currentColor"/>',
    spark:'<path d="M8 1l1.8 5.2L15 8l-5.2 1.8L8 15l-1.8-5.2L1 8l5.2-1.8z" fill="currentColor"/>',
    bldg:'<path d="M3.2 14.2V3l6-1.6v12.8M9.2 6h3.8v8.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M5.2 5.2h2M5.2 8h2M5.2 10.8h2M10.6 8.6h1M10.6 11.2h1M1.4 14.2h13.2" stroke="currentColor" stroke-width="1.5"/>',
    mail:'<rect x="1.8" y="3.6" width="12.4" height="9.2" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.6 4.6L8 8.6l5.4-4" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    ext:'<path d="M5 3h8v8M13 3L4 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
    play:'<path d="M5 3.2l8 4.8-8 4.8z" fill="currentColor"/>',
    next:'<path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    close:'<path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  };
  const ic=(k,c="")=>`<svg class="ic ${c}" viewBox="0 0 16 16" aria-hidden="true">${IC[k]}</svg>`;
  const S=[
    {n:"About",w:"",i:"home",dark:false},
    {n:"Data & AI",w:"Now",i:"data",dark:false},
    {n:"Live Opti",w:"Building",i:"opti",dark:true},
    {n:"Sparkball",w:"2021–2026",i:"spark",dark:false},
    {n:"Consulting",w:"2012–2022",i:"bldg",dark:false},
    {n:"Contact",w:"",i:"mail",dark:true}
  ];
  /* Scene i cropped around its focal point; width = visible slice of the 900-high art. */
  /* walk: stops 1-4 get the walker and Max on the path (ground y 866, as the site draws it). */
  const scene=(i,o={})=>{const a=ART.sc[i],y0=o.y0||0,span=o.span||1200,x=a.fx-span/2,w=o.walk!==false&&i>0&&i<5?`<g class="wg"><svg x="${a.fx-(o.wx||260)}" y="704" width="178" height="162" viewBox="0 0 110 100" overflow="visible">${ART.walk}</svg></g>`:"";return `<svg class="scn" viewBox="${x} ${y0} ${span} ${900-y0}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${a.svg}${w}</svg>`};
  const walker=(c="")=>`<svg class="wk ${c}" viewBox="0 0 110 100" overflow="visible" aria-hidden="true">${ART.walk}</svg>`;
  const L=(href,t)=>`<a class="lk" href="${href}" target="_blank" rel="noopener">${t}${ic("ext")}</a>`;
  const links=`<div class="links">${L("https://www.linkedin.com/in/chandlerthomlison/","LinkedIn")}${L("/assets/chandler-thomlison-resume.pdf","Resume")}<button class="lk mail" type="button">Email${ic("mail")}</button>${L("https://meet.liveopti.ai","Calendar")}</div>`;
  const LOGOS=[["att","AT&amp;T"],["chevron","Chevron"],["starbucks","Starbucks"],["marriott","Marriott"],["farmers","Farmers"],["volvo","Volvo"],["abinbev","AB InBev"],["cdc","CDC"]];
  const body=[
    ()=>`<div class="who"><img src="/assets/chandler.webp" alt="" width="64" height="64"><div><h2>Chandler Thomlison<i>.</i></h2><p class="role">Lifelong Builder</p></div></div>
      <p class="lede">Overly analytical human being on a daily adventure to balance optimization and optimism.</p>
      <dl class="rows"><div><dt>Current</dt><dd>Data &amp; AI Licensing</dd></div><div><dt>Building</dt><dd>AI for your humanity, not your productivity</dd></div><div><dt>2021–2026</dt><dd>Founder, Opti Games (Sparkball)</dd></div><div><dt>2012–2022</dt><dd>Corporate Consulting</dd></div><div><dt>Best Friend</dt><dd><a href="https://photos.app.goo.gl/WuzstzyQy8RnG1o67" target="_blank" rel="noopener">Max${ic("ext")}</a></dd></div></dl>${links}`,
    ()=>`<p class="eb">Currently</p><h2>Data &amp; AI – Projects and Partnerships<i>.</i></h2>
      <p class="lede">Building tools that streamline how company codebases and datasets are gathered, priced, and delivered, while representing 15+ clients across gaming, software and more.</p>
      <a class="cta" href="https://catalog.optiventures.ai" target="_blank" rel="noopener">Browse the full catalog${ic("ext")}</a>`,
    ()=>`<p class="eb">Building</p><h2>Live Opti<i>.</i></h2>
      <dl class="ecs"><div><dt>Experiment</dt><dd>Gave up on privacy and poured nearly every thought and feeling into AI.</dd></div><div><dt>Conclusion</dt><dd>Our lives are the next training inputs, likely involuntarily.</dd></div><div><dt>Solution</dt><dd>A personable AI that meets you with empathy and intention for living rather than doing.</dd></div></dl>`,
    ()=>`<p class="eb">2021–2026 · Founder, Opti Games</p><h2>Sparkball<i>.</i></h2>
      <p class="lede">Ballin' and brawlin' MOBA designed to be the first competitive online game that made you happier after playing.</p>
      <a class="vid" href="https://youtu.be/05t1M1l-aS8" target="_blank" rel="noopener"><img src="/assets/sparkball.webp" alt="Sparkball gameplay" width="1280" height="720"><span>${ic("play")}Watch the trailer</span></a>
      <ul class="stats"><li><b>$10M+</b>raised</li><li><b>4.7/5</b>fun?</li><li><b>4.8/5</b>happy?</li></ul>`,
    ()=>`<p class="eb">2012–2022 · Sales &amp; Solution Director</p><h2>Consulting<i>.</i></h2>
      <p class="lede">End-to-end Microsoft ecosystem consultant holding roles in presales, sales, delivery, and account management.</p>
      <ul class="logos">${LOGOS.map(([f,n])=>`<li><img src="/assets/logos/${f}.svg" alt="${n}"></li>`).join("")}</ul>`,
    ()=>`<h2>Contact<i>.</i></h2>${links}`
  ];
  return {S,ic,scene,walker,body:i=>body[i]()};
})();
