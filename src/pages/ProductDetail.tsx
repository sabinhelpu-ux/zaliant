import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { mockProducts } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Shield, Zap, Download, ArrowLeft, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = mockProducts.find((p) => p.id === id);
  const [selectedPricing, setSelectedPricing] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold">Product Not Found</h1>
            <Button asChild>
              <Link to="/products">Back to Products</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handlePurchase = () => {
    toast.success("Redirecting to checkout...", {
      description: `${product.title} - ${product.pricing[selectedPricing].duration}`,
    });
    setTimeout(() => {
      navigate("/auth?checkout=true");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          {/* Back Button */}
          <Button variant="ghost" size="sm" asChild className="mb-6">
            <Link to="/products">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Products
            </Link>
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Image */}
            <div className="space-y-4 animate-fade-in">
              <div className="relative overflow-hidden rounded-xl border border-border aspect-video">
                {product.badge && (
                  <Badge className="absolute top-4 left-4 z-10 bg-secondary text-secondary-foreground">
                    {product.badge}
                  </Badge>
                )}
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
              <div className="text-sm text-muted-foreground">
                Last updated: {new Date(product.lastUpdated).toLocaleDateString()}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6 animate-fade-in-up">
              <div>
                <div className="text-sm font-medium text-primary mb-2">{product.game}</div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.title}</h1>
                <p className="text-lg text-muted-foreground">{product.description}</p>
              </div>

              {/* Features */}
              <div className="space-y-3">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Features
                </h2>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing Options */}
              <div className="space-y-3">
                <h2 className="text-xl font-semibold">Select Duration</h2>
                <div className="grid grid-cols-1 gap-3">
                  {product.pricing.map((pricing, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedPricing(index)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        selectedPricing === index
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{pricing.duration}</div>
                          <div className="text-sm text-muted-foreground">
                            In stock: {pricing.stock}
                          </div>
                        </div>
                        <div className="text-2xl font-bold text-primary">
                          ${pricing.price.toFixed(2)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Purchase CTA */}
              <div className="space-y-3 pt-4">
                <Button
                  variant="hero"
                  size="lg"
                  className="w-full"
                  onClick={handlePurchase}
                >
                  <Zap className="h-5 w-5 mr-2" />
                  Purchase Now - ${product.pricing[selectedPricing].price.toFixed(2)}
                </Button>
                <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    Instant delivery
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield className="h-4 w-4" />
                    Secure checkout
                  </div>
                </div>
              </div>

              {/* Support Link */}
              <div className="pt-4 border-t border-border">
                <Link
                  to="/support"
                  className="text-sm text-primary hover:underline"
                >
                  Need help? Contact Support →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
