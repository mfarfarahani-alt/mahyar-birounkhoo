import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "ارزش هر تست در کنکور چقدر است؟",
  description:
    "اهمیت شناخت ارزش تست‌ها در کنکور، مدیریت زمان، انتخاب هوشمندانه تست‌ها و طراحی استراتژی شخصی برای آزمون.",
  alternates: { canonical: "/magazines/arzesh-har-test-konkur" },
  openGraph: {
    title: "ارزش هر تست در کنکور چقدر است؟",
    description:
      "اهمیت شناخت ارزش تست‌ها در کنکور، مدیریت زمان و طراحی استراتژی شخصی برای آزمون.",
    url: "/magazines/arzesh-har-test-konkur",
    type: "article",
    images: ["/images/arzesh-har-test-konkur.jpg"],
  },
};

export default function ArzeshHarTestKonkurArticle() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <header className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <Link href="/magazines" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white">
            <ArrowRight size={17} /> بازگشت به مجلات
          </Link>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-xs font-bold text-amber-200">
            <BookOpen size={15} /> کنکور و راهبرد آزمون
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">
            🔥 ارزش هر تست در کنکور چقدر است؟
          </h1>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <GraduationCap size={23} />
            </div>
            <div>
              <p className="text-sm font-extrabold">مجله آموزشی مهیار بیرون‌خو</p>
            </div>
          </div>
        </div>
      </header>

      <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8">
        <img
          src="/images/arzesh-har-test-konkur.jpg"
          alt="جدول ارزش هر تست در کنکور"
          width="1189"
          height="1280"
          className="mx-auto h-auto max-h-[950px] w-auto max-w-full rounded-3xl object-contain shadow-xl ring-1 ring-slate-200"
        />
      </div>

      <div className="mx-auto max-w-5xl px-5 pt-8 sm:px-8">
        <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-base leading-9 text-slate-700">
            آیا می‌دانستی همه تست‌های کنکور از نظر ضریب و اهمیت یکسان نیستند؟
          </p>
          <p className="mt-4 text-sm leading-9 text-slate-700">
            برای داشتن یک استراتژی موفق در جلسه کنکور، فقط تعداد تست‌هایی که پاسخ می‌دهی مهم نیست؛ بلکه باید بدانی هر درس چه سهمی در نتیجه نهایی تو دارد.
          </p>

          <section className="mt-8">
            <h2 className="text-xl font-black leading-9 text-[#14233e]">
              📊 در این جدول اطلاعات مهمی درباره دروس رشته‌های مختلف ارائه شده است:
            </h2>
            <ul className="mt-4 space-y-3 pr-2 text-sm leading-8 text-slate-700">
              <li>🔹 ضریب هر درس</li>
              <li>🔹 تعداد سؤالات</li>
              <li>🔹 زمان پاسخ‌گویی</li>
              <li>🔹 ارزش هر تست</li>
            </ul>
          </section>

          <section className="mt-8 rounded-2xl bg-slate-50 p-5 sm:p-6">
            <h2 className="text-xl font-black leading-9 text-[#14233e]">
              🎯 چرا باید ارزش تست‌ها را بشناسیم؟
            </h2>
            <ol className="mt-4 list-none space-y-2 pr-2 text-sm leading-8 text-slate-700">
              <li>۱. مدیریت بهتر زمان در جلسه کنکور</li>
              <li>۲. انتخاب هوشمندانه‌تر تست‌ها</li>
              <li>۳. شناخت درس‌های مهم‌تر</li>
              <li>۴. جلوگیری از اتلاف وقت روی سؤالات کم‌اولویت</li>
              <li>۵. طراحی استراتژی شخصی برای آزمون</li>
            </ol>
          </section>

          <p className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm font-bold leading-9 text-slate-800">
            💡 یک داوطلب حرفه‌ای فقط تست نمی‌زند؛ برای هر تست برنامه دارد!
          </p>
          <p className="mt-6 text-center text-base font-black leading-9 text-[#14233e]">
            HERO ACADEMY | هوشمندانه بخوان، قهرمانانه نتیجه بگیر
          </p>
        </article>
      </div>
    </main>
  );
}
