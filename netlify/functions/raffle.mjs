import { getStore } from "@netlify/blobs";
const KEY = "state", TOTAL = 2500, HOLD = 15 * 60 * 1000, CLAIM = 48 * 3600 * 1000;
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const clean = (st, now) => { for (const [n, i] of Object.entries(st.n)) if (i.s === "r" && i.e < now) delete st.n[n]; };
const pub = (st) => { const r = [], p = []; for (const [n, i] of Object.entries(st.n)) (i.s === "p" ? p : r).push(+n); return { r, p }; };
async function notify(text) {
  const t = process.env.TELEGRAM_BOT_TOKEN, c = process.env.TELEGRAM_CHAT_ID;
  if (!t || !c) return;
  try { await fetch(`https://api.telegram.org/bot${t}/sendMessage`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: c, text }) }); } catch {}
}
// Leitura forte + escrita condicional (só grava se ninguém alterou nesse meio tempo) com nova tentativa.
async function mutate(store, fn) {
  for (let k = 0; k < 10; k++) {
    const cur = await store.getWithMetadata(KEY, { type: "json", consistency: "strong" });
    const st = cur?.data || { n: {} };
    const out = fn(st);
    if (out.noWrite) return out;
    const w = await store.setJSON(KEY, st, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
    if (w.modified) return out;
    await new Promise((r) => setTimeout(r, 40 + Math.random() * 160));
  }
  return { error: "busy" };
}
export default async (req) => {
  const store = getStore({ name: "rifa-natal", consistency: "strong" });
  if (req.method === "GET") {
    const st = (await store.get(KEY, { type: "json", consistency: "strong" })) || { n: {} };
    clean(st, Date.now());
    return json(pub(st));
  }
  if (req.method !== "POST") return json({ error: "método inválido" }, 405);
  let b; try { b = await req.json(); } catch { return json({ error: "json inválido" }, 400); }
  const nums = [...new Set((Array.isArray(b.nums) ? b.nums : []).map(Number))].filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL);
  const oid = String(b.orderId || "").slice(0, 40), now = Date.now();
  const fmt = (a) => a.sort((x, y) => x - y).map((n) => String(n).padStart(4, "0")).join(", ");

  if (b.action === "reserve") {
    if (!oid || !nums.length || nums.length > 200) return json({ error: "pedido inválido" }, 400);
    const name = String(b.name || "").slice(0, 80), phone = String(b.phone || "").slice(0, 30);
    const out = await mutate(store, (st) => {
      clean(st, now);
      const c = nums.filter((n) => st.n[n]);
      if (c.length) return { noWrite: true, error: "conflict", conflicts: c, ...pub(st) };
      for (const n of nums) st.n[n] = { s: "r", o: oid, name, phone, e: now + HOLD };
      return { ok: true, ...pub(st) };
    });
    if (out.ok) await notify(`🎄 NOVO PEDIDO (Pix gerado)\nNome: ${name}\nTelefone: ${phone}\nNúmeros: ${fmt(nums)}\nTotal: R$ ${(nums.length * 10).toFixed(2).replace(".", ",")}`);
    return json(out, out.error === "conflict" ? 409 : out.error ? 503 : 200);
  }
  if (b.action === "extend" || b.action === "cancel") {
    let info = null;
    const out = await mutate(store, (st) => {
      clean(st, now);
      const ns = []; let name = "", phone = "";
      for (const [n, i] of Object.entries(st.n)) if (i.o === oid && i.s === "r") {
        ns.push(+n); name = i.name; phone = i.phone;
        if (b.action === "cancel") delete st.n[n]; else i.e = now + CLAIM;
      }
      info = { ns, name, phone };
      return { ok: true, ...pub(st) };
    });
    if (out.ok && b.action === "extend") {
      const had = info.ns.length > 0, ns = had ? info.ns : nums;
      const name = had ? info.name : String(b.name || "").slice(0, 80), phone = had ? info.phone : String(b.phone || "").slice(0, 30);
      if (ns.length) await notify(`✅ "JÁ PAGUEI" — confira o Pix no app do banco\nNome: ${name}\nTelefone: ${phone}\nNúmeros: ${fmt(ns)}\nTotal: R$ ${(ns.length * 10).toFixed(2).replace(".", ",")}${had ? "" : "\n⚠️ A reserva já tinha expirado: confira se os números ainda estão livres."}`);
    }
    return json(out, out.error ? 503 : 200);
  }
  if (b.action === "admin_set") {
    const pw = process.env.ADMIN_PASSWORD;
    if (!pw) return json({ error: "Defina ADMIN_PASSWORD no Netlify." }, 403);
    if (req.headers.get("x-admin-password") !== pw) return json({ error: "Senha incorreta." }, 401);
    const out = await mutate(store, (st) => {
      for (const n of nums) { if (b.status === "free") delete st.n[n]; else st.n[n] = { ...(st.n[n] || {}), s: "p" }; if (st.n[n]) delete st.n[n].e; }
      return { ok: true, ...pub(st) };
    });
    return json(out, out.error ? 503 : 200);
  }
  return json({ error: "ação inválida" }, 400);
};
