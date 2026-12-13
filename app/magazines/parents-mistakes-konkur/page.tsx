import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock3, GraduationCap, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "۱۰ اشتباه والدین در دوران کنکور که به دانش‌آموز فشار وارد می‌کند",
  description: "با ۱۰ اشتباه رایج والدین در دوران کنکور آشنا شوید. یاد بگیرید چگونه بدون ایجاد فشار روانی، از فرزند کنکوری خود حمایت کنید و انگیزه او را افزایش دهید.",
  keywords: ["اشتباهات والدین در دوران کنکور", "رفتار با فرزند کنکوری", "فشار روانی والدین به دانش‌آموز", "حمایت از فرزند کنکوری", "کاهش استرس کنکور", "نقش خانواده در موفقیت کنکور", "انگیزه دادن به دانش‌آموز"],
  alternates: { canonical: "/magazines/parents-mistakes-konkur" },
  openGraph: {
    title: "۱۰ اشتباه والدین در دوران کنکور که به دانش‌آموز فشار وارد می‌کند",
    description: "چطور بدون فشار آوردن، حامی فرزند کنکوری خود باشیم؟ ۱۰ رفتار رایج و جایگزین‌های سازنده آن‌ها.",
    url: "/magazines/parents-mistakes-konkur",
    type: "article",
    images: [{ url: "/images/parents-mistakes-konkur.png", width: 1536, height: 1024, alt: "حمایت والدین از دانش‌آموز کنکوری و کاهش فشار روانی" }],
  },
};

const mistakes = [
  ["مقایسه کردن فرزند با دیگران", "جملاتی مانند «فرزند فلانی روزی ۱۲ ساعت درس می‌خواند» یا «چرا تو مثل دوستت نتیجه نمی‌گیری؟» ممکن است احساس ناکافی بودن را تقویت کند. هر دانش‌آموز شرایط، توانایی‌ها و سرعت یادگیری متفاوتی دارد.", "به جای مقایسه با دیگران، پیشرفت فرزندتان را نسبت به گذشته خودش بررسی کنید."],
  ["پرسیدن مداوم درباره ساعت مطالعه", "پرسش‌های پی‌درپی درباره ساعت مطالعه، تعداد تست‌ها و عقب‌ماندگی از برنامه ممکن است این احساس را ایجاد کند که دانش‌آموز دائماً تحت کنترل است.", "با فرزندتان درباره شیوه پیگیری برنامه توافق کنید، زمان مشخصی برای گفت‌وگو در نظر بگیرید و به او فرصت مسئولیت‌پذیری بدهید."],
  ["ایجاد ترس بیش از حد درباره آینده", "جملاتی مانند «اگر امسال قبول نشوی، آینده‌ات چه می‌شود؟» کنکور را به موضوعی تهدیدکننده تبدیل می‌کنند و می‌توانند نگرانی را افزایش دهند.", "یادآوری کنید کنکور مرحله‌ای مهم اما نه تنها مسیر موفقیت است؛ درباره هدف‌ها و راه‌های رسیدن به آن‌ها واقع‌بینانه گفت‌وگو کنید."],
  ["نادیده گرفتن خستگی و نیاز به استراحت", "این تصور که هرچه دانش‌آموز بیشتر درس بخواند موفق‌تر است، ممکن است خواب، استراحت و فعالیت‌های مورد علاقه او را کم‌اهمیت جلوه دهد.", "در برنامه روزانه، خواب منظم، استراحت، تغذیه مناسب و فعالیت‌های شخصی را نیز جدی بگیرید."],
  ["سرزنش کردن پس از نتایج نامطلوب آزمون", "جملاتی مانند «چرا این‌قدر کم درس خواندی؟» معمولاً به حل مسئله کمک نمی‌کنند و ممکن است دانش‌آموز را از بیان مشکلاتش بازدارند.", "ابتدا به احساسات او توجه کنید؛ سپس در فضایی آرام نتیجه آزمون را بررسی و علت‌ها و راهکارهای بهبود را پیدا کنید."],
  ["تحمیل رشته و دانشگاه مورد علاقه والدین", "علاقه شخصی والدین یا نگرانی درباره آینده شغلی نباید جای علاقه، استعداد، توانایی و شرایط دانش‌آموز را در انتخاب مسیر تحصیلی بگیرد.", "درباره رشته‌ها و مسیرهای مختلف گفت‌وگو کنید، به دیدگاه فرزندتان احترام بگذارید و در صورت نیاز از مشاور کمک بگیرید."],
  ["تبدیل تمام گفت‌وگوهای خانوادگی به موضوع کنکور", "اگر همه صحبت‌ها درباره درس، آزمون و رتبه باشد، دانش‌آموز ممکن است احساس کند تمام هویت او به عملکرد تحصیلی وابسته است.", "درباره علایق، دوستان، اتفاقات روزانه و موضوعات غیرتحصیلی نیز با او صحبت کنید."],
  ["کنترل بیش از حد برنامه مطالعاتی", "تعیین تمام جزئیات از ساعت بیداری تا تعداد تست‌ها می‌تواند فرصت تصمیم‌گیری و مسئولیت‌پذیری را از دانش‌آموز بگیرد.", "به جای مدیریت جزئیات، در تعیین اهداف و چارچوب کلی همراهش باشید و اجازه دهید اجرای برنامه را تا حد امکان خودش مدیریت کند."],
  ["بی‌توجهی به احساسات و نگرانی‌های فرزند", "پاسخ‌هایی مانند «این که چیزی نیست» یا «همه کنکور داده‌اند» ممکن است باعث شود دانش‌آموز احساس کند درک نمی‌شود.", "با دقت گوش دهید و احساساتش را کوچک نشمارید. می‌توانید بگویید: «می‌دانم این روزها فشار زیادی را تجربه می‌کنی»، «دوست دارم بدانم چه چیزی بیشتر نگرانت کرده است» و «اگر کمکی از دست ما برمی‌آید، با هم صحبت کنیم»."],
  ["مشروط کردن محبت و توجه به نتیجه کنکور", "اگر دانش‌آموز احساس کند محبت و رضایت والدین به رتبه وابسته است، ممکن است ارزشمندی خود را فقط با موفقیت تحصیلی بسنجد.", "نشان دهید محبت و حمایت شما وابسته به نتیجه آزمون نیست. ارزش فرزندتان به رتبه کنکور محدود نمی‌شود."],
];

const support = [
  "به جای دستور دادن، گفت‌وگو کنید.",
  "به جای مقایسه، پیشرفت‌های کوچک فرزندتان را ببینید.",
  "به جای تمرکز صرف بر نتیجه، تلاش و استمرار او را تشویق کنید.",
  "به جای کنترل دائمی، به مسئولیت‌پذیری او فرصت رشد بدهید.",
  "به جای سرزنش، در پیدا کردن راه‌حل همراهش باشید.",
  "به جای ایجاد ترس، درباره آینده با امید و واقع‌بینی صحبت کنید.",
  "به جای نادیده گرفتن خستگی، برای استراحت و سلامت روان او ارزش قائل شوید.",
];

const motivation = [
  "با او درباره مشکلات و موانع مطالعه صحبت کنید.",
  "حجم برنامه را متناسب با شرایطش بررسی کنید.",
  "از تعیین اهداف بسیار بزرگ و غیرواقع‌بینانه خودداری کنید.",
  "پیشرفت‌های کوچک او را مورد توجه قرار دهید.",
  "در صورت نیاز از مشاور تحصیلی کمک بگیرید.",
];

const counselor = [
  "آموزش شیوه صحیح گفت‌وگو با دانش‌آموز",
  "کمک به تنظیم انتظارات واقع‌بینانه",
  "بررسی عوامل کاهش انگیزه",
  "آموزش روش‌های مدیریت استرس تحصیلی",
  "ایجاد هماهنگی میان برنامه مطالعاتی و شرایط خانواده",
  "کمک به افزایش استقلال و مسئولیت‌پذیری دانش‌آموز",
];

const toc = [
  ["mistakes", "۱۰ اشتباه رایج والدین"],
  ["support", "والدین چگونه حامی باشند؟"],
  ["motivation", "اگر فرزندمان انگیزه ندارد"],
  ["counselor", "نقش مشاور"],
  ["summary", "جمع‌بندی"],
];

export default function ParentsMistakesArticle() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <header className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <Link href="/magazines" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white"><ArrowRight size={17}/> بازگشت به مجلات</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300">
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">خانواده و کنکور</span>
            <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۰ دقیقه مطالعه</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">۱۰ اشتباه والدین که ناخواسته به دانش‌آموز کنکوری فشار وارد می‌کند</h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">چگونه در حساس‌ترین دوره تحصیلی کنار فرزندمان باشیم؟ چگونه بدون فشار آوردن، احساس امنیت و انگیزه را تقویت کنیم؟</p>
          <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">مجله آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">راهنمای خانواده و موفقیت تحصیلی</p></div></div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
        <article className="min-w-0">
          <figure className="mb-7 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
            <img src="/images/parents-mistakes-konkur.png" alt="فشار روانی والدین بر دانش‌آموز کنکوری و اهمیت حمایت خانواده" width="1536" height="1024" fetchPriority="high" className="block h-auto max-h-[520px] w-full object-cover"/>
            <figcaption className="px-5 py-3 text-xs leading-6 text-slate-500">حمایت عاطفی خانواده، در کنار برنامه‌ریزی و آموزش، بخش مهمی از تجربه سالم دوران کنکور است.</figcaption>
          </figure>

          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">مقدمه</h2>
            <p className="mt-4 text-sm leading-9 text-slate-700">دوران کنکور یکی از حساس‌ترین دوره‌های تحصیلی دانش‌آموزان است. در این دوران، فرزندان برای یادگیری و آمادگی در آزمون تلاش می‌کنند. آن‌ها درباره آینده، نتیجه کنکور، انتخاب رشته و انتظارات اطرافیان نیز نگرانی دارند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">در چنین شرایطی، خانواده می‌تواند یکی از مهم‌ترین منابع حمایت و آرامش دانش‌آموز باشد. با این حال، گاهی والدین با نیت خیر و علاقه فراوان رفتارهایی انجام می‌دهند. این رفتارها ممکن است ناخواسته فشار روانی فرزندشان را افزایش دهد.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">مقایسه فرزند با دیگران ممکن است نگران‌کننده باشد. پرسیدن مداوم درباره ساعت مطالعه یا تأکید زیاد بر رتبه کنکور نیز انگیزه دانش‌آموز را کاهش می‌دهد. در این مقاله با ۱۰ اشتباه رایج والدین و روش‌های جایگزین آشنا می‌شویم.</p>
          </section>

          <section id="mistakes" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">۱۰ اشتباه رایج والدین در دوران کنکور</h2>
            <div className="mt-6 space-y-5">
              {mistakes.map(([title, detail, alternative], i) => (
                <div key={title} className="rounded-2xl border border-slate-100 p-4 sm:p-5">
                  <div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14233e] text-sm font-black text-amber-300">{i + 1}</span><div className="min-w-0"><h3 className="text-base font-black leading-8 text-slate-800">{title}</h3><p className="mt-2 text-sm leading-8 text-slate-600">{detail}</p><div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3"><p className="text-xs font-black text-emerald-800">رفتار جایگزین</p><p className="mt-1 text-sm leading-8 text-emerald-950">{alternative}</p></div></div></div>
                </div>
              ))}
            </div>
          </section>

          <section id="support" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex items-center gap-3"><HeartHandshake className="text-amber-600" size={25}/><h2 className="text-2xl font-black text-[#14233e]">والدین چگونه می‌توانند به جای فشار آوردن، حامی فرزندشان باشند؟</h2></div>
            <p className="mt-4 text-sm leading-9 text-slate-600">برای ایجاد رابطه‌ای سالم‌تر با دانش‌آموز کنکوری، رعایت چند نکته می‌تواند مفید باشد:</p>
            <ul className="mt-4 space-y-3">{support.map(x => <li key={x} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={18}/>{x}</li>)}</ul>
          </section>

          <section id="motivation" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">اگر فرزندمان انگیزه درس خواندن ندارد، چه کنیم؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">کاهش انگیزه در دوران کنکور ممکن است دلایل مختلفی داشته باشد؛ از خستگی و فشار روانی گرفته تا نامناسب بودن برنامه مطالعاتی یا نگرانی درباره نتیجه آزمون. بهتر است والدین به جای برچسب زدن به فرزندشان، علت مشکل را بررسی کنند.</p>
            <ul className="mt-4 space-y-3">{motivation.map(x => <li key={x} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={18}/>{x}</li>)}</ul>
            <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm leading-8 text-sky-950">اگر کاهش انگیزه با تغییرات پایدار در خلق‌وخو، خواب یا عملکرد روزانه همراه است، بهتر است وضعیت دانش‌آموز توسط متخصص سلامت روان نیز بررسی شود.</div>
          </section>

          <section id="counselor" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">نقش مشاور در بهبود رابطه والدین و دانش‌آموز کنکوری</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">مشاور به خانواده کمک می‌کند شرایط تحصیلی و روانی دانش‌آموز را بهتر درک کنند. سپس می‌توانند شیوه‌های مؤثرتری برای حمایت از او به کار بگیرند. برخی از زمینه‌های کمک مشاور عبارت‌اند از:</p>
            <ul className="mt-4 space-y-3">{counselor.map(x => <li key={x} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={18}/>{x}</li>)}</ul>
            <p className="mt-4 text-sm leading-8 text-slate-600">در صورت وجود مشکلات جدی عاطفی یا روان‌شناختی، مراجعه به روان‌شناس یا متخصص سلامت روان نیز ضروری است.</p>
          </section>

          <section id="summary" className="mt-7 scroll-mt-24 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9">
            <h2 className="text-2xl font-black text-amber-300">جمع‌بندی</h2>
            <p className="mt-4 text-sm leading-9 text-slate-200">والدین نقش مهمی در تجربه دانش‌آموز از دوران کنکور دارند. گاهی رفتارهای والدین با هدف کمک و تشویق انجام می‌شوند. بااین‌حال، این رفتارها ممکن است فشار روانی را افزایش دهند و انگیزه فرزند را کاهش دهند. مقایسه کردن، کنترل افراطی و سرزنش از اشتباهات رایج هستند. ایجاد ترس درباره آینده و مشروط کردن محبت به نتیجه آزمون نیز آسیب‌زاست. والدین بهتر است از این رفتارها پرهیز کنند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-200">به یاد داشته باشید که فرزند شما در دوران کنکور فقط به برنامه‌ریزی و امکانات آموزشی نیاز ندارد؛ بلکه به حمایت عاطفی، اعتماد، احترام و احساس امنیت نیز احتیاج دارد. گاهی بهترین کاری که والدین می‌توانند برای موفقیت فرزندشان انجام دهند، کمتر فشار آوردن و بیشتر درک کردن اوست.</p>
          </section>
          <p className="mt-5 text-xs leading-7 text-slate-500">این مقاله محتوایی آموزشی و عمومی است و جایگزین مشاوره تخصصی خانواده یا خدمات سلامت روان نیست.</p>
          <Link href="/magazines" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#14233e] px-5 py-3 text-sm font-bold text-white transition hover:bg-amber-700"><ArrowRight size={17}/> بازگشت به مجلات</Link>
        </article>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست مقاله</h2></div><nav className="mt-4 space-y-1 text-sm">{toc.map(([id, label]) => <a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div>
          <div className="mt-4 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"><img src="/images/parents-mistakes-konkur.png" alt="حمایت خانواده از دانش‌آموز کنکوری" width="768" height="512" className="block h-auto w-full"/><div className="p-4"><p className="font-black text-[#14233e]">حمایت خانواده در دوران کنکور</p><p className="mt-2 text-sm leading-7 text-slate-600">محبت، احترام و گفت‌وگوی آرام می‌تواند فضای خانه را برای دانش‌آموز امن‌تر کند.</p></div></div>
        </aside>
      </div>
    </main>
  );
}
