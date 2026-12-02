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
  illustration_image?: SbAsset; // côté droit
  illustration_width?: string | number;
  illustration_opacity?: string | number;
  illustration_flip?: boolean;
  illustration_position?: string; // ancien champ, non proposé dans Storyblok
  illustration_layout?: string; // beside (défaut, à côté du titre) | background (grande, en fond de section)
};

// « Disposition » : en fond de section, l'image est grande (largeur par défaut 900 px, jusqu'à 1600),
// posée derrière tout le contenu de la section (titre, cartes…), qui passe au-dessus (.section--illustration-bg,
// css/illustrations.css). La section doit alors rendre <Illustration> directement dans <section>, pas près du titre.
export function illustrationIsBackground(p: IllustrationProps): boolean {
  return p.illustration_layout === "background" && !!(assetUrl(p.illustration_left_image) || assetUrl(p.illustration_image));
}

type SideProps = { position: string; image: string; width?: string | number; opacity?: string | number; flip?: boolean; background?: boolean };

function Side({ position, image, width: rawW, opacity: rawO, flip, background }: SideProps) {
  const width = rawW === undefined || rawW === null || String(rawW).trim() === "" ? 0 : pxOr(rawW, 0, 40, background ? 1600 : 600);
  const opacity = rawO === undefined || rawO === null || String(rawO).trim() === "" ? 100 : pxOr(rawO, 100, 5, 100);
  const style: Record<string, string | number> = {};
  if (width) style.width = `${width}px`;
  if (opacity !== 100) style.opacity = opacity / 100;
  return (
    <div
      className={`illustration illustration--${position} illustration--image${flip ? " illustration--flip" : ""}${background ? " illustration--bg" : ""}`}
      aria-hidden="true"
      style={Object.keys(style).length ? style : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" loading="lazy" />
    </div>
  );
}

export function Illustration(p: IllustrationProps) {
  const bg = illustrationIsBackground(p);
  // Illustrations affichées entre 120 et 400 px : 800 px suffisent, écrans Retina compris ; en fond de
  // section (jusqu'à 1600 px de large), l'original (2048 px au plus) est servi.
  const left = imageUrl(p.illustration_left_image, bg ? 2048 : 800);
  const right = imageUrl(p.illustration_image, bg ? 2048 : 800);
  if (!left && !right) return null;
  const legacy = p.illustration_position === "left" || p.illustration_position === "corner-br" ? p.illustration_position : "";
  const rightPosition = !left && legacy ? legacy : "right";
  return (
    <>
      {left ? <Side position="left" image={left} width={p.illustration_left_width} opacity={p.illustration_left_opacity} flip={p.illustration_left_flip} background={bg} /> : null}
      {right ? <Side position={rightPosition} image={right} width={p.illustration_width} opacity={p.illustration_opacity} flip={p.illustration_flip} background={bg} /> : null}
    </>
  );
}
