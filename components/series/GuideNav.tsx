/*
 * "On this page" list for the part pages of both series. The page is complete
 * without its script: every link is a plain anchor.
 *
 * The small inline script below highlights the section in view
 * (aria-current="location") and sets the thin reading progress bar. Opening a
 * closed block that a link points to, and the way back from it, are in
 * public/return.js.
 * On wide screens the list is a sticky column; on narrow screens a sticky row
 * of chips under the site header (styles/series2.css).
 */
export interface GuideNavItem {
  id: string;
  label: string;
  /** Step number, shown before the label. */
  num?: number;
}

const SCRIPT = `(function(){
var nav=document.currentScript&&document.currentScript.previousElementSibling;if(!nav)return;
var links=[].slice.call(nav.querySelectorAll("a[href^='#']")),ol=nav.querySelector("ol"),bar=nav.querySelector(".s2-progress>span");
var cur=null;
function pick(){var line=innerHeight*0.35,id=links[0]&&links[0].getAttribute("href");
var secs=links.map(function(a){return document.getElementById(a.getAttribute("href").slice(1))});
for(var i=0;i<secs.length;i++)if(secs[i]&&secs[i].getBoundingClientRect().top<=line)id=links[i].getAttribute("href");
if(id!==cur){cur=id;links.forEach(function(a){if(a.getAttribute("href")===id){a.setAttribute("aria-current","location");
if(ol.scrollWidth>ol.clientWidth)ol.scrollLeft=a.offsetLeft-ol.clientWidth/2+a.offsetWidth/2}else a.removeAttribute("aria-current")})}
var max=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.transform="scaleX("+(max>0?Math.min(1,scrollY/max):0)+")"}
addEventListener("scroll",pick,{passive:true});addEventListener("resize",pick);
pick();
})();`;

export default function GuideNav({ items }: { items: GuideNavItem[] }) {
  return (
    <>
      <nav className="s2-nav" aria-label="On this page">
        <div className="s2-nav-inner">
          <span className="s2-progress" aria-hidden="true">
            <span />
          </span>
          <p className="eyebrow s2-nav-title">On this page</p>
          <ol>
            {items.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`}>
                  {i.num ? <span className="s2-nav-num">{i.num}</span> : null}
                  {i.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
