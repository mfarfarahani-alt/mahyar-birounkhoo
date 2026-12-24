import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock3, GraduationCap, ChartNoAxesCombined } from "lucide-react";

const imageUrl = "https://s6.uupload.ir/files/file_0000000009348210a44eaf7f35df78fc_4ew3b.jpg";
export const metadata: Metadata = {
  title: "روش مطالعه آمار و احتمال کنکور ۱۴۰۵ | راهنمای جامع",
  description: "راهنمای جامع آمار و احتمال یازدهم؛ مبانی ریاضیات، منطق و مجموعه‌ها، احتمال، آمار توصیفی و آمار استنباطی.",
  alternates: { canonical: "/study-methods/statistics-probability" },
  openGraph: {
    title: "راهنمای جامع روش مطالعه آمار و احتمال کنکور ۱۴۰۵",
    description: "ویژه دانش‌آموزان پایه یازدهم رشته ریاضی و فیزیک؛ مبانی ریاضیات، احتمال و آمار.",
    images: [{ url: imageUrl, width: 1536, height: 1024, alt: "راهنمای روش مطالعه آمار و احتمال کنکور" }]
  }
};
type Pair = [string, string];
const chapters: [string, string, string, Pair[]][] = [
  ["فصل اول: آشنایی با مبانی ریاضیات", "۳ درس", "منطق ریاضی و مجموعه‌ها", [
    ["درس اول: آشنایی با منطق ریاضی", "مفهوم گزاره و ارزش صدق؛ نقیض گزاره و ترکیب گزاره‌ها؛ ترکیب عطفی و فصلی؛ ترکیب شرطی و دوشرطی؛ جدول ارزش گزاره‌ها؛ عکس و عکس نقیض؛ گزاره‌نما و سورهای عمومی و وجودی."],
    ["درس دوم: مجموعه و زیرمجموعه", "مفهوم مجموعه و عضو؛ زیرمجموعه و مجموعه توانی؛ تعداد زیرمجموعه‌ها؛ برابری دو مجموعه؛ روش عضوگیری دلخواه."],
    ["درس سوم: قوانین و اعمال بین مجموعه‌ها (جبر مجموعه‌ها)", "اجتماع و اشتراک؛ تفاضل و متمم مجموعه‌ها؛ قوانین جبر مجموعه‌ها؛ قوانین دمورگان؛ ضرب دکارتی دو مجموعه."]
  ]],
  ["فصل دوم: احتمال", "۴ درس", "مبانی احتمال، احتمال شرطی و استقلال", [
    ["درس اول: مبانی احتمال", "فضای نمونه و پیشامد؛ پیشامدهای ناسازگار؛ اصول احتمال؛ احتمال اجتماع و متمم پیشامدها."],
    ["درس دوم: احتمال غیرهم‌شانس", "آزمایش‌های غیرهم‌شانس؛ محاسبه احتمال در حالت‌های غیرهم‌شانس؛ احتمال با استفاده از نسبت و وزن حالت‌ها."],
    ["درس سوم: احتمال شرطی", "مفهوم احتمال شرطی؛ کاهش فضای نمونه؛ قانون ضرب احتمال؛ قانون احتمال کل و قضیه بیز."],
    ["درس چهارم: پیشامدهای مستقل و وابسته", "مفهوم استقلال پیشامدها؛ تشخیص پیشامدهای مستقل و وابسته؛ رابطه احتمال پیشامدهای مستقل؛ آزمایش‌های متوالی با جایگذاری و بدون جایگذاری."]
  ]],
  ["فصل سوم: آمار توصیفی", "۳ درس", "نمایش داده‌ها و معیارهای آماری", [
    ["درس اول: توصیف و نمایش داده‌ها", "انواع داده‌ها؛ جدول فراوانی؛ نمودارهای آماری؛ نمودار میله‌ای و دایره‌ای؛ نمایش و تفسیر داده‌ها."],
    ["درس دوم: معیارهای گرایش به مرکز", "میانگین؛ میانه؛ نما یا مد؛ مقایسه معیارهای گرایش به مرکز."],
    ["درس سوم: معیارهای پراکندگی", "دامنه تغییرات؛ واریانس؛ انحراف معیار؛ ضریب تغییرات؛ نمودار جعبه‌ای و تحلیل پراکندگی."]
  ]],
  ["فصل چهارم: آمار استنباطی", "۲ درس", "گردآوری داده‌ها و برآورد", [
    ["درس اول: گردآوری داده‌ها", "جامعه آماری و نمونه؛ روش‌های گردآوری داده؛ نمونه‌گیری و نمونه تصادفی؛ خطاهای نمونه‌گیری و سوگیری."],
    ["درس دوم: برآورد", "مفهوم برآورد؛ برآورد پارامترهای جامعه؛ برآورد نقطه‌ای و بازه‌ای؛ تفسیر نتایج برآورد."]
  ]]
];
const stages: Pair[] = [
  ["مرحله اول: یادگیری مفهومی", "ابتدا متن کتاب درسی را مطالعه کنید. تعریف‌ها و اصطلاحات را دقیق یاد بگیرید، مثال‌های کتاب را خودتان حل کنید و برای هر مفهوم یک مثال کاربردی بسازید."],
  ["مرحله دوم: تسلط بر فرمول‌ها", "برای هر فرمول، مفهوم آن، شرایط استفاده و اطلاعات موردنیاز را بشناسید. فرمول‌ها را همراه با یک مثال در دفتر خلاصه‌نویسی ثبت کنید."],
  ["مرحله سوم: حل تمرین تشریحی", "پس از آموزش هر مبحث، تمرین‌های کتاب را بدون نگاه کردن به پاسخ حل کنید. مراحل محاسبات و استدلال را منظم بنویسید."],
  ["مرحله چهارم: تست آموزشی", "ابتدا تست‌ها را بدون زمان حل کنید، سپس پاسخ را بررسی کنید، نکات جدید را یادداشت کنید و تست‌های غلط و نزده را دوباره حل کنید."],
  ["مرحله پنجم: تست زمان‌دار", "نوع سؤال را سریع تشخیص دهید و روش مناسب را انتخاب کنید. در پایان آزمون، اشتباهات مفهومی، محاسباتی و بی‌دقتی را جداگانه بررسی کنید."]
];
const methods: Pair[] = [
  ["مبانی ریاضیات", "تسلط بر منطق، جدول ارزش گزاره‌ها، نقیض و قوانین مجموعه‌ها."],
  ["احتمال", "رسم فضای نمونه، استفاده از درخت احتمال و تشخیص دقیق شرایط مسئله."],
  ["آمار توصیفی", "یادگیری فرمول‌ها و تمرین تحلیل نمودار، داده، میانگین و واریانس."],
  ["آمار استنباطی", "درک تفاوت جامعه و نمونه و تفسیر مفهوم برآورد."]
];
const session: Pair[] = [
  ["مرور جلسه قبل", "۱۰ دقیقه"],
  ["آموزش مفهومی", "۳۰ دقیقه"],
  ["حل تمرین تشریحی", "۲۵ دقیقه"],
  ["تست آموزشی", "۳۰ دقیقه"],
  ["تحلیل تست‌ها", "۱۵ دقیقه"],
  ["مرور نکات", "۱۰ دقیقه"]
];
const levels: Pair[] = [
  ["ضعیف", "یادگیری مفاهیم، فرمول‌های پایه و مثال‌های کتاب."],
  ["متوسط", "حل تمرین متنوع و تست آموزشی."],
  ["خوب", "تست ترکیبی و زمان‌دار و تحلیل دقیق."],
  ["قوی", "مسائل چندمرحله‌ای، تست‌های دشوار و آزمون جامع."]
];
const mistakes = [
  "حفظ کردن فرمول‌ها بدون شناخت کاربرد آن‌ها",
  "اشتباه در تشخیص پیشامدهای مستقل و وابسته",
  "جابه‌جا گرفتن احتمال شرطی",
  "بی‌دقتی در رسم فضای نمونه",
  "اشتباه محاسباتی در میانگین و واریانس",
  "تفسیر نادرست نمودارهای آماری",
  "اشتباه گرفتن جامعه آماری با نمونه",
  "حل تست‌های زیاد بدون تحلیل پاسخ‌های غلط"
];
const nav: Pair[] = [
  ["identity", "شناسنامه درس"], ["chapters", "فصل‌بندی و زیرمبحث‌ها"], ["method", "روش اصولی مطالعه"],
  ["topics", "روش مطالعه فصل‌ها"], ["session", "برنامه ۱۲۰ دقیقه‌ای"], ["analysis", "دفتر تحلیل تست"],
  ["levels", "راهبرد براساس سطح"], ["mistakes", "اشتباهات رایج"], ["sources", "منابع و جمع‌بندی"]
];
function Section({id,title,children}:{id:string;title:string;children:React.ReactNode}) {
  return <section id={id} className="mt-7 scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9"><h2 className="text-xl font-black leading-9 text-[#14233e] sm:text-2xl">{title}</h2><div className="mt-4 space-y-3 text-sm leading-9 text-slate-600">{children}</div></section>;
}
export default function StatisticsProbabilityStudyMethodPage() {
  return <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
    <header className="relative overflow-hidden bg-[#101d35] text-white"><div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"/><div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
      <Link href="/study-methods" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-white"><ArrowRight size={17}/> بازگشت به روش مطالعه</Link>
      <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300"><span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">روش مطالعه دروس کنکور</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۵ دقیقه مطالعه</span></div>
      <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">راهنمای جامع روش مطالعه آمار و احتمال</h1>
      <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">ویژه دانش‌آموزان پایه یازدهم رشته ریاضی و فیزیک؛ مبانی ریاضیات، احتمال، آمار توصیفی و آمار استنباطی.</p>
      <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">راهنمای آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">ویژه داوطلبان کنکور ۱۴۰۵</p></div></div>
    </div></header>
    <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8"><img src={imageUrl} alt="راهنمای جامع روش مطالعه آمار و احتمال کنکور" width="1536" height="1024" fetchPriority="high" className="h-auto max-h-[560px] w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-200"/></div>
    <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
      <article className="min-w-0">
        <Section id="identity" title="۱. شناسنامه درس آمار و احتمال"><p>کتاب آمار و احتمال پایه یازدهم رشته ریاضی و فیزیک دارای ۴ فصل و ۱۲ درس است. محورهای اصلی آن مبانی ریاضیات، احتمال، آمار توصیفی و آمار استنباطی هستند.</p><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[400px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">فصل</th><th className="px-4 py-3">تعداد درس</th><th className="px-4 py-3">محور اصلی</th></tr></thead><tbody>{chapters.map(([name,count,axis],i)=><tr key={name} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{name}</th><td className="px-4 py-3">{count}</td><td className="px-4 py-3">{axis}</td></tr>)}</tbody></table></div></Section>
        <Section id="chapters" title="۲. فصل‌بندی و زیرمبحث‌ها">{chapters.map(([name,count,axis,lessons])=><div key={name} className="mt-5"><h3 className="font-black text-[#14233e]">{name} <span className="text-xs font-medium text-slate-500">({count})</span></h3><div className="mt-3 space-y-3">{lessons.map(([lesson,desc])=><div key={lesson} className="rounded-2xl border border-slate-100 p-4"><h4 className="font-bold text-slate-800">{lesson}</h4><p className="mt-2">{desc}</p></div>)}</div></div>)}</Section>
        <Section id="method" title="۳. روش اصولی مطالعه آمار و احتمال">{stages.map(([title,desc])=><div key={title} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black text-[#14233e]">{title}</h3><p className="mt-2">{desc}</p></div>)}</Section>
        <Section id="topics" title="۴. روش مطالعه اختصاصی هر فصل"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[380px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">فصل</th><th className="px-4 py-3">راهبرد پیشنهادی</th></tr></thead><tbody>{methods.map(([topic,method],i)=><tr key={topic} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{topic}</th><td className="px-4 py-3">{method}</td></tr>)}</tbody></table></div><p className="rounded-xl bg-amber-50 p-4 text-amber-950">نکات مهم: در منطق ریاضی، جدول ارزش گزاره‌ها را جدی بگیرید. در احتمال شرطی، تفاوت احتمال A به شرط B و احتمال B به شرط A را به‌خوبی یاد بگیرید. در آمار توصیفی، مفهوم میانگین و واریانس را درک کنید. در آمار استنباطی، تفاوت جامعه آماری و نمونه را با مثال تمرین کنید.</p></Section>
        <Section id="session" title="۵. برنامه پیشنهادی یک جلسه ۱۲۰ دقیقه‌ای"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">فعالیت</th><th className="px-4 py-3">زمان</th></tr></thead><tbody>{session.map(([task,time],i)=><tr key={task} className={i%2===0?"bg-slate-50":"bg-white"}><td className="px-4 py-3">{task}</td><th className="px-4 py-3">{time}</th></tr>)}</tbody></table></div></Section>
        <Section id="analysis" title="۶. دفتر تحلیل تست آمار و احتمال"><p>برای هر تست مهم، موارد زیر ثبت شود:</p><ul className="list-disc space-y-1 pr-6"><li>فصل و مبحث سؤال</li><li>نوع سؤال و تیپ آن</li><li>فرمول یا مفهوم مورد استفاده</li><li>علت اشتباه</li><li>راه‌حل صحیح</li><li>نکته کلیدی برای تست‌های مشابه</li></ul></Section>
        <Section id="mistakes" title="۷. اشتباهات رایج دانش‌آموزان"><ul className="list-disc space-y-2 pr-6">{mistakes.map(item=><li key={item}>{item}</li>)}</ul></Section>
        <Section id="levels" title="۸. راهبرد مطالعه براساس سطح دانش‌آموز"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[360px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">سطح</th><th className="px-4 py-3">اولویت مطالعاتی</th></tr></thead><tbody>{levels.map(([level,priority],i)=><tr key={level} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{level}</th><td className="px-4 py-3">{priority}</td></tr>)}</tbody></table></div></Section>
        <Section id="sources" title="۹. منابع و توصیه‌های نهایی"><ul className="list-disc space-y-2 pr-6"><li>کتاب درسی را مرجع اصلی آموزش قرار دهید.</li><li>از یک منبع تست متناسب با سطح خود استفاده کنید.</li><li>پس از پایان هر فصل، آزمون جمع‌بندی برگزار کنید.</li><li>فرمول‌ها را همراه با مثال مرور کنید.</li><li>تست‌های غلط و نزده را در برنامه مرور هفتگی قرار دهید.</li><li>برای مباحث احتمال، رسم نمودار درختی را تمرین کنید.</li><li>برای آمار، محاسبات را با دقت و نظم انجام دهید.</li></ul><p className="mt-4 rounded-xl bg-amber-50 p-4 text-amber-950">موفقیت در آمار و احتمال با ترکیب درک مفهومی، محاسبات دقیق و تحلیل درست مسئله به دست می‌آید. دانش‌آموزی که بتواند شرایط سؤال را به زبان ریاضی تبدیل کند، در حل مسائل این درس عملکرد بسیار بهتری خواهد داشت.</p></Section>
      </article>
      <aside className="h-fit lg:sticky lg:top-28"><div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست راهنما</h2></div><nav className="mt-4 space-y-1 text-sm">{nav.map(([id,label])=><a key={id} href={"#"+id} className="block rounded-xl px-3 py-2.5 text-slate-600 hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div><div className="mt-4 rounded-3xl border border-amber-100 bg-amber-50/70 p-5"><div className="flex items-center gap-2 font-black text-[#14233e]"><ChartNoAxesCombined size={18}/> نکته کلیدی</div><p className="mt-2 text-sm leading-7 text-slate-600">در احتمال شرطی، ابتدا فضای نمونه را با توجه به شرط مسئله محدود کنید و سپس احتمال را محاسبه کنید.</p></div></aside>
    </div>
  </main>;
}
