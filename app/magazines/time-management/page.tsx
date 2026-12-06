import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock3, GraduationCap, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "مدیریت زمان چیست؟ ۱۲ روش کاربردی برای مدیریت زمان در درس خواندن",
  description: "با مفهوم مدیریت زمان و اهمیت آن در موفقیت تحصیلی آشنا شوید. ۱۲ راهکار کاربردی برای برنامه‌ریزی درسی، کاهش اتلاف وقت و افزایش تمرکز را یاد بگیرید.",
  alternates: { canonical: "/magazines/time-management" },
  openGraph: {
    title: "مدیریت زمان چیست؟ ۱۲ روش کاربردی برای مدیریت زمان در درس خواندن",
    description: "۱۲ راهکار کاربردی برای برنامه‌ریزی درسی، کاهش اتلاف وقت و افزایش تمرکز.",
    url: "/magazines/time-management",
    type: "article",
  },
};

const reasons = [
  ["افزایش بهره‌وری در مطالعه", "وقتی برای هر فعالیت زمان مشخصی در نظر گرفته شود، احتمال سردرگمی و اتلاف وقت کاهش پیدا می‌کند."],
  ["کاهش استرس تحصیلی", "داشتن برنامه‌ای واقع‌بینانه می‌تواند نگرانی ناشی از عقب افتادن از درس‌ها را کمتر کند."],
  ["جلوگیری از انباشته شدن تکالیف", "تقسیم کارهای بزرگ به فعالیت‌های کوچک‌تر باعث می‌شود انجام آن‌ها آسان‌تر شود."],
  ["تعادل میان درس و زندگی شخصی", "مدیریت زمان کمک می‌کند در کنار مطالعه، برای خواب، استراحت و فعالیت‌های مورد علاقه نیز وقت داشته باشید."],
  ["افزایش تمرکز", "وقتی بدانید در هر بازه زمانی قرار است چه کاری انجام دهید، راحت‌تر می‌توانید توجه خود را روی همان فعالیت متمرکز کنید."],
  ["تقویت مسئولیت‌پذیری و نظم فردی", "برنامه‌ریزی و پیگیری فعالیت‌ها به شما کمک می‌کند مسئولیت زمان و تصمیم‌های خود را بهتر بپذیرید."],
];

const wastes = [
  ["نداشتن برنامه مشخص", "وقتی ندانید قرار است چه کاری انجام دهید، ممکن است زمان زیادی را صرف تصمیم‌گیری کنید یا بین فعالیت‌های مختلف جابه‌جا شوید."],
  ["استفاده بیش از حد از تلفن همراه", "بررسی مداوم پیام‌ها، شبکه‌های اجتماعی و اعلان‌ها می‌تواند تمرکز را مختل کند و زمان مطالعه را افزایش دهد."],
  ["اهمال‌کاری", "گاهی انجام یک فعالیت مهم را به دلیل دشوار بودن یا نداشتن انگیزه به تعویق می‌اندازیم. این کار ممکن است باعث جمع شدن وظایف و افزایش فشار روانی شود."],
  ["کمال‌گرایی", "برخی افراد برای شروع یا تمام کردن یک فعالیت منتظر شرایط کاملاً ایده‌آل می‌مانند. این انتظار می‌تواند باعث تأخیر و اتلاف وقت شود."],
  ["برنامه‌ریزی غیرواقع‌بینانه", "اگر حجم زیادی از فعالیت‌ها را در یک روز قرار دهید، احتمال دارد نتوانید برنامه را اجرا کنید و در نهایت احساس ناامیدی داشته باشید."],
  ["نداشتن اولویت‌بندی", "وقتی کارهای مهم و غیرضروری از یکدیگر تفکیک نشوند، ممکن است زمان زیادی صرف فعالیت‌های کم‌اهمیت شود."],
];

const methods = [
  ["اهداف خود را مشخص کنید", "پیش از برنامه‌ریزی، مشخص کنید چه هدفی دارید. به جای «امروز ریاضی بخوانم»، هدف دقیق‌تری مانند «مطالعه مبحث تابع و حل ۱۵ تمرین» تعیین کنید. هرچه هدف روشن‌تر باشد، پیگیری آن آسان‌تر خواهد بود."],
  ["فهرست کارهای روزانه تهیه کنید", "در ابتدای روز یا شب قبل، کارهایی را که باید انجام دهید یادداشت کنید. نوشتن وظایف باعث می‌شود فعالیت‌ها از حالت ذهنی خارج شوند و تصویر روشن‌تری از برنامه روزانه داشته باشید."],
  ["کارها را اولویت‌بندی کنید", "همه فعالیت‌ها اهمیت یکسانی ندارند. بهتر است ابتدا کارهای مهم و دارای زمان تحویل مشخص را انجام دهید و سپس به سراغ فعالیت‌های کم‌اهمیت‌تر بروید."],
  ["برنامه‌ای واقع‌بینانه تنظیم کنید", "برنامه باید با شرایط، توانایی‌ها و مسئولیت‌های روزانه شما هماهنگ باشد. فقط زمان مطالعه را در نظر نگیرید؛ استراحت، خواب، وعده‌های غذایی و فعالیت‌های شخصی نیز باید جای مشخصی داشته باشند."],
  ["فعالیت‌های بزرگ را به بخش‌های کوچک تقسیم کنید", "انجام یک کار بزرگ ممکن است دشوار و خسته‌کننده به نظر برسد. آن را به چند مرحله کوچک تقسیم کنید؛ مثلاً مطالعه فصل زیست را به مطالعه گفتار اول، بررسی شکل‌ها و حل تست تقسیم کنید."],
  ["از روش پومودورو استفاده کنید", "در یک الگوی رایج پومودورو، ۲۵ دقیقه تمرکز و ۵ دقیقه استراحت در نظر گرفته می‌شود. پس از چند دور نیز می‌توان استراحت طولانی‌تری داشت. این زمان‌بندی برای همه مناسب نیست و می‌توانید آن را با نوع درس و میزان تمرکز خود تنظیم کنید."],
  ["عوامل حواس‌پرتی را کاهش دهید", "هنگام مطالعه، تلفن همراه را در فاصله مناسبی قرار دهید و اعلان‌های غیرضروری را خاموش کنید. محیطی آرام و مناسب انتخاب کنید تا احتمال قطع شدن تمرکز کاهش پیدا کند."],
  ["از به تعویق انداختن کارها جلوگیری کنید", "اگر شروع فعالیت دشوار است، فقط چند دقیقه برای انجام اولین مرحله آن وقت بگذارید. گاهی شروع کردن باعث می‌شود ادامه کار آسان‌تر شود."],
  ["زمان انجام هر فعالیت را بررسی کنید", "برای چند روز یادداشت کنید که هر فعالیت تقریباً چقدر زمان می‌برد. این کار کمک می‌کند متوجه شوید زمان شما بیشتر صرف چه کارهایی می‌شود و کجا می‌توانید تغییر ایجاد کنید."],
  ["بین مطالعه و استراحت تعادل برقرار کنید", "مطالعه طولانی بدون استراحت می‌تواند باعث خستگی و کاهش تمرکز شود. استراحت کوتاه، خواب کافی و فعالیت بدنی متناسب با شرایط فرد، بخش مهمی از برنامه روزانه هستند."],
  ["برنامه خود را ارزیابی کنید", "در پایان روز بررسی کنید کدام فعالیت‌ها انجام شده‌اند و چه کارهایی باقی مانده‌اند. اگر برنامه اجرا نشده است، به جای سرزنش خود دلیل آن را پیدا کنید؛ شاید زمان‌بندی غیرواقع‌بینانه بوده یا فعالیت پیش‌بینی‌نشده‌ای رخ داده باشد."],
  ["انعطاف‌پذیر باشید", "برنامه‌ریزی به معنای کنترل کامل تمام اتفاقات روز نیست. اگر یک روز نتوانستید همه فعالیت‌ها را انجام دهید، شکست نخورده‌اید؛ برنامه را متناسب با شرایط جدید تنظیم کنید و دوباره ادامه دهید."],
];

const schedule = [
  ["۷ تا ۱۴", "مدرسه و مسیر رفت‌وآمد"], ["۱۴ تا ۱۵", "ناهار و استراحت"], ["۱۵ تا ۱۶", "انجام تکالیف"],
  ["۱۶ تا ۱۶:۳۰", "استراحت و فعالیت دلخواه"], ["۱۶:۳۰ تا ۱۷:۳۰", "مطالعه درس اول"], ["۱۷:۳۰ تا ۱۸", "استراحت"],
  ["۱۸ تا ۱۹", "مطالعه درس دوم و تمرین"], ["۱۹ تا ۲۰", "شام و زمان شخصی"], ["۲۰ تا ۲۰:۳۰", "مرور مطالب روز"],
  ["پس از آن", "آماده شدن برای خواب و استراحت"],
];

const mistakes = [
  "برنامه‌ریزی برای تمام ساعات روز بدون در نظر گرفتن استراحت",
  "تعیین اهداف بیش از حد زیاد و غیرواقع‌بینانه",
  "نادیده گرفتن زمان لازم برای رفت‌وآمد و فعالیت‌های پیش‌بینی‌نشده",
  "انجام هم‌زمان چند فعالیت و کاهش تمرکز",
  "مقایسه برنامه خود با برنامه دیگران",
  "ناامید شدن پس از اجرا نکردن بخشی از برنامه",
  "اختصاص دادن زمان زیاد به برنامه‌ریزی و زمان کم به انجام واقعی کارها",
];

const counselor = [
  "بررسی وضعیت تحصیلی و شناسایی نقاط ضعف برنامه‌ریزی",
  "تعیین اهداف کوتاه‌مدت و بلندمدت",
  "اولویت‌بندی درس‌ها و فعالیت‌ها",
  "تنظیم برنامه مطالعاتی متناسب با توانایی دانش‌آموز",
  "پیگیری روند اجرای برنامه",
  "آموزش روش‌های مقابله با اهمال‌کاری",
  "ایجاد تعادل میان مطالعه و استراحت",
];

const toc = [["definition","مدیریت زمان چیست؟"],["importance","اهمیت مدیریت زمان"],["waste","دلایل اتلاف وقت"],["methods","۱۲ راهکار کاربردی"],["sample","نمونه برنامه روزانه"],["mistakes","اشتباهات رایج"],["counselor","نقش مشاور تحصیلی"],["summary","جمع‌بندی"]];

export default function TimeManagementArticle() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <div className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <Link href="/magazines" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-white"><ArrowRight size={17}/> بازگشت به مجلات</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300">
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">مهارت‌های مطالعه</span>
            <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۰ دقیقه مطالعه</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">مدیریت زمان چیست؟<span className="block text-amber-300">۱۲ راهکار کاربردی برای مدیریت بهتر زمان در درس خواندن</span></h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">چگونه میان مطالعه، استراحت و فعالیت‌های روزانه تعادل برقرار کنیم و از زمان خود بهتر استفاده کنیم؟</p>
          <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">مجله آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">راهنمای مطالعه و برنامه‌ریزی تحصیلی</p></div></div>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
        <article className="min-w-0">
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_240px]">
              <div>
                <p className="text-base leading-9 text-slate-700">آیا برای شما هم پیش آمده است که در طول روز کارهای زیادی برای انجام دادن داشته باشید، اما در پایان روز احساس کنید به بیشتر آن‌ها نرسیده‌اید؟ آیا گاهی ساعت‌ها درس می‌خوانید، ولی همچنان از برنامه مطالعاتی خود عقب هستید؟</p>
                <p className="mt-4 text-sm leading-9 text-slate-600">یکی از دلایل این مشکل می‌تواند نداشتن مهارت کافی در مدیریت زمان باشد. مدیریت زمان به معنای استفاده آگاهانه و هدفمند از زمان برای انجام فعالیت‌های مهم و رسیدن به اهداف است.</p>
                <p className="mt-4 text-sm leading-9 text-slate-600">این مهارت به دانش‌آموزان و داوطلبان کنکور کمک می‌کند تا بین مطالعه، استراحت، فعالیت‌های شخصی و سایر مسئولیت‌های روزانه تعادل برقرار کنند. در این مقاله با مفهوم مدیریت زمان، اهمیت آن در موفقیت تحصیلی و راهکارهای کاربردی برای برنامه‌ریزی بهتر آشنا می‌شویم.</p>
              </div>
              <figure className="mx-auto w-full max-w-[240px] overflow-hidden rounded-2xl border border-slate-100 bg-slate-50"><img src="/images/time-management.svg" alt="مدیریت زمان و برنامه‌ریزی مطالعه؛ ۱۲ راهکار کاربردی" width="1200" height="675" className="block h-auto w-full object-cover"/><figcaption className="px-3 py-2 text-center text-xs text-slate-500">برنامه‌ریزی، تمرکز و استفاده بهتر از زمان</figcaption></figure>
            </div>
          </section>

          <section id="definition" className="mt-7 scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">مدیریت زمان چیست؟</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">مدیریت زمان مجموعه‌ای از مهارت‌ها و روش‌هاست که به فرد کمک می‌کند فعالیت‌های خود را اولویت‌بندی کند و زمان مشخصی را به هرکدام اختصاص دهد.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">مدیریت زمان به این معنا نیست که تمام ساعات روز را به کار و مطالعه اختصاص دهیم؛ بلکه هدف آن استفاده بهتر از زمان، کاهش اتلاف وقت و ایجاد تعادل میان فعالیت‌های مختلف زندگی است.</p>
            <p className="mt-3 text-sm leading-9 text-slate-600">برای مثال، دانش‌آموزی که برنامه مشخصی برای مطالعه، انجام تکالیف، استراحت و مرور درس‌ها دارد، معمولاً بهتر می‌تواند فعالیت‌های روزانه خود را کنترل کند.</p>
          </section>

          <section id="importance" className="mt-7 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">چرا مدیریت زمان در دوران تحصیل اهمیت دارد؟</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">مدیریت زمان یکی از مهارت‌های مهم برای موفقیت تحصیلی است. دانش‌آموزانی که از زمان خود به شکل اصولی استفاده می‌کنند، معمولاً فرصت بیشتری برای یادگیری، تمرین و مرور مطالب خواهند داشت.</p>
            <div className="mt-5 space-y-4">{reasons.map(([t,b],i)=><div key={t} className="flex gap-4 border-b border-slate-100 pb-4 last:border-0"><span className="text-lg font-black text-amber-600">{i+1}.</span><div><h3 className="font-extrabold text-slate-800">{t}</h3><p className="mt-1 text-sm leading-8 text-slate-600">{b}</p></div></div>)}</div>
          </section>

          <section id="waste" className="mt-7 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">دلایل اصلی اتلاف وقت چیست؟</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">پیش از یادگیری روش‌های مدیریت زمان، بهتر است عواملی را بشناسیم که باعث می‌شوند زمان زیادی را بدون پیشرفت قابل توجه از دست بدهیم.</p>
            <div className="mt-5 space-y-4">{wastes.map(([t,b],i)=><div key={t} className="rounded-2xl bg-slate-50 p-4"><h3 className="font-extrabold text-slate-800">{i+1}. {t}</h3><p className="mt-2 text-sm leading-8 text-slate-600">{b}</p></div>)}</div>
          </section>

          <section id="methods" className="mt-7 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">۱۲ راهکار کاربردی برای مدیریت زمان</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">مدیریت زمان مهارتی است که با تمرین و تکرار تقویت می‌شود. برای شروع می‌توانید از راهکارهای زیر استفاده کنید:</p>
            <div className="mt-6 space-y-4">{methods.map(([t,b],i)=><div key={t} className="rounded-2xl border border-slate-100 p-4 sm:p-5"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#14233e] text-sm font-black text-amber-300">{i+1}</span><h3 className="font-extrabold text-slate-800">{t}</h3></div><p className="mt-3 pr-12 text-sm leading-8 text-slate-600">{b}</p></div>)}</div>
          </section>

          <section id="sample" className="mt-7 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">نمونه برنامه روزانه برای دانش‌آموزان</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">برنامه روزانه باید با ساعت مدرسه، شرایط خانوادگی، توانایی فرد و حجم درس‌ها هماهنگ باشد. جدول زیر فقط یک نمونه پیشنهادی برای نشان دادن نحوه تقسیم زمان است.</p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200"><table className="w-full text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">زمان</th><th className="px-4 py-3">فعالیت</th></tr></thead><tbody>{schedule.map(([time,task],i)=><tr key={time} className={i%2===0?"bg-slate-50":"bg-white"}><td className="whitespace-nowrap px-4 py-3 font-bold text-slate-700">{time}</td><td className="px-4 py-3 text-slate-600">{task}</td></tr>)}</tbody></table></div>
            <p className="mt-4 text-sm leading-8 text-slate-500">این برنامه باید با توجه به شرایط هر دانش‌آموز تغییر کند. مهم‌تر از اجرای دقیق ساعت‌ها، داشتن تعادل و استمرار در انجام فعالیت‌هاست.</p>
          </section>

          <section id="mistakes" className="mt-7 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">اشتباهات رایج در مدیریت زمان</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">گاهی افراد با وجود برنامه‌ریزی، نمی‌توانند به نتیجه دلخواه برسند؛ زیرا برخی اشتباهات را در برنامه خود تکرار می‌کنند.</p>
            <ul className="mt-4 space-y-3">{mistakes.map(x=><li key={x} className="flex gap-2 text-sm leading-8 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-amber-600" size={17}/>{x}</li>)}</ul>
            <p className="mt-4 text-sm leading-8 text-slate-600">برای مدیریت بهتر زمان، لازم است برنامه ساده، قابل اجرا و متناسب با شرایط فرد باشد.</p>
          </section>

          <section id="counselor" className="mt-7 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <h2 className="text-2xl font-black text-[#14233e]">نقش مشاور تحصیلی در بهبود مدیریت زمان</h2>
            <p className="mt-4 text-sm leading-9 text-slate-600">مشاور تحصیلی می‌تواند به دانش‌آموز کمک کند تا با توجه به شرایط درسی و شخصی خود، برنامه‌ای مناسب تنظیم کند. برخی از زمینه‌هایی که مشاور می‌تواند در آن‌ها کمک‌کننده باشد عبارت‌اند از:</p>
            <ul className="mt-4 space-y-3">{counselor.map(x=><li key={x} className="flex gap-2 text-sm leading-7 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={17}/>{x}</li>)}</ul>
            <p className="mt-4 text-sm leading-8 text-slate-600">برنامه‌ای که برای یک دانش‌آموز مناسب است، ممکن است برای فرد دیگری کاربردی نباشد. به همین دلیل، توجه به شرایط و نیازهای هر فرد اهمیت زیادی دارد.</p>
          </section>

          <section id="summary" className="mt-7 rounded-3xl bg-[#14233e] p-6 text-white shadow-lg sm:p-9">
            <h2 className="text-2xl font-black text-amber-300">جمع‌بندی</h2>
            <p className="mt-4 text-sm leading-9 text-slate-200">مدیریت زمان یکی از مهارت‌های مهم برای موفقیت تحصیلی و زندگی روزمره است. با برنامه‌ریزی واقع‌بینانه، تعیین اولویت‌ها، کاهش عوامل حواس‌پرتی و ارزیابی عملکرد روزانه می‌توان از زمان بهتر استفاده کرد.</p>
            <p className="mt-3 text-sm leading-9 text-slate-200">به یاد داشته باشید که هدف مدیریت زمان، پر کردن تمام ساعات روز با فعالیت نیست؛ بلکه انجام کارهای مهم در زمان مناسب و ایجاد تعادل میان درس، استراحت و زندگی شخصی است.</p>
            <p className="mt-3 text-sm font-bold leading-9 text-white">برای شروع، لازم نیست برنامه‌ای پیچیده طراحی کنید. کافی است از چند هدف مشخص و قابل اجرا آغاز کنید و به‌تدریج مهارت برنامه‌ریزی خود را بهبود دهید.</p>
          </section>
          <p className="mt-5 text-xs leading-7 text-slate-500">این مقاله محتوایی آموزشی و عمومی است. برنامه‌ریزی مؤثر باید متناسب با شرایط، نیازها و توانایی‌های هر فرد تنظیم شود.</p>
        </article>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست مقاله</h2></div><nav className="mt-4 space-y-1 text-sm">{toc.map(([id,label])=><a key={id} href={`#${id}`} className="block rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div>
          <div className="mt-4 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"><img src="/images/time-management.svg" alt="مدیریت زمان و برنامه‌ریزی مطالعه" width="1200" height="675" className="block h-auto w-full"/><div className="p-4"><p className="font-black text-[#14233e]">مدیریت زمان</p><p className="mt-2 text-sm leading-7 text-slate-600">با هدف‌گذاری، اولویت‌بندی و برنامه‌ای منعطف، زمان مطالعه را بهتر مدیریت کنید.</p></div></div>
        </aside>
      </div>
    </main>
  );
}
