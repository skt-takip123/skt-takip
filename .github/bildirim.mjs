// Her sabah ürün listesine bakar, SKT'si yaklaşanları telefonlara bildirir.
// Depo herkese açık: kayda (log) ürün adı, mağaza kodu ya da cihaz adresi YAZMA.
import webpush from 'web-push';
const PROJE = 'skttakip-8a09f';
const ANAHTAR = 'AIzaSyAKIDU_poGL76kR3fUtkg5bfU8zCchtydA'; // Firebase web anahtarı, gizli değil
const kod = (process.env.MAGAZA_KODU || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const elle = process.env.ELLE === '1';
if (!kod) { console.log('::warning::MAGAZA_KODU gizli bilgisi eklenmemiş, bildirim gönderilmedi.'); process.exit(0); }
if (kod.length !== 12) { console.log('::error::MAGAZA_KODU 12 karakter olmalı.'); process.exit(1); }

const kimlik = async (yol, govde) => {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${yol}?key=${ANAHTAR}`,
    { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(govde) });
  if (!r.ok) throw new Error(`Giriş hatası (${r.status})`);
  return r.json();
};
const { idToken } = await kimlik('signUp', { returnSecureToken: true });
const KOK = `https://firestore.googleapis.com/v1/projects/${PROJE}/databases/(default)/documents/magazalar/${kod}`;
const iste = async (yol, secenek = {}) => {
  const r = await fetch(KOK + yol, { ...secenek, headers: { authorization: `Bearer ${idToken}` } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Veritabanı hatası (${r.status})`);
  return r.json();
};
const listele = async (ad, alanlar) => {
  const hepsi = []; let sayfa = '';
  do {
    const q = new URLSearchParams({ pageSize: '300' });
    alanlar.forEach(a => q.append('mask.fieldPaths', a));
    if (sayfa) q.set('pageToken', sayfa);
    const j = await iste(`/${ad}?${q}`) || {};
    for (const d of j.documents || []) {
      const o = { id: d.name.split('/').pop() };
      for (const [k, v] of Object.entries(d.fields || {})) o[k] = v.stringValue ?? Number(v.integerValue ?? v.doubleValue ?? 0);
      hepsi.push(o);
    }
    sayfa = j.nextPageToken || '';
  } while (sayfa);
  return hepsi;
};

let hata = 0;
try {
  const v = (await iste('/katalog/_vapid'))?.fields;
  const cihazlar = (await listele('katalog', ['sub'])).filter(d => d.id.startsWith('_cihaz_') && d.sub);
  if (!v || !cihazlar.length) {
    console.log('::warning::Bildirimi açmış telefon yok (ya da mağaza kodu yanlış).');
  } else {
    const bugun = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
    const urunler = (await listele('urunler', ['ad', 'marka', 'skt', 'adet', 'hat']))
      .filter(u => /^\d{4}-\d\d-\d\d$/.test(u.skt || ''))
      .map(u => ({ ...u, n: Math.round((Date.parse(u.skt) - Date.parse(bugun)) / 864e5) }))
      .filter(u => u.n <= (u.hat > 0 ? u.hat : 1)) // ürüne özel gün, yoksa 1
      .sort((a, b) => a.n - b.n);
    const gecen = urunler.filter(u => u.n < 0).length, yakin = urunler.length - gecen;
    const baslik = (await iste('/katalog/_ayar'))?.fields?.baslik?.stringValue?.trim().slice(0, 60);
    let mesaj = null;
    if (urunler.length) {
      const ne = n => n < 0 ? `${-n} gün geçti` : n === 0 ? 'bugün son gün' : n === 1 ? 'yarın' : `${n} gün`;
      const kucuk = t => (t || '').toLocaleLowerCase('tr');
      const isim = u => kucuk(u.ad).includes(kucuk(u.marka)) ? u.ad : `${u.marka} ${u.ad}`;
      const satir = urunler.slice(0, 5).map(u => `${isim(u).slice(0, 60)} (${u.adet > 0 ? u.adet : 1} adet): ${ne(u.n)}`);
      if (urunler.length > 5) satir.push(`ve ${urunler.length - 5} ürün daha`);
      const ozet = [gecen && `${gecen} ürünün SKT'si geçti`, yakin && `${yakin} ürünün SKT'si yaklaşıyor`].filter(Boolean).join(', ');
      if (baslik) satir.unshift(ozet);
      mesaj = { title: baslik || ozet, body: satir.join('\n') };
    } else if (elle) mesaj = { title: baslik || 'SKT Takip', body: 'Bildirimler çalışıyor. Bugün haber verilecek ürün yok.' };
    if (!mesaj) console.log('Yaklaşan SKT yok, bildirim gerekmedi.');
    else {
      const vapidDetails = { subject: 'https://skt-takip123.github.io/skt-takip/', publicKey: v.pub.stringValue, privateKey: v.priv.stringValue };
      let tamam = 0;
      for (const c of cihazlar) {
        try { await webpush.sendNotification(JSON.parse(c.sub), JSON.stringify(mesaj), { vapidDetails, TTL: 12 * 3600, urgency: 'high' }); tamam++; }
        catch (e) {
          if (e.statusCode === 404 || e.statusCode === 410) await iste(`/katalog/${c.id}`, { method: 'DELETE' }); // uygulama silinmiş
          else { hata++; console.log(`::error::Bir telefona gönderilemedi (${e.statusCode || e.code || 'bilinmeyen'}).`); }
        }
      }
      console.log(`${tamam}/${cihazlar.length} telefona gönderildi.`);
    }
  }
} finally { await kimlik('delete', { idToken }).catch(() => {}); } // geçici misafir hesabını sil
process.exitCode = hata ? 1 : 0;
