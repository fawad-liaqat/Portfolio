/*
 * "On this page" list for Series 2 part pages. The page is complete without
 * its script: every link is a plain anchor and every disclosure opens on its
 * own.
 *
 * The small inline script below adds:
 * 1. Highlights the section in view (aria-current="location").
 * 2. A thin reading progress bar, set from the scroll position.
 * 3. A link to a source (#source-S5) or to a closed Evidence block opens the
 *    disclosure it sits in, so the target is visible. It scrolls again once
 *    the disclosure has finished opening (280ms in globals.css).
 * On wide screens the list is a sticky column; on narrow screens a sticky row
 * of chips under the site header (styles/series2.css).
 *
 * Why an inline script and not a "use client" component: a new client
 * component or CSS file changes the build's shared webpack runtime, which
 * would change every Series 1 page. An inline script and inline styles keep
 * Series 1 byte for byte the same.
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
function reveal(id){var t=id&&document.getElementById(id);if(!t)return false;
var d=t.tagName==="DETAILS"?t:t.closest("details");while(d){d.open=true;d=d.parentElement&&d.parentElement.closest("details")}
t.scrollIntoView({block:"start"});setTimeout(function(){t.scrollIntoView({block:"start"})},320);return true}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^='#']");if(!a)return;
var id=decodeURIComponent(a.getAttribute("href").slice(1)),t=document.getElementById(id);
if(t&&(t.tagName==="DETAILS"||t.closest("details:not([open])"))){e.preventDefault();history.pushState(null,"","#"+id);reveal(id)}});
addEventListener("hashchange",function(){reveal(decodeURIComponent(location.hash.slice(1)))});
addEventListener("scroll",pick,{passive:true});addEventListener("resize",pick);
function start(){pick();if(location.hash&&reveal(decodeURIComponent(location.hash.slice(1))))pick()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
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
