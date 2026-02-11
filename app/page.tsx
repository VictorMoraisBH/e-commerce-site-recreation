import { PromoBanner } from "@/components/promo-banner"
import { SiteHeader } from "@/components/site-header"
import { ProductGallery } from "@/components/product-gallery"
import { ProductInfo } from "@/components/product-info"
import { ProductDescription } from "@/components/product-description"
import { FeaturesSection } from "@/components/features-section"
import { ReviewsSection } from "@/components/reviews-section"
import { FaqSection } from "@/components/faq-section"
import { SiteFooter } from "@/components/site-footer"


export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <PromoBanner />
      <SiteHeader />

      <main>
        {/* Breadcrumb - desktop only */}
        <div className="hidden md:block mx-auto max-w-7xl px-4 lg:px-8 py-4">
          <nav aria-label="Breadcrumb">
            <p className="text-sm text-muted-foreground">
              <span className="hover:underline cursor-pointer">Inicio</span>
              {" / "}
              <span className="text-foreground font-medium">
                {"PACKS XELLIN EAU DE PARFUM 100 ML · COMPRA 01 LLEVA 04. ®"}
              </span>
            </p>
          </nav>
        </div>

        {/* Product Section */}
        <section className="pb-16">
          <div className="mx-auto max-w-7xl px-0 md:px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
              <ProductGallery />
              <div className="px-4 md:px-0">
                <ProductInfo />
              </div>
            </div>
          </div>
        </section>

        {/* Product Description - Dark sections */}
        <ProductDescription />

        {/* Reviews */}
        <ReviewsSection />

        {/* Influencers */}
        <FeaturesSection />

      </main>

      <SiteFooter />
    </div>
  )
}
