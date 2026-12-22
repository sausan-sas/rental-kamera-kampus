export async function ambilJSON(url) {
  const respons = await fetch(url, { cache: "no-store" });
  if (!respons.ok) throw new Error(`HTTP ${respons.status}`);
  return respons.json();
}
