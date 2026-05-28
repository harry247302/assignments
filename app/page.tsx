import { MadeInChinaNavbar } from "@/components/navbar/MadeInChinaNavbar";
import { SupplierStrip } from "@/components/sections/SupplierStrip";
import { StoriesAndBlogs } from "@/components/sections/StoriesAndBlogs";
import { CitiesDeliveryAndBestsellers } from "@/components/sections/CitiesDeliveryAndBestsellers";
// import { ScrollingBanners } from "@/components/sections/ScrollingBanners";
import { BrandsCategoriesProducts } from "@/components/sections/BrandsCategoriesProducts";
import { BrandsCategoriesProducts1 } from "@/components/sections/BrandsCategoriesProducts1";
import { BrandsCategoriesProducts2 } from "@/components/sections/BrandsCategoriesProducts2";
import { BrandsCategoriesProducts3 } from "@/components/sections/BrandsCategoriesProducts3";
import { BrandsCategoriesProducts4 } from "@/components/sections/BrandsCategoriesProducts4";
import { BrandsCategoriesProducts5 } from "@/components/sections/BrandsCategoriesProducts5";
import { BrandsCategoriesProducts6 } from "@/components/sections/BrandsCategoriesProducts6";
import { BrandsCategoriesProducts7 } from "@/components/sections/BrandsCategoriesProducts7";
import { BrandsCategoriesProducts8 } from "@/components/sections/BrandsCategoriesProducts8";
import { AboutGlobalB2BMart } from "@/components/sections/AboutGlobalB2BMart";
import { MarketplaceFooter } from "@/components/footer/MarketplaceFooter";
import { FloatingSidebar } from "@/components/footer/FloatingSidebar";

export default function Home() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <MadeInChinaNavbar />
      <main className="bg-background">
        <CitiesDeliveryAndBestsellers />

        {/* <ScrollingBanner /> */}

        {/* <BrandsCategoriesProducts /> */}

        <SupplierStrip
          supplierName="DG HUSHUN CO., LTD"
          supplierLogo="https://images.unsplash.com/photo-1520975958225-0d42b738f3d6?w=80&h=80&fit=crop"
          ratingLabel="Audited"
          heroImage="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=900&h=650&fit=crop"
          heroTag="Office"
          products={[
            {
              id: "p1",
              name: "Manufacture Stamping Brass Electrical Contacts (HS-BC...)",
              price: "US$ 0.14",
              unit: "Piece",
              image:
                "https://images.unsplash.com/photo-1581091870622-1e7e03d82f49?w=420&h=420&fit=crop",
            },
            {
              id: "p2",
              name: "Brass Electrical Contacts Sheet Metal Stamping Part...",
              price: "US$ 0.012",
              unit: "Piece",
              image:
                "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=420&h=420&fit=crop",
            },
            {
              id: "p3",
              name: "Customized Electrical Metal Contact (HS-DS-023)",
              price: "US$ 0.1",
              unit: "Piece",
              image:
                "https://images.unsplash.com/photo-1581092160607-ee67d021b012?w=420&h=420&fit=crop",
            },
            {
              id: "p4",
              name: "Customized Electrical Metal Contacts (HS-DS-022)",
              price: "US$ 0.1",
              unit: "Piece",
              image:
                "https://images.unsplash.com/photo-1581093804475-8448a6b4f2f7?w=420&h=420&fit=crop",
            },
            {
              id: "p5",
              name: "Brass/Copper Electrical Contact with Nickel Plating...",
              price: "US$ 0.1",
              unit: "Piece",
              image:
                "https://images.unsplash.com/photo-1581092583537-20d51b4b4f6b?w=420&h=420&fit=crop",
            },
          ]}
        />

        <StoriesAndBlogs />
        <div className="bg-white container mx-auto max-w-7xl p-5 rounded-lg">
          <BrandsCategoriesProducts />
          <BrandsCategoriesProducts1 />
          <BrandsCategoriesProducts2 />
          <BrandsCategoriesProducts3 />
          <BrandsCategoriesProducts4 />
          <BrandsCategoriesProducts5 />
          <BrandsCategoriesProducts6 />
          <BrandsCategoriesProducts8 />
          <BrandsCategoriesProducts7 />
        </div>
          <AboutGlobalB2BMart />
      </main>

      {/* <AboutGlobalB2BMart /> */}
      <MarketplaceFooter />
      <FloatingSidebar />
    </div>
  );
}
