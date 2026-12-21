import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock3, GraduationCap, Mountain } from "lucide-react";

export const metadata: Metadata = {
  title: "روش مطالعه زمین‌شناسی یازدهم | راهنمای جامع کنکور",
  description: "راهنمای جامع روش مطالعه زمین‌شناسی پایه یازدهم برای رشته‌های علوم تجربی و ریاضی؛ فصل‌بندی، مطالعه مفهومی، شکل‌ها و نقشه‌ها، تست‌زنی و مرور.",
  alternates: { canonical: "/study-methods/geology" },
};

const chapters: [string, string][] = [
  ["فصل اول: آفرینش کیهان و تکوین زمین", "آفرینش کیهان، کهکشان راه شیری، منظومه شمسی، حرکات زمین، تکوین زمین و آغاز زندگی، سن زمین، زمان در زمین‌شناسی و پیدایش اقیانوس‌ها."],
  ["فصل دوم: منابع معدنی و ذخایر انرژی، زیربنای تمدن و توسعه", "منابع معدنی، غلظت عناصر در پوسته زمین، کانی‌ها، کانسنگ، اکتشاف و استخراج معدن، گوهرها و سوخت‌های فسیلی."],
  ["فصل سوم: منابع آب و خاک", "آب جاری، آب زیرزمینی، سفره‌های آب، منابع خاک، فرسایش و اهمیت حفاظت از منابع آب و خاک."],
  ["فصل چهارم: پویایی زمین", "چرخه ویلسون، تنش، شکستگی‌ها، چین‌خوردگی، آتشفشان، زمین‌لرزه، امواج لرزه‌ای، مقیاس اندازه‌گیری زمین‌لرزه و ایمنی در برابر آن."],
  ["فصل پنجم: زمین‌شناسی و سلامت", "زمین‌شناسی پزشکی، چرخه‌های بیوژئوشیمیایی، پراکندگی عناصر، بیماری‌های زمین‌زاد، اثر ریزگردها و کاربرد کانی‌ها در داروسازی."],
  ["فصل ششم: زمین‌شناسی و سازه‌های مهندسی", "مکان‌یابی سازه‌ها، ویژگی‌های زمین، مکان مناسب ساخت سد، تونل و سازه‌های دریایی، شاخص‌های مهندسی مصالح و مصالح موردنیاز ساخت‌وساز."],
  ["فصل هفتم: زمین‌شناسی ایران", "تاریخچه زمین‌شناسی ایران، نقشه‌های زمین‌شناسی، پهنه‌های زمین‌شناسی، منابع معدنی، ذخایر نفت و گاز، گسل‌ها، آتشفشان‌ها، زمین‌گردشگری و ژئوپارک‌ها."]
];
const methods: [string, string[]][] = [
  ["مرحله اول: مطالعه مفهومی", ["هر گفتار را ابتدا با دقت بخوانید.", "اصطلاحات علمی را دقیق یاد بگیرید.", "علت وقوع پدیده‌ها را بررسی کنید.", "ارتباط میان پدیده‌های طبیعی را درک کنید.", "مطالب مشابه را با یکدیگر مقایسه کنید."]],
  ["مرحله دوم: خلاصه‌نویسی و دسته‌بندی", ["برای هر فصل یک خلاصه منظم تهیه کنید.", "مطالب را به شکل جدول، نمودار مرحله‌ای، فلش‌کارت و دسته‌بندی‌های مقایسه‌ای ثبت کنید؛ برای مثال تفاوت کانی، کانسنگ و ذخیره معدنی را در یک جدول بیاورید."]],
  ["مرحله سوم: مطالعه شکل‌ها و نقشه‌ها", ["اجزای هر شکل را نام‌گذاری کنید.", "جهت حرکت‌ها و فرایندها را بررسی کنید.", "ارتباط شکل با متن کتاب را پیدا کنید.", "نقشه‌های زمین‌شناسی ایران را با دقت مطالعه کنید.", "اطلاعات نمودارها را به زبان خودتان توضیح دهید."]],
  ["مرحله چهارم: تست آموزشی", ["بعد از مطالعه هر گفتار، تست‌های همان مبحث را حل کنید.", "در ابتدا تست‌ها را بدون زمان‌بندی انجام دهید.", "سپس پاسخ‌ها را تحلیل کنید و نکات جدید را به خلاصه خود اضافه کنید."]],
  ["مرحله پنجم: تست زمان‌دار و مرور", ["پس از تسلط بر فصل، تست‌های زمان‌دار حل کنید.", "تست‌های غلط و نزده را مشخص کنید و چند روز بعد دوباره به آن‌ها مراجعه کنید."]]
];
const summaryTypes: [string,string][] = [["اصطلاحات علمی","فلش‌کارت"],["دسته‌بندی‌ها","جدول مقایسه‌ای"],["فرایندها","نمودار مرحله‌ای"],["پدیده‌های طبیعی","بررسی علت و معلول"],["مکان‌ها و پراکندگی‌ها","نقشه و تصویر"]];
const session: [string,string][] = [["مرور مطالب جلسه قبل","۱۰ دقیقه"],["مطالعه متن کتاب","۳۵ دقیقه"],["بررسی شکل‌ها و نقشه‌ها","۲۰ دقیقه"],["تست آموزشی","۳۰ دقیقه"],["تحلیل تست‌ها","۱۵ دقیقه"],["مرور و بازیابی مطالب","۱۰ دقیقه"]];
const errors: [string,string][] = [["فراموشی مطلب","مرور فاصله‌دار و بازیابی فعال"],["اشتباه در اصطلاحات","مقایسه تعاریف و فلش‌کارت"],["ضعف در شکل و نقشه","مطالعه دوباره شکل و توضیحات"],["ضعف مفهومی","بازخوانی متن و توضیح مطلب با زبان خود"],["بی‌دقتی","تحلیل صورت سؤال و بررسی گزینه‌ها"]];
const levels: [string,string][] = [["ضعیف","مطالعه متن کتاب و یادگیری اصطلاحات"],["متوسط","تسلط بر شکل‌ها و تست آموزشی"],["خوب","تست ترکیبی و مقایسه مفاهیم"],["قوی","آزمون جامع و تحلیل تست‌های دشوار"]];
const chapterAdvice: [string,string[]][] = [
  ["فصل اول: آفرینش کیهان و تکوین زمین",["ترتیب شکل‌گیری کیهان، کهکشان و منظومه شمسی را یاد بگیرید.","رویدادهای مهم تاریخ زمین را به‌صورت خط زمانی ثبت کنید.","مفاهیم سن زمین و زمان زمین‌شناسی را مقایسه کنید."]],
  ["فصل دوم: منابع معدنی و ذخایر انرژی",["تفاوت کانی، کانسنگ و ذخیره معدنی را یاد بگیرید.","مراحل اکتشاف، استخراج و فرآوری را مرتب کنید.","ویژگی گوهرها و انواع سوخت‌های فسیلی را دسته‌بندی کنید."]],
  ["فصل سوم: منابع آب و خاک",["تفاوت آب‌های جاری و زیرزمینی را بررسی کنید.","سفره‌های آب و عوامل مؤثر بر آن‌ها را بشناسید.","عوامل فرسایش و راه‌های حفاظت از خاک را مرور کنید."]],
  ["فصل چهارم: پویایی زمین",["انواع شکستگی و چین‌خوردگی را با شکل مقایسه کنید.","سازوکار زمین‌لرزه و امواج لرزه‌ای را بفهمید.","ارتباط حرکت ورقه‌ها با آتشفشان و زمین‌لرزه را یاد بگیرید."]],
  ["فصل پنجم: زمین‌شناسی و سلامت",["ارتباط عناصر و سلامت انسان را بررسی کنید.","عناصر ضروری و زیان‌آور را از یکدیگر تفکیک کنید.","منشأ بیماری‌های زمین‌زاد و اثر ریزگردها را مطالعه کنید."]],
  ["فصل ششم: زمین‌شناسی و سازه‌های مهندسی",["عوامل مؤثر در مکان‌یابی سازه‌ها را دسته‌بندی کنید.","شرایط زمین مناسب برای ساخت سد و تونل را مقایسه کنید.","نقش سنگ و خاک در پایداری سازه‌ها را درک کنید."]],
  ["فصل هفتم: زمین‌شناسی ایران",["پهنه‌های زمین‌شناسی ایران را روی نقشه بررسی کنید.","محل گسل‌ها و آتشفشان‌های مهم را بشناسید.","منابع معدنی و ذخایر انرژی ایران را دسته‌بندی کنید.","مفهوم زمین‌گردشگری و ژئوپارک را یاد بگیرید."]]
];
const commonMistakes=["حفظ کردن مطالب بدون درک مفاهیم علمی","بی‌توجهی به شکل‌ها و نقشه‌ها","اشتباه گرفتن اصطلاحات مشابه","مطالعه نکردن مثال‌ها و توضیحات کتاب","تست‌زنی بدون تحلیل پاسخ‌ها","نداشتن برنامه مرور منظم","استفاده از چندین منبع و پراکنده‌خوانی"];
const finalTips=["کتاب درسی را مرجع اصلی مطالعه قرار دهید.","از یک منبع تست استاندارد و متناسب با سطح خود استفاده کنید.","خلاصه‌ها را به شکل جدول و نمودار تهیه کنید.","نقشه‌ها و تصاویر کتاب را مرتب مرور کنید.","پس از هر فصل آزمون جمع‌بندی بدهید.","مطالب فراموش‌شده را در مرورهای هفتگی بازیابی کنید."];

function Section({id,title,children}:{id:string;title:string;children:React.ReactNode}) {
  return <section id={id} className="mt-7 scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9"><h2 className="text-xl font-black leading-9 text-[#14233e] sm:text-2xl">{title}</h2><div className="mt-4 space-y-3 text-sm leading-9 text-slate-600">{children}</div></section>;
}
function DataTable({headers,rows}:{headers:string[];rows:[string,string][]}) {
  return <div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[300px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr>{headers.map(h=><th key={h} className="px-4 py-3">{h}</th>)}</tr></thead><tbody>{rows.map(([a,b],i)=><tr key={a} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3 font-bold text-slate-800">{a}</th><td className="px-4 py-3">{b}</td></tr>)}</tbody></table></div>;
}
export default function GeologyStudyMethodPage() {
 return <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
  <header className="relative overflow-hidden bg-[#101d35] text-white"><div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl"/><div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
   <Link href="/study-methods" className="inline-flex items-center gap-2 text-sm font-bold text-teal-300 transition hover:text-white"><ArrowRight size={17}/> بازگشت به روش مطالعه</Link>
   <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300"><span className="rounded-full border border-teal-300/30 bg-teal-300/10 px-3 py-1.5 text-teal-200">روش مطالعه دروس کنکور</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۲ دقیقه مطالعه</span></div>
   <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">راهنمای جامع روش مطالعه زمین‌شناسی</h1>
   <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">پایه یازدهم | رشته‌های علوم تجربی و ریاضی و فیزیک؛ متن کتاب، شکل‌ها و نقشه‌ها، مفاهیم علمی و تست‌زنی.</p>
   <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/15 text-teal-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">راهنمای آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">ویژه دانش‌آموزان پایه یازدهم</p></div></div>
  </div></header>
  <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8"><div className="flex min-h-44 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-950 via-emerald-900 to-slate-800 text-emerald-100 shadow-xl ring-1 ring-slate-200"><div className="flex flex-col items-center gap-3"><Mountain size={58}/><span className="text-sm font-bold">زمین‌شناسی | شناخت زمین و پویایی آن</span></div></div></div>
  <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10"><article className="min-w-0">
   <Section id="intro" title="۱. شناسنامه درس زمین‌شناسی"><p>کتاب زمین‌شناسی پایه یازدهم برای دانش‌آموزان رشته‌های علوم تجربی و ریاضی و فیزیک ارائه می‌شود و شامل هفت فصل است. در این راهنما، کتاب درسی مرجع اصلی مطالعه در نظر گرفته شده و از درج آمار تست‌های کنکورِ تأییدنشده خودداری شده است.</p><DataTable headers={["مشخصات","توضیحات"]} rows={[["نام کتاب","زمین‌شناسی"],["پایه","یازدهم"],["رشته‌ها","علوم تجربی و ریاضی و فیزیک"],["تعداد فصل","۷ فصل"]]}/></Section>
   <Section id="chapters" title="۲. فصل‌بندی و زیرمبحث‌ها">{chapters.map(([name,detail])=><div key={name} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black text-[#14233e]">{name}</h3><p className="mt-1">{detail}</p></div>)}</Section>
   <Section id="method" title="۳. روش اصولی مطالعه زمین‌شناسی">{methods.map(([name,points])=><div key={name} className="mt-5"><h3 className="font-black text-[#14233e]">{name}</h3><ul className="mt-2 list-disc space-y-2 pr-6">{points.map(p=><li key={p}>{p}</li>)}</ul>{name.startsWith("مرحله دوم")&&<div className="mt-3"><DataTable headers={["نوع مطلب","روش پیشنهادی"]} rows={summaryTypes}/></div>}</div>)}</Section>
   <Section id="chapter-advice" title="۴. روش مطالعه اختصاصی هر فصل">{chapterAdvice.map(([name,points])=><div key={name} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black text-[#14233e]">{name}</h3><ul className="mt-2 list-disc space-y-2 pr-6">{points.map(p=><li key={p}>{p}</li>)}</ul></div>)}</Section>
   <Section id="session" title="۵. برنامه پیشنهادی یک جلسه ۱۲۰ دقیقه‌ای"><DataTable headers={["فعالیت","زمان"]} rows={session}/><p>این زمان‌بندی پیشنهادی است و با توجه به حجم گفتار و سطح دانش‌آموز قابل تغییر است.</p></Section>
   <Section id="analysis" title="۶. دفتر تحلیل تست زمین‌شناسی"><p>برای هر تست مهم، موارد زیر را ثبت کنید:</p><ul className="list-disc space-y-2 pr-6"><li>فصل و موضوع سؤال</li><li>نکته علمی مورد سؤال</li><li>شکل یا نقشه مرتبط</li><li>علت اشتباه</li><li>پاسخ صحیح و دلیل آن</li><li>نکته‌ای که باید مرور شود</li></ul><DataTable headers={["نوع اشتباه","اقدام اصلاحی"]} rows={errors}/></Section>
   <Section id="mistakes" title="۷. اشتباهات رایج دانش‌آموزان"><ul className="list-disc space-y-2 pr-6">{commonMistakes.map(x=><li key={x}>{x}</li>)}</ul></Section>
   <Section id="levels" title="۸. راهبرد مطالعه براساس سطح دانش‌آموز"><DataTable headers={["سطح","اولویت مطالعاتی"]} rows={levels}/></Section>
   <Section id="resources" title="۹. منابع و توصیه‌های نهایی"><ul className="list-disc space-y-2 pr-6">{finalTips.map(x=><li key={x}>{x}</li>)}</ul></Section>
   <section id="summary" className="mt-7 scroll-mt-28 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9"><h2 className="text-xl font-black text-teal-300 sm:text-2xl">جمع‌بندی</h2><div className="mt-4 space-y-3 text-sm leading-9 text-slate-200"><p>موفقیت در زمین‌شناسی به ترکیب سه مهارت وابسته است: درک مفاهیم، یادگیری دقیق جزئیات و تحلیل شکل‌ها و نقشه‌ها. دانش‌آموزی که بتواند پدیده‌های زمین‌شناسی را درک کند و ارتباط میان آن‌ها را بشناسد، در پاسخ‌گویی به سؤالات این درس عملکرد بهتری خواهد داشت.</p><p className="font-black text-teal-200">اصل طلایی مطالعه زمین‌شناسی: مفهوم را بفهم، شکل و نقشه را تحلیل کن، اصطلاحات را دقیق یاد بگیر و تست‌ها را عمیق بررسی کن.</p></div></section>
  </article><aside className="h-fit lg:sticky lg:top-28"><div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست راهنما</h2></div><nav className="mt-4 space-y-1 text-sm">{[["intro","شناسنامه درس"],["chapters","فصل‌بندی و زیرمبحث‌ها"],["method","روش اصولی مطالعه"],["chapter-advice","راهبرد هر فصل"],["session","جلسه ۱۲۰ دقیقه‌ای"],["analysis","تحلیل تست"],["mistakes","اشتباهات رایج"],["levels","راهبرد براساس سطح"],["resources","توصیه‌های نهایی"],["summary","جمع‌بندی"]].map(([id,label])=><a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-teal-50 hover:text-teal-800">{label}</a>)}</nav></div><div className="mt-4 rounded-3xl border border-teal-100 bg-teal-50/70 p-5"><div className="flex items-center gap-2 font-black text-[#14233e]"><Mountain size={18}/> نکته کلیدی</div><p className="mt-2 text-sm leading-7 text-slate-600">مفهوم را بفهمید، نقشه و شکل را تحلیل کنید و اصطلاحات را با دقت به خاطر بسپارید.</p></div></aside></div>
 </main>;
}
