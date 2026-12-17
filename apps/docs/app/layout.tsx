import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Minthe — Mentha design system",
  description:
    "Mintlify Mentha 设计系统的 shadcn 组件库，行为层是 Base UI，样式是 Tailwind CSS v4。",
}

const themeScript = "try{var t=window.localStorage.getItem(\"minthe-theme\");if(t===\"dark\"){document.documentElement.classList.add(\"dark\")}else if(t===\"light\"){document.documentElement.classList.remove(\"dark\")}}catch(e){}"

const platformScript = "if(!/Mac|iPhone|iPad|iPod/.test(navigator.userAgent)){document.documentElement.classList.add(\"win\")}"

// Ported from the Mintlify docs shell: snaps --hairline to devicePixelRatio and
// nudges hairline-shadowed elements onto device pixel boundaries.
const hairlineScript = "(()=>{let a=window.__menthaHairline;if(void 0!==a)return a;let b=[\"shadow-weak\",\"shadow-base\",\"shadow-strong\",\"shadow-toast\",\"shadow-focus-ring\",\"shadow-part-border\",\"shadow-part-inset\"].map(a=>`[class*=\"${a}\"]`).join(\",\"),c=new Map,d=new Set,e=1/devicePixelRatio,f=document.createElement(\"div\");f.setAttribute(\"aria-hidden\",\"true\"),f.style.cssText=\"position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;border-top:0.01px solid transparent\";let g=a=>{let b=Number(a.replace(/px$/u,\"\"));return Number.isFinite(b)?b:0},h=(a,b,c,d)=>{let e=a.style.getPropertyValue(c);a.style.setProperty(c,`${d}px`),b.written.push({previous:e,property:c,value:a.style.getPropertyValue(c)})},i=!1,j=null,k=()=>{i||(i=!0,requestAnimationFrame(()=>{i=!1,j?.disconnect();let a=(()=>{let a=(()=>{f.isConnected||document.documentElement.append(f);let a=g(getComputedStyle(f).borderTopWidth);if(a<=0)return 1/devicePixelRatio;let b=Math.round(64*a),c=64/(b+1)-1e-6,d=64/b+1e-6,e=[devicePixelRatio,devicePixelRatio*(window.outerWidth/window.innerWidth)].find(a=>a>c&&a<=d);return void 0===e?a:1/e})(),i=a!==e;if(i)for(let b of(e=a,d))b();for(let[b,d]of(document.documentElement.style.setProperty(\"--hairline\",`${Math.ceil(64*a-1e-6)/64}px`),c)){for(let{previous:a,property:c,value:e}of d.written)b.style.getPropertyValue(c)===e&&b.style.setProperty(c,a);null!==d.position&&\"relative\"===b.style.position&&(b.style.position=d.position)}c.clear();let j=[...document.querySelectorAll(b)],k=new Set(j),l=j.map(a=>{let b=getComputedStyle(a),c=a.parentElement;for(;null!==c&&!k.has(c);)c=c.parentElement;return{element:a,left:g(b.left),marginLeft:g(b.marginLeft),marginTop:g(b.marginTop),owner:c,position:b.position,rect:a.getBoundingClientRect(),top:g(b.top)}}),m=new Map,n=[];for(let b of l){let c=(b.owner&&m.get(b.owner))??{x:0,y:0};if(0===b.rect.width&&0===b.rect.height){m.set(b.element,c);continue}let d=b.rect.left+c.x,e=b.rect.top+c.y,f=Math.round(d/a)*a-d,g=Math.round(e/a)*a-e;m.set(b.element,{x:c.x+f,y:c.y+g}),(Math.abs(f)>1e-4||Math.abs(g)>1e-4)&&n.push({dx:f,dy:g,read:b})}for(let{dx:a,dy:b,read:d}of n){let{element:e}=d,f={position:\"static\"===d.position?e.style.position:null,written:[]};\"absolute\"===d.position||\"fixed\"===d.position?(h(e,f,\"margin-left\",d.marginLeft+a),h(e,f,\"margin-top\",d.marginTop+b)):(null!==f.position&&(e.style.position=\"relative\"),h(e,f,\"left\",d.left+a),h(e,f,\"top\",d.top+b)),c.set(e,f)}return i})();(j??=new MutationObserver(k)).observe(document.body,{attributeFilter:[\"class\",\"data-checked\",\"data-open\",\"data-state\"],attributes:!0,childList:!0,subtree:!0}),a&&k()}))},l=()=>{matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener(\"change\",()=>{k(),l()},{once:!0})},m=async()=>{k(),new ResizeObserver(k).observe(document.documentElement);let a=a=>{a.target instanceof Element&&null!==a.target.closest(b)&&k()};document.addEventListener(\"transitionend\",a,!0),document.addEventListener(\"animationend\",a,!0),l(),await document.fonts.ready,k()};\"complete\"===document.readyState?m():window.addEventListener(\"load\",()=>{m()},{once:!0});let n={pixel:()=>e,refresh:k,subscribe:a=>(d.add(a),()=>{d.delete(a)})};return window.__menthaHairline=n,window.dispatchEvent(new Event(\"mentha:hairline\")),n})()"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: platformScript }} />
      </head>
      <body className="bg-surface-main-surface-0 font-sans text-14-regular text-text-main-base">
        <script dangerouslySetInnerHTML={{ __html: hairlineScript }} />
        <a
          className="fixed inset-s-2 top-2 z-30 -translate-y-24 rounded-6 bg-surface-main-surface-1 px-3 py-2 text-14-bold text-text-main-strong shadow-weak transition-transform duration-150 focus-visible:translate-y-0 focus-visible:shadow-weak-focus focus-visible:outline-hidden motion-reduce:transition-none print:hidden"
          href="#main"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
