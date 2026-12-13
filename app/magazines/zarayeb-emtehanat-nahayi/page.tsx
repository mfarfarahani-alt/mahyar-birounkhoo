import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "ضرایب دروس امتحانات نهایی؛ مسیر هوشمندانه برای موفقیت",
  description: "ضرایب دروس امتحانات نهایی و اهمیت شناخت آن‌ها برای اولویت‌بندی درس‌ها، برنامه‌ریزی اصولی و مدیریت زمان مطالعه.",
  alternates: { canonical: "/magazines/zarayeb-emtehanat-nahayi" },
  openGraph: {
    title: "ضرایب دروس امتحانات نهایی؛ مسیر هوشمندانه برای موفقیت",
    description: "ضرایب دروس امتحانات نهایی؛ مسیر هوشمندانه برای موفقیت",
    url: "/magazines/zarayeb-emtehanat-nahayi",
    type: "article",
    images: ["/images/zarayeb-emtehanat-nahayi.jpg"],
  },
};

const points = [
  "اولویت‌بندی بهتر درس‌ها",
  "برنامه‌ریزی اصولی برای امتحانات",
  "توجه بیشتر به درس‌های تأثیرگذار",
  "مدیریت بهتر زمان مطالعه",
];

export default function ZarayebEmtehanatNahayiArticle() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
      <header className="relative overflow-hidden bg-[#101d35] text-white">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <Link href="/magazines" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white"><ArrowRight size={17}/> بازگشت به مجلات</Link>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-xs font-bold text-amber-200">
            <BookOpen size={15}/> امتحانات نهایی
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">ضرایب دروس امتحانات نهایی؛ مسیر هوشمندانه برای موفقیت</h1>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div>
            <div><p className="text-sm font-extrabold">مجله آموزشی مهیار بیرون‌خو</p></div>
          </div>
        </div>
      </header>

      <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8">
        <img src="/images/zarayeb-emtehanat-nahayi.jpg" alt="جدول ضرایب دروس امتحانات نهایی رشته‌های علوم تجربی، ریاضی فیزیک و علوم انسانی" width="1215" height="1280" className="mx-auto h-auto max-h-[900px] w-auto max-w-full rounded-3xl object-contain shadow-xl ring-1 ring-slate-200" />
      </div>

      <div className="mx-auto max-w-5xl px-5 pt-8 sm:px-8">
        <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-base leading-9 text-slate-700">🎓 ضرایب دروس امتحانات نهایی؛ مسیر هوشمندانه برای موفقیت</p>
          <p className="mt-4 text-sm leading-9 text-slate-700">یکی از مهم‌ترین قدم‌ها برای موفقیت در کنکور، شناخت دقیق ضرایب امتحانات نهایی است.</p>
          <p className="mt-3 text-sm leading-9 text-slate-700">دانستن اینکه هر درس چه ضریبی دارد، به شما کمک می‌کند برنامه‌ریزی دقیق‌تری داشته باشید و زمان مطالعه خود را هوشمندانه‌تر مدیریت کنید.</p>

          <section className="mt-8">
            <h2 className="text-xl font-black leading-9 text-[#14233e]">📚 در این جدول، ضرایب دروس رشته‌های زیر را بررسی می‌کنیم:</h2>
            <ul className="mt-4 space-y-3 pr-2 text-sm leading-8 text-slate-700">
              <li>🔹 رشته علوم تجربی</li>
              <li>🔹 رشته ریاضی فیزیک</li>
              <li>🔹 رشته علوم انسانی</li>
            </ul>
          </section>

          <section className="mt-8 rounded-2xl bg-slate-50 p-5 sm:p-6">
            <h2 className="text-xl font-black leading-9 text-[#14233e]">چرا شناخت ضرایب اهمیت دارد؟</h2>
            <ul className="mt-4 list-disc space-y-2 pr-6 text-sm leading-8 text-slate-700">
              {points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </section>

          <p className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm font-bold leading-9 text-slate-800">✨ یادت باشه موفقیت فقط به زیاد درس خوندن نیست؛ به درست درس خوندنه!</p>
          <p className="mt-6 text-center text-base font-black leading-9 text-[#14233e]">HERO ACADEMY | قهرمان مسیر موفقیت خودت باش</p>
        </article>
      </div>
    </main>
  );
}
