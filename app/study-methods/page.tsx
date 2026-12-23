import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, BookOpen, FlaskConical, Atom, Calculator, Shapes, Network, ChartNoAxesCombined, Mountain } from "lucide-react";

export const metadata: Metadata = {
  title: "روش مطالعه دروس کنکور",
  description: "راهنمای روش مطالعه دروس کنکور؛ آموزش اصولی، برنامه‌ریزی، تست‌زنی و مرور برای یادگیری مؤثر.",
  alternates: { canonical: "/study-methods" },
};

export default function StudyMethodsPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <section className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-bold text-amber-300">ابزار کنکور</p>
          <h1 className="mt-4 text-3xl font-black leading-[1.7] sm:text-5xl">روش مطالعه</h1>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
            راهنماهای کاربردی برای یادگیری عمیق، تمرین هدفمند، تحلیل آزمون و مرور اصولی درس‌های کنکور.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-[#14233e]">راهنمای درس‌ها</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">برای مشاهده راهنمای کامل، درس موردنظر را انتخاب کنید.</p>
        </div>
        <Link href="/study-methods/chemistry" className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#0c2638]">
            <div role="img" aria-label="دیمیتری مندلیف؛ راهنمای روش مطالعه شیمی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">دیمیتری مندلیف؛ راهنمای روش مطالعه شیمی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><FlaskConical size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی ریاضی و تجربی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه شیمی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامع مطالعه مفهومی، محاسبات، تست آموزشی و زمان‌دار، راهبرد هر پایه و تحلیل تست‌های شیمی.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/physics" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای روش مطالعه فیزیک کنکور" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای روش مطالعه فیزیک کنکور</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700"><Atom size={25}/></div>
            <p className="mt-5 text-xs font-bold text-sky-700">درس تخصصی ریاضی و تجربی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه فیزیک</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامع فصل‌بندی، یادگیری مفهومی، فرمول‌ها، حل مسئله، تست‌زنی و تحلیل آزمون فیزیک.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-sky-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/math" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><div role="img" aria-label="راهنمای روش مطالعه ریاضی تجربی کنکور" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای روش مطالعه ریاضی تجربی کنکور</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Calculator size={25}/></div><p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی علوم تجربی</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه ریاضی</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامع فصل‌بندی ریاضی تجربی، آموزش مفهومی، حل تمرین، تست‌زنی، مرور و تحلیل آزمون.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/statistics-probability" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><div role="img" aria-label="راهنمای روش مطالعه آمار و احتمال کنکور" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای روش مطالعه آمار و احتمال کنکور</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><ChartNoAxesCombined size={25}/></div><p className="mt-5 text-xs font-bold text-emerald-700">درس تخصصی پایه یازدهم ریاضی و فیزیک</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه آمار و احتمال</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای آمار و احتمال یازدهم؛ شامل منطق و مجموعه‌ها، احتمال شرطی و استقلال، آمار توصیفی و آمار استنباطی.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-emerald-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/discrete-math" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><div role="img" aria-label="راهنمای روش مطالعه ریاضیات گسسته کنکور" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای روش مطالعه ریاضیات گسسته کنکور</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700"><Network size={25}/></div><p className="mt-5 text-xs font-bold text-indigo-700">درس تخصصی رشته ریاضی و فیزیک</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه ریاضی گسسته</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای گسسته دوازدهم؛ شامل نظریه اعداد، بخش‌پذیری، هم‌نهشتی، گراف و مدل‌سازی و ترکیبیات.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-indigo-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/geometry" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><div role="img" aria-label="اقلیمیدس؛ راهنمای روش مطالعه هندسه" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">اقلیمیدس؛ راهنمای روش مطالعه هندسه</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Shapes size={25}/></div><p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی رشته ریاضی و فیزیک</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه هندسه</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای هندسه دهم، یازدهم و دوازدهم؛ شامل استدلال، اثبات، تشابه، دایره، ماتریس، مقاطع مخروطی و بردارها.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/hesaban" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><div role="img" aria-label="گوتفرید ویلهلم لایبنیتس؛ راهنمای روش مطالعه حسابان" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">گوتفرید ویلهلم لایبنیتس؛ راهنمای روش مطالعه حسابان</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Calculator size={25}/></div><p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی رشته ریاضی و فیزیک</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه حسابان</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای ریاضی دهم، حسابان یازدهم و دوازدهم؛ شامل فصل‌بندی، حد، مشتق، تمرین، تست‌زنی و تحلیل خطا.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/biology" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#123326]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه زیست‌شناسی کنکور ۱۴۰۵" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه زیست‌شناسی کنکور ۱۴۰۵</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-emerald-700">درس تخصصی علوم تجربی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه زیست‌شناسی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامع زیست دهم، یازدهم و دوازدهم؛ شامل مطالعه متن، تحلیل شکل‌ها، مفاهیم ترکیبی، تست‌زنی و مرور فعال.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-emerald-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/economics" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="آدام اسمیت؛ راهنمای روش مطالعه اقتصاد" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">آدام اسمیت؛ راهنمای روش مطالعه اقتصاد</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی علوم انسانی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه اقتصاد</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای اقتصاد انسانی؛ شامل مفاهیم، متن کتاب، نمودارها، مسائل، تست‌زنی، مرور و تحلیل خطا.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/psychology" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="ویلیام جیمز؛ راهنمای روش مطالعه روان‌شناسی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">ویلیام جیمز؛ راهنمای روش مطالعه روان‌شناسی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-violet-700">درس تخصصی علوم انسانی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه روان‌شناسی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای روان‌شناسی یازدهم؛ شامل ساختار درس‌ها، بودجه‌بندی، مفاهیم، تست‌زنی، مرور و تحلیل خطا.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-violet-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/logic-philosophy" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه منطق و فلسفه کنکور انسانی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه منطق و فلسفه کنکور انسانی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-indigo-700">درس تخصصی علوم انسانی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه منطق و فلسفه</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای منطق دهم، فلسفه یازدهم و دوازدهم؛ شامل بودجه‌بندی ۲۳۵ سؤال، روش مطالعه، تست‌زنی و مرور.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-indigo-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/sociology" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه جامعه‌شناسی کنکور انسانی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه جامعه‌شناسی کنکور انسانی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-violet-700">درس تخصصی علوم انسانی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه جامعه‌شناسی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامعه‌شناسی دهم، یازدهم و دوازدهم؛ شامل ساختار کتاب‌ها، بودجه‌بندی، مفاهیم، تست‌زنی و مرور.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-violet-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/literary-arts" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع علوم و فنون ادبی کنکور انسانی ۱۴۰۵" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع علوم و فنون ادبی کنکور انسانی ۱۴۰۵</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-rose-700">درس تخصصی علوم انسانی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه علوم و فنون ادبی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامع تاریخ ادبیات، سبک‌شناسی، آرایه‌ها، عروض و قافیه و قرابت معنایی؛ همراه با بودجه‌بندی ۳۳۰ سؤال و برنامه مرور.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-rose-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/geology" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه زمین‌شناسی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه زمین‌شناسی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700"><Mountain size={25}/></div>
            <p className="mt-5 text-xs font-bold text-teal-700">درس مشترک علوم تجربی و ریاضی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه زمین‌شناسی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامع زمین‌شناسی یازدهم؛ شامل فصل‌بندی، مفاهیم علمی، شکل‌ها و نقشه‌ها، تست‌زنی و مرور.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-teal-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>
        <Link href="/study-methods/math-statistics-humanities" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه ریاضی و آمار انسانی کنکور ۱۴۰۵" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه ریاضی و آمار انسانی کنکور ۱۴۰۵</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Calculator size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی علوم انسانی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه ریاضی و آمار انسانی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای سه کتاب دهم، یازدهم و دوازدهم؛ شامل آموزش فصل‌به‌فصل، مثال، تست‌زنی، برنامه مرور و جدول بودجه‌بندی.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/religion-life" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع مطالعه دین و زندگی برای امتحانات نهایی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع مطالعه دین و زندگی برای امتحانات نهایی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس عمومی امتحانات نهایی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع مطالعه دین و زندگی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">ویژه رشته‌های انسانی، ریاضی و تجربی؛ شامل فصل‌بندی جداگانه کتاب‌ها، مطالعه آیات و روایات، پاسخ‌نویسی تشریحی و برنامه مرور.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/arabic" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه عربی برای امتحانات نهایی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه عربی برای امتحانات نهایی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس عمومی امتحانات نهایی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع روش مطالعه عربی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">ویژه عربی، زبان قرآن ۱، ۲ و ۳ رشته‌های انسانی، ریاضی و تجربی؛ شامل فصل‌بندی رشته‌ای، واژگان، ترجمه، قواعد و درک مطلب.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/persian-language" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع زبان و ادبیات فارسی برای امتحانات نهایی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع زبان و ادبیات فارسی برای امتحانات نهایی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس عمومی امتحانات نهایی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع زبان و ادبیات فارسی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">ویژه فارسی ۱، ۲ و ۳ رشته‌های انسانی، ریاضی و تجربی؛ شامل سه قلمرو زبانی، ادبی و فکری، دستور، آرایه‌ها و پاسخ‌نویسی تشریحی.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>



        <Link href="/study-methods/social-identity" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه هویت اجتماعی پایه دوازدهم" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه هویت اجتماعی پایه دوازدهم</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس عمومی امتحانات نهایی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع روش مطالعه هویت اجتماعی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">ویژه پایه دوازدهم؛ شامل فصل‌بندی ۱۰ درس، مفاهیم مقایسه‌ای، پاسخ‌گویی تشریحی، بارم‌بندی و برنامه ۱۰ روزه.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/english" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه زبان انگلیسی برای امتحانات نهایی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه زبان انگلیسی برای امتحانات نهایی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس عمومی امتحانات نهایی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع روش مطالعه زبان انگلیسی</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">ویژه Vision 1، Vision 2 و Vision 3 رشته‌های انسانی، ریاضی و تجربی؛ شامل واژگان، گرامر، Reading، Listening، Writing و برنامه امتحانی.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/history" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع تاریخ؛ روش مطالعه و بودجه‌بندی کنکور انسانی" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع تاریخ؛ روش مطالعه و بودجه‌بندی کنکور انسانی</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی علوم انسانی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه تاریخ</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامع تاریخ دهم، یازدهم و دوازدهم؛ همراه با بودجه‌بندی ۱۵۱ سؤال، درس‌های پرتکرار و برنامه هفتگی.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/geography-humanities" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع جغرافیا رشته علوم انسانی؛ پایه‌های دهم، یازدهم و دوازدهم" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع جغرافیا رشته علوم انسانی؛ پایه‌های دهم، یازدهم و دوازدهم</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی علوم انسانی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع روش مطالعه جغرافیا</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">ویژه جغرافیای انسانی دهم، یازدهم و دوازدهم؛ شامل فصل‌بندی سه پایه، نقشه‌خوانی، تحلیل نمودار، پاسخ‌گویی تشریحی و برنامه مرور ۱۵ روزه.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

        <Link href="/study-methods/health-hygiene" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <div role="img" aria-label="راهنمای جامع روش مطالعه سلامت و بهداشت پایه دوازدهم" className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#101d35] via-[#203b61] to-[#31577a] p-6 text-center"><div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border-[18px] border-white/5"/><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-amber-300/10 blur-2xl"/><div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-7 shadow-xl backdrop-blur-sm"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/10 text-2xl text-amber-200">✦</span><span className="text-xs font-bold tracking-wide text-amber-200">راهنمای جامع روش مطالعه</span><span className="mt-3 text-lg font-black leading-8 text-white sm:text-xl">راهنمای جامع روش مطالعه سلامت و بهداشت پایه دوازدهم</span><span className="mt-4 h-1 w-16 rounded-full bg-amber-300/80"/></div></div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس عمومی امتحانات نهایی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع روش مطالعه سلامت و بهداشت</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">ویژه پایه دوازدهم و تمامی رشته‌ها؛ شامل ۶ فصل و ۱۴ درس، روش مطالعه، پاسخ‌گویی تشریحی، بارم‌بندی و برنامه مرور ۱۰ روزه.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>
      </section>
    </main>
  );
}
