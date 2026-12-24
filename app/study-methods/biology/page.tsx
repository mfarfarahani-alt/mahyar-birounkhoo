import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock3, GraduationCap, Leaf } from "lucide-react";

const imageUrl = "https://s6.uupload.ir/files/file_000000002f64820a886ccbdca4fe016b_9608239980232_kzm2c.jpg";

export const metadata: Metadata = {
  title: "روش مطالعه زیست‌شناسی کنکور ۱۴۰۵ | راهنمای جامع",
  description: "راهنمای جامع روش مطالعه زیست‌شناسی کنکور ۱۴۰۵؛ فصل‌بندی سه پایه، مطالعه متن کتاب، تحلیل شکل‌ها، تست ترکیبی و مرور فعال.",
  alternates: { canonical: "/study-methods/biology" },
  openGraph: {
    title: "راهنمای جامع روش مطالعه زیست‌شناسی کنکور ۱۴۰۵",
    description: "ویژه دانش‌آموزان پایه‌های دهم، یازدهم و دوازدهم رشته علوم تجربی؛ متن کتاب، شکل‌ها، مفاهیم ترکیبی و تست‌زنی.",
    images: [{ url: imageUrl, width: 1536, height: 1024, alt: "روش مطالعه زیست‌شناسی کنکور ۱۴۰۵" }],
  },
};

const chapters: [string, [string, string][]][] = [
  ["زیست‌شناسی دهم؛ ۷ فصل", [
    ["فصل اول: دنیای زنده", "زیست‌شناسی چیست؟، گستره حیات، یاخته و بافت در بدن انسان."],
    ["فصل دوم: گوارش و جذب مواد", "ساختار و عملکرد لوله گوارش، جذب مواد، تنظیم فعالیت دستگاه گوارش و تنوع گوارش در جانداران."],
    ["فصل سوم: تبادلات گازی", "سازوکار دستگاه تنفس در انسان، تهویه ششی و تنوع تبادلات گازی."],
    ["فصل چهارم: گردش مواد در بدن", "قلب، رگ‌ها، خون و تنوع گردش مواد در جانداران."],
    ["فصل پنجم: تنظیم اسمزی و دفع مواد زائد", "هم‌ایستایی، کلیه‌ها، تشکیل و تخلیه ادرار و تنوع دفع و تنظیم اسمزی."],
    ["فصل ششم: از یاخته تا گیاه", "ویژگی‌های یاخته گیاهی، سامانه بافتی و ساختار گیاهان."],
    ["فصل هفتم: جذب و انتقال مواد در گیاهان", "تغذیه گیاهی، جانداران مؤثر در تغذیه گیاهی و انتقال مواد در گیاهان."]
  ]],
  ["زیست‌شناسی یازدهم؛ ۹ فصل", [
    ["فصل اول: تنظیم عصبی", "یاخته‌های بافت عصبی و ساختار دستگاه عصبی."],
    ["فصل دوم: حواس", "گیرنده‌های حسی، حواس ویژه و گیرنده‌های حسی جانوران."],
    ["فصل سوم: دستگاه حرکتی", "استخوان‌ها و اسکلت، ماهیچه و حرکت."],
    ["فصل چهارم: تنظیم شیمیایی", "ارتباط شیمیایی و غده‌های درون‌ریز."],
    ["فصل پنجم: ایمنی", "نخستین، دومین و سومین خط دفاعی بدن."],
    ["فصل ششم: تقسیم یاخته", "فام‌تن، میتوز، میوز و تولیدمثل جنسی."],
    ["فصل هفتم: تولیدمثل", "دستگاه تولیدمثل مرد و زن، رشد و نمو جنین و تولیدمثل در جانوران."],
    ["فصل هشتم: تولیدمثل نهان‌دانگان", "تولیدمثل غیرجنسی و جنسی و مراحل رشد از یاخته تخم تا گیاه."],
    ["فصل نهم: پاسخ گیاهان به محرک‌ها", "تنظیم‌کننده‌های رشد در گیاهان و پاسخ گیاه به محیط."]
  ]],
  ["زیست‌شناسی دوازدهم؛ ۸ فصل", [
    ["فصل اول: مولکول‌های اطلاعاتی", "نوکلئیک اسیدها، همانندسازی دنا و پروتئین‌ها."],
    ["فصل دوم: جریان اطلاعات در یاخته", "رونویسی، ساخت پروتئین و تنظیم بیان ژن."],
    ["فصل سوم: انتقال اطلاعات در نسل‌ها", "مفاهیم پایه وراثت و انواع صفات."],
    ["فصل چهارم: تغییر در اطلاعات وراثتی", "تغییر در ماده وراثتی جانداران، جمعیت‌ها و گونه‌ها."],
    ["فصل پنجم: از ماده به انرژی", "تأمین انرژی، اکسایش بیشتر و زیستن مستقل از اکسیژن."],
    ["فصل ششم: از انرژی به ماده", "فتوسنتز، واکنش‌های فتوسنتزی و فتوسنتز در شرایط دشوار."],
    ["فصل هفتم: فناوری‌های نوین زیستی", "زیست‌فناوری، مهندسی ژنتیک، مهندسی پروتئین و بافت و کاربردهای زیست‌فناوری."],
    ["فصل هشتم: رفتارهای جانوران", "اساس رفتار، انتخاب طبیعی و رفتار، ارتباط و زندگی گروهی."]
  ]]
];

const steps: [string, string[]][] = [
  ["مرحله اول: مطالعه دقیق متن کتاب", ["ابتدا متن هر گفتار را با دقت بخوانید. زیر کلمات کلیدی و قیدهای مهم خط بکشید.", "به واژه‌هایی مانند همه، برخی، فقط، معمولاً، می‌تواند و نمی‌تواند توجه کنید و تفاوت عبارت‌های مشابه را مشخص کنید."]],
  ["مرحله دوم: مطالعه شکل‌ها و نمودارها", ["اجزای هر شکل را بررسی کنید، نام و وظیفه هر قسمت را یاد بگیرید و ارتباط قسمت‌ها را مشخص کنید.", "توضیحات شکل را با متن کتاب تطبیق دهید و تلاش کنید شکل را بدون نگاه کردن به کتاب توضیح دهید."]],
  ["مرحله سوم: خلاصه‌نویسی هوشمند", ["برای هر گفتار سه بخش داشته باشید: نکات مهم متن، مقایسه مفاهیم مشابه و ارتباط شکل‌ها با متن.", "خلاصه‌نویسی نباید به رونویسی دوباره کتاب تبدیل شود."]],
  ["مرحله چهارم: تست آموزشی", ["پس از مطالعه هر گفتار، تست‌های همان مبحث را ابتدا بدون محدودیت زمانی حل کنید.", "پاسخ تشریحی و علت نادرستی گزینه‌های دیگر را بررسی و نکات جدید را ثبت کنید."]],
  ["مرحله پنجم: تست ترکیبی", ["پس از تسلط بر یک فصل، تست‌های ترکیبی را حل کنید و ارتباط مطالب پایه‌های مختلف را تشخیص دهید.", "برای نمونه، ارتباط گوارش با گردش مواد یا تقسیم یاخته با وراثت را بررسی کنید."]],
  ["مرحله ششم: مرور و بازیابی فعال", ["کتاب را ببندید و مطالب را از حافظه توضیح دهید.", "از خود بپرسید فرایند چگونه انجام می‌شود، چه عواملی در آن نقش دارند و با کدام فصل‌های دیگر ارتباط دارد."]]
];

const gradeFocus: [string, string][] = [
  ["دهم؛ شناخت ساختار و عملکرد", "رسم مسیر حرکت مواد، ارتباط ساختار اندام با عملکرد و بررسی دقیق شکل‌ها."],
  ["یازدهم؛ فرایندها و مقایسه‌ها", "ترتیب مراحل عصبی، مقایسه هورمون‌ها، سلول‌های ایمنی، میتوز و میوز."],
  ["دوازدهم؛ ژنتیک، مولکول‌ها و انرژی", "تحلیل همانندسازی، رونویسی و ترجمه، حل مسائل ژنتیک و مقایسه فتوسنتز و تنفس یاخته‌ای."]
];

const session: [string, string][] = [
  ["مرور مطالب جلسه قبل", "۱۰ دقیقه"],
  ["مطالعه دقیق متن کتاب", "۳۵ دقیقه"],
  ["بررسی شکل‌ها و نمودارها", "۲۰ دقیقه"],
  ["تست آموزشی", "۳۰ دقیقه"],
  ["تحلیل تست‌ها", "۱۵ دقیقه"],
  ["مرور و بازیابی فعال", "۱۰ دقیقه"]
];

const errorRows: [string, string][] = [
  ["فراموشی مطلب", "مرور و بازیابی فعال"],
  ["بی‌دقتی در قیدها", "تحلیل کلمات کلیدی"],
  ["ضعف در شکل‌ها", "مطالعه مجدد شکل و توضیحات"],
  ["ضعف مفهومی", "بازخوانی متن و آموزش"],
  ["ضعف ترکیبی", "مقایسه و ارتباط بین فصل‌ها"]
];

const levels: [string, string][] = [
  ["ضعیف", "آموزش مفهومی، متن کتاب و شکل‌ها"],
  ["متوسط", "تسلط بر گفتارها و تست آموزشی"],
  ["خوب", "تست ترکیبی، مقایسه و تحلیل گزینه‌ها"],
  ["قوی", "آزمون جامع، تست‌های دشوار و تحلیل عمیق"]
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="mt-7 scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9"><h2 className="text-xl font-black leading-9 text-[#14233e] sm:text-2xl">{title}</h2><div className="mt-4 space-y-3 text-sm leading-9 text-slate-600">{children}</div></section>;
}

export default function BiologyStudyMethodPage() {
  return <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
    <header className="relative overflow-hidden bg-[#101d35] text-white">
      <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"/>
      <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
        <Link href="/study-methods" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white"><ArrowRight size={17}/> بازگشت به روش مطالعه</Link>
        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300"><span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1.5 text-emerald-200">روش مطالعه دروس کنکور</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۵ دقیقه مطالعه</span></div>
        <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">راهنمای جامع روش مطالعه زیست‌شناسی کنکور ۱۴۰۵</h1>
        <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">ویژه دانش‌آموزان پایه‌های دهم، یازدهم و دوازدهم رشته علوم تجربی؛ متن کتاب، شکل‌ها و نمودارها، مفاهیم ترکیبی و تست‌زنی.</p>
        <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">راهنمای آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">ویژه داوطلبان کنکور ۱۴۰۵</p></div></div>
      </div>
    </header>
    <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8"><img src={imageUrl} alt="راهنمای جامع روش مطالعه زیست‌شناسی کنکور ۱۴۰۵" width="1536" height="1024" fetchPriority="high" className="h-auto max-h-[560px] w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-200"/></div>
    <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
      <article className="min-w-0">
        <Section id="intro" title="۱. شناسنامه درس زیست‌شناسی">
          <p>زیست‌شناسی رشته علوم تجربی در سه کتاب ارائه می‌شود و در مجموع ۲۴ فصل دارد: زیست‌شناسی ۱ پایه دهم شامل ۷ فصل، زیست‌شناسی ۲ پایه یازدهم شامل ۹ فصل و زیست‌شناسی ۳ پایه دوازدهم شامل ۸ فصل است.</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[300px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">کتاب</th><th className="px-4 py-3">پایه</th><th className="px-4 py-3">تعداد فصل</th></tr></thead><tbody>{[["زیست‌شناسی ۱","دهم","۷"],["زیست‌شناسی ۲","یازدهم","۹"],["زیست‌شناسی ۳","دوازدهم","۸"],["مجموع","سه پایه","۲۴"]].map((r,i)=><tr key={r[0]} className={i%2===0?"bg-slate-50":"bg-white"}>{r.map((v,j)=>j===0?<th key={j} className="px-4 py-3 font-bold text-slate-800">{v}</th>:<td key={j} className="px-4 py-3">{v}</td>)}</tr>)}</tbody></table></div>
        </Section>
        <Section id="chapters" title="۲. فصل‌بندی کتاب‌های زیست‌شناسی">
          {chapters.map(([grade, items])=><div key={grade} className="mt-5"><h3 className="font-black text-[#14233e]">{grade}</h3><div className="mt-3 space-y-3">{items.map(([name,detail])=><div key={name} className="rounded-2xl border border-slate-100 p-4"><h4 className="font-bold text-slate-800">{name}</h4><p className="mt-1">{detail}</p></div>)}</div></div>)}
        </Section>
        <Section id="method" title="۳. روش اصولی مطالعه زیست‌شناسی">
          {steps.map(([title,points])=><div key={title} className="mt-5"><h3 className="font-black text-[#14233e]">{title}</h3><ul className="mt-2 list-disc space-y-2 pr-6">{points.map(p=><li key={p}>{p}</li>)}</ul></div>)}
        </Section>
        <Section id="grades" title="۴. روش مطالعه اختصاصی هر پایه">
          <div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[420px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">پایه</th><th className="px-4 py-3">تمرکز اصلی</th><th className="px-4 py-3">راهبرد مطالعاتی</th></tr></thead><tbody>{gradeFocus.map(([title,detail],i)=><tr key={title} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3 font-bold text-slate-800">{title.split("؛")[0]}</th><td className="px-4 py-3">{title.split("؛")[1]}</td><td className="px-4 py-3">{detail}</td></tr>)}</tbody></table></div>
        </Section>
        <Section id="session" title="۵. برنامه پیشنهادی یک جلسه ۱۲۰ دقیقه‌ای">
          <div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">فعالیت</th><th className="px-4 py-3">زمان</th></tr></thead><tbody>{session.map(([activity,time],i)=><tr key={activity} className={i%2===0?"bg-slate-50":"bg-white"}><td className="px-4 py-3">{activity}</td><th className="px-4 py-3">{time}</th></tr>)}</tbody></table></div>
          <p>این زمان‌بندی پیشنهادی است و با توجه به حجم گفتار و سطح دانش‌آموز قابل تغییر است.</p>
        </Section>
        <Section id="analysis" title="۶. دفتر تحلیل تست زیست‌شناسی">
          <p>برای هر تست مهم، اطلاعات زیر ثبت شود:</p>
          <ul className="list-disc space-y-2 pr-6"><li>پایه، فصل و گفتار</li><li>موضوع اصلی تست</li><li>نکته متن یا شکل مرتبط</li><li>علت اشتباه</li><li>علت نادرستی گزینه‌های دیگر</li><li>ارتباط تست با فصل‌های دیگر</li><li>نکته‌ای که باید در مرور بعدی بررسی شود</li></ul>
          <div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">نوع اشتباه</th><th className="px-4 py-3">اقدام اصلاحی</th></tr></thead><tbody>{errorRows.map(([error,fix],i)=><tr key={error} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3 font-bold text-slate-800">{error}</th><td className="px-4 py-3">{fix}</td></tr>)}</tbody></table></div>
        </Section>
        <Section id="mistakes" title="۷. اشتباهات رایج دانش‌آموزان">
          <ul className="list-disc space-y-2 pr-6"><li>حفظ کردن مطالب بدون درک ارتباط آن‌ها</li><li>بی‌توجهی به شکل‌ها و زیرنویس آن‌ها</li><li>مطالعه سریع و سطحی متن کتاب</li><li>نادیده گرفتن قیدها و استثناها</li><li>استفاده هم‌زمان از چندین منبع کمک‌آموزشی</li><li>تست‌زنی بدون تحلیل گزینه‌های غلط</li><li>فراموش کردن مرور مطالب پایه‌های قبلی</li><li>موکول کردن مطالعه زیست به روزهای نزدیک آزمون</li><li>خلاصه‌نویسی بیش از حد و تبدیل آن به رونویسی کتاب</li></ul>
        </Section>
        <Section id="levels" title="۸. راهبرد مطالعه براساس سطح دانش‌آموز">
          <div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">سطح</th><th className="px-4 py-3">اولویت مطالعاتی</th></tr></thead><tbody>{levels.map(([level,focus],i)=><tr key={level} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3 font-bold text-slate-800">{level}</th><td className="px-4 py-3">{focus}</td></tr>)}</tbody></table></div>
        </Section>
        <Section id="resources" title="۹. منابع و توصیه‌های نهایی">
          <ul className="list-disc space-y-2 pr-6"><li>کتاب درسی را مرجع اصلی مطالعه قرار دهید.</li><li>یک منبع تست متناسب با سطح خود انتخاب کنید.</li><li>شکل‌ها و قیدهای کتاب را به‌صورت منظم مرور کنید.</li><li>پس از هر گفتار تست آموزشی بزنید.</li><li>پس از پایان هر فصل آزمون جمع‌بندی برگزار کنید.</li><li>مطالب دهم و یازدهم را هنگام مطالعه دوازدهم فراموش نکنید.</li><li>تست‌های غلط و نزده را دوباره حل کنید.</li><li>برای آزمون‌های جامع، زمان مشخص تعیین کنید.</li></ul>
        </Section>
        <section id="summary" className="mt-7 scroll-mt-28 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9">
          <h2 className="text-xl font-black text-emerald-300 sm:text-2xl">جمع‌بندی</h2>
          <div className="mt-4 space-y-3 text-sm leading-9 text-slate-200"><p>زیست‌شناسی درسی است که موفقیت در آن به مطالعه مستمر و دقیق وابسته است. دانش‌آموز باید متن کتاب را بشناسد، شکل‌ها را تحلیل کند، مفاهیم را به یکدیگر ارتباط دهد و با تست‌زنی هدفمند مهارت خود را تقویت کند.</p><p className="font-black text-emerald-200">اصل طلایی مطالعه زیست‌شناسی: متن را دقیق بخوان، شکل را تحلیل کن، مفهوم را بفهم و تست را عمیق بررسی کن.</p></div>
        </section>
      </article>
      <aside className="h-fit lg:sticky lg:top-28">
        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست راهنما</h2></div><nav className="mt-4 space-y-1 text-sm">{[["intro","شناسنامه درس"],["chapters","فصل‌بندی کتاب‌ها"],["method","روش مطالعه اصولی"],["grades","راهبرد هر پایه"],["session","جلسه ۱۲۰ دقیقه‌ای"],["analysis","تحلیل تست"],["mistakes","اشتباهات رایج"],["levels","هدف‌گذاری سطحی"],["resources","توصیه‌های نهایی"],["summary","جمع‌بندی"]].map(([id,label])=><a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-800">{label}</a>)}</nav></div>
        <div className="mt-4 rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5"><div className="flex items-center gap-2 font-black text-[#14233e]"><Leaf size={18}/> نکته کلیدی</div><p className="mt-2 text-sm leading-7 text-slate-600">متن کتاب را دقیق بخوانید، شکل‌ها را تحلیل کنید، ارتباط مفاهیم را بیابید و تست‌ها را عمیق بررسی کنید.</p></div>
      </aside>
    </div>
  </main>;
}
