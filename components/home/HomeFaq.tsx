import Link from "next/link";

const faqs = [
  {
    question: "مهیار بیرون‌خو چه خدماتی در زمینه کنکور ارائه می‌دهد؟",
    answer:
      "خدمات شامل مشاوره تحصیلی و کنکور، برنامه‌ریزی شخصی‌سازی‌شده، تحلیل آزمون، پیگیری روند مطالعه، هدایت تحصیلی و راهنمایی انتخاب رشته است. نوع خدمات متناسب با نیاز و شرایط دانش‌آموز بررسی می‌شود.",
  },
  {
    question: "برنامه‌ریزی کنکور چگونه برای هر دانش‌آموز تنظیم می‌شود؟",
    answer:
      "ابتدا وضعیت درسی، نقاط قوت و ضعف، زمان در دسترس و هدف دانش‌آموز بررسی می‌شود. سپس برنامه‌ای قابل اجرا برای مطالعه، تست و مرور تنظیم می‌شود و با توجه به نتایج و روند اجرا قابل اصلاح است.",
  },
  {
    question: "آیا برنامه آماده و یکسان برای همه دانش‌آموزان ارائه می‌شود؟",
    answer:
      "خیر. مبنای برنامه‌ریزی، شرایط و سطح فعلی هر دانش‌آموز است. برنامه عمومی ممکن است با زمان، نیازها و نقاط ضعف یک فرد هماهنگ نباشد.",
  },
  {
    question: "جلسه مشاوره و برنامه‌ریزی را چگونه رزرو کنیم؟",
    answer:
      "برای ثبت درخواست، از بخش رزرو مشاوره در صفحه اصلی سایت استفاده کنید. اطلاعات اولیه را وارد کنید تا برای هماهنگی و بررسی درخواست با شما ارتباط گرفته شود.",
  },
  {
    question: "مهیار بیرون‌خو چند سال سابقه فعالیت دارد و چند دانش‌آموز را همراهی کرده است؟",
    answer:
      "مهیار بیرون‌خو دارای ۸ سال سابقه فعالیت در حوزه مشاوره و برنامه‌ریزی تحصیلی است و تاکنون ۱۵۰۰ دانش‌آموز را همراهی کرده است.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomeFaq() {
  return (
    <section
      id="faq"
      dir="rtl"
      className="bg-slate-50 px-5 py-16 sm:py-20"
      aria-labelledby="home-faq-title"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-700">
            راهنمای دریافت مشاوره
          </span>
          <h2
            id="home-faq-title"
            className="mt-4 text-2xl font-black text-slate-900 sm:text-3xl"
          >
            پاسخ به پرسش‌های متداول درباره مشاوره کنکور
          </h2>
          <p className="mt-4 leading-8 text-slate-600">
            پاسخ پرسش‌های رایج درباره برنامه‌ریزی تحصیلی، خدمات مشاوره و نحوه رزرو جلسه را بخوانید.
          </p>
        </div>
        <div className="mt-9 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-amber-200"
            >
              <summary className="cursor-pointer list-none font-bold leading-8 text-slate-900 marker:hidden">
                <span className="ml-3 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-700 transition group-open:rotate-45">
                  +
                </span>
                {item.question}
              </summary>
              <p className="pr-10 pt-3 text-sm leading-8 text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/planning"
            className="inline-flex rounded-xl bg-slate-900 px-6 py-3 font-bold text-white transition hover:bg-slate-700"
          >
            آشنایی با روش برنامه‌ریزی کنکور
          </Link>
        </div>
      </div>
    </section>
  );
}
