"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";

const articles = [
  {
    "href": "/magazines/art-entrance-exam",
    "image": "/images/art-entrance-exam.webp",
    "alt": "راهنمای کنکور هنر؛ منابع، رشته‌ها و برنامه‌ریزی برای موفقیت",
    "title": "کنکور هنر چیست؟ راهنمای کامل رشته‌ها، منابع، ضرایب و برنامه‌ریزی برای موفقیت",
    "description": "با دروس و ضرایب، منابع رسمی، رشته‌های دانشگاهی، آزمون عملی و روش برنامه‌ریزی برای موفقیت در کنکور هنر آشنا شوید.",
    "category": "کنکور هنر"
  },
  {
    "href": "/magazines/konkur-zaban",
    "image": "/images/konkur-zaban.webp",
    "alt": "راهنمای کنکور زبان و برنامه‌ریزی برای موفقیت در آزمون زبان‌های خارجی",
    "title": "کنکور زبان چیست؟ راهنمای منابع، ضرایب و برنامه‌ریزی کنکور زبان",
    "description": "با دروس و ضرایب، منابع پیشنهادی، روش مطالعه، برنامه هفتگی، رشته‌های دانشگاهی و اشتباهات رایج داوطلبان کنکور زبان آشنا شوید.",
    "category": "کنکور زبان"
  },
  {
    "href": "/magazines/speed-reading-techniques",
    "image": "",
    "alt": "تندخوانی چیست؟ ۱۲ تکنیک کاربردی برای افزایش سرعت مطالعه و یادگیری بهتر",
    "title": "تندخوانی چیست؟ ۱۲ تکنیک کاربردی برای افزایش سرعت مطالعه و یادگیری بهتر",
    "description": "با ۱۲ تکنیک کاربردی تندخوانی، پیش‌خوانی، تمرکز، عبارت‌خوانی و روش‌های حفظ درک مطلب آشنا شوید.",
    "category": "مهارت‌های مطالعه"
  },
  {
    "href": "/magazines/arzesh-har-test-konkur",
    "image": "/images/arzesh-har-test-konkur.jpg",
    "alt": "جدول ارزش هر تست در کنکور",
    "title": "ارزش هر تست در کنکور چقدر است؟",
    "description": "اهمیت شناخت ارزش تست‌ها را بیاموزید. نقش این شناخت در مدیریت زمان و انتخاب هوشمندانه تست‌ها را بررسی کنید. سپس برای آزمون، استراتژی شخصی طراحی کنید.",
    "category": "مهارت‌های آزمون"
  },
  {
    "href": "/magazines/zarayeb-emtehanat-nahayi",
    "image": "/images/zarayeb-emtehanat-nahayi.jpg",
    "alt": "جدول ضرایب دروس امتحانات نهایی رشته‌های علوم تجربی، ریاضی فیزیک و علوم انسانی",
    "title": "ضرایب دروس امتحانات نهایی؛ مسیر هوشمندانه برای موفقیت",
    "description": "با اهمیت شناخت ضرایب دروس امتحانات نهایی برای اولویت‌بندی بهتر درس‌ها و مدیریت هوشمندانه زمان مطالعه آشنا شوید.",
    "category": "برنامه‌ریزی درسی"
  },
  {
    "href": "/magazines/how-to-talk-to-concours-student",
    "image": "/images/how-to-talk-to-concours-student.svg",
    "alt": "چگونه با فرزند کنکوری خود صحبت کنیم؟ ۱۵ جمله کاربردی برای والدین",
    "title": "چگونه با فرزند کنکوری خود صحبت کنیم؟ ۱۵ جمله‌ای که والدین بهتر است به کار ببرند",
    "description": "با ۱۵ جمله حمایتگرانه و نکات مهم گفت‌وگو آشنا شوید. از این راه، به جای افزایش استرس، آرامش و اعتماد را در رابطه با فرزند کنکوری تقویت می‌کنید.",
    "category": "ارتباط والدین و فرزند"
  },
  {
    "href": "/magazines/parents-mistakes-konkur",
    "image": "/images/parents-mistakes-konkur.svg",
    "alt": "۱۰ اشتباه والدین که به دانش‌آموز کنکوری فشار وارد می‌کند",
    "title": "۱۰ اشتباه والدین که ناخواسته به دانش‌آموز کنکوری فشار وارد می‌کند",
    "description": "مقایسه، کنترل بیش از حد و نگرانی درباره رتبه چگونه بر دانش‌آموز اثر می‌گذارد؟ با ۱۰ رفتار رایج و راه‌های حمایت مؤثر و بدون فشار آشنا شوید.",
    "category": "روان‌شناسی خانواده"
  },
  {
    "href": "/magazines/rumination",
    "image": "/images/rumination-study.svg",
    "alt": "تصویر مفهومی نشخوار فکری و افکار تکرارشونده هنگام مطالعه",
    "title": "نشخوار فکری چیست؟ راهکارهای مؤثر برای مدیریت افکار تکرارشونده",
    "description": "نشخوار فکری چگونه تمرکز و درس خواندن را تحت تأثیر قرار می‌دهد؟ با نشانه‌ها، علت‌ها و ۱۰ راهکار کاربردی برای مدیریت افکار تکرارشونده آشنا شوید.",
    "category": "سلامت روان و تمرکز"
  },
  {
    "href": "/magazines/stress-konkur-entekhab-reshteh",
    "image": "",
    "alt": "استرس تحصیلی دانش‌آموزان در زمینه کنکور و انتخاب رشته",
    "title": "استرس تحصیلی دانش‌آموزان در زمینه کنکور و انتخاب رشته",
    "description": "با علت‌ها و نشانه‌های استرس کنکور آشنا شوید و راهکارهایی برای مدیریت نگرانی، برنامه‌ریزی واقع‌بینانه و انتخاب رشته آگاهانه بیاموزید.",
    "category": "مدیریت استرس تحصیلی"
  },
  {
    "href": "/magazines/vasvas-motaleati",
    "image": "/images/vasvas-motaleati.jpg",
    "alt": "تصویر مقاله وسواس مطالعاتی؛ دانش‌آموز در حال مطالعه",
    "title": "وسواس مطالعاتی چیست؟ علائم، علت‌ها و راهکارهای رهایی از آن",
    "description": "چرا بعضی دانش‌آموزان یک مطلب را بارها می‌خوانند و باز هم احساس می‌کنند آن را کامل یاد نگرفته‌اند؟ در این مقاله نشانه‌ها، علت‌ها و ۱۰ راهکار کاربردی برای مدیریت این الگوی مطالعاتی را بخوانید.",
    "category": "روان‌شناسی مطالعه"
  },
  {
    "href": "/magazines/time-management",
    "image": "/images/time-management.svg",
    "alt": "مدیریت زمان؛ ۱۲ راهکار کاربردی برای درس خواندن",
    "title": "مدیریت زمان چیست؟ ۱۲ راهکار کاربردی برای مدیریت بهتر زمان در درس خواندن",
    "description": "روش‌های هدف‌گذاری، اولویت‌بندی، پومودورو و برنامه‌ریزی واقع‌بینانه را بیاموزید. سپس مدیریت زمان مطالعه، استراحت و فعالیت‌های روزانه را بهتر انجام دهید.",
    "category": "مهارت‌های مطالعه"
  },
  {
    "href": "/magazines/slow-reading-solutions",
    "image": "/images/slow-reading-cover.svg",
    "alt": "کندخوانی چیست؟ راهکارهای مؤثر برای افزایش سرعت مطالعه دانش‌آموزان",
    "title": "کندخوانی چیست؟ ۱۲ راهکار کاربردی برای افزایش سرعت مطالعه و بهبود درک مطلب",
    "description": "با علت‌های کندخوانی، ۱۲ راهکار کاربردی و برنامه تمرینی ۷ روزه برای بهبود تدریجی سرعت مطالعه بدون کاهش کیفیت یادگیری آشنا شوید.",
    "category": "مهارت‌های مطالعه"
  },
  {
    "href": "/magazines/exam-analysis",
    "image": "/images/exam-analysis.jpg",
    "alt": "تحلیل آزمون و بررسی عملکرد دانش‌آموزان کنکوری",
    "title": "تحلیل آزمون چیست؟ روش صحیح تحلیل آزمون کنکور و نکات کاربردی",
    "description": "با مراحل تحلیل آزمون، بررسی سؤال‌های غلط و نزده، دفترچه تحلیل و روش اصلاح اشتباهات آشنا شوید.",
    "category": "برنامه‌ریزی و آزمون"
  },
  {
    "href": "/magazines/masir-konkur-honarestani",
    "image": "",
    "alt": "مسیر کنکور هنرستانی‌ها چگونه است؟ راهنمای ورود به دانشگاه",
    "title": "مسیر کنکور هنرستانی‌ها چگونه است؟ راهنمای ورود به دانشگاه",
    "description": "مسیرهای ورود هنرجویان فنی‌وحرفه‌ای و کاردانش به دانشگاه را از کنکور هنر تا کاردانی ویژه و انتخاب رشته بشناسید.",
    "category": "انتخاب مسیر تحصیلی"
  }
] as const;

const perPage = 3;
const pageCount = Math.ceil(articles.length / perPage);

export default function MagazinesCarousel() {
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPage((current) => (current + 1) % pageCount);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const visibleArticles = articles.slice(page * perPage, (page + 1) * perPage);

  return (
    <section dir="rtl" aria-label="مجلات و مقاله‌های آموزشی مهیار" className="overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800">
              <BookOpen size={16} /> مجله مهیار
            </span>
            <h2 className="mt-4 text-2xl font-black text-[#14233e] sm:text-3xl">دانش و مهارت برای مسیر موفقیت</h2>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">مجموعه کامل مقاله‌های آموزشی درباره کنکور، مطالعه، برنامه‌ریزی و مهارت‌های تحصیلی را ورق بزنید.</p>
          </div>
          <Link href="/magazines" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-[#14233e] transition hover:border-amber-300 hover:text-amber-700">
            مشاهده همه ۱۴ مقاله <ArrowLeft size={17} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3" aria-live="polite">
          {visibleArticles.map((article) => (
            <Link key={article.href} href={article.href} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-md shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-4">
                {article.image ? (
                  <img src={article.image} alt={article.alt} loading="lazy" className="h-full w-full rounded-2xl object-cover shadow-lg ring-1 ring-white/20" />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-5 text-center">
                    <BookOpen className="text-amber-300" size={34} />
                    <span className="mt-3 text-sm font-bold text-amber-200">{article.category}</span>
                    <span className="mt-2 text-base font-black leading-8 text-white">{article.title}</span>
                  </div>
                )}
                <span className="absolute bottom-5 right-5 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">{article.category}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-black leading-8 text-[#14233e] transition group-hover:text-amber-700">{article.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{article.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-amber-700">مطالعه مقاله <ArrowLeft size={16} className="transition group-hover:-translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-center gap-4">
          <button type="button" onClick={() => setPage((current) => (current - 1 + pageCount) % pageCount)} aria-label="مطالب قبلی" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#14233e] shadow-sm transition hover:border-amber-300 hover:text-amber-700">
            <ChevronRight size={20} />
          </button>
          <div className="flex items-center gap-2" aria-label={`صفحه ${page + 1} از ${pageCount}`}>
            {Array.from({ length: pageCount }, (_, index) => (
              <button key={index} type="button" onClick={() => setPage(index)} aria-label={`نمایش گروه ${index + 1}`} aria-current={page === index ? "true" : undefined} className={`h-2.5 rounded-full transition-all ${page === index ? "w-7 bg-amber-600" : "w-2.5 bg-slate-300 hover:bg-amber-400"}`} />
            ))}
          </div>
          <button type="button" onClick={() => setPage((current) => (current + 1) % pageCount)} aria-label="مطالب بعدی" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#14233e] shadow-sm transition hover:border-amber-300 hover:text-amber-700">
            <ChevronLeft size={20} />
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">نمایش چرخشی همه مقاله‌ها؛ هر گروه پس از چند ثانیه به‌صورت خودکار تغییر می‌کند.</p>
      </div>
    </section>
  );
}
