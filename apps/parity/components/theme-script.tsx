export const themeInitScript = `(function(){try{var p=new URLSearchParams(window.location.search).get("theme");var s=window.localStorage.getItem("minthe-theme");var t=p==="dark"||p==="light"?p:s;if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
}
