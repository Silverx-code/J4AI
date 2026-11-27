import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";
import { HeroGradient, Icon } from "@/components/ui";
import ShopCatalogue from "@/components/ShopCatalogue";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Shop" };

export default async function ShopPage() {
  const settings = await getSettings();
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-4 py-3">
      <HeroGradient>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 font-label-sm text-label-sm uppercase"><Icon name="storefront" className="text-[16px]" />J4AI Store</span>
        <h1 className="mt-3 font-display-hero-mobile text-display-hero-mobile md:font-display-hero md:text-display-hero">Wear the message.</h1>
        <p className="mt-2 max-w-xl font-body-sm text-body-sm text-primary-fixed md:text-body-lg">Browse Pad A Girl 4.0 shirts in wine purple and black for ₦4,500 each. Choose a colour, size, and quantity, then check out on WhatsApp.</p>
      </HeroGradient>
      <ShopCatalogue whatsappNumber={settings.store_whatsapp_number} />
      <p className="text-center font-body-sm text-body-sm text-on-surface-variant">Your WhatsApp checkout includes the shirt colour, size, quantity, and total. We’ll confirm availability and delivery with you there.</p>
    </main>
  );
}
