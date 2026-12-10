"use client";

import { useActiveMarket } from "@/store/market";
import { overseasUnitPrice } from "@/data/markets";
import { formatMoney } from "@/lib/money";
import { formatINR } from "@/lib/utils";
import { VARIANTS, products } from "@/data/products";

export function ShopPriceNote({ count }: { count: number }) {
  const market = useActiveMarket();
  const blanketFrom = Math.min(
    ...products.filter((p) => p.offer).map((p) => p.offer!.price)
  );
  if (market.id === "in") {
    return (
      <p className="mt-2 text-sm text-muted">
        {count} designs · Blankets from {formatINR(blanketFrom)} · Sets from{" "}
        {formatMoney(VARIANTS[0].price, market)} · Blanket delivery extra
      </p>
    );
  }
  const from = overseasUnitPrice(market, "one", "single");
  return (
    <p className="mt-2 text-sm text-muted">
      {count} designs · From {formatMoney(from, market)} · {market.shippingLine}
    </p>
  );
}
