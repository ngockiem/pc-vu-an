"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { type Product } from "@/lib/data";
import { calcDiscountPercent, cn, formatVND } from "@/lib/utils";
import { SmoothImage } from "./SmoothImage";
import { useStore } from "./StoreProvider";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "deal";
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWished = wishlist.includes(product.id);
  const discount =
    product.discountPercent ?? calcDiscountPercent(product.price, product.oldPrice);

  function handleAddToCart() {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.shortName,
      image: product.image,
      price: product.price,
    });
  }

  const brandLabel =
    product.category === "pc-gaming"
      ? "PC VŨ AN GAMING"
      : product.category === "pc-van-phong"
      ? "PC VŨ AN OFFICE"
      : product.brand.toUpperCase();

  const specSummary = product.shortSpecs.slice(0, variant === "deal" ? 3 : 4).join(" · ");

  if (variant === "deal") {
    return (
      <article className="group flex flex-col justify-between bg-pure-white border border-light-outline-variant rounded-md p-2.5 sm:p-gutter-sm hover:border-electric-blue transition-colors h-full">
        <div>
          <div className="relative aspect-square rounded bg-pure-white overflow-hidden mb-2 sm:mb-gutter-sm">
            <Link href={`/san-pham/${product.slug}`} className="block relative w-full h-full">
              <SmoothImage
                src={product.image}
                alt={product.shortName}
                fill
                sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 20vw"
                className="object-contain p-1.5 sm:p-gutter-xs group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
            {discount > 0 && (
              <span className="absolute top-gutter-xs left-gutter-xs z-10 px-gutter-xs py-gutter-xs rounded-sm bg-error text-on-error font-label text-label-sm leading-none tabular-nums">
                -{discount}%
              </span>
            )}
            <button
              type="button"
              aria-label={isWished ? "Bỏ khỏi yêu thích" : "Yêu thích"}
              onClick={() => toggleWishlist(product.id)}
              className={cn(
                "absolute top-gutter-xs right-gutter-xs z-10 w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant flex items-center justify-center transition-colors",
                isWished
                  ? "text-error border-error/40 bg-error/10"
                  : "text-light-on-surface-variant hover:text-error"
              )}
            >
              <Heart className={cn("w-4 h-4", isWished && "fill-current")} aria-hidden="true" />
            </button>
          </div>
          <p className="font-label text-[11px] sm:text-label-sm text-light-on-surface-variant uppercase truncate">
            {product.brand}
          </p>
          <h3 className="font-body text-[13px] sm:text-body-md font-semibold text-light-on-surface line-clamp-2 mb-gutter-xs min-h-[2.35rem] sm:min-h-[2.5rem]">
            <Link
              href={`/san-pham/${product.slug}`}
              className="hover:text-dark-primary-container transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          {specSummary && (
            <p className="font-label text-[11px] sm:text-label-sm text-light-on-surface-variant mb-2 sm:mb-gutter-sm line-clamp-1">
              {specSummary}
            </p>
          )}
        </div>

        <div className="pt-2 sm:pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-1.5 sm:gap-gutter-xs">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between gap-0.5 sm:gap-gutter-xs min-w-0">
            <span className="font-headline text-[15px] sm:text-title-lg text-error tabular-nums whitespace-nowrap">
              {formatVND(product.price)}
            </span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="font-label text-[11px] sm:text-label-sm text-light-on-surface-variant line-through tabular-nums whitespace-nowrap">
                {formatVND(product.oldPrice)}
              </span>
            )}
          </div>
          {product.dealRemaining !== undefined && (
            <p className="inline-flex items-center gap-gutter-xs font-label text-[11px] sm:text-label-sm text-light-on-surface-variant">
              <span
                className="inline-block w-2 h-2 rounded-full bg-success shrink-0"
                aria-hidden="true"
              />
              <span>Còn {product.dealRemaining} suất giá sốc</span>
            </p>
          )}
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full py-1.5 sm:py-gutter-xs px-2 sm:px-gutter-sm rounded bg-electric-blue text-pure-white font-body text-[13px] sm:text-label-lg hover:bg-dark-primary-container transition-colors flex items-center justify-center gap-gutter-xs"
          >
            <span>Thêm vào giỏ</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between bg-pure-white border border-light-outline-variant rounded-md p-2.5 sm:p-gutter-sm hover:border-electric-blue transition-colors h-full">
      <div>
        <div className="relative aspect-[4/3] rounded bg-pure-white overflow-hidden mb-2 sm:mb-gutter-sm">
          <Link href={`/san-pham/${product.slug}`} className="block relative w-full h-full">
            <SmoothImage
              src={product.image}
              alt={product.shortName}
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 25vw"
              className="object-contain p-1.5 sm:p-gutter-xs group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
          {discount > 0 && (
            <span className="absolute top-gutter-xs left-gutter-xs z-10 px-gutter-xs py-gutter-xs rounded-sm bg-error text-on-error font-label text-label-sm leading-none tabular-nums">
              -{discount}%
            </span>
          )}
          <button
            type="button"
            aria-label={isWished ? "Bỏ khỏi yêu thích" : "Yêu thích"}
            onClick={() => toggleWishlist(product.id)}
            className={cn(
              "absolute top-gutter-xs right-gutter-xs z-10 w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant flex items-center justify-center transition-colors",
              isWished
                ? "text-error border-error/40 bg-error/10"
                : "text-light-on-surface-variant hover:text-error"
            )}
          >
            <Heart className={cn("w-4 h-4", isWished && "fill-current")} aria-hidden="true" />
          </button>
        </div>
        <p className="font-label text-[11px] sm:text-label-sm text-dark-primary-container uppercase truncate">
          {brandLabel}
        </p>
        <h3 className="font-body text-[13px] sm:text-body-md font-semibold text-light-on-surface line-clamp-2 mb-gutter-xs min-h-[2.35rem] sm:min-h-[2.5rem]">
          <Link
            href={`/san-pham/${product.slug}`}
            className="hover:text-dark-primary-container transition-colors"
          >
            {product.shortName}
          </Link>
        </h3>
        {specSummary && (
          <p className="font-label text-[11px] sm:text-label-sm text-light-on-surface-variant mb-2 sm:mb-gutter-sm line-clamp-2">
            {specSummary}
          </p>
        )}
      </div>

      {/* Stack vertically on mobile so long prices are never covered by Mua button */}
      <div className="pt-2 sm:pt-gutter-sm border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-gutter-xs">
        <div className="min-w-0">
          {product.oldPrice && product.oldPrice > product.price && (
            <p className="font-label text-[11px] sm:text-label-sm text-light-on-surface-variant line-through tabular-nums whitespace-nowrap">
              {formatVND(product.oldPrice)}
            </p>
          )}
          <p className="font-headline text-[15px] sm:text-title-lg text-error tabular-nums whitespace-nowrap">
            {formatVND(product.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full sm:w-auto px-3 sm:px-gutter-sm py-1.5 sm:py-gutter-xs rounded bg-electric-blue text-pure-white font-body text-[13px] sm:text-label-lg hover:bg-dark-primary-container transition-colors shrink-0 text-center"
        >
          Mua
        </button>
      </div>
    </article>
  );
}
