import { renderToStaticMarkup } from "react-dom/server";
import Giris from "./bolumler/Giris";
import Hakkimda from "./bolumler/Hakkimda";
import Iletisim from "./bolumler/Iletisim";
import Projeler from "./bolumler/Projeler";
import Ust from "./bolumler/Ust";
import Yetenekler from "./bolumler/Yetenekler";
import Yolculuk from "./bolumler/Yolculuk";
import { SITE, yazi } from "./data/metinler";
import { grupla } from "./data/projects";
import { kisi } from "./data/site";
import type { Dil, Repo } from "./data/types";

type Girdi = { dil: Dil; repolar: Repo[]; foto: boolean };

function Head({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const adres = dil === "tr" ? `${SITE}/` : `${SITE}/en/`;
  return <>
    <title>{y.baslik}</title>
    <meta name="description" content={y.ozet} />
    <meta name="theme-color" content="#fcfbfc" />
    <link rel="canonical" href={adres} />
    <link rel="alternate" hrefLang="tr" href={`${SITE}/`} />
    <link rel="alternate" hrefLang="en" href={`${SITE}/en/`} />
    <link rel="alternate" hrefLang="x-default" href={`${SITE}/`} />
    <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={adres} />
    <meta property="og:site_name" content={kisi.ad} />
    <meta property="og:locale" content={dil === "tr" ? "tr_TR" : "en_US"} />
    <meta property="og:title" content={y.baslik} />
    <meta property="og:description" content={y.ozet} />
    <meta property="og:image" content={`${SITE}/og-${dil}.png`} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={`${kisi.ad}. ${y.alan}`} />
    <meta name="twitter:card" content="summary_large_image" />
  </>;
}

export function render({ dil, repolar, foto }: Girdi) {
  const { one, diger, ders } = grupla(repolar);
  return {
    head: renderToStaticMarkup(<Head dil={dil} />),
    sayfa: renderToStaticMarkup(<>
      <Ust dil={dil} />
      <main id="icerik" tabIndex={-1} className="outline-none">
        <Giris dil={dil} one={one} foto={foto} />
        <Hakkimda dil={dil} />
        <Projeler dil={dil} one={one} diger={diger} ders={ders} />
        <Yetenekler dil={dil} projeler={[...one, ...diger, ...ders]} />
        <Yolculuk dil={dil} />
      </main>
      <Iletisim dil={dil} />
    </>)
  };
}
