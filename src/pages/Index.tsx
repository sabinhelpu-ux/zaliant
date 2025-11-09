import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import ProductCarousel from "@/components/ProductCarousel";
import { FAQ } from "@/components/FAQ";
import { PaymentMethods } from "@/components/PaymentMethods";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProductCarousel />
        <FAQ />
        <PaymentMethods />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
