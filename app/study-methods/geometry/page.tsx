import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock3, GraduationCap, Shapes } from "lucide-react";

const imageUrl = "https://s6.uupload.ir/files/file_00000000f000820ab95793c7034f20d1_zsq1p.jpg";
export const metadata: Metadata = {
  title: "روش مطالعه هندسه کنکور ۱۴۰۵ | راهنمای جامع رشته ریاضی",
  description: "راهنمای جامع روش مطالعه هندسه ۱ دهم، هندسه ۲ یازدهم و هندسه ۳ دوازدهم؛ اثبات، تشابه، دایره، ماتریس، مقاطع مخروطی و بردارها.",
  alternates: { canonical: "/study-methods/geometry" },
  openGraph: {
    title: "راهنمای جامع روش مطالعه هندسه کنکور ۱۴۰۵",
    description: "ویژه دانش‌آموزان رشته ریاضی و فیزیک؛ از هندسه دهم تا دوازدهم.",
    images: [{ url: imageUrl, width: 1536, height: 1024, alt: "اقلیمیدس؛ راهنمای روش مطالعه هندسه کنکور" }]
  }
};
type Pair = [string, string];
const grades: [string, string, string, Pair[]][] = [
  ["هندسه ۱", "پایه دهم", "۴ فصل", [
    ["۱. ترسیم‌های هندسی و استدلال", "ترسیم‌های هندسی، استدلال و اثبات گزاره‌ها."],
    ["۲. قضیه تالس، تشابه و کاربردهای آن", "نسبت و تناسب، قضیه تالس، تشابه مثلث‌ها و کاربردها."],
    ["۳. چندضلعی‌ها", "ویژگی چندضلعی‌ها، زاویه‌ها، محیط و مساحت."],
    ["۴. تجسم فضایی", "نقطه، خط، صفحه و تقویت تفکر تجسمی."]
  ]],
  ["هندسه ۲", "پایه یازدهم", "۳ فصل", [
    ["۱. دایره", "مفاهیم اولیه و زاویه‌ها در دایره، رابطه‌های طولی، چندضلعی‌های محاطی و محیطی."],
    ["۲. تبدیل‌های هندسی و کاربردها", "تبدیل‌های هندسی و کاربرد تبدیل‌ها."],
    ["۳. روابط طولی در مثلث", "قضیه سینوس‌ها، قضیه کسینوس‌ها، نیمسازها و قضیه هرون."]
  ]],
  ["هندسه ۳", "پایه دوازدهم", "۳ فصل", [
    ["۱. ماتریس و کاربردها", "ماتریس، اعمال روی ماتریس‌ها، وارون ماتریس و دترمینان."],
    ["۲. آشنایی با مقاطع مخروطی", "مکان هندسی، دایره، بیضی و سهمی."],
    ["۳. بردارها", "فضای سه‌بعدی، ضرب داخلی و ضرب خارجی بردارها."]
  ]]
];
const stages: Pair[] = [
  ["مرحله اول: یادگیری مفهومی", "تعریف‌ها را دقیق بخوانید، شکل‌های کتاب را خودتان دوباره رسم کنید، قضیه‌ها را با زبان خودتان توضیح دهید و شرایط کاربرد هر قضیه را بشناسید."],
  ["مرحله دوم: یادگیری اثبات‌ها", "فرض و حکم را جدا کنید؛ شکل مناسب رسم کنید؛ داده‌ها را روی شکل علامت بزنید؛ ارتباط فرض و حکم را پیدا کنید و دلیل هر مرحله را بنویسید."],
  ["مرحله سوم: حل تمرین تشریحی", "پس از آموزش، تمرین‌های کتاب درسی را مستقل حل کنید. در این مرحله هدف افزایش سرعت نیست؛ هدف فکر کردن و پیدا کردن مسیر حل است."],
  ["مرحله چهارم: تست آموزشی", "ابتدا بدون زمان تست بزنید، پاسخ تشریحی را بررسی کنید، نکات جدید را ثبت کنید و تست‌های غلط و نزده را دوباره حل کنید."],
  ["مرحله پنجم: تست زمان‌دار", "مجموعه‌ای از تست‌های یک مبحث را در زمان مشخص حل کنید و علاوه بر تعداد پاسخ صحیح، علت غلط‌ها و زمان هر سؤال را تحلیل کنید."]
];
const methods: Pair[] = [
  ["اثبات و استدلال", "تمرین نوشتن زنجیره استدلال و دلیل هر مرحله."],
  ["تشابه و تالس", "رسم شکل و مشخص کردن نسبت اضلاع متناظر."],
  ["چندضلعی‌ها", "تسلط بر ویژگی‌ها، زاویه‌ها و مساحت."],
  ["دایره", "رسم شکل و شناسایی روابط زاویه‌ای و طولی."],
  ["تبدیل‌های هندسی", "بررسی اثر انتقال، دوران و تقارن بر شکل."],
  ["روابط طولی مثلث", "تمرین کاربرد قضیه‌های سینوس، کسینوس و هرون."],
  ["ماتریس", "تسلط بر ترتیب اعمال و محاسبات."],
  ["مقاطع مخروطی", "شناخت شکل، معادله و ویژگی‌های هر مقطع."],
  ["بردارها", "رسم بردار و تمرین محاسبات در فضای سه‌بعدی."]
];
const session: Pair[] = [
  ["۱۰ دقیقه", "مرور جلسه قبل"],
  ["۳۰ دقیقه", "آموزش مفهومی"],
  ["۲۵ دقیقه", "حل تمرین تشریحی"],
  ["۳۰ دقیقه", "تست آموزشی"],
  ["۱۵ دقیقه", "تحلیل تست‌ها"],
  ["۱۰ دقیقه", "مرور نکات"]
];
const levels: Pair[] = [
  ["ضعیف", "آموزش مفهومی، تمرین کتاب و مسائل ساده."],
  ["متوسط", "تسلط بر قضیه‌ها، تمرین متنوع و تست آموزشی."],
  ["خوب", "تست ترکیبی، زمان‌دار و تحلیل عمیق."],
  ["قوی", "مسائل چندمرحله‌ای، تست‌های دشوار و مرور جامع."]
];
const mistakes = [
  "حفظ کردن قضیه‌ها بدون درک کاربرد آن‌ها",
  "رسم شکل نادرست یا ناقص",
  "حذف مراحل استدلال",
  "نگاه کردن زودهنگام به پاسخ تشریحی",
  "بی‌توجهی به پیش‌نیازهای هندسه دهم",
  "حل تست‌های زیاد بدون تحلیل اشتباهات",
  "تمرکز صرف بر فرمول‌ها و نادیده گرفتن مفهوم هندسی"
];
const nav: Pair[] = [
  ["identity", "شناخت درس هندسه"], ["books", "شناسنامه و فصل‌بندی"], ["method", "روش اصولی مطالعه"],
  ["topics", "روش مطالعه مباحث"], ["session", "برنامه ۱۲۰ دقیقه‌ای"], ["analysis", "دفتر تحلیل تست"],
  ["levels", "راهبرد براساس سطح"], ["mistakes", "اشتباهات رایج"], ["sources", "منابع و جمع‌بندی"]
];
function Section({id,title,children}:{id:string;title:string;children:React.ReactNode}) {
  return <section id={id} className="mt-7 scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9"><h2 className="text-xl font-black leading-9 text-[#14233e] sm:text-2xl">{title}</h2><div className="mt-4 space-y-3 text-sm leading-9 text-slate-600">{children}</div></section>;
}
export default function GeometryStudyMethodPage() {
  return <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
    <header className="relative overflow-hidden bg-[#101d35] text-white"><div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"/><div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
      <Link href="/study-methods" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-white"><ArrowRight size={17}/> بازگشت به روش مطالعه</Link>
      <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300"><span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">روش مطالعه دروس کنکور</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۵ دقیقه مطالعه</span></div>
      <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">راهنمای جامع روش مطالعه هندسه</h1>
      <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">ویژه دانش‌آموزان رشته ریاضی و فیزیک؛ شامل هندسه ۱ پایه دهم، هندسه ۲ پایه یازدهم و هندسه ۳ پایه دوازدهم.</p>
      <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">راهنمای آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">ویژه داوطلبان کنکور ۱۴۰۵</p></div></div>
    </div></header>
    <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8"><img src={imageUrl} alt="اقلیمیدس؛ راهنمای جامع روش مطالعه هندسه کنکور" width="1536" height="1024" fetchPriority="high" className="h-auto max-h-[560px] w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-200"/></div>
    <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
      <article className="min-w-0">
        <Section id="identity" title="۱. شناخت درس هندسه"><p>هندسه برخلاف تصور بسیاری از دانش‌آموزان، صرفاً درس حفظ کردن قضیه‌ها و فرمول‌ها نیست. موفقیت در آن به سه مهارت وابسته است:</p><ul className="list-disc space-y-1 pr-6"><li>درک دقیق شکل‌ها و روابط هندسی</li><li>توانایی استدلال و اثبات</li><li>تشخیص روش مناسب برای حل مسئله</li></ul></Section>
        <Section id="books" title="۲. شناسنامه درس و فصل‌بندی کتاب‌ها"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[360px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">کتاب</th><th className="px-4 py-3">پایه</th><th className="px-4 py-3">تعداد فصل</th></tr></thead><tbody>{grades.map(([book,grade,count],i)=><tr key={book} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{book}</th><td className="px-4 py-3">{grade}</td><td className="px-4 py-3">{count}</td></tr>)}</tbody></table></div>{grades.map(([book,grade,count,items],i)=><div key={book} className="mt-6"><h3 className="font-black text-[#14233e]">{book} ـ {grade}</h3><div className="mt-3 space-y-3">{items.map(([name,desc])=><div key={name} className="rounded-2xl border border-slate-100 p-4"><h4 className="font-bold text-slate-800">{name}</h4><p>{desc}</p></div>)}</div>{i===0?<p className="mt-3 rounded-xl bg-amber-50 p-4 text-amber-950">نکته مطالعاتی: هندسه دهم پایه اصلی استدلال و اثبات در سال‌های بعد است. دانش‌آموز باید بتواند دلیل هر مرحله از یک اثبات را توضیح دهد.</p>:null}{i===1?<p className="mt-3 rounded-xl bg-amber-50 p-4 text-amber-950">نکته مطالعاتی: رسم شکل دقیق و تشخیص روابط زاویه‌ای و طولی اهمیت زیادی دارد. هر قضیه را همراه با شکل و چند مسئله متنوع یاد بگیرید.</p>:null}{i===2?<p className="mt-3 rounded-xl bg-amber-50 p-4 text-amber-950">نکته مطالعاتی: هندسه دوازدهم ترکیبی از محاسبات جبری، تجسم هندسی و تحلیل روابط است. برای موفقیت در این پایه باید جبر و معادله نیز به اندازه کافی تقویت شده باشد.</p>:null}</div>)}</Section>
        <Section id="method" title="۳. روش اصولی مطالعه هندسه">{stages.map(([title,desc])=><div key={title} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black text-[#14233e]">{title}</h3><p className="mt-2">{desc}</p></div>)}</Section>
        <Section id="topics" title="۴. روش مطالعه اختصاصی مباحث هندسه"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[420px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">مبحث</th><th className="px-4 py-3">روش پیشنهادی</th></tr></thead><tbody>{methods.map(([topic,method],i)=><tr key={topic} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{topic}</th><td className="px-4 py-3">{method}</td></tr>)}</tbody></table></div></Section>
        <Section id="session" title="۵. برنامه پیشنهادی یک جلسه ۱۲۰ دقیقه‌ای"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">زمان</th><th className="px-4 py-3">فعالیت</th></tr></thead><tbody>{session.map(([time,task],i)=><tr key={task} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{time}</th><td className="px-4 py-3">{task}</td></tr>)}</tbody></table></div></Section>
        <Section id="analysis" title="۶. دفتر تحلیل تست هندسه"><p>برای هر تست مهم یا اشتباه، موارد زیر ثبت شود:</p><ul className="list-disc space-y-1 pr-6"><li>نام فصل و مبحث</li><li>تیپ سؤال</li><li>علت اشتباه</li><li>قضیه یا فرمول مورد استفاده</li><li>راه‌حل صحیح</li><li>نکته قابل استفاده در تست‌های مشابه</li></ul><p>تست‌های غلط و نزده را پس از فاصله زمانی دوباره، بدون نگاه به پاسخ، حل کنید.</p></Section>
        <Section id="levels" title="۷. راهبرد مطالعه براساس سطح دانش‌آموز"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[360px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">سطح</th><th className="px-4 py-3">اولویت</th></tr></thead><tbody>{levels.map(([level,priority],i)=><tr key={level} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{level}</th><td className="px-4 py-3">{priority}</td></tr>)}</tbody></table></div></Section>
        <Section id="mistakes" title="۸. اشتباهات رایج دانش‌آموزان"><ul className="list-disc space-y-2 pr-6">{mistakes.map(item=><li key={item}>{item}</li>)}</ul></Section>
        <Section id="sources" title="۹. منابع و توصیه‌های نهایی"><ul className="list-disc space-y-2 pr-6"><li>کتاب درسی، مرجع اصلی آموزش و تعریف‌هاست.</li><li>یک منبع آموزشی متناسب با سطح دانش‌آموز انتخاب شود.</li><li>برای تست‌زنی، ابتدا تست‌های آموزشی و سپس تست‌های استاندارد کنکوری استفاده شود.</li><li>تست‌های غلط و نزده باید در فاصله‌های زمانی مشخص مجدداً حل شوند.</li><li>مرور شکل‌ها، قضیه‌ها و اثبات‌ها باید در برنامه هفتگی قرار بگیرد.</li></ul><p className="mt-4 rounded-xl bg-amber-50 p-4 text-amber-950">هندسه درسی است که با دیدن، رسم کردن، فکر کردن و استدلال کردن یاد گرفته می‌شود. دانش‌آموزی که بتواند یک شکل را درست تحلیل کند و ارتباط بین اجزای آن را تشخیص دهد، مسیر موفقیت در این درس را پیدا کرده است.</p><p className="text-xs text-slate-500">یادداشت تحریریه: فصل‌بندی و ریزموضوع‌ها باید با نسخه رسمی کتاب‌های درسی سال تحصیلی ۱۴۰۶–۱۴۰۵ تطبیق داده شوند.</p></Section>
      </article>
      <aside className="h-fit lg:sticky lg:top-28"><div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست راهنما</h2></div><nav className="mt-4 space-y-1 text-sm">{nav.map(([id,label])=><a key={id} href={"#"+id} className="block rounded-xl px-3 py-2.5 text-slate-600 hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div><div className="mt-4 rounded-3xl border border-amber-100 bg-amber-50/70 p-5"><div className="flex items-center gap-2 font-black text-[#14233e]"><Shapes size={18}/> نکته کلیدی</div><p className="mt-2 text-sm leading-7 text-slate-600">در هندسه فقط به جواب نهایی اکتفا نکن؛ شکل، فرض، حکم و دلیل هر مرحله را روشن بنویس.</p></div></aside>
    </div>
  </main>;
}
