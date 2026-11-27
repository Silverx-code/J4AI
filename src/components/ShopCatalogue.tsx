"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui";

const shirts = [
  { name: "Pad A Girl 4.0 Shirt", color: "Wine purple", image: "/images/merch/pag-4-shirt-wine-purple.png" },
  { name: "Pad A Girl 4.0 Shirt", color: "Black", image: "/images/merch/pag-4-shirt-black.png" },
];
const sizes = ["S", "M", "L", "XL", "XXL"];
const price = 4500;

export default function ShopCatalogue({ whatsappNumber }: { whatsappNumber: string }) {
  const [selections, setSelections] = useState(shirts.map(() => ({ size: "M", quantity: 1 })));
  const number = whatsappNumber.replace(/\D/g, "");

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {shirts.map((shirt, index) => {
        const selection = selections[index];
        const message = `Hi, I would like to order a ${shirt.color} ${shirt.name}, size ${selection.size}, quantity ${selection.quantity}. Price: ₦${price.toLocaleString("en-NG")} each (₦${(price * selection.quantity).toLocaleString("en-NG")} total). Please confirm availability and delivery options.`;
        const checkoutUrl = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
        return (
          <article key={shirt.color} className="card overflow-hidden">
            <div className="relative aspect-[4/5] bg-surface-container">
              <Image src={shirt.image} alt={`${shirt.color} Pad A Girl 4.0 campaign shirt`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-contain p-2" />
            </div>
            <div className="flex flex-col gap-4 p-5">
              <div>
                <h2 className="font-headline-sm text-headline-sm">{shirt.name}</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{shirt.color}</p>
              </div>
              <p className="font-label-md text-label-md text-primary">₦{price.toLocaleString("en-NG")}</p>
              <div className="grid grid-cols-2 gap-3">
                <label className="font-label-sm text-label-sm">Size
                  <select className="field mt-1" value={selection.size} onChange={(event) => setSelections((current) => current.map((item, i) => i === index ? { ...item, size: event.target.value } : item))}>
                    {sizes.map((size) => <option key={size} value={size}>{size}</option>)}
                  </select>
                </label>
                <label className="font-label-sm text-label-sm">Quantity
                  <select className="field mt-1" value={selection.quantity} onChange={(event) => setSelections((current) => current.map((item, i) => i === index ? { ...item, quantity: Number(event.target.value) } : item))}>
                    {[1, 2, 3, 4, 5].map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
                  </select>
                </label>
              </div>
              <a href={checkoutUrl} target="_blank" rel="noopener noreferrer" className="btn-primary"><Icon name="chat" className="text-[18px]" />Checkout on WhatsApp</a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
