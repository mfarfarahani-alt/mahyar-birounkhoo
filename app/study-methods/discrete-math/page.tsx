import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock3, GraduationCap, Network, Calculator } from "lucide-react";

const imageUrl = "https://s6.uupload.ir/files/file_000000006af8820a922c1091cdd5e13b_nctq5.jpg";
export const metadata: Metadata = {
  title: "روش مطالعه ریاضیات گسسته کنکور ۱۴۰۵ | راهنمای جامع",
  description: "راهنمای جامع ریاضیات گسسته دوازدهم؛ نظریه اعداد، بخش‌پذیری، هم‌نهشتی، گراف و مدل‌سازی، ترکیبیات و روش‌های شمارش.",
  alternates: { canonical: "/study-methods/discrete-math" },
  openGraph: {
    title: "راهنمای جامع روش مطالعه ریاضیات گسسته کنکور ۱۴۰۵",
    description: "ویژه دانش‌آموزان پایه دوازدهم رشته ریاضی و فیزیک؛ نظریه اعداد، گراف و ترکیبیات.",
    images: [{ url: imageUrl, width: 1536, height: 1024, alt: "راهنمای روش مطالعه ریاضیات گسسته کنکور" }]
  }
};
type Pair = [string, string];
const chapters: [string, string, string, Pair[]][] = [
  ["فصل اول: آشنایی با نظریه اعداد", "۳ درس", "استدلال ریاضی، بخش‌پذیری و هم‌نهشتی", [
    ["درس اول: استدلال ریاضی", "گزاره و ارزش صدق؛ شرطی و دوشرطی؛ عکس، عکس نقیض و نقیض؛ روش‌های اثبات مستقیم و غیرمستقیم؛ اثبات با مثال نقض؛ استدلال و اثبات ریاضی."],
    ["درس دوم: بخش‌پذیری در اعداد صحیح", "مفهوم بخش‌پذیری و ویژگی‌های آن؛ بزرگ‌ترین مقسوم‌علیه مشترک و کوچک‌ترین مضرب مشترک؛ الگوریتم تقسیم؛ کاربردهای بخش‌پذیری."],
    ["درس سوم: هم‌نهشتی در اعداد صحیح و کاربردها", "مفهوم هم‌نهشتی؛ خواص هم‌نهشتی؛ محاسبات پیمانه‌ای؛ معادلات هم‌نهشتی؛ کاربرد هم‌نهشتی در حل مسائل."]
  ]],
  ["فصل دوم: گراف و مدل‌سازی", "۲ درس", "معرفی گراف و مدل‌سازی با گراف", [
    ["درس اول: معرفی گراف", "مفهوم گراف، رأس و یال؛ درجه رأس؛ مسیر و دور؛ گراف همبند؛ انواع گراف و ویژگی‌های آن‌ها."],
    ["درس دوم: مدل‌سازی با گراف", "تبدیل مسائل واقعی به گراف؛ بررسی مسیرها و ارتباط‌ها؛ کاربرد گراف در مسائل مختلف؛ تحلیل ساختار شبکه‌ها."]
  ]],
  ["فصل سوم: ترکیبیات (شمارش)", "۲ درس", "مباحث ترکیبیاتی و روش‌های شمارش", [
    ["درس اول: مباحثی در ترکیبیات", "اصول شمارش؛ اصل جمع و ضرب؛ شمارش حالت‌های مختلف؛ مسائل ترکیبیاتی."],
    ["درس دوم: روش‌هایی برای شمارش", "جایگشت؛ ترکیب؛ شمارش با شرایط خاص؛ شمارش حالت‌های محدودشده؛ انتخاب روش مناسب برای شمارش."]
  ]]
];
const stages: Pair[] = [
  ["مرحله اول: یادگیری مفهومی", "متن کتاب درسی را با دقت مطالعه کنید. مثال‌های کتاب را خودتان حل کنید، تعریف‌ها و قضیه‌ها را با زبان ساده بازنویسی کنید و برای هر مفهوم یک مثال ساده بسازید."],
  ["مرحله دوم: تسلط بر اثبات‌ها", "در فصل نظریه اعداد، فرض مسئله را تشخیص دهید، حکم را مشخص کنید، روش مناسب اثبات را انتخاب کنید، مراحل استدلال را منظم بنویسید و برای رد گزاره‌های نادرست از مثال نقض استفاده کنید."],
  ["مرحله سوم: حل تمرین تشریحی", "پس از آموزش هر مبحث، تمرین‌های کتاب درسی را بدون نگاه کردن به پاسخ حل کنید. به‌ویژه در فصل اول، نوشتن مراحل استدلال اهمیت زیادی دارد."],
  ["مرحله چهارم: تست آموزشی", "تست‌ها را ابتدا بدون زمان حل کنید، نکات جدید را ثبت کنید، پاسخ تشریحی را بررسی کنید و تست‌های غلط و نزده را مجدداً حل کنید."],
  ["مرحله پنجم: تست زمان‌دار", "مجموعه‌ای از تست‌های یک مبحث را در زمان مشخص حل کنید. سپس علت اشتباهات و زمان صرف‌شده برای هر سؤال را بررسی کنید."]
];
const methods: Pair[] = [
  ["نظریه اعداد", "تسلط بر تعریف‌ها، قضیه‌ها، اثبات و محاسبات؛ تمرین بخش‌پذیری و هم‌نهشتی و نوشتن منظم استدلال."],
  ["گراف و مدل‌سازی", "رسم گراف، تحلیل رأس‌ها و یال‌ها، بررسی مسیر و دور و تبدیل مسئله واقعی به یک مدل گرافی."],
  ["ترکیبیات", "تشخیص اصل شمارش مناسب، تفکیک حالت‌ها و تحلیل دقیق شرایط مسئله پیش از انتخاب فرمول."]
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
  ["ضعیف", "آموزش مفاهیم پایه، مثال‌های کتاب و تمرین ساده."],
  ["متوسط", "تسلط بر قضیه‌ها، حل تمرین متنوع و تست آموزشی."],
  ["خوب", "تست ترکیبی، مسائل چندمرحله‌ای و زمان‌دار."],
  ["قوی", "تست‌های دشوار، تحلیل عمیق و آزمون جامع."]
];
const mistakes = [
  "حفظ کردن قضیه‌ها بدون درک کاربرد آن‌ها",
  "ضعف در نوشتن اثبات‌های ریاضی",
  "اشتباه در تشخیص رابطه بخش‌پذیری و هم‌نهشتی",
  "رسم نادرست گراف یا بی‌توجهی به ویژگی‌های آن",
  "انتخاب فرمول شمارش بدون تحلیل شرایط سؤال",
  "بی‌توجهی به ترتیب‌دار یا ترتیب‌ندار بودن انتخاب‌ها",
  "حل تست‌های زیاد بدون بررسی پاسخ‌های غلط"
];
const nav: Pair[] = [
  ["identity", "شناخت درس گسسته"], ["chapters", "شناسنامه و فصل‌بندی"], ["method", "روش اصولی مطالعه"],
  ["topics", "روش مطالعه فصل‌ها"], ["session", "برنامه ۱۲۰ دقیقه‌ای"], ["analysis", "دفتر تحلیل تست"],
  ["levels", "راهبرد براساس سطح"], ["mistakes", "اشتباهات رایج"], ["sources", "منابع و جمع‌بندی"]
];
function Section({id,title,children}:{id:string;title:string;children:React.ReactNode}) {
  return <section id={id} className="mt-7 scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9"><h2 className="text-xl font-black leading-9 text-[#14233e] sm:text-2xl">{title}</h2><div className="mt-4 space-y-3 text-sm leading-9 text-slate-600">{children}</div></section>;
}
export default function DiscreteMathStudyMethodPage() {
  return <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
    <header className="relative overflow-hidden bg-[#101d35] text-white"><div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"/><div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
      <Link href="/study-methods" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-white"><ArrowRight size={17}/> بازگشت به روش مطالعه</Link>
      <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300"><span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">روش مطالعه دروس کنکور</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۵ دقیقه مطالعه</span></div>
      <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">راهنمای جامع روش مطالعه ریاضیات گسسته</h1>
      <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">ویژه دانش‌آموزان پایه دوازدهم رشته ریاضی و فیزیک؛ نظریه اعداد، گراف و مدل‌سازی و ترکیبیات.</p>
      <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">راهنمای آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">ویژه داوطلبان کنکور ۱۴۰۵</p></div></div>
    </div></header>
    <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8"><img src={imageUrl} alt="راهنمای جامع روش مطالعه ریاضیات گسسته کنکور" width="1536" height="1024" fetchPriority="high" className="h-auto max-h-[560px] w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-200"/></div>
    <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
      <article className="min-w-0">
        <Section id="identity" title="۱. شناسنامه درس ریاضیات گسسته"><p>کتاب ریاضیات گسسته پایه دوازدهم دارای ۳ فصل اصلی و ۷ درس است. محورهای اصلی آن نظریه اعداد، گراف و ترکیبیات هستند.</p><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[400px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">فصل</th><th className="px-4 py-3">تعداد درس</th><th className="px-4 py-3">محور اصلی</th></tr></thead><tbody>{chapters.map(([name,count,axis],i)=><tr key={name} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{name}</th><td className="px-4 py-3">{count}</td><td className="px-4 py-3">{axis}</td></tr>)}</tbody></table></div></Section>
        <Section id="chapters" title="۲. فصل‌بندی و زیرمبحث‌ها">{chapters.map(([name,count,axis,lessons],i)=><div key={name} className="mt-5"><h3 className="font-black text-[#14233e]">{name} <span className="text-xs font-medium text-slate-500">({count})</span></h3><div className="mt-3 space-y-3">{lessons.map(([lesson,desc])=><div key={lesson} className="rounded-2xl border border-slate-100 p-4"><h4 className="font-bold text-slate-800">{lesson}</h4><p className="mt-2">{desc}</p></div>)}</div></div>)}</Section>
        <Section id="method" title="۳. روش اصولی مطالعه گسسته">{stages.map(([title,desc])=><div key={title} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black text-[#14233e]">{title}</h3><p className="mt-2">{desc}</p></div>)}</Section>
        <Section id="topics" title="۴. روش مطالعه اختصاصی هر فصل"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[380px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">فصل</th><th className="px-4 py-3">راهبرد مطالعه</th></tr></thead><tbody>{methods.map(([topic,method],i)=><tr key={topic} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{topic}</th><td className="px-4 py-3">{method}</td></tr>)}</tbody></table></div><p className="rounded-xl bg-amber-50 p-4 text-amber-950">نکته مهم: در ترکیبیات، یکی از مهم‌ترین مهارت‌ها تشخیص تفاوت بین ترتیب‌دار بودن و ترتیب‌ندار بودن انتخاب‌هاست. بسیاری از اشتباهات از انتخاب فرمول بدون تحلیل صورت سؤال ناشی می‌شود.</p></Section>
        <Section id="session" title="۵. برنامه پیشنهادی یک جلسه ۱۲۰ دقیقه‌ای"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">فعالیت</th><th className="px-4 py-3">زمان</th></tr></thead><tbody>{session.map(([time,task],i)=><tr key={task} className={i%2===0?"bg-slate-50":"bg-white"}><td className="px-4 py-3">{task}</td><th className="px-4 py-3">{time}</th></tr>)}</tbody></table></div></Section>
        <Section id="analysis" title="۶. دفتر تحلیل تست گسسته"><p>برای هر تست مهم، موارد زیر ثبت شود:</p><ul className="list-disc space-y-1 pr-6"><li>فصل و مبحث سؤال</li><li>تیپ سؤال</li><li>روش حل</li><li>علت اشتباه یا عدم پاسخ‌گویی</li><li>نکته کلیدی</li><li>راه‌حل کوتاه‌تر یا دقیق‌تر</li></ul></Section>
        <Section id="mistakes" title="۷. اشتباهات رایج دانش‌آموزان"><ul className="list-disc space-y-2 pr-6">{mistakes.map(item=><li key={item}>{item}</li>)}</ul></Section>
        <Section id="levels" title="۸. راهبرد مطالعه براساس سطح دانش‌آموز"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[360px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">سطح</th><th className="px-4 py-3">اولویت مطالعاتی</th></tr></thead><tbody>{levels.map(([level,priority],i)=><tr key={level} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{level}</th><td className="px-4 py-3">{priority}</td></tr>)}</tbody></table></div></Section>
        <Section id="sources" title="۹. منابع و توصیه‌های نهایی"><ul className="list-disc space-y-2 pr-6"><li>کتاب درسی، مرجع اصلی یادگیری مفاهیم و قضیه‌هاست.</li><li>از یک منبع تست متناسب با سطح دانش‌آموز استفاده کنید.</li><li>پس از هر فصل، آزمون جمع‌بندی برگزار کنید.</li><li>تست‌های غلط و نزده را در برنامه مرور قرار دهید.</li><li>برای نظریه اعداد، تمرین اثبات را جدی بگیرید.</li><li>برای گراف، رسم شکل را به عادت مطالعاتی تبدیل کنید.</li><li>برای ترکیبیات، قبل از انتخاب فرمول، حالت‌های مسئله را تحلیل کنید.</li></ul><p className="mt-4 rounded-xl bg-amber-50 p-4 text-amber-950">موفقیت در ریاضیات گسسته حاصل ترکیب سه مهارت است: استدلال دقیق، مدل‌سازی صحیح و شمارش هوشمندانه. دانش‌آموزی که این سه مهارت را تقویت کند، در مواجهه با سؤال‌های جدید نیز توانایی حل مسئله خواهد داشت.</p></Section>
      </article>
      <aside className="h-fit lg:sticky lg:top-28"><div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست راهنما</h2></div><nav className="mt-4 space-y-1 text-sm">{nav.map(([id,label])=><a key={id} href={"#"+id} className="block rounded-xl px-3 py-2.5 text-slate-600 hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div><div className="mt-4 rounded-3xl border border-amber-100 bg-amber-50/70 p-5"><div className="flex items-center gap-2 font-black text-[#14233e]"><Network size={18}/> نکته کلیدی</div><p className="mt-2 text-sm leading-7 text-slate-600">پیش از استفاده از فرمول شمارش، مسئله را به حالت‌های کوچک‌تر تقسیم کنید و ترتیب‌دار بودن انتخاب را مشخص کنید.</p></div></aside>
    </div>
  </main>;
}
