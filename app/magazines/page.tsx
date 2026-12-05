import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, LibraryBig } from "lucide-react";

export const metadata: Metadata = {
  title: "مجلات آموزشی و کنکوری",
  description:
    "آرشیو مجلات آموزشی و کنکوری مهیار بیرون‌خو؛ دسترسی به شماره‌ها و مطالب کاربردی برای دانش‌آموزان.",
  alternates: {
    canonical: "/magazines",
  },
  openGraph: {
    title: "مجلات آموزشی و کنکوری | مهیار بیرون‌خو",
    description: "آرشیو مجلات آموزشی و کنکوری",
    url: "/magazines",
    type: "website",
  },
};

export default function MagazinesPage() {
  return (
    <main dir="rtl" className="min-h-[65vh] bg-gradient-to-b from-slate-50 via-white to-amber-50/40 px-5 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-[2rem] border border-amber-200/70 bg-white shadow-xl shadow-slate-200/50">
          <div className="bg-gradient-to-l from-[#111d36] to-[#243c61] px-7 py-10 text-center sm:px-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/10 text-amber-300">
              <LibraryBig size={32} />
            </div>
            <p className="mt-5 text-sm font-bold text-amber-300">ابزار کنکور</p>
            <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">مجلات</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-slate-200 sm:text-base">
              آرشیو مجلات آموزشی و کنکوری؛ شماره‌ها و مطالب منتخب در این بخش قرار می‌گیرند.
            </p>
          </div>

          <div className="px-6 py-10 text-center sm:px-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <BookOpen size={27} />
            </div>
            <h2 className="mt-5 text-xl font-black text-slate-900">
              آرشیو مجلات در حال آماده‌سازی است
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-8 text-slate-600">
              پس از بارگذاری فایل‌ها، مجلات در همین صفحه برای مطالعه و دریافت در دسترس قرار می‌گیرند.
            </p>
            <Link
              href="/"
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#172744] px-6 py-3 font-bold text-white transition hover:bg-amber-600"
            >
              بازگشت به صفحه اصلی
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
