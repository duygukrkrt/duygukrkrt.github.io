// phishing-detector reposundaki features.py dosyasının tarayıcıda çalışan karşılığı.
// Oradaki kurallar değişirse burası da güncellenmelidir.
const KELIMELER = ["login", "verify", "secure", "account", "update", "bank"];
const IPV4 = /^(0|[1-9]\d{0,2})(\.(0|[1-9]\d{0,2})){3}$/;

function ipMi(url: string) {
  const alan = /^[a-z][a-z0-9+.-]*:\/\/([^/?#]*)/i.exec(url)?.[1];
  if (!alan) return false;
  const host = alan.split("@").pop()!.replace(/:\d*$/, "");
  return IPV4.test(host) && host.split(".").every(n => Number(n) < 256);
}

export function ozellikCikar(url: string) {
  const kucuk = url.toLowerCase();
  const say = (c: string) => url.split(c).length - 1;
  return {
    uzunluk: url.length, nokta: say("."), tire: say("-"),
    kelime: KELIMELER.filter(k => kucuk.includes(k)).length,
    at: url.includes("@"), ip: ipMi(url)
  };
}

/** Adresi parçalara ayırır: düz metin, şüpheli kelime ya da işaret (nokta, tire, @) */
export function parcala(url: string) {
  return url.split(new RegExp(`(${KELIMELER.join("|")}|[-@.])`, "i"))
    .map((metin, i) => ({ metin, tur: i % 2 === 0 ? "duz" : metin.length > 1 ? "kelime" : "isaret" }))
    .filter(p => p.metin);
}
