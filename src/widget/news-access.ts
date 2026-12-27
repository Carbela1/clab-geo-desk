// Gate for the standalone live-news widget only. All other panels are unchanged.
export type NewsBrand = 'bella' | 'carbel';
export const NEWS_TRIAL_MS = 300_000;
const API = 'https://kkjaibfblkhrmzrwmhdj.supabase.co/functions/v1/market-news-access';
export function newsBrand(value: string | null): NewsBrand { return value === 'bella' ? 'bella' : 'carbel'; }
export const trialKey = (brand: NewsBrand) => 'market-news-v1:trial:'+brand;
const tokenKey = (brand: NewsBrand) => 'market-news-v1:token:'+brand;

// A missing deadline starts the preview once. Malformed/unavailable storage fails closed.
export function previewDeadline(storage: Pick<Storage,'getItem'|'setItem'>, brand: NewsBrand, now: number): number {
  try {
    const key = trialKey(brand), saved = storage.getItem(key);
    if (saved !== null) {
      const n = Number(saved);
      return Number.isSafeInteger(n) && n > 0 && n <= now+NEWS_TRIAL_MS ? n : 0;
    }
    const deadline = now+NEWS_TRIAL_MS;
    storage.setItem(key,String(deadline));
    return Number(storage.getItem(key)) === deadline ? deadline : 0;
  } catch { return 0; }
}
function storage(): Storage | undefined { try { return window.localStorage; } catch { return undefined; } }
function savedToken(brand: NewsBrand): string | undefined { try { return storage()?.getItem(tokenKey(brand)) ?? undefined; } catch { return undefined; } }
async function call(brand: NewsBrand, data: Record<string,unknown>, token?: string) {
  const res = await fetch(API,{method:'POST',cache:'no-store',credentials:'omit',
    signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json',...(token ? {Authorization:'Bearer '+token} : {})},
    body:JSON.stringify({brand,...data})});
  const result = await res.json();
  if (!res.ok) throw new Error(result.error || 'unavailable');
  return result;
}
export async function accessDeadline(brand: NewsBrand, temporaryToken?: string): Promise<{deadline:number; verified:boolean}> {
  const token = temporaryToken || savedToken(brand);
  if (token) {
    try {
      const r = await call(brand,{action:'status'},token);
      if (r.verified === true && Number.isFinite(r.expiresAt) && r.expiresAt > Date.now()) return {deadline:r.expiresAt,verified:true};
    } catch { /* expired/unavailable confirmation cannot grant access */ }
  }
  const s = storage();
  return {deadline:s ? previewDeadline(s,brand,Date.now()) : 0,verified:false};
}
export function watchAccess(brand: NewsBrand, access: {deadline:number;verified:boolean}, onLock: () => void): () => void {
  const initialWall = Date.now(), initialMono = performance.now();
  let stopped = false;
  let timer: number | undefined;
  const cleanup = () => {
    stopped = true;
    if (timer !== undefined) window.clearTimeout(timer);
    window.removeEventListener('focus',check);
    window.removeEventListener('storage',check);
    document.removeEventListener('visibilitychange',check);
    window.removeEventListener('pagehide',onHide);
    window.removeEventListener('pageshow',check);
  };
  function check() {
    if (stopped) return;
    if (timer !== undefined) window.clearTimeout(timer);
    const now = Math.max(Date.now(), initialWall+performance.now()-initialMono);
    let deadline = access.deadline;
    if (!access.verified) {
      try {
        const saved = storage()?.getItem(trialKey(brand));
        deadline = saved && Number.isFinite(Number(saved)) ? Math.min(deadline,Number(saved)) : 0;
      } catch { deadline=0; }
    }
    if (now >= deadline) { cleanup(); onLock(); return; }
    // A short periodic check handles wall-clock changes, focus and delayed background timers.
    timer = window.setTimeout(check,Math.min(1000,deadline-now));
  }
  function onHide(event: PageTransitionEvent) { if (!event.persisted) cleanup(); }
  window.addEventListener('focus',check);
  window.addEventListener('storage',check);
  document.addEventListener('visibilitychange',check);
  window.addEventListener('pagehide',onHide);
  window.addEventListener('pageshow',check);
  check();
  return cleanup;
}
export function mountNewsRegistration(root: HTMLElement, brand: NewsBrand, he: boolean, onVerified: (token: string) => void): void {
  const name = brand === 'bella' ? 'Bella Digital Lab' : 'Carbel Investments';
  const l = (en: string, heb: string) => he ? heb : en;
  const box = document.createElement('section');
  box.className='clab-news-gate';
  box.dir=he?'rtl':'ltr';
  const title=document.createElement('h1');
  title.textContent=l('Continue watching live news','המשיכו לצפות בחדשות בשידור חי');
  const intro=document.createElement('p');
  intro.textContent=l('Your free five-minute preview has ended. Verify your email to continue with '+name+'.','חמש דקות הצפייה החינמיות הסתיימו. אמתו את כתובת המייל כדי להמשיך לצפות ב־'+name+'.');
  const form=document.createElement('form');
  const emailLabel=document.createElement('label');
  emailLabel.textContent=l('Email address','כתובת אימייל');
  const email=document.createElement('input');
  email.type='email'; email.required=true; email.autocomplete='email'; email.maxLength=254;
  emailLabel.append(email);
  const codeLabel=document.createElement('label');
  codeLabel.textContent=l('Eight-digit verification code','קוד אימות בן שמונה ספרות');
  const code=document.createElement('input');
  code.type='text'; code.inputMode='numeric'; code.autocomplete='one-time-code'; code.pattern='[0-9]{8}'; code.maxLength=8;code.disabled=true;codeLabel.hidden=true;
  codeLabel.append(code);
  const submit=document.createElement('button');submit.type='submit';submit.textContent=l('Send verification code','שלחו קוד אימות');
  const resend=document.createElement('button');resend.type='button';resend.hidden=true;resend.textContent=l('Use another email / resend','החלפת מייל / שליחה מחדש');
  const status=document.createElement('p');status.setAttribute('role','status'); status.setAttribute('aria-live','polite');
  const privacy=document.createElement('p');privacy.className='clab-news-privacy';
  privacy.textContent=l('Email is used to verify your access to '+name+'. This does not subscribe you to promotional emails.','המייל משמש לאימות גישה ל־'+name+'. ההרשמה אינה הסכמה לקבלת דיוור פרסומי.');
  let challenge='';
  function reset() { challenge='';email.disabled=false;code.disabled=true;code.required=false;codeLabel.hidden=true;resend.hidden=true;code.value='';submit.textContent=l('Send verification code','שלחו קוד אימות');email.focus(); }
  resend.addEventListener('click',reset);
  form.append(emailLabel,codeLabel,submit,resend,status);
  form.addEventListener('submit',async e=>{
    e.preventDefault();submit.disabled=true;resend.disabled=true;status.textContent=l('Please wait…','נא להמתין…');
    try {
      if (!challenge) {
        const r=await call(brand,{action:'request',email:email.value});
        if (typeof r.challenge !== 'string') throw new Error('unavailable');
        challenge=r.challenge;email.disabled=true;codeLabel.hidden=false;code.disabled=false;code.required=true;resend.hidden=false;
        submit.textContent=l('Verify and continue','אמתו והמשיכו');status.textContent=l('Check your email for the code.','בדקו את תיבת המייל לקבלת הקוד.');code.focus();
      } else {
        const r=await call(brand,{action:'verify',challenge,code:code.value.trim()});
        if (r.verified !== true || typeof r.token !== 'string' || !/^[0-9a-f]{64}$/.test(r.token)) throw new Error('code');
        try { storage()?.setItem(tokenKey(brand),r.token); } catch { /* in-memory access still works */ }
        onVerified(r.token);
      }
    } catch(err) {
      const message=err instanceof Error ? err.message : '';
      status.textContent=message==='code'?l('Code incorrect or expired. Request a new code if needed.','הקוד שגוי או שפג תוקפו. אפשר לבקש קוד חדש.'):
        message==='rate_limit'?l('Please wait before requesting another code.','נא להמתין לפני בקשת קוד נוסף.'):
        l('Verification is temporarily unavailable. Please try again.','האימות אינו זמין כרגע. נסו שוב.');
    } finally {submit.disabled=false;resend.disabled=false;}
  });
  box.append(title,intro,form,privacy);root.replaceChildren(box);
  document.body.dataset.widgetReady='locked';
}
