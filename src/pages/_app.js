import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function MyApp({ Component, pageProps }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      <Header />

      <main className="grow container mx-auto px-4 py-6">
        <Component {...pageProps} />
      </main>

      <Footer />

    </div>
  );
}
