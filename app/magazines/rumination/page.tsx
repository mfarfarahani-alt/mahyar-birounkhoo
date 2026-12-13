import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock3, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "نشخوار فکری چیست؟ علائم، علت‌ها و ۱۰ راهکار مدیریت آن",
  description: "نشخوار فکری چیست و چگونه بر تمرکز و درس خواندن تأثیر می‌گذارد؟ با علائم، علت‌ها و ۱۰ راهکار کاربردی برای مدیریت افکار تکرارشونده آشنا شوید.",
  keywords: ["نشخوار فکری چیست", "علائم نشخوار فکری", "علت نشخوار فکری", "درمان نشخوار فکری", "راهکارهای کاهش نشخوار فکری", "نشخوار فکری در دانش‌آموزان", "نشخوار فکری و تمرکز"],
  alternates: { canonical: "/magazines/rumination" },
  openGraph: {
    title: "نشخوار فکری چیست؟ راهکارهای مؤثر برای مدیریت افکار تکرارشونده",
    description: "با مفهوم نشخوار فکری، دلایل شکل‌گیری آن و راهکارهای مدیریت افکار تکرارشونده آشنا شوید.",
    url: "/magazines/rumination",
    type: "article",
    images: ["/images/rumination-study.svg"],
  },
};

const signs = [
  "مرور مکرر اتفاقات ناخوشایند گذشته",
  "فکر کردن طولانی‌مدت به اشتباهات و شکست‌ها",
  "نگرانی مداوم درباره اتفاقاتی که هنوز رخ نداده‌اند",
  "دشواری در متوقف کردن افکار تکراری",
  "کاهش تمرکز هنگام مطالعه یا انجام کارهای روزمره",
  "احساس خستگی ذهنی و درگیری فکری",
  "دشواری در تصمیم‌گیری به دلیل بررسی بیش از حد احتمالات",
  "اختلال در آرامش و کیفیت خواب",
];

const causes = [
  ["اضطراب و نگرانی", "افرادی که نگرانی زیادی درباره آینده دارند، ممکن است بارها سناریوهای احتمالی را در ذهن خود مرور کنند."],
  ["کمال‌گرایی", "فرد کمال‌گرا ممکن است اشتباهات کوچک را بارها بررسی کند و از عملکرد خود رضایت نداشته باشد."],
  ["تجربه اتفاقات ناخوشایند", "خاطرات ناراحت‌کننده یا تجربه‌های دشوار می‌توانند زمینه بازگشت مکرر افکار را فراهم کنند."],
  ["ترس از اشتباه کردن", "نگرانی از قضاوت دیگران یا پیامدهای یک تصمیم ممکن است باعث تحلیل بیش از حد شود."],
  ["اعتمادبه‌نفس پایین", "گاهی فرد به توانایی‌ها و تصمیم‌های خود اعتماد کافی ندارد و به همین دلیل مدام آن‌ها را زیر سؤال می‌برد."],
];

const strategies = [
  ["افکار خود را شناسایی کنید", "اولین قدم این است که متوجه شوید چه زمانی وارد چرخه افکار تکراری می‌شوید. از خودتان بپرسید: «آیا این فکر به من کمک می‌کند مسئله‌ای را حل کنم یا فقط آن را تکرار می‌کنم؟»"],
  ["افکار خود را روی کاغذ بنویسید", "نوشتن نگرانی‌ها و افکار می‌تواند به مرتب شدن ذهن کمک کند. پس از نوشتن، مشخص کنید کدام بخش از نگرانی شما قابل پیگیری و کدام بخش خارج از کنترل شماست."],
  ["بین مسئله و نگرانی تفاوت بگذارید", "اگر مشکلی راه‌حل مشخصی دارد، یک قدم کوچک برای حل آن تعیین کنید. اگر موضوع خارج از کنترل شماست، تلاش برای یافتن پاسخ قطعی ممکن است فقط نگرانی را بیشتر کند."],
  ["توجه خود را به زمان حال برگردانید", "وقتی متوجه شدید ذهنتان درگیر گذشته یا آینده شده است، به محیط اطراف توجه کنید. برای مثال، چند شیء را که در اطرافتان می‌بینید نام ببرید یا روی صدای محیط تمرکز کنید."],
  ["فعالیت بدنی و تحرک را فراموش نکنید", "پیاده‌روی، حرکات کششی و فعالیت بدنی متناسب با شرایط شما می‌توانند به کاهش تنش و بهبود حال عمومی کمک کنند."],
  ["برنامه روزانه متعادل داشته باشید", "داشتن برنامه‌ای شامل زمان مطالعه، استراحت، خواب کافی و فعالیت‌های مورد علاقه می‌تواند از درگیری بی‌وقفه ذهن با نگرانی‌ها جلوگیری کند."],
  ["با خودتان مهربان‌تر باشید", "همه افراد اشتباه می‌کنند و هیچ‌کس عملکرد کاملاً بی‌نقصی ندارد. به جای سرزنش مداوم خود، تلاش کنید اشتباهات را فرصتی برای یادگیری ببینید."],
  ["زمان مشخصی برای بررسی نگرانی‌ها در نظر بگیرید", "اگر نگرانی خاصی مدام به ذهن شما برمی‌گردد، می‌توانید زمان کوتاهی را برای نوشتن و بررسی آن اختصاص دهید. در زمان‌های دیگر، توجه خود را به فعالیت فعلی برگردانید."],
  ["از افراد قابل اعتماد کمک بگیرید", "صحبت کردن با یکی از اعضای خانواده، مشاور مدرسه یا فردی قابل اعتماد می‌تواند به روشن‌تر شدن افکار و کاهش احساس تنهایی کمک کند."],
  ["در صورت نیاز از متخصص کمک بگیرید", "اگر افکار تکرارشونده برای مدت طولانی ادامه دارند یا خواب، درس، روابط و فعالیت‌های روزمره شما را مختل کرده‌اند، صحبت با روان‌شناس یا متخصص سلامت روان می‌تواند مفید باشد."],
];

const studyTips = [
  "پیش از شروع درس، نگرانی‌های مهم خود را یادداشت کنید.",
  "مطالعه را به بخش‌های کوتاه و قابل مدیریت تقسیم کنید.",
  "هنگام حواس‌پرتی، بدون سرزنش خود به مطلب درسی برگردید.",
  "به جای فکر کردن مداوم به نتیجه امتحان، روی وظیفه فعلی تمرکز کنید.",
  "پس از هر بخش مطالعه، استراحت کوتاهی داشته باشید.",
  "پیشرفت خود را با گذشته خودتان مقایسه کنید، نه با دیگران.",
];

const toc = [
  ["definition", "نشخوار فکری چیست؟"],
  ["signs", "نشانه‌های نشخوار فکری"],
  ["causes", "دلایل شکل‌گیری"],
  ["difference", "تفاوت تفکر سازنده و نشخوار"],
  ["study", "تأثیر بر درس و تمرکز"],
  ["strategies", "۱۰ راهکار مدیریت"],
  ["study-tips", "راهکارهای زمان مطالعه"],
  ["help", "چه زمانی کمک بگیریم؟"],
  ["summary", "جمع‌بندی"],
];

export default function RuminationArticle() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <header className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <Link href="/magazines" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white"><ArrowRight size={17}/> بازگشت به مجلات</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300">
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">روان‌شناسی و مهارت‌های مطالعه</span>
            <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۰ دقیقه مطالعه</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">نشخوار فکری چیست؟ راهکارهای مؤثر برای مدیریت افکار تکرارشونده</h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">با مفهوم نشخوار فکری، دلایل شکل‌گیری آن و راهکارهایی برای مدیریت افکار تکرارشونده و بازگرداندن تمرکز آشنا شوید.</p>
          <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">مجله آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">راهنمای سلامت روان و مهارت‌های تحصیلی</p></div></div>
        </div>
      </header>

      <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8">
        <img src="/images/rumination-study.svg" alt="تصویر مفهومی نشخوار فکری و افکار تکرارشونده هنگام مطالعه" width="1200" height="675" className="h-auto w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-200" />
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
        <article className="min-w-0">
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">مقدمه</h2>
            <p className="mt-4 text-sm leading-9 text-slate-700">آیا تا به حال پیش آمده است که یک اتفاق ناخوشایند را بارها در ذهن خود مرور کنید؟ یا درباره یک اشتباه گذشته آن‌قدر فکر کنید که نتوانید روی کارهای روزمره و درس‌هایتان تمرکز کنید؟</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">این حالت ممکن است نشانه‌ای از نشخوار فکری باشد؛ الگویی از تفکر که در آن ذهن بارها به موضوعات، نگرانی‌ها یا اتفاقات ناخوشایند بازمی‌گردد، بدون اینکه به نتیجه یا راه‌حل مشخصی برسد.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">نشخوار فکری می‌تواند تمرکز، کیفیت خواب، آرامش روانی و عملکرد تحصیلی را تحت تأثیر قرار دهد. در این مقاله با مفهوم نشخوار فکری، دلایل شکل‌گیری آن و راهکارهای مدیریت این افکار آشنا می‌شویم.</p>
          </section>

          <section id="definition" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">نشخوار فکری چیست؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-700">نشخوار فکری یا Rumination به معنای درگیر شدن مکرر و طولانی‌مدت با افکار، خاطرات یا نگرانی‌های ناراحت‌کننده است.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">در این حالت، فرد ممکن است بارها یک اتفاق گذشته را در ذهن خود مرور کند و از خودش بپرسد:</p>
            <ul className="mt-3 list-disc space-y-2 pr-6 text-sm leading-8 text-slate-600">
              <li>چرا آن حرف را زدم؟</li><li>اگر تصمیم دیگری می‌گرفتم چه می‌شد؟</li><li>چرا نتوانستم بهتر عمل کنم؟</li><li>اگر در آینده هم همین اتفاق تکرار شود چه؟</li>
            </ul>
            <p className="mt-3 text-sm leading-9 text-slate-600">مشکل اصلی این است که این افکار معمولاً به حل مسئله کمک نمی‌کنند؛ بلکه فرد را در چرخه‌ای تکراری از نگرانی و تحلیل نگه می‌دارند.</p>
          </section>

          <section id="signs" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">نشانه‌های نشخوار فکری</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">نشخوار فکری در افراد مختلف می‌تواند شکل‌های متفاوتی داشته باشد. برخی از نشانه‌های رایج آن عبارت‌اند از:</p>
            <ol className="mt-4 list-decimal space-y-2 pr-6 text-sm leading-8 text-slate-700">{signs.map(x => <li key={x}>{x}</li>)}</ol>
            <p className="mt-4 text-sm leading-9 text-slate-600">داشتن گاه‌به‌گاه این افکار لزوماً به معنای وجود یک مشکل روان‌شناختی نیست؛ اما اگر تکرار و شدت آن‌ها زندگی روزمره را مختل کند، بهتر است جدی گرفته شوند.</p>
          </section>

          <section id="causes" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">دلایل شکل‌گیری نشخوار فکری</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">نشخوار فکری معمولاً یک علت مشخص ندارد و ممکن است تحت تأثیر عوامل مختلفی شکل بگیرد. از جمله:</p>
            <div className="mt-5 space-y-4">{causes.map(([title, detail], i) => <div key={title} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black leading-8 text-slate-800">{i + 1}. {title}</h3><p className="mt-2 text-sm leading-8 text-slate-600">{detail}</p></div>)}</div>
          </section>

          <section id="difference" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">تفاوت فکر کردن سازنده با نشخوار فکری</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">هر نوع فکر کردن درباره مشکلات، نشخوار فکری نیست. گاهی بررسی یک مسئله به ما کمک می‌کند راه‌حل مناسبی پیدا کنیم.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">تفاوت اصلی این دو در نتیجه‌ای است که به همراه دارند:</p>
            <ul className="mt-3 space-y-3 text-sm leading-8 text-slate-700">
              <li><strong>تفکر سازنده:</strong> مسئله را مشخص می‌کند، گزینه‌های مختلف را بررسی می‌کند و به تصمیم یا اقدام مشخصی می‌رسد.</li>
              <li><strong>نشخوار فکری:</strong> فرد را بارها به همان افکار و پرسش‌ها بازمی‌گرداند، بدون اینکه راه‌حل تازه‌ای ایجاد شود.</li>
            </ul>
            <p className="mt-3 text-sm leading-9 text-slate-600">برای مثال، فکر کردن به اینکه «برای بهتر شدن نتیجه امتحان، چه روشی را تغییر بدهم؟» می‌تواند سازنده باشد. اما تکرار مداوم این فکر که «چرا امتحانم را خراب کردم؟ چرا همیشه اشتباه می‌کنم؟» ممکن است به چرخه نشخوار فکری تبدیل شود.</p>
          </section>

          <section id="study" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">تأثیر نشخوار فکری بر درس خواندن و تمرکز</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">نشخوار فکری می‌تواند روند مطالعه را دشوار کند. وقتی بخش زیادی از توجه ذهنی صرف مرور اتفاقات گذشته یا نگرانی درباره آینده می‌شود، تمرکز بر مطالب درسی کاهش پیدا می‌کند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">برخی از پیامدهای احتمالی آن در دوران تحصیل عبارت‌اند از:</p>
            <ul className="mt-3 list-disc space-y-2 pr-6 text-sm leading-8 text-slate-700"><li>کاهش تمرکز هنگام مطالعه</li><li>طولانی شدن زمان انجام تکالیف</li><li>دشواری در به خاطر سپردن مطالب</li><li>کاهش انگیزه برای شروع مطالعه</li><li>نگرانی بیش از حد درباره نتیجه امتحانات</li><li>احساس خستگی ذهنی پس از مطالعه</li></ul>
            <p className="mt-3 text-sm leading-9 text-slate-600">برای مثال، ممکن است دانش‌آموز هنگام خواندن یک درس، مدام به نتیجه امتحان قبلی فکر کند و نتواند توجه خود را به مطلب فعلی برگرداند.</p>
          </section>

          <section id="strategies" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">۱۰ راهکار برای مدیریت نشخوار فکری</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">مدیریت نشخوار فکری به تمرین و استمرار نیاز دارد. راهکارهای زیر می‌توانند به کاهش درگیری با افکار تکرارشونده کمک کنند:</p>
            <div className="mt-6 space-y-4">{strategies.map(([title, detail], i) => <div key={title} className="rounded-2xl border border-slate-100 p-4 sm:p-5"><div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14233e] text-sm font-black text-amber-300">{i + 1}</span><div><h3 className="font-black leading-8 text-slate-800">{title}</h3><p className="mt-2 text-sm leading-8 text-slate-600">{detail}</p></div></div></div>)}</div>
          </section>

          <section id="study-tips" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">چگونه هنگام درس خواندن با نشخوار فکری مقابله کنیم؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">برای دانش‌آموزان و داوطلبان کنکور، مدیریت افکار تکرارشونده اهمیت زیادی دارد؛ زیرا تمرکز یکی از عوامل مهم در یادگیری است.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">چند پیشنهاد کاربردی برای زمان مطالعه:</p>
            <ul className="mt-4 space-y-3">{studyTips.map(x => <li key={x} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={18}/>{x}</li>)}</ul>
            <p className="mt-4 text-sm leading-9 text-slate-600">به یاد داشته باشید که هدف، حذف کامل افکار نیست؛ بلکه یاد گرفتن نحوه برخورد با آن‌ها و بازگرداندن توجه به فعالیت‌های مهم زندگی است.</p>
          </section>

          <section id="help" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">چه زمانی باید برای نشخوار فکری از مشاور کمک بگیریم؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">اگر افکار تکرارشونده به شکل مداوم ادامه پیدا کنند و باعث اختلال در عملکرد تحصیلی، روابط اجتماعی، خواب یا آرامش روزانه شوند، بهتر است از روان‌شناس یا مشاور متخصص کمک بگیرید.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">متخصص می‌تواند با بررسی شرایط فرد، به شناسایی عوامل زمینه‌ای کمک کند و روش‌های مناسب مدیریت افکار را آموزش دهد.</p>
          </section>

          <section id="summary" className="mt-7 scroll-mt-24 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9">
            <h2 className="text-2xl font-black text-amber-300">جمع‌بندی</h2>
            <p className="mt-4 text-sm leading-9 text-slate-200">نشخوار فکری به معنای درگیری مکرر ذهن با افکار و نگرانی‌هایی است که معمولاً به نتیجه مشخصی نمی‌رسند. این الگوی فکری می‌تواند تمرکز، آرامش و عملکرد تحصیلی را تحت تأثیر قرار دهد.</p>
            <p className="mt-3 text-sm leading-9 text-slate-200">شناسایی افکار تکرارشونده، نوشتن نگرانی‌ها، توجه به زمان حال، داشتن برنامه متعادل و کمک گرفتن از افراد متخصص از جمله راهکارهایی هستند که می‌توانند در مدیریت نشخوار فکری مؤثر باشند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-200">قرار نیست همیشه بتوانیم جلوی ظاهر شدن افکار ناخوشایند را بگیریم؛ اما می‌توانیم به‌تدریج یاد بگیریم که چگونه بدون درگیر شدن طولانی‌مدت با آن‌ها، مسیر زندگی و فعالیت‌های روزانه خود را ادامه دهیم.</p>
          </section>
          <p className="mt-5 text-xs leading-7 text-slate-500">توجه: این مقاله محتوایی آموزشی و عمومی است و جایگزین ارزیابی، تشخیص یا درمان تخصصی نیست.</p>
          <Link href="/magazines" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#14233e] px-5 py-3 text-sm font-bold text-white transition hover:bg-amber-700"><ArrowRight size={17}/> بازگشت به مجلات</Link>
        </article>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست مقاله</h2></div><nav className="mt-4 space-y-1 text-sm">{toc.map(([id, label]) => <a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div>
          <div className="mt-4 rounded-3xl border border-amber-100 bg-amber-50/70 p-5"><p className="font-black text-[#14233e]">یادآوری</p><p className="mt-2 text-sm leading-7 text-slate-600">هدف، حذف کامل افکار نیست؛ بلکه بازگرداندن توجه به فعالیت‌های مهم زندگی است.</p></div>
        </aside>
      </div>
    </main>
  );
}
