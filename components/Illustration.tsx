import { pxOr } from "@/lib/num";
import { assetUrl, imageUrl, type SbAsset } from "@/lib/types";

// Illustrations de section (Storyblok, champs « Illustration gauche / droite — … ») : une image de
// chaque côté du titre, posée en absolu (wrapper .illustration--left / --right, css/illustrations.css),
// largeur 120 px ou « largeur (px) », opaque sauf « opacité (%) », retournée avec « miroir horizontal ».
// Les clés sans « left » sont celles du côté droit (historique : champ unique). Ancien champ
// « position » (avant les deux côtés) : « left » ou « corner-br » déplace l'image de droite si aucune
// image de gauche n'est renseignée. Sans image : rien n'est rendu.
export type IllustrationProps = {
  illustration_left_image?: SbAsset;
  illustration_left_width?: string | number; // px, vide = 120
  illustration_left_opacity?: string | number; // %, vide = 100
  illustration_left_flip?: boolean;
  illustration_left_offset?: string | number; // px, écart avec le titre : + = plus loin, − = plus près (vide = 0)
  illustration_image?: SbAsset; // côté droit
  illustration_width?: string | number;
  illustration_opacity?: string | number;
  illustration_flip?: boolean;
  illustration_offset?: string | number;
  illustration_position?: string; // ancien champ, non proposé dans Storyblok
};

type SideProps = { position: string; image: string; width?: string | number; opacity?: string | number; flip?: boolean; offset?: string | number };

function Side({ position, image, width: rawW, opacity: rawO, flip, offset: rawOff }: SideProps) {
  const width = rawW === undefined || rawW === null || String(rawW).trim() === "" ? 0 : pxOr(rawW, 0, 40, 1000);
  const opacity = rawO === undefined || rawO === null || String(rawO).trim() === "" ? 100 : pxOr(rawO, 100, 5, 100);
  const style: Record<string, string | number> = {};
  if (width) style.width = `${width}px`;
  if (opacity !== 100) style.opacity = opacity / 100;
  // « Écart avec le titre » : décale l'image vers l'extérieur (+) ou vers le titre (−), css/illustrations.css.
  const offset = pxOr(rawOff, 0, -800, 800);
  if (offset) style["--ill-offset"] = `${offset}px`;
  return (
    <div
      className={`illustration illustration--${position} illustration--image${flip ? " illustration--flip" : ""}`}
      aria-hidden="true"
      style={Object.keys(style).length ? style : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" loading="lazy" />
    </div>
  );
}

export function Illustration(p: IllustrationProps) {
  // Image servie au double de sa largeur affichée (écrans Retina), 800 px au moins : 800 px jusqu'à
  // 400 px de large, l'original (2048 px au plus) pour une illustration agrandie.
  const src = (w?: string | number) => Math.max(800, 2 * pxOr(w ?? "", 120, 40, 1000));
  const left = imageUrl(p.illustration_left_image, src(p.illustration_left_width));
  const right = imageUrl(p.illustration_image, src(p.illustration_width));
  if (!left && !right) return null;
  const legacy = p.illustration_position === "left" || p.illustration_position === "corner-br" ? p.illustration_position : "";
  const rightPosition = !left && legacy ? legacy : "right";
  return (
    <>
      {left ? <Side position="left" image={left} width={p.illustration_left_width} opacity={p.illustration_left_opacity} flip={p.illustration_left_flip} offset={p.illustration_left_offset} /> : null}
      {right ? <Side position={rightPosition} image={right} width={p.illustration_width} opacity={p.illustration_opacity} flip={p.illustration_flip} offset={p.illustration_offset} /> : null}
    </>
  );
}
