import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "تحلیل آزمون چیست؟ روش صحیح تحلیل آزمون کنکور + نکات کاربردی",
  description:
    "تحلیل آزمون چیست و چگونه انجام می‌شود؟ با مراحل تحلیل آزمون کنکور، بررسی سؤال‌های غلط و نزده، دفترچه تحلیل و روش اصلاح اشتباهات آشنا شوید.",
  alternates: { canonical: "/magazines/exam-analysis" },
  openGraph: {
    title: "تحلیل آزمون چیست؟ روش صحیح تحلیل آزمون کنکور + نکات کاربردی",
    description:
      "با مراحل تحلیل آزمون کنکور، بررسی سؤال‌های غلط و نزده، دفترچه تحلیل و روش اصلاح اشتباهات آشنا شوید.",
    url: "/magazines/exam-analysis",
    type: "article",
  },
};

const toc = [
  ["definition", "تحلیل آزمون چیست؟"],
  ["importance", "چرا تحلیل آزمون اهمیت دارد؟"],
  ["steps", "چگونه آزمون را تحلیل کنیم؟"],
  ["question-types", "کدام سؤال‌ها را بررسی کنیم؟"],
  ["best-time", "بهترین زمان تحلیل آزمون"],
  ["duration", "مدت‌زمان تحلیل آزمون"],
  ["notebook", "دفترچه تحلیل آزمون"],
  ["mistakes", "۷ اشتباه رایج هنگام تحلیل"],
  ["next-exam", "استفاده از تحلیل برای آزمون بعدی"],
  ["counselor", "نقش مشاور تحصیلی"],
  ["checklist", "چک‌لیست تحلیل آزمون"],
  ["summary", "جمع‌بندی"],
];

const benefits = [
  [
    "شناسایی نقاط ضعف درسی",
    "یکی از مهم‌ترین مزایای تحلیل آزمون، شناسایی دقیق مباحثی است که دانش‌آموز در آن‌ها مشکل دارد. ممکن است دانش‌آموز تصور کند یک فصل را به‌خوبی مطالعه کرده است؛ اما هنگام پاسخ‌گویی به سؤال‌های آزمون متوجه شود که در بعضی قسمت‌ها تسلط کافی ندارد. تحلیل آزمون کمک می‌کند این ضعف‌ها به‌موقع شناسایی شوند.",
  ],
  [
    "جلوگیری از تکرار اشتباهات",
    "اگر دانش‌آموز فقط پاسخ صحیح سؤال را مشاهده کند و از کنار اشتباه خود بگذرد، ممکن است در آزمون‌های بعدی همان خطا را تکرار کند. اما وقتی دلیل اشتباه را پیدا می‌کند و برای اصلاح آن راهکار مشخصی در نظر می‌گیرد، احتمال تکرار آن کاهش می‌یابد.",
  ],
  [
    "افزایش مهارت تست‌زنی",
    "گاهی مشکل دانش‌آموز فقط ندانستن مطالب درسی نیست؛ بلکه در مدیریت زمان، انتخاب روش حل سؤال یا تشخیص گزینه‌های درست نیز ضعف دارد. تحلیل آزمون کمک می‌کند دانش‌آموز مهارت‌های تست‌زنی خود را بهتر بشناسد و تقویت کند.",
  ],
  [
    "بهبود مدیریت زمان",
    "با بررسی مدت‌زمان پاسخ‌گویی به سؤال‌ها می‌توان متوجه شد دانش‌آموز در کدام درس یا مبحث زمان زیادی صرف می‌کند. برای مثال، ممکن است دانش‌آموز در یک درس به دلیل وسواس در حل سؤال‌ها، زمان زیادی از آزمون را از دست بدهد. شناخت این مشکل به او کمک می‌کند برای آزمون‌های بعدی روش مناسب‌تری انتخاب کند.",
  ],
  [
    "افزایش تسلط بر مطالب درسی",
    "وقتی دانش‌آموز پس از آزمون دوباره به سؤال‌ها و مباحث مربوط به آن‌ها مراجعه می‌کند، فرصت دیگری برای مرور و تثبیت مطالب به دست می‌آورد. به همین دلیل، تحلیل آزمون می‌تواند بخشی از فرایند یادگیری و مرور درسی باشد.",
  ],
  [
    "اصلاح برنامه مطالعاتی",
    "نتیجه تحلیل آزمون باید در برنامه مطالعاتی دانش‌آموز تأثیر بگذارد. اگر مشخص شود دانش‌آموز در یک مبحث ضعف جدی دارد، لازم است برای مطالعه مجدد، تمرین و تست بیشتر آن مبحث زمان مناسبی در نظر گرفته شود.",
  ],
];

const commonWrongReasons = [
  "بی‌دقتی در خواندن صورت سؤال",
  "اشتباه محاسباتی",
  "فراموش کردن فرمول یا نکته",
  "یادگیری ناقص مبحث",
  "برداشت اشتباه از مفهوم سؤال",
  "انتخاب عجولانه گزینه",
];

const unansweredReasons = [
  "دانش‌آموز مبحث را مطالعه نکرده است.",
  "مطلب را خوانده اما تسلط کافی ندارد.",
  "روش حل سؤال را نمی‌داند.",
  "به دلیل کمبود زمان به سؤال نرسیده است.",
  "بین چند گزینه مردد بوده است.",
  "تشخیص نداده که سؤال برای او قابل حل است.",
];

const errorCategories = [
  [
    "ضعف علمی",
    "مطلب به‌خوبی یاد گرفته نشده یا بخشی از آن فراموش شده است.",
  ],
  [
    "بی‌دقتی",
    "دانش‌آموز مطلب را می‌دانسته اما به دلیل توجه نکردن به جزئیات سؤال، پاسخ اشتباه داده است.",
  ],
  [
    "ضعف مهارتی",
    "دانش‌آموز روش مناسب حل تست یا استفاده از نکات و فرمول‌ها را نمی‌داند.",
  ],
  [
    "مشکل مدیریت زمان",
    "زمان آزمون به‌درستی تقسیم نشده است.",
  ],
  [
    "مشکل در تصمیم‌گیری",
    "دانش‌آموز نمی‌تواند به‌درستی تشخیص دهد کدام سؤال را پاسخ دهد و از کدام سؤال عبور کند.",
  ],
];

const questionTypes = [
  ["پاسخ‌های غلط", "شناسایی علت اشتباه و جلوگیری از تکرار آن"],
  ["پاسخ‌های نزده", "تشخیص ضعف علمی یا مشکل مدیریت زمان"],
  ["پاسخ‌های صحیح با شک", "بررسی میزان تسلط واقعی"],
  ["پاسخ‌های صحیح با زمان زیاد", "پیدا کردن روش سریع‌تر حل سؤال"],
  ["سؤال‌های دشوار یا جدید", "آشنایی با شیوه‌های مختلف طرح سؤال"],
];

const notebookFields = [
  ["نام درس", "درس مربوط به سؤال"],
  ["مبحث", "موضوع یا فصل سؤال"],
  ["شماره سؤال", "شماره سؤال در آزمون"],
  ["نوع مشکل", "علمی، بی‌دقتی، زمانی یا مهارتی"],
  ["علت اشتباه", "دلیل اصلی پاسخ نادرست"],
  ["نکته آموزشی", "نکته‌ای که باید یاد گرفته شود"],
  ["اقدام اصلاحی", "مطالعه مجدد، تمرین یا مرور"],
];

const commonMistakes = [
  [
    "فقط نگاه کردن به درصد و رتبه",
    "درصد و رتبه اطلاعاتی درباره عملکرد دانش‌آموز ارائه می‌دهند، اما علت موفقیت یا ضعف را به‌تنهایی مشخص نمی‌کنند.",
  ],
  [
    "تحلیل نکردن سؤال‌های صحیح",
    "بعضی سؤال‌های صحیح ممکن است با حدس یا شک پاسخ داده شده باشند. این سؤال‌ها نیز نیازمند بررسی هستند.",
  ],
  [
    "کپی کردن پاسخ تشریحی بدون یادگیری",
    "خواندن پاسخنامه و نوشتن راه‌حل، به‌تنهایی به معنای تحلیل آزمون نیست. دانش‌آموز باید روش حل را درک کند و بتواند آن را دوباره به کار ببرد.",
  ],
  [
    "مشخص نکردن علت اشتباه",
    "اگر دانش‌آموز فقط پاسخ درست را یاد بگیرد اما دلیل اشتباه خود را نداند، احتمال تکرار خطا وجود دارد.",
  ],
  [
    "تحلیل نکردن سؤال‌های نزده",
    "سؤال‌های نزده می‌توانند اطلاعات مهمی درباره ضعف علمی، کمبود زمان یا نحوه تصمیم‌گیری دانش‌آموز ارائه دهند.",
  ],
  [
    "جمع‌آوری بیش از اندازه نکات",
    "نوشتن تمام سؤال‌ها و پاسخ‌های تشریحی در دفترچه تحلیل، ممکن است باعث اتلاف وقت و سخت شدن مرور شود. بهتر است فقط نکات مهم، اشتباهات تکراری و مواردی که نیاز به یادآوری دارند ثبت شوند.",
  ],
  [
    "تکرار همان برنامه قبلی بدون اصلاح",
    "اگر تحلیل آزمون نشان دهد دانش‌آموز در مبحثی ضعف دارد، اما برنامه مطالعاتی بدون هیچ تغییری ادامه پیدا کند، تحلیل عملاً تأثیر چندانی نخواهد داشت.",
  ],
];

const counselorTasks = [
  "بررسی روند تغییر درصدها",
  "شناسایی نقاط ضعف و قوت",
  "اولویت‌بندی مباحث برای مطالعه",
  "اصلاح برنامه مطالعاتی",
  "بررسی مشکلات مدیریت زمان",
  "پیگیری نتیجه اقدامات اصلاحی در آزمون‌های بعدی",
];

const checklist = [
  "درصد و عملکرد کلی هر درس را بررسی کردم.",
  "سؤال‌های غلط را دوباره حل کردم.",
  "علت اشتباهاتم را مشخص کردم.",
  "سؤال‌های نزده را بررسی کردم.",
  "سؤال‌های صحیحی را که با شک پاسخ داده بودم، مرور کردم.",
  "مشکل مدیریت زمان را بررسی کردم.",
  "نکات مهم را در دفترچه تحلیل ثبت کردم.",
  "برای رفع نقاط ضعف برنامه مشخصی نوشتم.",
  "در آزمون بعدی نتیجه اصلاحاتم را بررسی خواهم کرد.",
];

export default function ExamAnalysisArticle() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <div className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <Link
            href="/magazines"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-white"
          >
            <ArrowRight size={17} /> بازگشت به مجلات
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300">
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">
              روش‌های مطالعه و برنامه‌ریزی کنکور
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 size={14} /> ۱۲ دقیقه مطالعه
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">
            تحلیل آزمون چیست؟
            <span className="block text-amber-300">
              راهنمای کامل تحلیل آزمون برای دانش‌آموزان کنکوری
            </span>
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
            با روش بررسی پاسخ‌های غلط، نزده و صحیح، شناسایی علت اشتباهات و تبدیل
            نتیجه آزمون به برنامه‌ای برای پیشرفت آشنا شوید.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <GraduationCap size={23} />
            </div>
            <div>
              <p className="text-sm font-extrabold">مجله آموزشی مهیار بیرون‌خو</p>
              <p className="mt-1 text-xs text-slate-400">
                راهنمای مطالعه و برنامه‌ریزی تحصیلی
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
        <article className="min-w-0">
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_240px]">
              <div>
                <h2 className="text-2xl font-black text-[#14233e]">مقدمه</h2>
                <p className="mt-4 text-base leading-9 text-slate-700">
                  یکی از مهم‌ترین عوامل پیشرفت در مسیر کنکور، فقط درس خواندن و
                  شرکت در آزمون‌های آزمایشی نیست؛ بلکه بررسی دقیق عملکرد پس از
                  هر آزمون است.
                </p>
                <p className="mt-4 text-sm leading-9 text-slate-600">
                  بسیاری از دانش‌آموزان در آزمون شرکت می‌کنند، درصدهای خود را
                  مشاهده می‌کنند و سپس بدون بررسی اشتباهات، مطالعه برای آزمون
                  بعدی را آغاز می‌کنند. درحالی‌که بخش مهمی از یادگیری و پیشرفت،
                  بعد از آزمون و هنگام تحلیل آن اتفاق می‌افتد.
                </p>
                <p className="mt-4 text-sm leading-9 text-slate-600">
                  تحلیل آزمون به دانش‌آموز کمک می‌کند متوجه شود چه مباحثی را
                  به‌خوبی یاد گرفته، در چه قسمت‌هایی ضعف دارد، چرا به بعضی
                  سؤال‌ها پاسخ اشتباه داده و برای بهتر شدن در آزمون بعدی چه
                  تغییراتی باید در روش مطالعه خود ایجاد کند.
                </p>
                <p className="mt-4 text-sm leading-9 text-slate-600">
                  در این مقاله به‌صورت کامل با مفهوم تحلیل آزمون، اهمیت آن، مراحل
                  انجام و اشتباهات رایج دانش‌آموزان آشنا می‌شویم.
                </p>
              </div>
              <figure className="mx-auto w-full max-w-[240px] overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                <img
                  src="/images/exam-analysis.jpg"
                  alt="مهارت‌های آزمون دادن و تکنیک‌های تست‌زنی و موفقیت در امتحانات"
                  width="1280"
                  height="720"
                  className="block h-auto w-full object-cover"
                />
                <figcaption className="px-3 py-2 text-center text-xs text-slate-500">
                  تحلیل عملکرد و تقویت مهارت آزمون دادن
                </figcaption>
              </figure>
            </div>
          </section>

          <section id="definition" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">تحلیل آزمون چیست؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">
              تحلیل آزمون به معنای بررسی دقیق پاسخ‌ها، اشتباهات، سؤال‌های نزده و
              عملکرد کلی دانش‌آموز پس از شرکت در یک آزمون است.
            </p>
            <p className="mt-3 text-sm leading-9 text-slate-600">
              در تحلیل آزمون، دانش‌آموز فقط به درصد و رتبه خود توجه نمی‌کند؛ بلکه
              تلاش می‌کند دلیل عملکرد خود را در هر سؤال پیدا کند.
            </p>
            <p className="mt-3 text-sm leading-9 text-slate-600">
              برای مثال، اگر دانش‌آموزی در درس زیست‌شناسی به سؤالی پاسخ اشتباه
              داده باشد، باید بررسی کند که علت اشتباه چه بوده است:
            </p>
            <ul className="mt-4 space-y-2">
              {[
                "آیا مطلب را به‌درستی یاد نگرفته بود؟",
                "آیا نکته مهمی را فراموش کرده بود؟",
                "آیا صورت سؤال را با دقت نخوانده بود؟",
                "آیا بین دو گزینه شک داشت؟",
                "آیا به دلیل کمبود زمان پاسخ اشتباه داده بود؟",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-8 text-slate-700">
                  <CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={17} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-9 text-slate-600">
              پیدا کردن علت اشتباه، مهم‌تر از صرفاً مشاهده پاسخ صحیح است؛ زیرا تا
              زمانی که دلیل اشتباه مشخص نشود، احتمال تکرار آن وجود دارد.
            </p>
          </section>

          <section id="importance" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">چرا تحلیل آزمون اهمیت دارد؟</h2>
            <div className="mt-5 space-y-5">
              {benefits.map(([title, body], index) => (
                <div key={title} className="flex gap-4 border-b border-slate-100 pb-5 last:border-0 last:pb-0">
                  <span className="text-lg font-black text-amber-600">{index + 1}.</span>
                  <div>
                    <h3 className="font-extrabold text-slate-800">{title}</h3>
                    <p className="mt-2 text-sm leading-8 text-slate-600">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="steps" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">چگونه آزمون خود را به‌درستی تحلیل کنیم؟</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">برای تحلیل اصولی آزمون بهتر است مراحل زیر را دنبال کنید.</p>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-extrabold text-slate-800">مرحله اول: بررسی کلی نتیجه آزمون</h3>
                <p className="mt-2 text-sm leading-8 text-slate-600">در ابتدا وضعیت کلی آزمون را بررسی کنید. به موارد زیر توجه داشته باشید:</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {["درصد هر درس", "تعداد پاسخ‌های صحیح", "تعداد پاسخ‌های اشتباه", "تعداد سؤال‌های نزده", "وضعیت زمانی هر درس", "تغییر عملکرد نسبت به آزمون قبلی"].map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-7 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={16} />{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm leading-8 text-slate-600">در این مرحله هدف فقط شناخت وضعیت کلی است؛ هنوز نباید درباره علت تمام اشتباهات نتیجه‌گیری کنید.</p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-extrabold text-slate-800">مرحله دوم: بررسی سؤال‌های غلط</h3>
                <p className="mt-2 text-sm leading-8 text-slate-600">سؤال‌هایی که به آن‌ها پاسخ اشتباه داده‌اید، یکی از مهم‌ترین بخش‌های تحلیل هستند. برای هر سؤال غلط، ابتدا پاسخ صحیح را بررسی کنید و سپس علت اشتباه خود را مشخص کنید.</p>
                <p className="mt-3 text-sm leading-8 text-slate-600">برای مثال:</p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {commonWrongReasons.map((item) => <li key={item} className="flex gap-2 text-sm leading-7 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={16} />{item}</li>)}
                </ul>
                <p className="mt-3 text-sm leading-8 text-slate-600">نکته مهم این است که صرفاً نوشتن پاسخ صحیح کافی نیست؛ باید بدانید چرا پاسخ قبلی شما اشتباه بوده است.</p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-extrabold text-slate-800">مرحله سوم: بررسی سؤال‌های نزده</h3>
                <p className="mt-2 text-sm leading-8 text-slate-600">بسیاری از دانش‌آموزان تصور می‌کنند چون به سؤال‌های نزده پاسخ نداده‌اند، نیازی به بررسی آن‌ها نیست. این تصور اشتباه است.</p>
                <p className="mt-3 text-sm leading-8 text-slate-600">سؤال‌های نزده ممکن است دلایل مختلفی داشته باشند:</p>
                <ul className="mt-2 space-y-2">{unansweredReasons.map((item) => <li key={item} className="flex gap-2 text-sm leading-7 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={16} />{item}</li>)}</ul>
                <p className="mt-3 text-sm leading-8 text-slate-600">با مشخص شدن علت، می‌توان تصمیم گرفت که به مطالعه مجدد، تمرین بیشتر یا تقویت مهارت مدیریت زمان نیاز است.</p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-extrabold text-slate-800">مرحله چهارم: بررسی سؤال‌های صحیح</h3>
                <p className="mt-2 text-sm leading-8 text-slate-600">یکی از اشتباهات رایج دانش‌آموزان این است که فقط سؤال‌های غلط را تحلیل می‌کنند. درحالی‌که سؤال‌های صحیح نیز باید بررسی شوند؛ به‌خصوص سؤال‌هایی که با شک و تردید پاسخ داده شده‌اند.</p>
                <p className="mt-3 text-sm leading-8 text-slate-600">برای مثال، اگر دانش‌آموزی پاسخ صحیح را حدس زده باشد، نباید آن را نشانه تسلط کامل بداند. همچنین اگر برای حل یک سؤال زمان بسیار زیادی صرف کرده باشد، لازم است روش سریع‌تر و مناسب‌تری را یاد بگیرد.</p>
                <p className="mt-3 text-sm leading-8 text-slate-600">بنابراین، سؤال‌های صحیح را نیز از نظر میزان تسلط، اطمینان به پاسخ و زمان حل بررسی کنید.</p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-extrabold text-slate-800">مرحله پنجم: مشخص کردن علت اصلی اشتباهات</h3>
                <p className="mt-2 text-sm leading-8 text-slate-600">پس از بررسی سؤال‌ها، بهتر است اشتباهات را دسته‌بندی کنید. یک دسته‌بندی کاربردی شامل موارد زیر است:</p>
                <div className="mt-3 space-y-3">{errorCategories.map(([title, body], index) => <div key={title} className="rounded-2xl bg-slate-50 p-4"><h4 className="font-extrabold text-slate-800">{index + 1}. {title}</h4><p className="mt-1 text-sm leading-8 text-slate-600">{body}</p></div>)}</div>
                <p className="mt-3 text-sm leading-8 text-slate-600">این دسته‌بندی کمک می‌کند راهکار متناسب با هر مشکل انتخاب شود.</p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-extrabold text-slate-800">مرحله ششم: اصلاح برنامه مطالعاتی</h3>
                <p className="mt-2 text-sm leading-8 text-slate-600">بعد از مشخص شدن نقاط ضعف، باید برای اصلاح آن‌ها برنامه‌ریزی کنید. برای مثال:</p>
                <ul className="mt-3 space-y-2">
                  {[
                    "اگر مشکل علمی دارید، مبحث را دوباره از منبع آموزشی مناسب مطالعه کنید.",
                    "اگر فرمول‌ها را فراموش می‌کنید، مرور منظم و تمرین هدفمند داشته باشید.",
                    "اگر در محاسبات اشتباه می‌کنید، تمرین‌های بیشتری حل کنید.",
                    "اگر زمان کم می‌آورید، مهارت مدیریت زمان و اولویت‌بندی سؤال‌ها را تمرین کنید.",
                    "اگر در تست‌های مفهومی مشکل دارید، به درک عمیق‌تر مطالب توجه کنید.",
                  ].map((item) => <li key={item} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={16} />{item}</li>)}
                </ul>
                <p className="mt-3 text-sm leading-8 text-slate-600">تحلیل آزمون زمانی ارزشمند است که نتیجه آن به تغییر و بهبود روش مطالعه منجر شود.</p>
              </div>
            </div>
          </section>

          <section id="question-types" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">کدام سؤال‌ها را باید در تحلیل آزمون بررسی کنیم؟</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">بهتر است تحلیل آزمون فقط به سؤال‌های غلط محدود نشود.</p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-right text-sm">
                <thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">نوع سؤال</th><th className="px-4 py-3">دلیل بررسی</th></tr></thead>
                <tbody>{questionTypes.map(([type, reason], index) => <tr key={type} className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}><td className="px-4 py-3 font-bold text-slate-700">{type}</td><td className="px-4 py-3 leading-7 text-slate-600">{reason}</td></tr>)}</tbody>
              </table>
            </div>
          </section>

          <section id="best-time" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">بهترین زمان برای تحلیل آزمون چه موقع است؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">بهتر است تحلیل آزمون در اولین فرصت مناسب پس از آزمون انجام شود؛ زمانی که دانش‌آموز هنوز فضای کلی آزمون، روش پاسخ‌گویی و دلیل برخی تصمیم‌های خود را به خاطر دارد.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">البته کیفیت تحلیل مهم‌تر از عجله کردن است. اگر دانش‌آموز خسته است، می‌تواند ابتدا استراحت کند و سپس تحلیل را در چند بخش انجام دهد.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">لازم نیست تمام سؤال‌ها در یک جلسه بررسی شوند. می‌توان تحلیل را بر اساس درس‌ها و اولویت‌های مطالعاتی تقسیم کرد.</p>
          </section>

          <section id="duration" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">برای تحلیل آزمون چقدر زمان لازم است؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">مدت‌زمان تحلیل آزمون برای همه دانش‌آموزان یکسان نیست. این زمان به عوامل مختلفی بستگی دارد:</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">{["تعداد سؤال‌های آزمون", "سطح دشواری سؤال‌ها", "تعداد اشتباهات", "میزان تسلط دانش‌آموز", "تعداد درس‌های نیازمند بررسی", "سرعت دانش‌آموز در تحلیل و یادگیری"].map((item) => <li key={item} className="flex gap-2 text-sm leading-7 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={16}/>{item}</li>)}</ul>
            <p className="mt-3 text-sm leading-9 text-slate-600">بهتر است به جای تعیین یک زمان ثابت، تحلیل را تا زمانی ادامه دهید که علت اشتباهات مهم مشخص شود و برای اصلاح آن‌ها برنامه داشته باشید.</p>
          </section>

          <section id="notebook" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">دفترچه تحلیل آزمون چیست و چه کاربردی دارد؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">دفترچه تحلیل آزمون ابزاری برای ثبت اشتباهات، نکات مهم و تصمیم‌های مطالعاتی پس از هر آزمون است. این دفترچه کمک می‌کند دانش‌آموز اشتباهات تکراری خود را شناسایی کند و هنگام مرور، به نکات مهم دسترسی داشته باشد.</p>
            <p className="mt-3 text-sm leading-8 text-slate-600">پیشنهاد می‌شود برای هر سؤال مهم، اطلاعات زیر ثبت شود:</p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-right text-sm">
                <thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">عنوان</th><th className="px-4 py-3">توضیح</th></tr></thead>
                <tbody>{notebookFields.map(([title, body], index) => <tr key={title} className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}><td className="px-4 py-3 font-bold text-slate-700">{title}</td><td className="px-4 py-3 leading-7 text-slate-600">{body}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-9 text-slate-600">نکته مهم این است که دفترچه تحلیل نباید به مجموعه‌ای از پاسخ‌های تشریحی طولانی تبدیل شود. هدف اصلی آن ثبت نکات مهم و قابل استفاده در مرورهای بعدی است.</p>
          </section>

          <section id="mistakes" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">۷ اشتباه رایج دانش‌آموزان هنگام تحلیل آزمون</h2>
            <div className="mt-5 space-y-4">{commonMistakes.map(([title, body], index) => <div key={title} className="rounded-2xl bg-slate-50 p-4"><h3 className="font-extrabold text-slate-800">{index + 1}. {title}</h3><p className="mt-2 text-sm leading-8 text-slate-600">{body}</p></div>)}</div>
          </section>

          <section id="next-exam" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">چگونه از نتیجه تحلیل آزمون برای پیشرفت در آزمون بعدی استفاده کنیم؟</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">پس از پایان تحلیل، بهتر است سه اقدام مشخص انجام دهید:</p>
            <div className="mt-4 space-y-4">
              {[
                ["انتخاب اولویت‌ها", "مهم‌ترین ضعف‌هایی را که بیشترین تأثیر را بر عملکرد شما داشته‌اند مشخص کنید."],
                ["تعیین اقدام اصلاحی", "برای هر ضعف، یک راهکار مشخص در نظر بگیرید؛ مثلاً مطالعه مجدد، حل تست آموزشی یا مرور نکات."],
                ["بررسی نتیجه در آزمون بعدی", "در آزمون بعدی بررسی کنید آیا مشکل قبلی برطرف شده است یا همچنان به تمرین بیشتری نیاز دارید."],
              ].map(([title, body], index) => <div key={title} className="flex gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14233e] text-sm font-black text-amber-300">{index + 1}</span><div><h3 className="font-extrabold text-slate-800">{title}</h3><p className="mt-1 text-sm leading-8 text-slate-600">{body}</p></div></div>)}
            </div>
            <p className="mt-4 text-sm leading-8 text-slate-600">به این ترتیب، هر آزمون به فرصتی برای اصلاح و پیشرفت تبدیل می‌شود.</p>
          </section>

          <section id="counselor" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">نقش مشاور تحصیلی در تحلیل آزمون</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">گاهی دانش‌آموز با وجود بررسی پاسخ‌ها، نمی‌تواند علت اصلی افت عملکرد خود را تشخیص دهد یا نمی‌داند کدام ضعف را در اولویت قرار دهد. در چنین شرایطی، مشاور تحصیلی می‌تواند با بررسی کارنامه، پاسخ‌ها، وضعیت مطالعاتی و روند پیشرفت دانش‌آموز، به شناسایی مشکلات کمک کند.</p>
            <p className="mt-3 text-sm leading-8 text-slate-600">مشاور همچنین می‌تواند در موارد زیر نقش مؤثری داشته باشد:</p>
            <ul className="mt-3 space-y-2">{counselorTasks.map((item) => <li key={item} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={17}/>{item}</li>)}</ul>
            <p className="mt-4 text-sm leading-9 text-slate-600">البته هدف از مشاوره، وابسته کردن دانش‌آموز به دیگران نیست؛ بلکه کمک به او برای شناخت بهتر عملکرد و یادگیری مهارت تحلیل مستقل آزمون است.</p>
          </section>

          <section id="checklist" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">چک‌لیست تحلیل آزمون</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">پس از هر آزمون، موارد زیر را بررسی کنید:</p>
            <ul className="mt-4 space-y-3">{checklist.map((item) => <li key={item} className="flex gap-3 text-sm leading-8 text-slate-700"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-amber-400 bg-amber-50"><CheckCircle2 size={14} className="text-amber-700"/></span>{item}</li>)}</ul>
          </section>

          <section id="summary" className="mt-7 scroll-mt-24 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9">
            <h2 className="text-2xl font-black text-amber-300">جمع‌بندی</h2>
            <p className="mt-4 text-sm leading-9 text-slate-200">تحلیل آزمون یکی از مهم‌ترین بخش‌های مسیر موفقیت در کنکور است. شرکت در آزمون بدون بررسی دقیق عملکرد، فرصت ارزشمندی برای یادگیری و اصلاح اشتباهات را از بین می‌برد.</p>
            <p className="mt-3 text-sm leading-9 text-slate-200">دانش‌آموز موفق کسی نیست که هیچ‌وقت اشتباه نمی‌کند؛ بلکه کسی است که اشتباهات خود را می‌شناسد، از آن‌ها درس می‌گیرد و برای تکرار نشدنشان برنامه‌ریزی می‌کند.</p>
            <p className="mt-3 text-sm leading-9 text-slate-200">به یاد داشته باشید که هدف از تحلیل آزمون، سرزنش کردن خود به خاطر اشتباهات نیست؛ هدف این است که بدانید چرا اشتباه کرده‌اید و برای بهتر شدن چه کاری باید انجام دهید.</p>
          </section>
        </article>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست مقاله</h2></div>
            <nav className="mt-4 space-y-1 text-sm">{toc.map(([id, label]) => <a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav>
          </div>
          <div className="mt-4 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
            <img src="/images/exam-analysis.jpg" alt="تکنیک‌های آزمون دادن و موفقیت در امتحانات" width="1280" height="720" className="block h-auto w-full"/>
            <div className="p-4"><p className="font-black text-[#14233e]">تحلیل آزمون</p><p className="mt-2 text-sm leading-7 text-slate-600">با بررسی دقیق پاسخ‌ها و شناخت علت اشتباهات، برای آزمون بعدی هدفمندتر آماده شوید.</p></div>
          </div>
        </aside>
      </div>
    </main>
  );
}