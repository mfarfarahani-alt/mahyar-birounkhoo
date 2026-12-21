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
            <img src="https://s6.uupload.ir/files/file_000000008e1c8210a55116c6e611401c_oa03z.jpg" alt="دیمیتری مندلیف؛ راهنمای روش مطالعه شیمی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_000000001f708210a6452b13ec18503f_vah64.jpg" alt="راهنمای روش مطالعه فیزیک کنکور" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><img src="https://s6.uupload.ir/files/file_0000000045d0820ab0024224d1ee87a7_c09h1.jpg" alt="راهنمای روش مطالعه ریاضی تجربی کنکور" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Calculator size={25}/></div><p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی علوم تجربی</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه ریاضی</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای جامع فصل‌بندی ریاضی تجربی، آموزش مفهومی، حل تمرین، تست‌زنی، مرور و تحلیل آزمون.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/statistics-probability" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><img src="https://s6.uupload.ir/files/file_0000000009348210a44eaf7f35df78fc_rkwiy.jpg" alt="راهنمای روش مطالعه آمار و احتمال کنکور" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><ChartNoAxesCombined size={25}/></div><p className="mt-5 text-xs font-bold text-emerald-700">درس تخصصی پایه یازدهم ریاضی و فیزیک</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه آمار و احتمال</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای آمار و احتمال یازدهم؛ شامل منطق و مجموعه‌ها، احتمال شرطی و استقلال، آمار توصیفی و آمار استنباطی.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-emerald-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/discrete-math" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><img src="https://s6.uupload.ir/files/file_000000006af8820a922c1091cdd5e13b_nctq5.jpg" alt="راهنمای روش مطالعه ریاضیات گسسته کنکور" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700"><Network size={25}/></div><p className="mt-5 text-xs font-bold text-indigo-700">درس تخصصی رشته ریاضی و فیزیک</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه ریاضی گسسته</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای گسسته دوازدهم؛ شامل نظریه اعداد، بخش‌پذیری، هم‌نهشتی، گراف و مدل‌سازی و ترکیبیات.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-indigo-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/geometry" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><img src="https://s6.uupload.ir/files/file_00000000f000820ab95793c7034f20d1_zsq1p.jpg" alt="اقلیمیدس؛ راهنمای روش مطالعه هندسه" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Shapes size={25}/></div><p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی رشته ریاضی و فیزیک</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه هندسه</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای هندسه دهم، یازدهم و دوازدهم؛ شامل استدلال، اثبات، تشابه، دایره، ماتریس، مقاطع مخروطی و بردارها.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/hesaban" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]"><img src="https://s6.uupload.ir/files/file_0000000029148210b81a3015db4bc9c7_o166j.jpg" alt="گوتفرید ویلهلم لایبنیتس؛ راهنمای روش مطالعه حسابان" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div>
          <div className="flex flex-col justify-center p-6 sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Calculator size={25}/></div><p className="mt-5 text-xs font-bold text-amber-700">درس تخصصی رشته ریاضی و فیزیک</p><h3 className="mt-2 text-2xl font-black text-[#14233e]">روش مطالعه حسابان</h3><p className="mt-3 text-sm leading-8 text-slate-600">راهنمای ریاضی دهم، حسابان یازدهم و دوازدهم؛ شامل فصل‌بندی، حد، مشتق، تمرین، تست‌زنی و تحلیل خطا.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span></div>
        </Link>

        <Link href="/study-methods/biology" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#123326]">
            <img src="https://s6.uupload.ir/files/file_000000002f64820a886ccbdca4fe016b_m0y80.jpg" alt="راهنمای جامع روش مطالعه زیست‌شناسی کنکور ۱۴۰۵" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/اقتصاد_با_آدام_اسمیت_روش_مطالعه_اصولی_fywx1.jpg" alt="آدام اسمیت؛ راهنمای روش مطالعه اقتصاد" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/william_james_psychology_study_poster_caj2r.jpg" alt="ویلیام جیمز؛ راهنمای روش مطالعه روان‌شناسی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/منطق_و_فلسفه_مطالعه_کنکور_۱۴۰۵_55a3b.jpg" alt="راهنمای جامع روش مطالعه منطق و فلسفه کنکور انسانی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/جامعه_شناسی؛_جامعه_و_آموزشiranian_content_ncs5q.jpg" alt="راهنمای جامع روش مطالعه جامعه‌شناسی کنکور انسانی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/persian_literary_arts_educational_banner_9xo17.jpg" alt="راهنمای جامع علوم و فنون ادبی کنکور انسانی ۱۴۰۵" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_0000000001cc82109adceebb2d5a38c0_2x1pr.jpg" alt="راهنمای جامع روش مطالعه زمین‌شناسی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_000000004c248210ad09b1ccc82a2e01_2yui8.jpg" alt="راهنمای جامع روش مطالعه ریاضی و آمار انسانی کنکور ۱۴۰۵" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_000000007f5c821084cfa3777fc9f75b_(1)_l15m5.jpg" alt="راهنمای جامع مطالعه دین و زندگی برای امتحانات نهایی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_0000000044088210862ffecafcd9fee9_tcxd1.jpg" alt="راهنمای جامع روش مطالعه عربی برای امتحانات نهایی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_0000000008d082108f00fd7351fbf78e_lf9ys.jpg" alt="راهنمای جامع زبان و ادبیات فارسی برای امتحانات نهایی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_000000000ec0821098fd3ef6e44d7294_zu7n4.jpg" alt="راهنمای جامع روش مطالعه هویت اجتماعی پایه دوازدهم" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_000000001a4882109c4b2a34d7c83b14_cjbj7.jpg" alt="راهنمای جامع روش مطالعه زبان انگلیسی برای امتحانات نهایی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/persian_history_study_guide_poster_l77c7.jpg" alt="راهنمای جامع تاریخ؛ روش مطالعه و بودجه‌بندی کنکور انسانی" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_00000000089c8212bf9dfa643d3a4ba9_b3cpf.jpg" alt="راهنمای جامع جغرافیا رشته علوم انسانی؛ پایه‌های دهم، یازدهم و دوازدهم" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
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
            <img src="https://s6.uupload.ir/files/file_00000000fb7082108d72da84957049e7_fcfuz.jpg" alt="راهنمای جامع روش مطالعه سلامت و بهداشت پایه دوازدهم" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">درس عمومی امتحانات نهایی</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع روش مطالعه سلامت و بهداشت</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">ویژه پایه دوازدهم و تمامی رشته‌ها؛ شامل ۶ فصل و ۱۴ درس، روش مطالعه، پاسخ‌گویی تشریحی، بارم‌بندی و برنامه مرور ۱۰ روزه.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>
        <Link href="/study-methods/guidance-grade-nine" className="group mt-5 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[minmax(0,1fr)_1.1fr]">
          <div className="relative min-h-56 overflow-hidden bg-[#101d35]">
            <img src="https://s6.uupload.ir/files/a_bright_path_to_academic_success.png_yugu8.jpeg" alt="راهنمای جامع هدایت تحصیلی و انتخاب رشته پایه نهم" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><BookOpen size={25}/></div>
            <p className="mt-5 text-xs font-bold text-amber-700">ویژه دانش‌آموزان پایه نهم</p>
            <h3 className="mt-2 text-2xl font-black text-[#14233e]">راهنمای جامع هدایت تحصیلی و انتخاب رشته</h3>
            <p className="mt-3 text-sm leading-8 text-slate-600">راهنمای ۱۸ فصلی خودشناسی، رغبت‌های شغلی، شاخه‌های نظری و مهارتی، فرایند هدایت تحصیلی و تصمیم‌گیری آگاهانه.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#14233e] group-hover:text-amber-700">مشاهده راهنما <ArrowLeft size={17}/></span>
          </div>
        </Link>

      </section>
    </main>
  );
}
