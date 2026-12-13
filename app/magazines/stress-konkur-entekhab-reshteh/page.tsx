import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock3, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "استرس تحصیلی دانش‌آموزان در زمینه کنکور و انتخاب رشته",
  description: "استرس کنکور و انتخاب رشته از کجا می‌آید و چگونه می‌توان آن را مدیریت کرد؟ راهکارهای کاربردی برای دانش‌آموزان و خانواده‌ها جهت کاهش فشار تحصیلی و تصمیم‌گیری آگاهانه.",
  keywords: ["استرس تحصیلی", "استرس کنکور", "اضطراب کنکور", "استرس انتخاب رشته", "مدیریت استرس دانش آموزان", "آرامش در دوران کنکور", "مشاوره انتخاب رشته"],
  alternates: { canonical: "/magazines/stress-konkur-entekhab-reshteh" },
  openGraph: {
    title: "استرس تحصیلی دانش‌آموزان در زمینه کنکور و انتخاب رشته",
    description: "شناخت عوامل استرس کنکور و انتخاب رشته و راهکارهای عملی برای مدیریت نگرانی و تصمیم‌گیری بهتر.",
    url: "/magazines/stress-konkur-entekhab-reshteh",
    type: "article",
  },
};

const causes = [
  ["نگرانی از نتیجه و رتبه", "دانش‌آموز ممکن است تصور کند تمام آینده او به یک عدد یا نتیجه آزمون وابسته است. این نگاه همه‌چیز یا هیچ‌چیز، فشار روانی را بیشتر می‌کند."],
  ["انتظارات خانواده و اطرافیان", "پرسش‌های مکرر درباره ساعت مطالعه، رتبه احتمالی یا دانشگاه موردنظر و مقایسه با دیگران می‌تواند احساس ارزیابی دائمی ایجاد کند."],
  ["ابهام درباره آینده", "وقتی مسیرهای تحصیلی و شغلی به‌خوبی شناخته نشده‌اند، فکر کردن به انتخاب رشته و آینده ممکن است به نگرانی‌های پی‌درپی تبدیل شود."],
  ["برنامه‌ریزی غیرواقع‌بینانه", "برنامه سنگین، زمان استراحت ناکافی و تلاش برای جبران یک‌باره عقب‌ماندگی‌ها، خستگی و احساس ناکامی را افزایش می‌دهد."],
  ["مقایسه با دیگر داوطلبان", "دنبال کردن مداوم ساعت مطالعه، آزمون‌ها و رتبه‌های دیگران ممکن است تمرکز دانش‌آموز را از مسیر شخصی خودش دور کند."],
  ["تجربه آزمون‌های دشوار یا افت عملکرد", "یک آزمون نامطلوب گاهی به‌اشتباه نشانه ناتوانی کلی تلقی می‌شود؛ درحالی‌که هر آزمون فقط تصویری محدود از عملکرد در یک زمان مشخص است."],
];

const signs = [
  "درگیری ذهنی مداوم با رتبه، نتیجه آزمون یا آینده تحصیلی",
  "کاهش تمرکز، حواس‌پرتی یا دشواری در شروع مطالعه",
  "بی‌قراری، تنش عضلانی، تپش قلب یا دل‌آشوبی در موقعیت‌های پراسترس",
  "به‌هم‌ریختن خواب یا تغییر محسوس در اشتها",
  "به تعویق انداختن مطالعه به دلیل ترس از نتیجه نگرفتن",
  "تحریک‌پذیری، زودرنجی یا احساس خستگی ذهنی",
  "مرور افراطی مطالب یا آزمون دادن بدون تحلیل و استراحت کافی",
];

const strategies = [
  ["تمرکز را از نتیجه دور کنید و به فرایند برگردانید", "رتبه و نتیجه نهایی کاملاً در کنترل دانش‌آموز نیست؛ اما انجام وظیفه امروز، تحلیل یک آزمون و اصلاح یک نقطه ضعف تا حد زیادی قابل مدیریت است. هر روز چند هدف روشن و قابل انجام تعیین کنید."],
  ["برنامه‌ای متناسب با شرایط واقعی بنویسید", "برنامه باید با سطح فعلی، زمان باقی‌مانده، مدرسه، خواب و توان فرد هماهنگ باشد. برنامه‌ای که فقط روی کاغذ کامل است اما اجرا نمی‌شود، معمولاً استرس را بیشتر می‌کند."],
  ["مطالعه را به گام‌های کوچک تقسیم کنید", "به جای هدف مبهمی مانند «امروز باید خیلی درس بخوانم»، کارهای مشخصی تعیین کنید؛ مثلاً مطالعه یک مبحث، حل تعداد معینی سؤال و بررسی پاسخ‌های نادرست."],
  ["آزمون‌ها را ابزار یادگیری بدانید", "پس از هر آزمون، ابتدا کمی استراحت کنید و سپس علت خطاها را بررسی کنید: ضعف علمی، بی‌دقتی، مدیریت زمان یا اضطراب؟ نتیجه آزمون زمانی مفید است که به اقدام اصلاحی منجر شود."],
  ["خواب و استراحت را حذف نکنید", "کم‌خوابی و مطالعه بدون وقفه می‌تواند تمرکز و یادآوری را دشوار کند. زمان خواب منظم، استراحت‌های کوتاه و فعالیت بدنی سبک را بخشی از برنامه بدانید."],
  ["مقایسه را محدود کنید", "مسیر، نقطه شروع و شرایط هر داوطلب متفاوت است. پیشرفت خود را با عملکرد قبلی‌تان بسنجید و از دنبال کردن مداوم رتبه‌ها و برنامه دیگران فاصله بگیرید."],
  ["برای نگرانی‌ها زمان مشخص بگذارید", "نگرانی‌ها را روی کاغذ بنویسید و کنار هرکدام مشخص کنید آیا اقدامی از دست شما برمی‌آید یا خیر. برای موارد قابل حل، یک قدم عملی تعریف کنید؛ برای موارد خارج از کنترل، توجه را به کار فعلی برگردانید."],
  ["از تمرین‌های آرام‌سازی ساده استفاده کنید", "چند دقیقه تنفس آرام و منظم، رهاسازی عضلات یا توجه به محیط اطراف می‌تواند به کاهش تنش لحظه‌ای کمک کند. این تمرین‌ها جایگزین حل مسئله یا درمان تخصصی نیستند، اما برای بعضی افراد مفیدند."],
  ["با فردی امن و قابل اعتماد صحبت کنید", "گفت‌وگو با والدین، مشاور مدرسه یا مشاور تحصیلی می‌تواند کمک کند مسئله از حالت مبهم خارج شود. بهتر است به‌جای پنهان کردن نگرانی‌ها، آن‌ها را دقیق و بدون قضاوت بیان کنید."],
];

const choiceSteps = [
  ["شناخت علایق و توانمندی‌ها", "به درس‌ها و فعالیت‌هایی فکر کنید که به آن‌ها علاقه دارید، در چه زمینه‌هایی توانایی بیشتری نشان می‌دهید و چه نوع محیط آموزشی یا کاری برایتان مناسب‌تر است."],
  ["بررسی رشته‌ها و مسیرهای شغلی", "محتوای درسی، مهارت‌های موردنیاز، فرصت‌های ادامه تحصیل و مسیرهای شغلی رشته‌ها را از منابع معتبر بررسی کنید؛ صرفاً به نام یا شهرت یک رشته اکتفا نکنید."],
  ["توجه به شرایط و محدودیت‌ها", "عواملی مانند شهر محل تحصیل، هزینه‌ها، فاصله، ظرفیت پذیرش و شرایط خانوادگی را واقع‌بینانه در نظر بگیرید."],
  ["استفاده از اطلاعات معتبر", "دفترچه‌ها و اطلاعیه‌های رسمی همان سال، شرایط و ضوابط پذیرش را مشخص می‌کنند. اطلاعات شبکه‌های اجتماعی یا تجربه دیگران را بدون بررسی، مبنای تصمیم قطعی قرار ندهید."],
  ["گفت‌وگو و تصمیم‌گیری بدون فشار", "نظر خانواده و مشاور می‌تواند کمک‌کننده باشد، اما تصمیم نهایی باید با شناخت و مشارکت خود دانش‌آموز شکل بگیرد. برای انتخاب عجولانه یا صرفاً راضی کردن دیگران تحت فشار قرار نگیرید."],
];

const familyTips = [
  "به جای پرسیدن مداوم «چند ساعت خواندی؟»، بپرسید «امروز چه چیزی برایت دشوار بود و چه کمکی لازم داری؟»",
  "از مقایسه فرزندتان با خواهر، برادر، دوستان یا رتبه‌های دیگر خودداری کنید.",
  "ارزشمندی و محبت خود را به رتبه، رشته یا دانشگاه وابسته نکنید.",
  "برای خواب، تغذیه، استراحت و فعالیت‌های معمول زندگی فضای کافی فراهم کنید.",
  "به جای تحمیل انتخاب رشته، درباره علاقه‌ها و نگرانی‌های فرزندتان گفت‌وگو کنید.",
  "اگر نشانه‌های فشار روانی شدید یا مداوم می‌بینید، برای دریافت کمک تخصصی همراه او باشید.",
];

const toc = [
  ["definition", "استرس تحصیلی چیست؟"],
  ["causes", "علت‌های استرس کنکور"],
  ["signs", "نشانه‌های استرس"],
  ["strategies", "راهکارهای مدیریت استرس"],
  ["choice", "استرس انتخاب رشته"],
  ["family", "نقش خانواده"],
  ["help", "چه زمانی کمک تخصصی لازم است؟"],
  ["summary", "جمع‌بندی"],
];

export default function ExamStressArticle() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <header className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <Link href="/magazines" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white"><ArrowRight size={17}/> بازگشت به مجلات</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300">
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">روان‌شناسی و مهارت‌های تحصیلی</span>
            <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۲ دقیقه مطالعه</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">استرس تحصیلی دانش‌آموزان در زمینه کنکور و انتخاب رشته</h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">چرا دوران کنکور و انتخاب رشته برای بسیاری از دانش‌آموزان پراسترس است؟ با شناخت نگرانی‌ها، برنامه‌ریزی واقع‌بینانه و تصمیم‌گیری آگاهانه می‌توان این فشار را مدیریت کرد.</p>
          <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">مجله آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">راهنمای سلامت روان و موفقیت تحصیلی</p></div></div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
        <article className="min-w-0">
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">مقدمه</h2>
            <p className="mt-4 text-sm leading-9 text-slate-700">دوران کنکور برای بسیاری از دانش‌آموزان فقط یک دوره مطالعه و شرکت در آزمون نیست؛ دوره‌ای است که با نگرانی درباره آینده، انتظارات خانواده، مقایسه با دیگران و تصمیم‌های مهم تحصیلی همراه می‌شود. در کنار این عوامل، نزدیک شدن زمان آزمون و سپس انتخاب رشته می‌تواند فشار روانی را بیشتر کند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">مقداری نگرانی در موقعیت‌های مهم طبیعی است و حتی می‌تواند فرد را برای برنامه‌ریزی و تلاش آماده کند. اما اگر استرس شدید یا مداوم شود، باید به آن توجه کنید. این وضعیت ممکن است خواب، تمرکز، روابط یا عملکرد روزانه را مختل کند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">در این مقاله، استرس تحصیلی دوران کنکور و انتخاب رشته را بررسی می‌کنیم. همچنین راهکارهایی عملی برای دانش‌آموزان و خانواده‌ها ارائه می‌دهیم.</p>
          </section>

          <section id="definition" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">استرس تحصیلی چیست؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-700">استرس تحصیلی واکنش ذهنی و جسمی فرد به فشارها و خواسته‌هایی است که در محیط درس و آموزش تجربه می‌کند. امتحان، حجم مطالب، رقابت، انتظار برای کسب نتیجه و نگرانی درباره مسیر آینده می‌توانند از عوامل ایجاد آن باشند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">استرس در همه افراد یکسان بروز نمی‌کند. واکنش دانش‌آموزان به استرس متفاوت است. برخی بیشتر نگران می‌شوند و افکار منفی دارند. برخی دیگر بی‌قراری یا اختلال خواب را تجربه می‌کنند. گروهی نیز مطالعه را به تعویق می‌اندازند. بنابراین بهتر است به جای قضاوت، شرایط و نیازهای هر دانش‌آموز جداگانه بررسی شود.</p>
          </section>

          <section id="causes" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">مهم‌ترین علت‌های استرس در دوران کنکور</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">شناخت منبع فشار، نخستین گام برای مدیریت آن است. برخی از عوامل رایج عبارت‌اند از:</p>
            <div className="mt-5 space-y-4">{causes.map(([title, detail], i) => <div key={title} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black leading-8 text-slate-800">{i + 1}. {title}</h3><p className="mt-2 text-sm leading-8 text-slate-600">{detail}</p></div>)}</div>
          </section>

          <section id="signs" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">نشانه‌های استرس تحصیلی در دانش‌آموزان</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">نشانه‌ها ممکن است از فردی به فرد دیگر متفاوت باشند. بعضی از مواردی که بهتر است به آن‌ها توجه کنید عبارت‌اند از:</p>
            <ul className="mt-4 space-y-3">{signs.map(x => <li key={x} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={18}/>{x}</li>)}</ul>
            <p className="mt-4 text-sm leading-9 text-slate-600">وجود یکی از این نشانه‌ها به‌تنهایی به معنای اختلال روان‌شناختی نیست. شدت، تداوم و تأثیر آن بر زندگی روزمره اهمیت دارد.</p>
          </section>

          <section id="strategies" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">۹ راهکار کاربردی برای مدیریت استرس کنکور</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">هدف، حذف کامل هر نوع نگرانی نیست؛ هدف این است که استرس به اندازه‌ای مدیریت شود که مانع یادگیری، تصمیم‌گیری و زندگی روزمره نشود.</p>
            <div className="mt-5 space-y-4">{strategies.map(([title, detail], i) => <div key={title} className="rounded-2xl border border-slate-100 p-4 sm:p-5"><div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14233e] text-sm font-black text-amber-300">{i + 1}</span><div><h3 className="font-black leading-8 text-slate-800">{title}</h3><p className="mt-2 text-sm leading-8 text-slate-600">{detail}</p></div></div></div>)}</div>
          </section>

          <section id="choice" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">استرس انتخاب رشته؛ چگونه تصمیم آگاهانه‌تری بگیریم؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">پس از آزمون، نگرانی‌ها شکل تازه‌ای پیدا می‌کنند: آیا رتبه کافی است؟ کدام رشته آینده بهتری دارد؟ شهر محل تحصیل کجا باشد؟ آیا انتخاب اشتباه می‌تواند مسیر زندگی را تغییر دهد؟ این پرسش‌ها قابل درک‌اند، اما تصمیم‌گیری در اوج اضطراب معمولاً دشوارتر می‌شود.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">برای کاهش سردرگمی، انتخاب رشته را به چند مرحله تقسیم کنید:</p>
            <div className="mt-5 space-y-4">{choiceSteps.map(([title, detail], i) => <div key={title} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black leading-8 text-slate-800">{i + 1}. {title}</h3><p className="mt-2 text-sm leading-8 text-slate-600">{detail}</p></div>)}</div>
            <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/70 p-4 text-sm leading-8 text-amber-950">نکته مهم: ضوابط، ظرفیت‌ها و شرایط پذیرش ممکن است هر سال تغییر کنند. برای تصمیم نهایی، دفترچه و اطلاعیه‌های رسمی همان سال را ملاک قرار دهید و از وعده‌های قطعی درباره قبولی یا آینده شغلی یک رشته پرهیز کنید.</div>
          </section>

          <section id="family" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">نقش خانواده در کاهش استرس کنکور و انتخاب رشته</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">خانواده می‌تواند منبع مهم حمایت باشد. گاهی تغییر در شیوه گفت‌وگو و انتظارات، بیش از توصیه‌های متعدد به دانش‌آموز کمک می‌کند.</p>
            <ul className="mt-4 space-y-3">{familyTips.map(x => <li key={x} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={18}/>{x}</li>)}</ul>
          </section>

          <section id="help" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">چه زمانی باید از متخصص کمک گرفت؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">اگر اضطراب مدت زیادی ادامه یابد یا شدت زیادی داشته باشد، بهتر است دانش‌آموز با متخصص سلامت روان گفت‌وگو کند. اختلال در خواب، تغذیه، حضور در مدرسه، روابط یا فعالیت‌های روزمره نیز نشانه‌های مهمی هستند. در صورت بروز نشانه‌های شدید یا احساس ناتوانی در حفظ ایمنی، کمک فوری دریافت کنید. خدمات درمانی و اورژانسی محل زندگی می‌توانند راهنمایی کنند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">مشاور تحصیلی نیز می‌تواند در تنظیم برنامه واقع‌بینانه، تحلیل آزمون‌ها و روشن شدن مسیر انتخاب رشته کمک کند؛ اما تشخیص و درمان مشکلات سلامت روان در حیطه متخصصان مربوط است.</p>
          </section>

          <section id="summary" className="mt-7 scroll-mt-24 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9">
            <h2 className="text-2xl font-black text-amber-300">جمع‌بندی</h2>
            <p className="mt-4 text-sm leading-9 text-slate-200">استرس کنکور و انتخاب رشته تجربه‌ای رایج است، اما قرار نیست تمام زندگی دانش‌آموز را تحت تأثیر قرار دهد. شناخت عوامل فشار و برنامه‌ریزی متناسب، مدیریت این دوره را آسان‌تر می‌کند. خواب و استراحت کافی نیز اهمیت دارد. مقایسه‌ها را محدود کنید و از حمایت خانواده و مشاور کمک بگیرید.</p>
            <p className="mt-3 text-sm leading-9 text-slate-200">نتیجه یک آزمون یا انتخاب یک رشته، تمام ارزش‌ها و توانایی‌های فرد را نشان نمی‌دهد. این نکته را به یاد داشته باشید. آینده تحصیلی و شغلی از مسیرهای گوناگونی ساخته می‌شود و تصمیم آگاهانه، مرحله‌به‌مرحله و با اطلاعات معتبر شکل می‌گیرد.</p>
          </section>
          <p className="mt-5 text-xs leading-7 text-slate-500">این مقاله محتوایی آموزشی و عمومی است و جایگزین ارزیابی، تشخیص یا درمان تخصصی سلامت روان نیست.</p>
          <Link href="/magazines" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#14233e] px-5 py-3 text-sm font-bold text-white transition hover:bg-amber-700"><ArrowRight size={17}/> بازگشت به مجلات</Link>
        </article>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست مقاله</h2></div><nav className="mt-4 space-y-1 text-sm">{toc.map(([id, label]) => <a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div>
          <div className="mt-4 rounded-3xl border border-amber-100 bg-amber-50/70 p-5"><p className="font-black text-[#14233e]">یادآوری مهم</p><p className="mt-2 text-sm leading-8 text-slate-600">قرار نیست همه چیز را یک‌باره حل کنید؛ یک قدم روشن و قابل انجام برای امروز انتخاب کنید.</p></div>
        </aside>
      </div>
    </main>
  );
}
