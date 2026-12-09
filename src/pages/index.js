import Storefront from "@/components/Storefront";
import { cms } from "@/lib/cms";

export async function getStaticProps() {
  const entries = await cms.getEntries("products");
  const products = entries
    .filter((entry) => entry.data.status === "published")
    .map((entry) => ({
      ...entry.data,
      gsm: entry.data.GSM || null,
      lowStock: entry.data.lowStock || false,
      id: entry.slug,
      title: entry.data.title || entry.title,
      alt: `${entry.data.title || entry.title} — PRWLR Studio garment`,
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return { props: { products } };
}

export default function Home({ products }) {
  return <Storefront products={products} />;
}
