import Header from "./components/Header";
import Hero from "./components/Hero";
import ScrollVideo from "./components/ScrollVideo";
import Details from "./components/Details";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Header />
      <Hero />
      <ScrollVideo />
      <Details />
      <Faq />
      <Footer />
    </main>
  );
}
