import Head from "next/head";
import Header from "@/components/Header";
import Filters from "@/components/Filters";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

export async function getServerSideProps() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  return { props: { products } };
}

export default function Home({ products }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      image: p.image,
      url: `https://fakestoreapi.com/products/${p.id}`,
    })),
  };

  return (
    <>
      <Head>
        <title>Product Listing Page | Appscrip Task</title>
        <meta
          name="description"
          content="Discover quality products and filter by category and price."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <Header />

      <main className="main-container">
        <aside className="filters-section">
          <Filters />
        </aside>
        <section className="products-section">
          <h1>Our Products</h1>
          <p>Browse our curated collection below.</p>
          <ProductGrid products={products} />
        </section>
      </main>

      <Footer />
    </>
  );
}
