"use client";

import dynamic from "next/dynamic";
import FadeIn from "@/components/motion/FadeIn";
import Link from "next/link";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false, loading: () => <div className="card" style={{height:320}} /> });

export default function MarketingHome() {
  return (
    <main className="container">
      <section className="hero">
        <div className="left">
          <span className="badge">Преміум поліграфія • <span className="kbd">UV • Foil • Emboss</span></span>
          <h1>Твій бренд має звучати гучніше. <br/> Ми робимо це видимим.</h1>
          <p>Фольгування, вибірковий лак, мікрорельєф, нестандартні матеріали. Від сайт-замовлення до тиражу — під ключ.</p>
          <div className="cta-row">
            <Link href="#contact" className="btn">Розрахувати наклейки</Link>
            <a className="badge" href="/blog/demo">Дивитись кейси →</a>
          </div>
        </div>
        <div className="scene">
          <HeroScene />
        </div>
      </section>

      <section className="section grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", marginTop: 24}}>
        {["Фольга 3D","UV лак","Тираж 50k+","Доставка 24г"].map((t,i)=>(
          <FadeIn key={i}>
            <div className="card">
              <h2>{t}</h2>
              <p>Демонстраційний текст: деталі технології, переваги, приклади застосування.</p>
            </div>
          </FadeIn>
        ))}
      </section>

      <section id="contact" className="section card" style={{marginTop: 24}}>
        <h2>Швидкий запит</h2>
        <form method="post" action="/api/contact" style={{display:"grid", gap:12, maxWidth:560}}>
          <input name="name" placeholder="Ім'я" className="input" required />
          <input name="email" placeholder="Email" type="email" className="input" required />
          <textarea name="message" placeholder="Що друкуємо?" className="input" rows={5} required />
          <button className="btn" type="submit">Надіслати</button>
        </form>
      </section>
    </main>
  );
}
