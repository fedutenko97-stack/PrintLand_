import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://printland.local"),
  title: "PrintLand — Преміальна поліграфія",
  description: "Продаж та виробництво поліграфії з преміальними ефектами: фольга, лак, тиснення, UV.",
  openGraph: {
    title: "PrintLand — Преміальна поліграфія",
    description: "Лакшері поліграфія для вибагливих клієнтів.",
    images: ["/og.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <header className="container" style={{paddingTop: 20, paddingBottom: 8}}>
          <nav style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
            <a href="/" style={{fontWeight:900, letterSpacing:.5}}>PrintLand</a>
            <div style={{display:'flex', gap:16}}>
              <a href="/blog/demo" className="badge">Блог</a>
              <a href="/product/demo" className="badge">Продукти</a>
              <a href="#contact" className="badge">Контакт</a>
            </div>
          </nav>
        </header>
        {children}
        <footer className="container" style={{paddingTop: 40, paddingBottom: 60, color:"#8b8fa3"}}>
          <div>© {new Date().getFullYear()} PrintLand. Веб-віталс увімкнено.</div>
        </footer>

        {/* Organization & WebSite JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify({
            "@context":"https://schema.org",
            "@type":"Organization",
            "name":"PrintLand",
            "url":"https://printland.local",
            "logo":"https://printland.local/og.jpg"
          })}}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify({
            "@context":"https://schema.org",
            "@type":"WebSite",
            "url":"https://printland.local",
            "potentialAction":{
              "@type":"SearchAction",
              "target":"https://printland.local/search?q={query}",
              "query-input":"required name=query"
            }
          })}}
        />

        {/* Web Vitals logger */}
        <script
          dangerouslySetInnerHTML={{__html: `
            (function(){if(!('performance' in window)) return;
              function log(name, val){console.log('[Web Vitals]', name, Math.round(val));}
              new PerformanceObserver((l)=>{
                l.getEntries().forEach((e)=>{
                  if(e.name==='first-contentful-paint') log('FCP', e.startTime);
                });
              }).observe({type:'paint', buffered:true});
            })();
          `}}
        />
      </body>
    </html>
  );
}
