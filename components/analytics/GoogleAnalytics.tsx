import Script from "next/script";

import { CONSENT_KEY, EUROPE_TZ_SOURCE } from "@/lib/consent";

/**
 * GA4, loaded only when NEXT_PUBLIC_GA_ID is set (e.g. G-XXXXXXX).
 *
 * To keep the numbers about real people:
 * - Automated browsers and crawlers (webdriver, headless, link-preview bots) never load GA.
 * - GA starts on the visitor's first scroll / tap / key press, or after 8 s on the page.
 *   Data-centre bots load a page and leave, so they are never counted. The landing URL
 *   and referrer are captured at page load, so UTM tags and the source stay correct.
 * - Visitors in Europe (browser time zone) are asked first (components/consent/CookieBanner):
 *   GA only loads after they accept. window.mvStartGA / mvStopGA are called by the banner.
 * - Contact taps are events: contact_click (method email | telegram) on any mailto: or
 *   t.me link, begin_inquiry when an "Enquire / Buy now" panel is opened.
 * - Visiting any page with ?internal=1 marks this browser as staff (traffic_type=internal,
 *   excluded by the GA "Internal traffic" data filter); ?internal=0 undoes it.
 */
export function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id) return null;
  const code = `(function(){
var n=navigator,u=n.userAgent||"";
if(n.webdriver||/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|facebookexternalhit|meta-externalagent|bingpreview|phantomjs|puppeteer|playwright|selenium/i.test(u))return;
var internal=false;
try{var q=new URLSearchParams(location.search).get("internal");if(q==="1")localStorage.setItem("mv_internal","1");if(q==="0")localStorage.removeItem("mv_internal");internal=localStorage.getItem("mv_internal")==="1"}catch(e){}
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
var href=location.href,ref=document.referrer,started=false,evs=["scroll","pointerdown","keydown","touchstart"],timer;
function start(){if(started)return;started=true;clearTimeout(timer);evs.forEach(function(e){removeEventListener(e,start,true)});
window.gtag=gtag;gtag("js",new Date());
var cfg={page_location:href,page_referrer:ref};if(internal)cfg.traffic_type="internal";
gtag("config","${id}",cfg);
var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${id}";document.head.appendChild(s)}
function ev(name,p){if(window.gtag)window.gtag("event",name,p)}
addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";
if(/^mailto:/i.test(h))ev("contact_click",{method:"email",page:location.pathname});
else if(/^https?:\\/\\/(t\\.me|telegram\\.me)\\//i.test(h))ev("contact_click",{method:"telegram",page:location.pathname});
else if(h==="#inquire")ev("begin_inquiry",{page:location.pathname})},true);
function arm(){evs.forEach(function(e){addEventListener(e,start,{capture:true,passive:true})});timer=setTimeout(start,8000)}
var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
var consent=null;try{consent=localStorage.getItem("${CONSENT_KEY}")}catch(e){}
var eu=new RegExp(${JSON.stringify(EUROPE_TZ_SOURCE)}).test(tz);
window.mvStartGA=function(){window["ga-disable-${id}"]=false;start()};
window.mvStopGA=function(){window["ga-disable-${id}"]=true;document.cookie.split(";").forEach(function(c){var k=c.split("=")[0].trim();if(/^_ga/.test(k))[location.hostname,"."+location.hostname.replace(/^www\\./,"")].forEach(function(d){document.cookie=k+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain="+d})})};
if(!eu||consent==="granted")arm()})();`;
  return (
    <Script id="ga4" strategy="afterInteractive">
      {code}
    </Script>
  );
}
