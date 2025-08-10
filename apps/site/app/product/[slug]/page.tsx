import { notFound } from "next/navigation";
import { ContentClient } from "@/lib/cms/content-client";

export default async function ProductPage({ params: { slug } }: { params: { slug: string } }) {
  const product = await ContentClient.getProductBySlug(slug, "uk");
  if (!product) return notFound();

  return (
    <main className="container">
      <div className="grid" style={{gridTemplateColumns: "1.2fr 1fr"}}>
        <div className="card">
          <img src={product.images?.[0] ?? "/images/placeholder.jpg"} alt={product.name} style={{width:"100%", borderRadius:16, border:"1px solid var(--border)"}} />
        </div>
        <div className="card">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p style={{marginTop:12}}>Від <b>{product.priceFrom}</b> ₴</p>
          <form method="post" action="/api/orders/create" style={{display:"grid", gap:10, marginTop:16}}>
            <input type="hidden" name="sku" value={product.slug} />
            <input className="input" name="qty" type="number" min="1" defaultValue="1"/>
            <button className="btn" type="submit">Оформити</button>
          </form>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify({
          "@context":"https://schema.org",
          "@type":"Product",
          "name": product.name,
          "image": product.images,
          "description": product.description,
          "offers": { "@type":"Offer", "priceCurrency":"UAH", "price": product.priceFrom, "availability":"https://schema.org/InStock" }
        })}}
      />
    </main>
  );
}
