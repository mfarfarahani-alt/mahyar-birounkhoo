import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock3, FlaskConical, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "روش مطالعه شیمی برای کنکور | راهنمای جامع",
  description: "راهنمای جامع روش مطالعه شیمی کنکور؛ فصل‌بندی کتاب‌های دهم تا دوازدهم، مطالعه مفهومی، محاسبات، تست‌زنی، مرور و تحلیل آزمون.",
  alternates: { canonical: "/study-methods/chemistry" },
  openGraph: {
    title: "راهنمای جامع روش مطالعه شیمی برای کنکور",
    description: "از یادگیری مفهومی و محاسبات تا تست‌زنی، مرور و تحلیل آزمون شیمی.",
    images: [{ url: "https://s6.uupload.ir/files/file_000000008e1c8210a55116c6e611401c_oa03z.jpg", width: 1536, height: 1024, alt: "دیمیتری مندلیف و راهنمای مطالعه شیمی" }],
  },
};

const chapters = [
  ["شیمی دهم ـ شیمی ۱", [
    ["کیهان، زادگاه الفبای هستی", "پیدایش و فراوانی عنصرها، ساختار اتم، ایزوتوپ‌ها، طیف نشری، آرایش الکترونی و ارتباط آن با جایگاه عنصرها در جدول تناوبی."],
    ["ردپای گازها در زندگی", "هوا و ترکیب آن، رفتار گازها، واکنش‌های شیمیایی، ساختار لوویس، موازنه، پایستگی جرم و محاسبات واکنش‌ها."],
    ["آب، آهنگ زندگی", "ویژگی‌های آب، محلول‌ها، غلظت، انحلال‌پذیری، قطبیت مولکول‌ها و نیروهای بین‌مولکولی."]
  ]],
  ["شیمی یازدهم ـ شیمی ۲", [
    ["قدر هدایای زمینی را بدانیم", "منابع معدنی، فلزها، استخراج، اکسایش و کاهش، واکنش‌پذیری، خوردگی و حفاظت از فلزها."],
    ["در پی غذای سالم", "مواد غذایی و مولکول‌های زیستی، کربوهیدرات‌ها، چربی‌ها، پروتئین‌ها، انرژی مواد غذایی، سوختن و گرماشیمی."],
    ["پوشاک، نیازی پایان‌ناپذیر", "الیاف طبیعی و مصنوعی، پلیمرها، مونومرها، بسپارش، ویژگی مواد پلیمری و شوینده‌ها."]
  ]],
  ["شیمی دوازدهم ـ شیمی ۳", [
    ["مولکول‌ها در خدمت تندرستی", "ترکیب‌های آلی، هیدروکربن‌ها، گروه‌های عاملی، ساختار و نام‌گذاری ترکیب‌های آلی و واکنش‌های مرتبط."],
    ["آسایش و رفاه در سایه شیمی", "اکسایش و کاهش، سلول‌های الکتروشیمیایی، برقکافت، باتری‌ها و کاربردهای الکتروشیمی."],
    ["شیمی، جلوه‌ای از هنر، زیبایی و ماندگاری", "ساختار مواد و جامدهای یونی، مولکولی، فلزی و شبکه‌ای و ارتباط ساختار با خواص."],
    ["شیمی، راهی به سوی آینده‌ای روشن‌تر", "سرعت واکنش، عوامل مؤثر بر سرعت، انرژی فعال‌سازی، کاتالیزگر، تعادل شیمیایی و عوامل مؤثر بر تعادل."]
  ]]
];

const studySteps = [
  ["۱. پیش‌خوانی و یادگیری مفهومی", ["پیش از شروع فصل، عنوان‌ها، شکل‌ها، جدول‌ها و فعالیت‌های کتاب را مرور کنید تا نقشه کلی فصل در ذهن شکل بگیرد.", "متن کتاب را به بخش‌های کوچک تقسیم کنید؛ پس از هر بخش، کتاب را ببندید و مفهوم را با زبان خود توضیح دهید.", "شکل‌ها و نمودارها را تحلیل کنید و اجزا، روندها و پیام علمی آن‌ها را توضیح دهید.", "از خود سؤال مفهومی بسازید: چرا؟ چگونه؟ اگر یک عامل تغییر کند، چه اتفاقی می‌افتد؟"]],
  ["۲. تسلط بر محاسبات", ["داده‌های مسئله و خواسته سؤال را جداگانه مشخص کنید.", "واکنش شیمیایی را در صورت نیاز بنویسید و موازنه کنید.", "پیش از جای‌گذاری عددها، مفهوم رابطه و واحد کمیت‌ها را بررسی کنید.", "محاسبات را مرحله‌به‌مرحله بنویسید و در پایان، واحد و معقول بودن پاسخ را کنترل کنید.", "پس از دیدن پاسخ تشریحی، مسئله را از ابتدا و بدون نگاه به پاسخ دوباره حل کنید."]],
  ["۳. تست آموزشی", ["بلافاصله پس از یادگیری یک مبحث، با تست‌های ساده و متوسط شروع کنید.", "در تست آموزشی عجله نکنید؛ هدف شناخت تیپ سؤال و تثبیت روش حل است.", "پاسخ درست را هم تحلیل کنید؛ ممکن است پاسخ صحیح حاصل حدس یا راه‌حل ناقص باشد.", "تست‌های غلط و نزده را علامت‌گذاری کنید و علت آن‌ها را در دفتر تحلیل بنویسید."]],
  ["۴. تست زمان‌دار و ترکیبی", ["پس از تسلط نسبی، مجموعه تست زمان‌دار از همان مبحث حل کنید.", "به‌تدریج تست‌های ترکیبی از چند فصل را وارد برنامه کنید.", "پس از هر مجموعه، زمان صرف‌شده، دقت، تعداد غلط و علت نزده‌ها را بررسی کنید.", "تست زمان‌دار جایگزین یادگیری و تست آموزشی نیست؛ مکمل آن‌هاست."]]
];

const reviews = [
  ["همان روز", "یادآوری نکات اصلی و حل چند سؤال کوتاه"],
  ["روز بعد", "بازیابی بدون نگاه به جزوه و رفع ابهام"],
  ["۳ تا ۴ روز بعد", "تست مجدد از نکات دشوار"],
  ["یک هفته بعد", "آزمونک و مرور اشتباهات"],
  ["دو تا چهار هفته بعد", "مرور ترکیبی و آزمون جامع‌تر"]
];

const gradeFocus = [
  ["شیمی دهم: ساختن زیرساخت", "فهم ساختار اتم، جدول تناوبی، واکنش‌نویسی، موازنه، مول و استوکیومتری، محلول و نیروهای بین‌مولکولی. از ابتدا واحدها و تبدیل واحدها را دقیق یاد بگیرید."],
  ["شیمی یازدهم: پیوند مفهوم و محاسبه", "ارتباط واکنش‌های شیمیایی، مواد و کاربردهای آن‌ها را درک کنید. در مباحث انرژی و مواد غذایی، ابتدا مفهوم انرژی و سپس روابط و محاسبات را مطالعه کنید."],
  ["شیمی دوازدهم: تسلط ترکیبی و آزمونی", "مطالعه را با مرور پیش‌نیازهای دهم و یازدهم همراه کنید. پس از یادگیری هر مبحث، تست‌های ترکیبی و آزمون‌های زمان‌دار را به‌تدریج اضافه کنید."]
];

const analysisRows = [
  ["صحیح و مطمئن", "بررسی راه‌حل و ثبت نکته احتمالی."],
  ["صحیح با تردید", "شناسایی نقطه ابهام و حل دوباره."],
  ["غلط", "تشخیص خطای مفهومی، محاسباتی، بی‌دقتی یا انتخاب روش."],
  ["نزده", "تفکیک کمبود دانش از کمبود زمان یا دشواری سؤال."]
];

const mistakes = [
  ["حفظ فرمول بدون فهم مفهوم", "مفهوم رابطه و واحدها را پیش از استفاده بررسی کنید."],
  ["نادیده گرفتن متن و شکل کتاب", "متن، شکل، نمودار و فعالیت‌های کتاب را فعالانه مطالعه کنید."],
  ["تمرکز صرف بر مسائل", "میان مفاهیم، محاسبات و جزئیات کتاب تعادل برقرار کنید."],
  ["تست‌زنی بدون تحلیل", "علت خطا را ثبت و تست را دوباره حل کنید."],
  ["خلاصه‌نویسی طولانی", "نکات دشوار، فرّار و اشتباهات شخصی را ثبت کنید."],
  ["حذف فصل کم‌تکرار", "با توجه به چند معیار، مباحث را اولویت‌بندی کنید و از حذف شتاب‌زده بپرهیزید."]
];

const resources = ["کتاب درسی رسمی شیمی دهم، یازدهم و دوازدهم", "یک منبع درسنامه متناسب با سطح دانش‌آموز", "یک منبع تست طبقه‌بندی‌شده و استاندارد", "دفترچه‌های رسمی سؤالات کنکور سال‌های گذشته", "دفترچه شخصی تحلیل آزمون و اشتباهات"];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="mt-7 scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9"><h2 className="text-xl font-black leading-9 text-[#14233e] sm:text-2xl">{title}</h2><div className="mt-4 space-y-3 text-sm leading-9 text-slate-600">{children}</div></section>;
}

export default function ChemistryStudyMethodPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <header className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <Link href="/study-methods" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white"><ArrowRight size={17}/> بازگشت به روش مطالعه</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300">
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">روش مطالعه دروس کنکور</span>
            <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۵ دقیقه مطالعه</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">راهنمای جامع روش مطالعه شیمی برای کنکور</h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">از یادگیری مفهومی و تسلط بر محاسبات تا تست‌زنی، مرور فعال و تحلیل آزمون؛ یک مسیر مرحله‌به‌مرحله برای مطالعه مؤثر شیمی.</p>
          <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">راهنمای آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">ویژه داوطلبان رشته‌های ریاضی و تجربی</p></div></div>
        </div>
      </header>

      <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8">
        <img src="https://s6.uupload.ir/files/file_000000008e1c8210a55116c6e611401c_oa03z.jpg" alt="دیمیتری مندلیف؛ راهنمای جامع روش مطالعه شیمی برای کنکور" width="1536" height="1024" fetchPriority="high" className="h-auto max-h-[560px] w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-200" />
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
        <article className="min-w-0">
          <Section id="intro" title="۱. معرفی درس شیمی">
            <p>شیمی یکی از درس‌های تخصصی رشته‌های علوم تجربی و ریاضی است. این درس ترکیبی از درک مفهومی، مهارت محاسباتی، تحلیل داده‌ها و تسلط بر متن و شکل‌های کتاب درسی است. موفقیت در شیمی با حفظ کردن فرمول‌ها یا حل انبوه تست به‌تنهایی به دست نمی‌آید؛ باید ارتباط میان مفهوم، واکنش، محاسبه و کاربرد را بفهمید.</p>
            <p>منابع اصلی درس شیمی در نظام آموزشی جدید، کتاب‌های شیمی ۱ پایه دهم، شیمی ۲ پایه یازدهم و شیمی ۳ پایه دوازدهم هستند. کتاب درسی مرجع اصلی یادگیری و منبع مهم طراحی سؤال است.</p>
          </Section>

          <Section id="chapters" title="۲. فصل‌بندی کتاب‌های شیمی نظام جدید">
            {chapters.map(([grade, items]) => <div key={grade as string} className="mt-5"><h3 className="font-black text-[#14233e]">{grade as string}</h3><div className="mt-3 space-y-3">{(items as string[][]).map(([name, detail]) => <div key={name} className="rounded-2xl border border-slate-100 p-4"><h4 className="font-bold text-slate-800">{name}</h4><p className="mt-1 text-sm leading-8">{detail}</p></div>)}</div></div>)}
            <p className="rounded-2xl bg-amber-50 p-4 text-amber-900">یادآوری: عنوان فصل‌ها و ریزموضوع‌ها ممکن است در چاپ‌های مختلف تغییر کند. پیش از برنامه‌ریزی نهایی، آن‌ها را با نسخه رسمی کتاب درسی همان سال تحصیلی تطبیق دهید.</p>
          </Section>

          <Section id="budget" title="۳. بودجه‌بندی و تحلیل سؤالات کنکور">
            <p>برای ارائه آمار دقیق از کنکور سال‌های مختلف باید دفترچه‌های رسمی هر نوبت بررسی و تک‌تک سؤال‌ها به فصل و زیرموضوع منتسب شوند. آمار رشته تجربی و ریاضی باید جداگانه گزارش شود و سؤال‌های ترکیبی نیز با قاعده‌ای ثابت شمارش شوند.</p>
            <p>در این راهنما عدد آماری تأییدنشده درج نشده است؛ زیرا انتساب سؤال‌ها به همه نوبت‌ها و سال‌ها و شمارش سؤال‌های ترکیبی باید با داده خام راستی‌آزمایی شود. درج عدد تأییدنشده می‌تواند در اولویت‌بندی مطالعه گمراه‌کننده باشد.</p>
            <ul className="list-disc space-y-2 pr-6"><li>تعداد سؤال هر فصل به تفکیک رشته و سال یا نوبت کنکور.</li><li>تعداد سؤال هر زیرموضوع پس از کدگذاری سؤال‌ها.</li><li>ثبت موضوع اصلی و فرعی سؤال‌های ترکیبی و جلوگیری از دوباره‌شماری.</li><li>مقایسه روند سال‌ها با توجه به تغییر کتاب و نظام آموزشی.</li><li>اولویت‌بندی بر اساس فراوانی گذشته، حجم مبحث، دشواری و پیش‌نیازها.</li></ul>
            <p>نکته: در سال‌هایی که بیش از یک نوبت آزمون برگزار شده است، باید مشخص شود تعداد سؤال سالانه حاصل جمع نوبت‌هاست یا مربوط به یک نوبت مشخص؛ این قاعده باید در کل آمار ثابت بماند.</p>
          </Section>

          <Section id="method" title="۴. روش مطالعه اصولی شیمی از پایه">
            {studySteps.map(([title, points]) => <div key={title as string} className="mt-5"><h3 className="font-black text-[#14233e]">{title as string}</h3><ul className="mt-2 list-disc space-y-2 pr-6">{(points as string[]).map(point => <li key={point}>{point}</li>)}</ul></div>)}
            <div className="mt-6 rounded-2xl bg-[#f4f6fa] p-5"><h3 className="font-black text-[#14233e]">مرحله پنجم: مرور و بازیابی فعال</h3><p className="mt-2">به‌جای چندبار روخوانی، کتاب را ببندید و نکته‌ها، واکنش‌ها، روندها و فرمول‌ها را از حافظه بازیابی کنید. سپس با کتاب یا جزوه تطبیق دهید و خلأها را اصلاح کنید.</p><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[300px] text-right text-sm"><tbody>{reviews.map(([time, task]) => <tr key={time} className="border-b border-slate-200 last:border-0"><th className="py-3 pl-4 font-bold text-slate-800">{time}</th><td className="py-3">{task}</td></tr>)}</tbody></table></div></div>
          </Section>

          <Section id="grades" title="۵. راهبرد مطالعه هر پایه">
            {gradeFocus.map(([title, detail]) => <div key={title} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black text-[#14233e]">{title}</h3><p className="mt-2">{detail}</p></div>)}
            <p>در هر پایه، تأکید اصلی باید با توجه به تسلط دانش‌آموز و محتوای کتاب درسی همان سال تنظیم شود.</p>
          </Section>

          <Section id="session" title="۶. الگوی یک جلسه ۱۲۰ دقیقه‌ای">
            <div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">مدت</th><th className="px-4 py-3">فعالیت</th></tr></thead><tbody>{[["۳۰ دقیقه","مطالعه مفهومی کتاب و درسنامه"],["۲۵ دقیقه","حل مثال و تمرین تشریحی"],["۳۵ دقیقه","تست آموزشی و تمرین محاسباتی"],["۲۰ دقیقه","تحلیل تست‌های غلط، نزده و شک‌دار"],["۱۰ دقیقه","مرور نکات و بازیابی فعال"]].map(([time, task], i) => <tr key={time} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}><th className="whitespace-nowrap px-4 py-3 font-bold text-slate-800">{time}</th><td className="px-4 py-3">{task}</td></tr>)}</tbody></table></div>
            <p>این زمان‌بندی یک الگوی شروع است، نه نسخه ثابت برای همه. اگر در یادگیری پایه ضعف دارید، سهم آموزش و تمرین تشریحی را افزایش دهید؛ اگر مسلط هستید، می‌توانید سهم آزمون و تحلیل را بیشتر کنید.</p>
          </Section>

          <Section id="test-analysis" title="۷. روش تحلیل تست">
            <div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">وضعیت تست</th><th className="px-4 py-3">اقدام اصلاحی</th></tr></thead><tbody>{analysisRows.map(([status, action], i) => <tr key={status} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}><th className="px-4 py-3 font-bold text-slate-800">{status}</th><td className="px-4 py-3">{action}</td></tr>)}</tbody></table></div>
            <p>دفتر تحلیل باید شامل نام مبحث، شماره تست، علت خطا، راه‌حل صحیح و تاریخ حل مجدد باشد. تست اشتباه را چند روز بعد، بدون دیدن پاسخ تشریحی دوباره حل کنید.</p>
          </Section>

          <Section id="mistakes" title="۸. اشتباهات رایج و راه اصلاح">
            {mistakes.map(([wrong, fix]) => <div key={wrong} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-bold text-slate-800">{wrong}</h3><p className="mt-1">{fix}</p></div>)}
          </Section>

          <Section id="goals" title="۹. هدف‌گذاری بر اساس سطح دانش‌آموز">
            <div className="grid gap-3 sm:grid-cols-3">{[["پایه ضعیف","کتاب درسی، آموزش مفهومی، تست ساده و محاسبات پایه","ساختن پایه و رسیدن به عملکرد باثبات"],["متوسط","مسائل چندمرحله‌ای، آزمون زمان‌دار و رفع ضعف","افزایش دقت و حل تست‌های ترکیبی"],["قوی","تست دشوار، آزمون جامع، مدیریت زمان و تحلیل عمیق","کاهش خطا و افزایش کیفیت پاسخ‌گویی"]].map(([level, focus, goal]) => <div key={level} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black text-[#14233e]">{level}</h3><p className="mt-2 text-xs leading-7">{focus}</p><p className="mt-2 text-xs font-bold leading-7 text-amber-800">{goal}</p></div>)}</div>
            <p>درصد هدف باید با توجه به آزمون‌های اخیر، زمان باقی‌مانده، رشته، سطح فعلی و شرایط هر داوطلب تعیین شود. هیچ درصدی با یک برنامه ثابت برای همه تضمین نمی‌شود.</p>
          </Section>

          <Section id="resources" title="۱۰. منابع و ابزارهای پیشنهادی">
            <ul className="list-disc space-y-2 pr-6">{resources.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="rounded-2xl bg-amber-50 p-4 text-amber-900">اصل مهم: تعدد منابع به‌تنهایی موجب پیشرفت نمی‌شود. یک منبع مناسب که کامل و تحلیلی مطالعه شود، معمولاً از چند منبع پراکنده نتیجه بهتری می‌دهد.</p>
          </Section>

          <section id="summary" className="mt-7 scroll-mt-28 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9">
            <h2 className="text-xl font-black text-amber-300 sm:text-2xl">۱۱. جمع‌بندی</h2>
            <div className="mt-4 space-y-3 text-sm leading-9 text-slate-200">
              <p>برای پیشرفت در شیمی، سه مهارت باید هم‌زمان رشد کنند: فهم مفاهیم، حل مسئله و بازیابی و مرور. کتاب درسی را محور قرار دهید، پس از یادگیری تست آموزشی بزنید، در مرحله بعد آزمون زمان‌دار داشته باشید و تمام خطاهای خود را تحلیل کنید.</p>
              <p>این راهنما چارچوب آموزشی عمومی است. برای تبدیل آن به برنامه شخصی، باید پایه تحصیلی، رشته، سطح فعلی، زمان باقی‌مانده تا آزمون و نتیجه آزمون‌های آزمایشی دانش‌آموز بررسی شود.</p>
            </div>
          </section>

          <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-8 text-amber-950">
            <strong>یادداشت به‌روزرسانی آموزشی:</strong> عنوان فصل‌ها و ریزموضوع‌ها را با نسخه PDF رسمی کتاب‌های شیمی سال تحصیلی جاری تطبیق دهید. جدول بودجه‌بندی عددی نیز فقط پس از بررسی دفترچه‌های رسمی هر نوبت و کدگذاری سؤال‌به‌سؤال باید تکمیل شود؛ در این صفحه از انتشار آمار تأییدنشده خودداری شده است.
          </div>
        </article>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست راهنما</h2></div><nav className="mt-4 space-y-1 text-sm">{[["intro","معرفی شیمی"],["chapters","فصل‌بندی کتاب‌ها"],["budget","بودجه‌بندی کنکور"],["method","روش مطالعه اصولی"],["grades","راهبرد هر پایه"],["session","جلسه ۱۲۰ دقیقه‌ای"],["test-analysis","تحلیل تست"],["mistakes","اشتباهات رایج"],["goals","هدف‌گذاری"],["resources","منابع پیشنهادی"],["summary","جمع‌بندی"]].map(([id,label]) => <a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div>
          <div className="mt-4 rounded-3xl border border-amber-100 bg-amber-50/70 p-5"><div className="flex items-center gap-2 font-black text-[#14233e]"><FlaskConical size={18}/> نکته کلیدی</div><p className="mt-2 text-sm leading-7 text-slate-600">در شیمی، یادگیری مفهومی، حل مسئله و مرور فعال باید در کنار یکدیگر پیش بروند.</p></div>
        </aside>
      </div>
    </main>
  );
}
