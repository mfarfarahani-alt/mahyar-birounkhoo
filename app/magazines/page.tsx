import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock3, LibraryBig } from "lucide-react";

export const metadata: Metadata = {
  title: "مجلات آموزشی و کنکوری",
  description:
    "مجلات و مقاله‌های آموزشی مهیار بیرون‌خو؛ مطالب کاربردی درباره مطالعه، برنامه‌ریزی، کنکور و مهارت‌های تحصیلی.",
  alternates: { canonical: "/magazines" },
  openGraph: {
    title: "مجلات آموزشی و کنکوری | مهیار بیرون‌خو",
    description: "مطالب کاربردی برای مطالعه بهتر و موفقیت تحصیلی",
    url: "/magazines",
    type: "website",
  },
};

export default function MagazinesPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-amber-50/40 px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-l from-[#101d35] via-[#172b4c] to-[#263f65] px-7 py-10 text-white shadow-xl shadow-slate-300/40 sm:px-12 sm:py-14">
          <div className="absolute -left-16 -top-24 h-64 w-64 rounded-full bg-amber-300/10 blur-3xl" />
          <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-blue-300/10 blur-3xl" />
          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-300/10 text-amber-300">
              <LibraryBig size={29} />
            </div>
            <p className="mt-5 text-sm font-bold text-amber-300">دانش، تجربه و مسیر بهتر</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">مجلات آموزشی و کنکوری</h1>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-200 sm:text-base">
              مجموعه‌ای از مقاله‌ها و راهنماهای کاربردی برای بهبود مهارت مطالعه، برنامه‌ریزی درسی و آمادگی برای کنکور.
            </p>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-amber-700">تازه‌ترین مطالب</p>
            <h2 className="mt-1 text-2xl font-black text-[#14233e]">از مجله مهیار بخوانید</h2>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-500">۲۵ مقاله منتشرشده</span>
        </div>

        <Link
          href="/magazines/vark-learning-styles-guide"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/file_0000000032e0921084a60af1b512dd02_y5llq.png" alt="مدل VARK؛ راهنمای جامع شناخت سبک‌های یادگیری دانش‌آموزان" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">روان‌شناسی تربیتی و یادگیری</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">مدل VARK</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> راهنمای جامع</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              مدل VARK؛ راهنمای جامع شناخت سبک‌های یادگیری دانش‌آموزان
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              معرفی چهار ترجیح دیداری، شنیداری، خواندن و نوشتن و حرکتی؛ کاربرد در برنامه‌ریزی درسی، مدرسه و مشاوره تحصیلی، همراه با نقد علمی و محدودیت‌های مدل.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/hermann-ebbinghaus-forgetting-curve"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/file_000000008e1c9210845c9c25f7883327_350ht.png" alt="هرمان ابینگهاوس؛ نظریه یادگیری، منحنی فراموشی و اصول مرور مؤثر" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">روان‌شناسی یادگیری</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">هرمان ابینگهاوس</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> راهنمای آموزشی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              هرمان ابینگهاوس؛ نظریه یادگیری، منحنی فراموشی و اصول مرور مؤثر
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              آشنایی با منحنی فراموشی، عوامل مؤثر بر یادآوری، مرور فاصله‌دار، بازیابی فعال و روش‌های مرور در درس‌های مختلف.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/sampad-sixth-to-seventh"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/file_0000000046b8920ab6843c54d84ee1bf_xvfpy.png" alt="راهنمای جامع آزمون مدارس تیزهوشان و نمونه دولتی؛ ورود از پایه ششم به هفتم" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">آزمون‌های ورودی مدارس</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">تیزهوشان ششم به هفتم</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> راهنمای جامع</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              راهنمای جامع آزمون مدارس تیزهوشان و نمونه دولتی؛ شرایط، منابع و روش آمادگی
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              بررسی تفاوت مدارس، شرایط پذیرش پایه هفتم، ساختار آزمون سمپاد، ضرایب و نمره منفی، منابع تمرین، برنامه هفتگی و راهکارهای مدیریت اضطراب آزمون.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/guide-ninth-to-tenth-sampad-nemone-dolati"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/file_00000000b9a09210bfa221169268b607_5wezw.png" alt="راهنمای جامع آزمون تیزهوشان و نمونه دولتی پایه نهم به دهم" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">آزمون‌های ورودی مدارس</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">تیزهوشان و نمونه دولتی نهم به دهم</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> راهنمای جامع</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              راهنمای جامع آزمون تیزهوشان و نمونه دولتی؛ پایه نهم به دهم
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              بررسی تفاوت مدارس، شرایط ثبت‌نام، ساختار آزمون، مواد امتحانی و ضرایب، تأثیر معدل، منابع آمادگی، برنامه هفتگی و مدیریت اضطراب آزمون.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/odd-aggression-primary-students"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/file_0000000044749210bddfa9c5978932e8_jepdv.png" alt="اختلال نافرمانی مقابله‌ای ODD و پرخاشگری در دانش‌آموزان ابتدایی" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">آموزش و روان‌شناسی کودک</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">ODD و پرخاشگری</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> مجموعه آموزشی تخصصی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              اختلال نافرمانی مقابله‌ای (ODD) و پرخاشگری در دانش‌آموزان ابتدایی
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              مجموعه‌ای جامع درباره نشانه‌ها و عوامل زمینه‌ساز ODD، انواع و علت‌های پرخاشگری، راهکارهای مدرسه و خانواده، آموزش کنترل خشم و نقش مشاور در ارزیابی و مداخله.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/adhd-danesh-amoozan-ebtedayi"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/file_0000000015e09210b1af8fad564a6090_3rhkq.png" alt="اختلال نقص توجه و بیش‌فعالی ADHD در دانش‌آموزان ابتدایی" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">آموزش و روان‌شناسی کودک</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">اختلال نقص توجه و بیش‌فعالی</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> مقاله تخصصی آموزشی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              اختلال نقص توجه و بیش‌فعالی (ADHD) در دانش‌آموزان ابتدایی؛ شناخت نشانه‌ها، ارزیابی تخصصی و راهکارهای مداخله
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              راهنمای شناخت سه الگوی اصلی ADHD، نشانه‌ها در پایه‌های ابتدایی، ارزیابی تخصصی، مدیریت کلاس، حمایت خانواده و گزینه‌های مداخله.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/ikhtelalat-yadgiri-ebtedayi"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/file_00000000bb44920a86d880d66e3efa56_47h5q.png" alt="اختلالات یادگیری در دانش‌آموزان ابتدایی؛ خواندن، نوشتن و ریاضی" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">آموزش و روان‌شناسی یادگیری</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">اختلالات یادگیری</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> مقاله تخصصی آموزشی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              اختلالات یادگیری در دانش‌آموزان ابتدایی؛ شناخت اختلال خواندن، نوشتن و ریاضی
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              راهنمای شناخت نشانه‌ها، تفاوت اختلال با ضعف درسی، فرایند ارزیابی در مدرسه و راهکارهای آموزشی برای حمایت از دانش‌آموزان.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/personalized-study-planning"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/img_20261225_012349_270_pnru6.jpg" alt="چگونه برنامه‌ریزی درسی شخصی‌سازی‌شده داشته باشیم؟" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">برنامه‌ریزی و مهارت‌های مطالعه</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">برنامه‌ریزی درسی</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۸ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              چگونه برنامه‌ریزی درسی شخصی‌سازی‌شده داشته باشیم؟
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              از شناخت توانایی‌ها و هدف‌گذاری تا اولویت‌بندی درس‌ها، تنظیم زمان، ارزیابی هفتگی و طراحی برنامه‌ای متناسب با شرایط هر دانش‌آموز.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/farhangian-university"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/ایرانی_یونیورسٹی_کا_شاندار_داخلی_دروازہ_4z53u.png" alt="پرونده جامع دانشگاه فرهنگیان" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">دانشگاه و انتخاب رشته</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">دانشگاه فرهنگیان</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> پرونده جامع پژوهشی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              پرونده جامع دانشگاه فرهنگیان؛ از پذیرش تا تعهد خدمت و آینده شغلی
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              بررسی تاریخچه، شرایط پذیرش، ارزیابی و مصاحبه، تعهد خدمت، حقوق دانشجویی، امکانات پردیس‌ها، رشته‌ها و مسیر شغلی معلمی.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/lisans-be-pezeshki"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/img_20261224_001726_363_pegzs.jpg" alt="راهنمای جامع آزمون لیسانس به پزشکی" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">آزمون‌های ورودی دانشگاه</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">لیسانس به پزشکی</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> راهنمای جامع</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              راهنمای جامع آزمون لیسانس به پزشکی؛ شرایط، منابع و برنامه مطالعه
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              بررسی شرایط شرکت، مدرک زبان، مواد امتحانی، منابع پیشنهادی، مراحل پذیرش و مصاحبه، مدارک ثبت‌نام، ظرفیت و برنامه‌ریزی مطالعاتی.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/guidance-grade-nine"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/a_bright_path_to_academic_success.png_yugu8.jpeg" alt="راهنمای جامع هدایت تحصیلی و انتخاب رشته پایه نهم" width="1200" height="675" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">هدایت تحصیلی و انتخاب رشته</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">ویژه پایه نهم</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> راهنمای جامع ۱۸ فصلی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              راهنمای جامع هدایت تحصیلی و انتخاب رشته پایه نهم
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              راهنمای خودشناسی، رغبت‌های شغلی، شناخت شاخه‌های نظری و مهارتی، فرایند هدایت تحصیلی و تصمیم‌گیری آگاهانه برای انتخاب رشته.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/art-entrance-exam"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <img src="/images/art-entrance-exam.webp" alt="راهنمای کنکور هنر؛ منابع، رشته‌ها و برنامه‌ریزی برای موفقیت" width="420" height="236" className="relative z-10 block h-auto max-h-80 w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">کنکور و آزمون‌های ورودی</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400"><span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">کنکور هنر</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/> راهنمای جامع</span></div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">کنکور هنر چیست؟ راهنمای کامل رشته‌ها، منابع، ضرایب و برنامه‌ریزی برای موفقیت</h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">با دروس و ضرایب، منابع رسمی، رشته‌های دانشگاهی، آزمون عملی و روش برنامه‌ریزی برای موفقیت در کنکور هنر آشنا شوید.</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/></span>
          </div>
        </Link>

        <Link
          href="/magazines/konkur-zaban"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <img src="/images/konkur-zaban.webp" alt="راهنمای کنکور زبان و برنامه‌ریزی برای موفقیت در آزمون زبان‌های خارجی" width="1280" height="853" className="relative z-10 block h-auto max-h-80 w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">کنکور و آزمون‌های ورودی</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">کنکور زبان</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> راهنمای جامع</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              کنکور زبان چیست؟ راهنمای منابع، ضرایب و برنامه‌ریزی کنکور زبان
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              با دروس و ضرایب، منابع پیشنهادی، روش مطالعه، برنامه هفتگی، رشته‌های دانشگاهی و اشتباهات رایج داوطلبان کنکور زبان آشنا شوید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/speed-reading-techniques"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <div className="relative z-10 flex min-h-48 w-full max-w-[420px] flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#172b4c]/80 p-6 text-center shadow-2xl"><span className="text-4xl font-black text-amber-300">Speed Reading</span><span className="mt-4 text-xl font-black leading-9 text-white">۱۲ تکنیک کاربردی تندخوانی</span><span className="mt-2 text-sm leading-7 text-slate-200">افزایش سرعت مطالعه و یادگیری بهتر</span></div>
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">روش‌های مطالعه و یادگیری</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">مهارت‌های مطالعه</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۲ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              تندخوانی چیست؟ ۱۲ تکنیک کاربردی برای افزایش سرعت مطالعه و یادگیری بهتر
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              با ۱۲ تکنیک کاربردی تندخوانی، پیش‌خوانی، تمرکز، عبارت‌خوانی و روش‌های حفظ درک مطلب آشنا شوید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/arzesh-har-test-konkur"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <img src="/images/arzesh-har-test-konkur.jpg" alt="جدول ارزش هر تست در کنکور" width="1189" height="1280" className="relative z-10 block h-auto max-h-80 w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">کنکور و راهبرد آزمون</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">مهارت‌های آزمون</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> مقاله آموزشی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              ارزش هر تست در کنکور چقدر است؟
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              اهمیت شناخت ارزش تست‌ها را بیاموزید. نقش این شناخت در مدیریت زمان و انتخاب هوشمندانه تست‌ها را بررسی کنید. سپس برای آزمون، استراتژی شخصی طراحی کنید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/zarayeb-emtehanat-nahayi"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <img src="/images/zarayeb-emtehanat-nahayi.jpg" alt="جدول ضرایب دروس امتحانات نهایی رشته‌های علوم تجربی، ریاضی فیزیک و علوم انسانی" width="1215" height="1280" className="relative z-10 block h-auto max-h-80 w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">امتحانات نهایی</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">برنامه‌ریزی درسی</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> مقاله آموزشی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              ضرایب دروس امتحانات نهایی؛ مسیر هوشمندانه برای موفقیت
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              با اهمیت شناخت ضرایب دروس امتحانات نهایی برای اولویت‌بندی بهتر درس‌ها و مدیریت هوشمندانه زمان مطالعه آشنا شوید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/how-to-talk-to-concours-student"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <img src="/images/how-to-talk-to-concours-student.svg" alt="چگونه با فرزند کنکوری خود صحبت کنیم؟ ۱۵ جمله کاربردی برای والدین" width="1200" height="675" className="relative z-10 block h-auto w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">خانواده و کنکور</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">ارتباط والدین و فرزند</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۹ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              چگونه با فرزند کنکوری خود صحبت کنیم؟ ۱۵ جمله‌ای که والدین بهتر است به کار ببرند
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              با ۱۵ جمله حمایتگرانه و نکات مهم گفت‌وگو آشنا شوید. از این راه، به جای افزایش استرس، آرامش و اعتماد را در رابطه با فرزند کنکوری تقویت می‌کنید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/parents-mistakes-konkur"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <img src="/images/parents-mistakes-konkur.svg" alt="۱۰ اشتباه والدین که به دانش‌آموز کنکوری فشار وارد می‌کند" width="1536" height="1024" className="relative z-10 block h-auto w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">خانواده و کنکور</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">روان‌شناسی خانواده</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۰ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              ۱۰ اشتباه والدین که ناخواسته به دانش‌آموز کنکوری فشار وارد می‌کند
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              مقایسه، کنترل بیش از حد و نگرانی درباره رتبه چگونه بر دانش‌آموز اثر می‌گذارد؟ با ۱۰ رفتار رایج و راه‌های حمایت مؤثر و بدون فشار آشنا شوید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>


        <Link
          href="/magazines/rumination"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <img src="/images/rumination-study.svg" alt="تصویر مفهومی نشخوار فکری و افکار تکرارشونده هنگام مطالعه" width="1200" height="675" className="relative z-10 block h-auto w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">روان‌شناسی و مهارت‌های مطالعه</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">سلامت روان و تمرکز</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۰ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              نشخوار فکری چیست؟ راهکارهای مؤثر برای مدیریت افکار تکرارشونده
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              نشخوار فکری چگونه تمرکز و درس خواندن را تحت تأثیر قرار می‌دهد؟ با نشانه‌ها، علت‌ها و ۱۰ راهکار کاربردی برای مدیریت افکار تکرارشونده آشنا شوید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/stress-konkur-entekhab-reshteh"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-8">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
            <div className="absolute -bottom-20 -left-8 h-56 w-56 rounded-full border border-amber-300/15" />
            <div className="relative z-10 flex h-full min-h-48 w-full max-w-[420px] flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#172b4c]/80 p-6 text-center shadow-2xl">
              <span className="text-4xl font-black text-amber-300">Exam Stress</span>
              <span className="mt-4 text-xl font-black leading-9 text-white">استرس کنکور و انتخاب رشته</span>
              <span className="mt-2 text-sm leading-7 text-slate-200">مدیریت فشار تحصیلی و تصمیم‌گیری آگاهانه</span>
            </div>
            <span className="absolute bottom-5 right-5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">کنکور و سلامت روان</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">مدیریت استرس تحصیلی</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۲ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              استرس تحصیلی دانش‌آموزان در زمینه کنکور و انتخاب رشته
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              با علت‌ها و نشانه‌های استرس کنکور آشنا شوید و راهکارهایی برای مدیریت نگرانی، برنامه‌ریزی واقع‌بینانه و انتخاب رشته آگاهانه بیاموزید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/vasvas-motaleati"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-8">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
            <div className="absolute -bottom-20 -left-8 h-56 w-56 rounded-full border border-amber-300/15" />
            <img
              src="/images/vasvas-motaleati.jpg"
              alt="تصویر مقاله وسواس مطالعاتی؛ دانش‌آموز در حال مطالعه"
              width="672"
              height="378"
              className="relative z-10 block h-auto w-full max-w-[420px] rounded-2xl object-cover shadow-2xl ring-1 ring-white/20"
            />
            <span className="absolute bottom-5 right-5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">مهارت‌های مطالعه</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">روان‌شناسی مطالعه</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۸ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              وسواس مطالعاتی چیست؟ علائم، علت‌ها و راهکارهای رهایی از آن
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              چرا بعضی دانش‌آموزان یک مطلب را بارها می‌خوانند و باز هم احساس می‌کنند آن را کامل یاد نگرفته‌اند؟ در این مقاله نشانه‌ها، علت‌ها و ۱۰ راهکار کاربردی برای مدیریت این الگوی مطالعاتی را بخوانید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/time-management"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-8">
            <img src="/images/time-management.svg" alt="مدیریت زمان؛ ۱۲ راهکار کاربردی برای درس خواندن" width="1200" height="675" className="relative z-10 block h-auto w-full max-w-[420px] rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-5 right-5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">برنامه‌ریزی و مدیریت زمان</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">مهارت‌های مطالعه</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۰ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              مدیریت زمان چیست؟ ۱۲ راهکار کاربردی برای مدیریت بهتر زمان در درس خواندن
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              روش‌های هدف‌گذاری، اولویت‌بندی، پومودورو و برنامه‌ریزی واقع‌بینانه را بیاموزید. سپس مدیریت زمان مطالعه، استراحت و فعالیت‌های روزانه را بهتر انجام دهید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/slow-reading-solutions"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-64 overflow-hidden bg-[#101d35]">
            <img src="/images/slow-reading-cover.svg" alt="کندخوانی چیست؟ راهکارهای مؤثر برای افزایش سرعت مطالعه دانش‌آموزان" width="1536" height="864" className="absolute inset-0 z-10 block h-full w-full object-cover" />
            <span className="absolute bottom-7 right-7 z-20 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">روش‌های مطالعه و یادگیری</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">مهارت‌های مطالعه</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۱۲ دقیقه مطالعه</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              کندخوانی چیست؟ ۱۲ راهکار کاربردی برای افزایش سرعت مطالعه و بهبود درک مطلب
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              با علت‌های کندخوانی، ۱۲ راهکار کاربردی و برنامه تمرینی ۷ روزه برای بهبود تدریجی سرعت مطالعه بدون کاهش کیفیت یادگیری آشنا شوید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/exam-analysis"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477] p-5">
            <img src="/images/exam-analysis.jpg" alt="تحلیل آزمون و بررسی عملکرد دانش‌آموزان کنکوری" width="1280" height="720" className="relative z-10 block h-auto max-h-80 w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/20" />
            <span className="absolute bottom-7 right-7 rounded-full bg-[#101d35]/85 px-3 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">مهارت‌های آزمون</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">برنامه‌ریزی و آزمون</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> مقاله آموزشی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              تحلیل آزمون چیست؟ روش صحیح تحلیل آزمون کنکور و نکات کاربردی
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              با مراحل تحلیل آزمون، بررسی سؤال‌های غلط و نزده، دفترچه تحلیل و روش اصلاح اشتباهات آشنا شوید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <Link
          href="/magazines/masir-konkur-honarestani"
          className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative aspect-[16/9] min-h-64 w-full overflow-hidden bg-gradient-to-br from-[#101d35] via-[#213a60] to-[#345477]">
            <img src="/images/masir-konkur-honarestani-cover.svg" alt="تصویر مسیر کنکور هنرستانی‌ها و ورود به دانشگاه" width="1200" height="675" className="absolute inset-0 block h-full w-full object-cover" />
            <span className="absolute bottom-5 right-5 z-10 rounded-full bg-[#101d35]/90 px-3 py-1.5 text-xs font-bold text-amber-200 shadow-lg">هنرستان و دانشگاه</span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-800">انتخاب مسیر تحصیلی</span>
              <span className="inline-flex items-center gap-1"><Clock3 size={14}/> مقاله آموزشی</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.7] text-[#14233e] transition group-hover:text-amber-700 sm:text-3xl">
              مسیر کنکور هنرستانی‌ها چگونه است؟ راهنمای ورود به دانشگاه
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              مسیرهای ورود هنرجویان فنی‌وحرفه‌ای و کاردانش به دانشگاه را از کنکور هنر تا کاردانی ویژه و انتخاب رشته بشناسید.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-700">
              مطالعه مقاله <ArrowLeft size={17} className="transition group-hover:-translate-x-1"/>
            </span>
          </div>
        </Link>

        <div className="mt-8 rounded-2xl border border-amber-100 bg-amber-50/70 p-5 text-sm leading-8 text-slate-600">
          مطالب این بخش با هدف افزایش آگاهی و تقویت مهارت‌های تحصیلی منتشر می‌شوند. محتوای آموزشی جایگزین تشخیص یا درمان تخصصی پزشکی و روان‌شناختی نیست.
        </div>
      </div>
    </main>
  );
}

