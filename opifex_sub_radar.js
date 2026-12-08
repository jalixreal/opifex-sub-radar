#!/usr/bin/env node
async function main() {
  console.log("\x1b[95m  OPİFEX SUB RADAR — Pasif Alt Domain Keşfi (crt.sh)\x1b[0m\n");
  const domain = (process.argv[2] || "").trim().toLowerCase();
  if (!domain || domain === "--help") {
    console.log("  Kullanım: node opifex_sub_radar.js ornek.com");
    return;
  }
  const res = await fetch(`https://crt.sh/?q=%25.${encodeURIComponent(domain)}&output=json`);
  if (!res.ok) throw new Error(`crt.sh hatası: ${res.status}`);
  const rows = await res.json();
  const set = new Set();
  for (const r of rows) {
    for (const name of String(r.name_value || "").split("\n")) {
      const clean = name.trim().replace(/^\*\./, "").toLowerCase();
      if (clean.endsWith(domain)) set.add(clean);
    }
  }
  const list = [...set].sort();
  console.log(`\x1b[92m  [✓] ${list.length} benzersiz alt domain bulundu:\x1b[0m\n`);
  list.forEach((s) => console.log("    - " + s));
}
main().catch((e) => { console.error("\x1b[91m  [!] Hata:\x1b[0m", e.message); process.exit(1); });
