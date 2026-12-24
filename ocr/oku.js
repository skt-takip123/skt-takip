// Ambalajdaki SKT'yi okur. Model: PaddleOCR PP-OCRv4 (Apache-2.0), yalnızca rakam ve temel harfler
// bırakılarak küçültüldü. Çalıştırıcı: onnxruntime-web 1.31.1 (MIT). Görüntü telefondan çıkmaz.
(()=>{
const HARF=["", "2", "0", "8", "-", "7", ":", "1", "3", "H", ".", "/", "5", "4", "6", "s", "u", "9", "S", "Y", "F", "D", "A", "P", "T", "r", "q", "J", "l", "x", "z", "e", "t", "b", "L", "w", "i", "h", "I", "B", "N", "M", "Z", "C", "o", "E", "f", "U", "a", "p", "y", "n", "g", "Q", "O", "k", "c", "v", "W", "R", "G", "d", "K", "X", "m", "V", "j", " "]; // modelin çıktı sırası, 0 = boşluk (blank)
const YER=new URL('.',document.currentScript.src).href,RAKAM=[...'0123456789'].map(r=>HARF.indexOf(r));
let hazir=null;
const hazirla=()=>hazir||(hazir=(async()=>{
  if(!window.ort)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=YER+'ort.wasm.min.js';s.onload=ok;s.onerror=()=>{s.remove();no(new Error('indirilemedi'))};document.head.append(s)});
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=YER;
  const r=await fetch(YER+'tarih.onnx');if(!r.ok)throw new Error('indirilemedi');
  return ort.InferenceSession.create(new Uint8Array(await r.arrayBuffer()),{executionProviders:['wasm']});
})().catch(e=>{hazir=null;throw e}));
const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});
// kaynak: canvas ya da video; sx,sy,sw,sh: okunacak şerit
async function oku(kaynak,sx,sy,sw,sh){
  const s=await hazirla(),h=48,w=Math.max(48,Math.min(960,Math.round(sw*h/sh)));
  c.width=w;c.height=h;x.imageSmoothingQuality='high';x.drawImage(kaynak,sx,sy,sw,sh,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data,n=w*h,t=new Float32Array(3*n);
  for(let i=0;i<n;i++){t[i]=d[i*4+2]/127.5-1;t[n+i]=d[i*4+1]/127.5-1;t[2*n+i]=d[i*4]/127.5-1} // BGR
  const o=(await s.run({[s.inputNames[0]]:new ort.Tensor('float32',t,[1,3,h,w])}))[s.outputNames[0]];
  return coz(o.data,o.dims[1],o.dims[2]);
}
function coz(p,T,C){
  // art arda gelen aynı harfler tek harftir (CTC); her harfin olasılık satırı saklanır
  let metin='',satir=[],son=0;
  for(let i=0;i<T;i++){
    let b=0;for(let k=1;k<C;k++)if(p[i*C+k]>p[i*C+b])b=k;
    if(b&&b!==son){metin+=HARF[b];satir.push(i)}
    else if(b&&p[i*C+b]>p[satir[satir.length-1]*C+b])satir[satir.length-1]=i;
    son=b;
  }
  const rk=metin.replace(/[OoQD]/g,'0').replace(/[Il]/g,'1');
  const re=/(?<!\d)(\d{2})( ?[.\/\-: ] ?)(\d{2})( ?[.\/\-: ] ?)(20\d{2}|\d{2})(?!\d)/g;
  let en=null;
  for(let m;(m=re.exec(rk));re.lastIndex=m.index+1){
    const a=m.index,b=a+2+m[2].length,y=b+2+m[4].length+(m[5].length===4?2:0);
    // takvimde olmayan okumalar yerine en olası geçerli tarih (ör. "85.01" -> "05.01")
    const ol=j=>{const v=RAKAM.map(k=>p[satir[j]*C+k]),t=v.reduce((q,z)=>q+z,0)||1;return v.map(z=>z/t)};
    const iki=j=>{const u=ol(j),v=ol(j+1),r=[];for(let k=0;k<100;k++)r.push(u[k/10|0]*v[k%10]);return r};
    const G=iki(a),A=iki(b),Y=iki(y),bu=new Date().getFullYear()%100;
    for(let yy=bu-1;yy<=bu+5;yy++)for(let mm=1;mm<=12;mm++)for(let dd=1;dd<=new Date(2000+yy,mm,0).getDate();dd++){
      const q=G[dd]*A[mm]*Y[yy];
      if(q>(en?en.p:.02))en={p:q,skt:`${2000+yy}-${String(mm).padStart(2,'0')}-${String(dd).padStart(2,'0')}`};
    }
  }
  return {metin,skt:en?.skt||'',p:en?.p||0};
}
window.TarihOku={hazirla,oku};
})();
