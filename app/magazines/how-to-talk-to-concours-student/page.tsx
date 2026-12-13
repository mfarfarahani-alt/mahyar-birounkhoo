import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowLeft, BookOpen, CheckCircle2, Clock3, GraduationCap, HeartHandshake } from "lucide-react";

const title = "چگونه با فرزند کنکوری خود صحبت کنیم؟ ۱۵ جمله‌ای که والدین بهتر است به کار ببرند";
const description = "چگونه با فرزند کنکوری خود صحبت کنیم؟ با ۱۵ جمله کاربردی و نکات مهم ارتباطی، از افزایش استرس فرزندتان جلوگیری کنید و در دوران کنکور حامی بهتری برای او باشید.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["نحوه صحبت با فرزند کنکوری", "رفتار والدین با دانش‌آموز کنکوری", "حمایت عاطفی از داوطلب کنکور", "کاهش استرس کنکور در خانواده", "جملات انگیزشی برای دانش‌آموز کنکوری", "ارتباط والدین و فرزند در دوران کنکور"],
  alternates: { canonical: "/magazines/how-to-talk-to-concours-student" },
  openGraph: {
    title,
    description,
    url: "/magazines/how-to-talk-to-concours-student",
    type: "article",
    images: [{ url: "/images/how-to-talk-to-concours-student.svg", width: 1200, height: 675, alt: "گفت‌وگوی حمایتگرانه والدین با فرزند کنکوری" }],
  },
};

const phrases = [
  ["من به تلاشت افتخار می‌کنم، نه فقط به نتیجه‌ات.", "این جمله به دانش‌آموز یادآوری می‌کند که تلاش و پشتکار او برای خانواده ارزشمند است و ارزشمندی‌اش فقط به رتبه و درصد آزمون وابسته نیست."],
  ["اگر خسته‌ای، می‌توانیم درباره برنامه‌ات دوباره فکر کنیم.", "خستگی، فشار زیاد یا برنامه‌ریزی نامناسب می‌تواند مطالعه مؤثر را دشوار کند. به جای سرزنش، برای رسیدن به برنامه‌ای واقع‌بینانه‌تر همراهش باشید."],
  ["لازم نیست همیشه عالی باشی؛ مهم این است که ادامه بدهی.", "عملکرد هیچ‌کس در تمام روزها یکسان نیست. یک روز ناموفق به معنای شکست کل مسیر نیست."],
  ["دوست داری درباره نگرانی‌ات صحبت کنی؟", "پیش از نصیحت یا ارائه راه‌حل، فرصت بدهید فرزندتان احساسات و نگرانی‌هایش را بدون قضاوت بیان کند."],
  ["نتیجه یک آزمون، آینده تو را تعیین نمی‌کند.", "آزمون آزمایشی تصویری از وضعیت فعلی ارائه می‌دهد و برای شناسایی نقاط ضعف مفید است؛ اما پیش‌بینی قطعی آینده نیست."],
  ["بیا با هم ببینیم چه چیزی را می‌توانیم بهتر کنیم.", "این جمله به جای سرزنش، نگاه مسئله‌محور ایجاد می‌کند. درباره علت اشتباه‌ها، روش مطالعه و راهکارهای بهبود گفت‌وگو کنید."],
  ["من به توانایی تو اعتماد دارم.", "اعتماد خانواده می‌تواند احساس امنیت و خودباوری را تقویت کند؛ به‌ویژه وقتی با فرصت تصمیم‌گیری و مسئولیت‌پذیری همراه باشد."],
  ["استراحت کردن هم بخشی از یک برنامه موفق است.", "خواب کافی، استراحت و فعالیت‌های آرامش‌بخش در یادگیری مؤثر اهمیت دارند و نباید بی‌اهمیت شمرده شوند."],
  ["قرار نیست خودت را با دیگران مقایسه کنی.", "شرایط، توانایی‌ها و مسیر یادگیری افراد متفاوت است. بهتر است پیشرفت فرزندتان را با عملکرد گذشته خودش بسنجید."],
  ["اگر اشتباهی کردی، می‌توانیم از آن یاد بگیریم.", "اشتباه بخشی طبیعی از یادگیری است. مهم این است که دانش‌آموز بتواند آن را بررسی کند و برای تکرار نشدنش راهکار پیدا کند."],
  ["دوست داری چه کمکی از دست من برمی‌آید؟", "به جای تصمیم‌گیری یک‌طرفه، نیاز واقعی فرزندتان را بپرسید؛ شاید به محیط آرام‌تر، کمک در کارهای خانه یا فقط شنیده شدن نیاز داشته باشد."],
  ["ارزش تو به رتبه و رشته قبولی‌ات وابسته نیست.", "موفقیت تحصیلی مهم است، اما تمام هویت و ارزش یک انسان را تعریف نمی‌کند. محبت و احترام خانواده نباید به نتیجه کنکور مشروط باشد."],
  ["می‌توانیم درباره انتخاب‌های مختلف آینده هم صحبت کنیم.", "یادآوری مسیرهای تحصیلی و شغلی گوناگون کمک می‌کند دانش‌آموز کنکور را تنها راه موفقیت تصور نکند و واقع‌بینانه‌تر به آینده نگاه کند."],
  ["من به تلاش تو توجه دارم، حتی اگر همیشه درباره‌اش صحبت نکنم.", "همه تلاش‌ها در ساعت مطالعه یا نتیجه آزمون دیده نمی‌شوند. به نظم بیشتر، پیشرفت‌های کوچک و مسئولیت‌پذیری نیز توجه کنید."],
  ["در هر شرایطی می‌توانی روی حمایت من حساب کنی.", "دانش‌آموز باید بداند خانواده در کنار اوست، نه اینکه فقط نتیجه نهایی را ارزیابی می‌کند."]
];

const swaps = [
  ["چرا به اندازه کافی درس نمی‌خوانی؟", "آیا برنامه مطالعه‌ات نیاز به تغییر دارد؟"],
  ["ببین دوستت چقدر بهتر از توست!", "بیا پیشرفت خودت را بررسی کنیم."],
  ["با این وضعیت قبول نمی‌شوی!", "هنوز فرصت داری نقاط ضعفت را بهتر کنی."],
  ["تمام آینده‌ات به کنکور بستگی دارد.", "کنکور مهم است، اما تنها مسیر موفقیت نیست."],
  ["باز هم نتیجه خوبی نگرفتی؟", "از این آزمون چه چیزی یاد گرفتی؟"],
  ["من به خاطر تو این‌همه زحمت می‌کشم!", "دوست دارم در این مسیر از تو حمایت کنم."]
];

const tips = [
  "زمان مناسبی برای صحبت انتخاب کنید؛ وقتی دانش‌آموز خسته، عصبانی یا درگیر مطالعه است، ممکن است آمادگی گفت‌وگو نداشته باشد.",
  "بیشتر گوش کنید و کمتر قضاوت کنید. اجازه دهید فرزندتان حرف‌هایش را کامل بیان کند.",
  "درباره کنکور بیش از اندازه سؤال نپرسید؛ پرسش‌های مداوم ممکن است احساس کنترل شدن ایجاد کند.",
  "محبت خود را به نتیجه مشروط نکنید و این موضوع را هم در حرف و هم در رفتار نشان دهید.",
  "به استقلال او احترام بگذارید و فرصت دهید مسئولیت برنامه‌ریزی و پیگیری درس‌ها را به‌تدریج بر عهده بگیرد."
];

const toc = [["why","چرا نحوه صحبت کردن اهمیت دارد؟"],["phrases","۱۵ جمله کاربردی برای والدین"],["alternatives","به جای این جمله‌ها چه بگوییم؟"],["tips","نکات مهم هنگام گفت‌وگو"],["silence","اگر فرزندمان تمایلی به صحبت نداشت"],["counselor","نقش مشاور تحصیلی"],["summary","جمع‌بندی"]];

export default function HowToTalkToConcoursStudentArticle() {
 return <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
  <header className="relative overflow-hidden bg-[#101d35] text-white">
   <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"/>
   <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl"/>
   <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
    <Link href="/magazines" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white"><ArrowRight size={17}/> بازگشت به مجلات</Link>
    <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300"><span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">خانواده و کنکور</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۹ دقیقه مطالعه</span></div>
    <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">{title}</h1>
    <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">۱۵ جمله حمایتگرانه برای گفت‌وگویی آرام‌تر، کاهش فشار روانی و تقویت ارتباط والدین با دانش‌آموز کنکوری.</p>
    <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">مجله آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">راهنمای خانواده و موفقیت تحصیلی</p></div></div>
   </div>
  </header>
  <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
   <article className="min-w-0">
    <figure className="mb-7 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"><img src="/images/how-to-talk-to-concours-student.svg" alt="گفت‌وگوی حمایتگرانه والدین با فرزند کنکوری" width="1200" height="675" fetchPriority="high" className="block h-auto w-full object-cover"/><figcaption className="px-5 py-3 text-xs leading-6 text-slate-500">گفت‌وگوی همدلانه به دانش‌آموز کمک می‌کند در مسیر کنکور احساس حمایت و امنیت بیشتری داشته باشد.</figcaption></figure>
    <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
     <h2 className="text-2xl font-black text-[#14233e]">مقدمه</h2>
     <p className="mt-4 text-sm leading-9 text-slate-700">دوران کنکور یکی از دوره‌های مهم و پراسترس زندگی بسیاری از دانش‌آموزان است. در این دوران، دانش‌آموز با فشار درس خواندن و آزمون‌های آزمایشی روبه‌رو است. او در کنار رقابت و نگرانی درباره آینده، به حمایت عاطفی خانواده نیاز دارد.</p>
     <p className="mt-3 text-sm leading-9 text-slate-600">گاهی والدین با نیت خیر و برای تشویق فرزندشان صحبت می‌کنند؛ اما بعضی جمله‌ها ممکن است ناخواسته باعث افزایش اضطراب، احساس ناکافی بودن یا کاهش انگیزه دانش‌آموز شوند. نحوه صحبت کردن والدین می‌تواند بر احساس امنیت، آرامش و انگیزه فرزندشان تأثیر بگذارد.</p>
    </section>
    <section id="why" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
     <h2 className="text-2xl font-black text-[#14233e]">چرا نحوه صحبت کردن با دانش‌آموز کنکوری اهمیت دارد؟</h2>
     <p className="mt-4 text-sm leading-9 text-slate-600">دانش‌آموز کنکوری ممکن است از نتیجه نگرفتن بترسد یا نگران آینده تحصیلی و شغلی خود باشد. مقایسه شدن با دوستان نیز او را تحت فشار می‌گذارد. مطالعه طولانی، ناامیدی پس از آزمون و انتظارات خانواده هم می‌توانند خسته‌کننده باشند.</p>
     <p className="mt-3 text-sm leading-9 text-slate-600">در چنین شرایطی، گفت‌وگوی آرام و حمایتگرانه اهمیت دارد. این گفت‌وگو به دانش‌آموز یادآوری می‌کند که تنها نیست. برای ارزشمند بودن، لازم نیست همیشه بهترین نتیجه را بگیرد.</p>
    </section>
    <section id="phrases" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
     <div className="flex items-center gap-3"><HeartHandshake className="text-amber-600" size={25}/><h2 className="text-2xl font-black text-[#14233e]">۱۵ جمله‌ای که والدین بهتر است به فرزند کنکوری خود بگویند</h2></div>
     <div className="mt-6 space-y-4">{phrases.map(([phrase,explain],i)=><div key={phrase} className="rounded-2xl border border-slate-100 p-4 sm:p-5"><div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14233e] text-sm font-black text-amber-300">{i+1}</span><div><h3 className="text-base font-black leading-8 text-[#14233e]">«{phrase}»</h3><p className="mt-2 text-sm leading-8 text-slate-600">{explain}</p></div></div></div>)}</div>
    </section>
    <section id="alternatives" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
     <h2 className="text-2xl font-black text-[#14233e]">به جای این جمله‌ها، چه بگوییم؟</h2>
     <p className="mt-4 text-sm leading-8 text-slate-600">بعضی عبارت‌های رایج ممکن است ناخواسته فشار روانی دانش‌آموز را بیشتر کنند. می‌توان آن‌ها را با جمله‌های سازنده‌تر جایگزین کرد:</p>
     <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[520px] border-separate border-spacing-0 text-right text-sm"><thead><tr className="bg-[#14233e] text-white"><th className="rounded-tr-xl p-3">به جای این جمله</th><th className="rounded-tl-xl p-3">بهتر است بگوییم</th></tr></thead><tbody>{swaps.map(([bad,good],i)=><tr key={bad} className={i%2===0?"bg-slate-50":"bg-white"}><td className="border-b border-slate-100 p-3 leading-7 text-slate-600">{bad}</td><td className="border-b border-slate-100 p-3 leading-7 font-bold text-emerald-800">{good}</td></tr>)}</tbody></table></div>
    </section>
    <section id="tips" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
     <h2 className="text-2xl font-black text-[#14233e]">والدین هنگام صحبت با فرزند کنکوری به چه نکاتی توجه کنند؟</h2>
     <p className="mt-4 text-sm leading-8 text-slate-600">استفاده از جمله‌های مناسب مهم است، اما شیوه گفت‌وگو نیز اهمیت زیادی دارد:</p>
     <ol className="mt-4 space-y-4">{tips.map((tip,i)=><li key={tip} className="flex gap-3 text-sm leading-8 text-slate-700"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 font-black text-amber-800">{i+1}</span>{tip}</li>)}</ol>
    </section>
    <section id="silence" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
     <h2 className="text-2xl font-black text-[#14233e]">اگر فرزندمان تمایلی به صحبت کردن نداشت، چه کنیم؟</h2>
     <p className="mt-4 text-sm leading-9 text-slate-600">همه دانش‌آموزان در شرایط پراسترس به یک شکل واکنش نشان نمی‌دهند. بعضی افراد تمایل دارند درباره نگرانی‌های خود صحبت کنند و بعضی دیگر ترجیح می‌دهند مدتی تنها باشند.</p>
     <ul className="mt-4 space-y-3">{["او را مجبور به صحبت کردن نکنید.","از جملاتی مانند «چرا با من حرف نمی‌زنی؟» استفاده نکنید.","به او اطمینان دهید هر زمان آمادگی داشت، می‌تواند با شما صحبت کند.","حمایت خود را با رفتارهای روزمره نشان دهید.","اگر نگرانی، اضطراب یا افت عملکرد او شدید و مداوم است، از مشاور یا متخصص سلامت روان کمک بگیرید."].map(x=><li key={x} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600"/>{x}</li>)}</ul>
    </section>
    <section id="counselor" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
     <h2 className="text-2xl font-black text-[#14233e]">نقش مشاور تحصیلی در بهبود ارتباط خانواده و دانش‌آموز</h2>
     <p className="mt-4 text-sm leading-9 text-slate-600">گاهی والدین و دانش‌آموز درباره برنامه درسی، میزان مطالعه، انتخاب رشته یا انتظارات تحصیلی اختلاف نظر دارند. مشاور تحصیلی می‌تواند با بررسی شرایط دانش‌آموز، تعیین اهداف واقع‌بینانه و تنظیم برنامه مناسب، به کاهش تنش‌های خانوادگی کمک کند.</p>
     <p className="mt-3 text-sm leading-9 text-slate-600">گفت‌وگو با مشاور به والدین کمک می‌کند نیازهای واقعی فرزندشان را بهتر بشناسند. آن‌ها می‌توانند به جای کنترل و فشار بیش از اندازه، حمایت مؤثرتری ارائه دهند.</p>
    </section>
    <section id="summary" className="mt-7 scroll-mt-24 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9">
     <h2 className="text-2xl font-black text-amber-300">جمع‌بندی</h2>
     <p className="mt-4 text-sm leading-9 text-slate-200">دوران کنکور فقط دوره‌ای برای مطالعه و شرکت در آزمون نیست؛ فرصتی برای تقویت مسئولیت‌پذیری، اعتمادبه‌نفس و مهارت مدیریت چالش‌ها نیز هست. والدین در ایجاد فضای آرام و حمایتگرانه نقش مهمی دارند. گاهی یک جمله ساده اثر زیادی دارد. مثلاً بگویید: «من به تلاشت افتخار می‌کنم» یا «اگر به کمک نیاز داشتی، من هستم». این جملات از ساعت‌ها نصیحت مؤثرترند.</p>
     <p className="mt-3 text-sm font-bold leading-9 text-white">فرزند شما پیش از هر چیز عضو خانواده است. او به محبت، احترام، درک شدن و حمایت نیاز دارد.</p>
    </section>
    <p className="mt-6 rounded-2xl border border-amber-100 bg-amber-50/70 p-5 text-xs leading-7 text-slate-600">این مقاله محتوایی آموزشی و عمومی است و جایگزین مشاوره تخصصی خانواده یا خدمات سلامت روان نیست.</p>
   </article>
   <aside className="h-fit lg:sticky lg:top-28"><div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست مقاله</h2></div><nav className="mt-4 space-y-1 text-sm">{toc.map(([id,label])=><a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div><div className="mt-4 rounded-3xl bg-[#14233e] p-5 text-white"><p className="text-xs font-bold text-amber-300">یادآوری مهم</p><p className="mt-2 text-sm leading-8 text-slate-200">هدف گفت‌وگو، حل فوری همه مشکلات نیست؛ گاهی شنیدن بدون قضاوت، مهم‌ترین حمایت است.</p></div></aside>
  </div>
 </main>;
}
