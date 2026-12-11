import Image from "next/image";
import { assetSource, getAsset, type AssetId } from "@/config/assets";

export function SiteImage({
  id,
  locale,
  className = "",
  sizes = "100vw",
  stretch = false,
  decorative = false,
}: {
  id: AssetId;
  locale: string;
  className?: string;
  sizes?: string;
  stretch?: boolean;
  decorative?: boolean;
}) {
  const asset = getAsset(id);
  const src = assetSource(asset);
  const showLabel =
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_SHOW_ASSET_IDS !== "0";

  return (
    <span
      className={`site-image ${src ? "" : "site-image-pending"} ${className}`}
      data-asset={id}
      style={
        stretch
          ? undefined
          : { aspectRatio: `${asset.width} / ${asset.height}` }
      }
    >
      {src ? (
        <Image
          fill
          src={src}
          sizes={sizes}
          preload={asset.priority}
          alt={decorative ? "" : asset.alt[locale === "en" ? "en" : "pt"]}
          style={{ objectFit: asset.fit, objectPosition: asset.position }}
        />
      ) : (
        showLabel && <small aria-hidden="true">{id}</small>
      )}
    </span>
  );
}
