import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock3, GraduationCap, Calculator } from "lucide-react";
const imageUrl = "https://s6.uupload.ir/files/file_0000000029148210b81a3015db4bc9c7_o166j.jpg";
export const metadata: Metadata = {
 title: "روش مطالعه حسابان برای کنکور ریاضی ۱۴۰۵ | راهنمای جامع",
 description: "راهنمای جامع روش مطالعه ریاضی و حسابان رشته ریاضی و فیزیک؛ ریاضی دهم، حسابان یازدهم و دوازدهم، تابع، حد، مشتق، تمرین و تست‌زنی.",
 alternates: { canonical: "/study-methods/hesaban" },
 openGraph: { title: "راهنمای جامع روش مطالعه حسابان کنکور", description: "راهنمای مطالعه ریاضی ۱، حسابان ۱ و حسابان ۲ برای رشته ریاضی و فیزیک.", images: [{ url: imageUrl, width: 1536, height: 1024, alt: "راهنمای روش مطالعه حسابان با تصویر لایبنیتس" }] }
};
type Pair = [string,string];
const chapters: [string,Pair[]][] = [
["ریاضی ۱ ـ پایه دهم",[
["مجموعه، الگو و دنباله","مجموعه‌های متناهی و نامتناهی، زیرمجموعه و متمم، الگوها، دنباله حسابی و هندسی."],
["مثلثات","نسبت‌های مثلثاتی، دایره مثلثاتی و ارتباط نسبت‌ها."],
["توان‌های گویا و عبارت‌های جبری","ریشه و توان، ریشه nام، توان گویا و ساده‌سازی عبارت‌های جبری."],
["معادله‌ها و نامعادله‌ها","معادله درجه دوم، سهمی، ریشه‌ها و تعیین علامت."],
["تابع","مفهوم تابع، نمایش‌های مختلف، دامنه و برد و ویژگی‌های تابع."],
["شمارش، بدون شمردن","اصل شمارش، جایگشت و ترکیب."],
["آمار و احتمال","مفاهیم پایه احتمال، جامعه و نمونه و متغیر آماری."]
]],
["حسابان ۱ ـ پایه یازدهم",[
["جبر و معادله","مجموع جملات دنباله‌ها، معادلات درجه دوم، گویا و گنگ، قدر مطلق و آشنایی با هندسه تحلیلی."],
["تابع","شناخت دقیق‌تر تابع، انواع تابع، وارون تابع و اعمال روی توابع."],
["توابع نمایی و لگاریتمی","تابع نمایی و لگاریتمی، مفهوم لگاریتم، خواص و معادله‌های لگاریتمی."],
["مثلثات","رادیان، نسبت‌های زوایا، توابع مثلثاتی و روابط مجموع و تفاضل زوایا."],
["حد و پیوستگی","مفهوم حد، حد یک‌طرفه، قضایای حد، محاسبه حد و پیوستگی."]
]],
["حسابان ۲ ـ پایه دوازدهم",[
["تابع","تبدیل نمودار، تابع درجه سوم، توابع یکنوا و بخش‌پذیری و تقسیم."],
["مثلثات","تناوب، تابع تانژانت و معادلات مثلثاتی."],
["حدهای نامتناهی و حد در بی‌نهایت","حدهای نامتناهی، مجانب‌ها و رفتار تابع در بی‌نهایت."],
["مشتق","مفهوم مشتق، مشتق‌پذیری و پیوستگی، آهنگ متوسط و لحظه‌ای تغییر."],
["کاربردهای مشتق","اکسترمم، صعود و نزول، تقعر، نقطه عطف و رسم نمودار."]
]]
];
const principles = [
"ریاضی را باید با قلم و کاغذ یاد گرفت. خواندن راه‌حل جای حل مستقل مسئله را نمی‌گیرد.",
"هر مبحث را در سه مرحله پیش ببر: فهم تعریف و چرایی فرمول، حل مثال تشریحی، سپس تمرین و تست متنوع.",
"پیش‌نیازها را جدی بگیر. اگر در تجزیه، کسرهای جبری، اتحادها یا معادله ضعف داری، قبل از ورود به حد و مشتق آن‌ها را ترمیم کن.",
"در شروع یادگیری، سرعت مهم نیست؛ دقت و فهم مسیر حل مهم‌تر است. سرعت با تمرین هدفمند و مرور بالا می‌رود.",
"پس از هر جلسه، نکته‌ها و خطاهای خودت را ثبت کن. دفتر خطاها باید شامل علت اشتباه و راه جلوگیری از تکرار آن باشد."
];
const cycle: [string,string,string][] = [
["پیش‌خوانی","عنوان‌ها، مثال‌ها و پیش‌نیازهای مبحث را مرور کن.","بدانی قرار است چه مفهومی یاد بگیری."],
["آموزش مفهومی","درس‌نامه یا تدریس را فعالانه دنبال کن و مثال‌ها را خودت بازنویسی کن.","بتوانی مفهوم را با زبان خودت توضیح دهی."],
["تمرین تشریحی","مثال‌های کتاب و تمرین‌های ساده تا متوسط را بدون نگاه به پاسخ حل کن.","روش حل را مستقل اجرا کنی."],
["تست آموزشی","تست‌های تیپ‌بندی‌شده را بدون فشار زمانی حل و پاسخ‌ها را تحلیل کن.","الگوهای اصلی سؤال را بشناسی."],
["تست زمان‌دار","مجموعه‌ای از تست‌های ترکیبی را با زمان کنترل‌شده حل کن.","دقت قابل قبول را در زمان مناسب حفظ کنی."],
["مرور فاصله‌دار","مرور در همان روز، روز بعد، پایان هفته و چند هفته بعد.","بتوانی بدون بازخوانی کامل، نکته‌ها را بازیابی کنی."]
];
const topics: Pair[] = [
["جبر، عبارت‌ها و معادله‌ها","ابتدا اتحادها، تجزیه، ساده‌سازی کسرهای جبری و قواعد توان را روان کن. در حل معادله، هر تبدیل را با حفظ شرط‌های مجاز انجام بده؛ در معادلات گویا و رادیکالی، جواب‌ها را در معادله اصلی بررسی کن."],
["تابع و نمودار","برای هر تابع، دامنه، برد، نقاط برخورد با محورها، علامت، یکنوایی و رفتار نمودار را بررسی کن. تبدیل نمودارها را با رسم چند نقطه یاد بگیر. در تابع وارون، نقش دامنه و برد را جابه‌جا کن و یک‌به‌یک بودن را بررسی کن."],
["نمایی و لگاریتمی","قوانین توان و خواص لگاریتم را همراه با شرط‌های تعریف یاد بگیر. در معادلات لگاریتمی، شرط مثبت بودن آرگومان‌ها را از ابتدا بنویس و در پایان جواب‌ها را کنترل کن."],
["مثلثات","دایره مثلثاتی و علامت نسبت‌ها در ربع‌ها را مفهومی یاد بگیر. زاویه‌های معروف را از روی دایره و روابط پایه بازیابی کن؛ صرفاً جدول را حفظ نکن. در معادلات مثلثاتی، دوره تناوب و بازه خواسته‌شده را دقیق لحاظ کن."],
["حد و پیوستگی","ابتدا مفهوم نزدیک‌شدن و حد یک‌طرفه را با نمودار درک کن. سپس تجزیه، ساده‌سازی و مزدوج‌گیری را تمرین کن. در حدهای بی‌نهایت، رفتار غالب عبارت‌ها و درجات چندجمله‌ای‌ها را تحلیل کن."],
["مشتق","مشتق را به‌عنوان آهنگ تغییر لحظه‌ای و شیب خط مماس بفهم. قواعد مشتق‌گیری را پس از درک تعریف، با تمرین کوتاه و پرتکرار تثبیت کن."],
["کاربرد مشتق","برای بررسی صعود و نزول، نقاط بحرانی و علامت مشتق را روی محور مرتب کن. برای اکسترمم، تقعر و نقطه عطف، جدول علامت و تفسیر نمودار را تمرین کن."]
];
const session: Pair[] = [
["۱۵ دقیقه","مرور جلسه قبل و حل چند سؤال بازیابی"],
["۳۰ دقیقه","یادگیری مفهومی مبحث جدید و بررسی مثال‌ها"],
["۳۰ دقیقه","حل تمرین تشریحی و تثبیت مهارت پایه"],
["۳۰ دقیقه","تست آموزشی یا ترکیبی و تحلیل گزینه‌ها"],
["۱۵ دقیقه","ثبت خطاها، خلاصه‌نویسی و تعیین تکلیف جلسه بعد"]
];
const levels: [string,string,string][] = [
["نیازمند تقویت پایه","پیش‌نیازها و مثال‌های ساده","تمرین تشریحی روزانه، رفع اشکال جبر و تابع و پرهیز از تست‌های دشوار در شروع"],
["متوسط","تسلط بر تیپ‌های استاندارد","آموزش کوتاه، تست آموزشی، تحلیل پاسخ و مرور منظم"],
["قوی","سؤال‌های ترکیبی و مدیریت زمان","آزمونک زمان‌دار، تحلیل راه‌حل‌های جایگزین و بازگشت هدفمند به خطاها"]
];
const nav: Pair[] = [
["identity","شناخت درس‌ها"],["chapters","ساختار کتاب‌ها"],["principles","اصول پایه‌ای"],["cycle","چرخه یادگیری"],
["topics","روش مطالعه مباحث"],["session","جلسه ۱۲۰ دقیقه‌ای"],["errors","دفتر تحلیل خطا"],["levels","راهبرد سطح‌بندی"],["summary","جمع‌بندی و منابع"]
];
function Section({id,title,children}:{id:string;title:string;children:React.ReactNode}) {
 return <section id={id} className="mt-7 scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9"><h2 className="text-xl font-black leading-9 text-[#14233e] sm:text-2xl">{title}</h2><div className="mt-4 space-y-3 text-sm leading-9 text-slate-600">{children}</div></section>;
}
export default function HesabanStudyMethodPage() {
 return <main dir="rtl" className="min-h-screen bg-[#f7f8fb] pb-16">
 <header className="relative overflow-hidden bg-[#101d35] text-white"><div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"/><div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
 <Link href="/study-methods" className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-white"><ArrowRight size={17}/> بازگشت به روش مطالعه</Link>
 <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-300"><span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-amber-200">روش مطالعه دروس کنکور</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/> ۲۰ دقیقه مطالعه</span></div>
 <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.7] sm:text-5xl sm:leading-[1.55]">راهنمای جامع روش مطالعه ریاضی و حسابان</h1>
 <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">ویژه دانش‌آموزان رشته ریاضی و فیزیک؛ از ریاضی پایه دهم تا حسابان یازدهم و دوازدهم.</p>
 <div className="mt-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300"><GraduationCap size={23}/></div><div><p className="text-sm font-extrabold">راهنمای آموزشی مهیار بیرون‌خو</p><p className="mt-1 text-xs text-slate-400">ویژه داوطلبان کنکور ۱۴۰۵</p></div></div>
 </div></header>
 <div className="relative mx-auto -mt-6 max-w-5xl px-5 sm:px-8"><img src={imageUrl} alt="راهنمای جامع روش مطالعه حسابان با تصویر گوتفرید ویلهلم لایبنیتس" width="1536" height="1024" fetchPriority="high" className="h-auto max-h-[560px] w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-200"/></div>
 <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10"><article className="min-w-0">
 <Section id="identity" title="۱. شناخت درس‌ها و ساختار کتاب‌ها"><p>ریاضی و حسابان در رشته ریاضی و فیزیک، مجموعه‌ای پیوسته از مهارت‌ها را می‌سازند. تسلط بر جبر، معادله و تابع در پایه دهم و یازدهم، پیش‌نیاز یادگیری حد، مشتق و کاربردهای آن در پایه دوازدهم است. بنابراین مطالعه این سه کتاب باید زنجیره‌ای و مفهومی باشد، نه صرفاً فصل‌به‌فصل و حفظی.</p></Section>
 <Section id="chapters" title="۲. فصل‌بندی ریاضی ۱، حسابان ۱ و حسابان ۲">{chapters.map(([grade,items])=><div key={grade} className="mt-5"><h3 className="font-black text-[#14233e]">{grade}</h3><div className="mt-2 space-y-3">{items.map(([name,desc])=><div key={name} className="rounded-2xl border border-slate-100 p-4"><h4 className="font-bold text-slate-800">{name}</h4><p>{desc}</p></div>)}</div></div>)}</Section>
 <Section id="principles" title="۳. اصول پایه‌ای مطالعه ریاضی و حسابان"><ul className="list-disc space-y-2 pr-6">{principles.map(x=><li key={x}>{x}</li>)}</ul></Section>
 <Section id="cycle" title="۴. چرخه پیشنهادی یادگیری هر مبحث"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[440px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">مرحله</th><th className="px-4 py-3">کار پیشنهادی</th><th className="px-4 py-3">معیار عبور</th></tr></thead><tbody>{cycle.map(([a,b,c],i)=><tr key={a} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{a}</th><td className="px-4 py-3">{b}</td><td className="px-4 py-3">{c}</td></tr>)}</tbody></table></div></Section>
 <Section id="topics" title="۵. روش مطالعه اختصاصی مباحث مهم">{topics.map(([name,desc])=><div key={name} className="rounded-2xl border border-slate-100 p-4"><h3 className="font-black text-[#14233e]">{name}</h3><p className="mt-2">{desc}</p></div>)}</Section>
 <Section id="session" title="۶. برنامه پیشنهادی یک جلسه ۱۲۰ دقیقه‌ای"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[320px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">زمان</th><th className="px-4 py-3">فعالیت</th></tr></thead><tbody>{session.map(([time,task],i)=><tr key={task} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{time}</th><td className="px-4 py-3">{task}</td></tr>)}</tbody></table></div><p>اگر مبحث دشوار یا پیش‌نیازها ضعیف باشند، سهم آموزش و تمرین تشریحی را بیشتر کن.</p></Section>
 <Section id="errors" title="۷. دفتر تحلیل تست و خطا"><p>برای هر سؤال مهم یا غلط، این موارد را ثبت کن:</p><ul className="list-disc space-y-2 pr-6"><li>مبحث و تیپ سؤال</li><li>علت خطا: ضعف مفهومی، فراموشی فرمول، محاسبه، بی‌دقتی، مدیریت زمان یا برداشت نادرست از صورت سؤال</li><li>راه‌حل درست و کوتاه‌ترین مسیر معتبر</li><li>نکته‌ای که باید در مرور بعدی بازیابی شود</li><li>تاریخ حل مجدد سؤال بدون نگاه به پاسخ</li></ul><p>سؤال غلط را فقط علامت نزن؛ چند روز بعد دوباره از ابتدا حل کن. اگر باز هم اشتباه شد، به آموزش و تمرین پایه همان مبحث برگرد.</p></Section>
 <Section id="levels" title="۸. راهبرد متناسب با سطح دانش‌آموز"><div className="overflow-x-auto rounded-2xl border border-slate-200"><table className="w-full min-w-[440px] text-right text-sm"><thead className="bg-[#14233e] text-white"><tr><th className="px-4 py-3">سطح فعلی</th><th className="px-4 py-3">اولویت مطالعه</th><th className="px-4 py-3">پیشنهاد اجرایی</th></tr></thead><tbody>{levels.map(([a,b,c],i)=><tr key={a} className={i%2===0?"bg-slate-50":"bg-white"}><th className="px-4 py-3">{a}</th><td className="px-4 py-3">{b}</td><td className="px-4 py-3">{c}</td></tr>)}</tbody></table></div></Section>
 <Section id="summary" title="۹. نکات مهم برای جمع‌بندی، آزمون و منابع"><ul className="list-disc space-y-2 pr-6"><li>در هفته‌های پایانی، به‌جای انباشتن منابع جدید، مباحث خوانده‌شده و دفتر خطاها را مرور کن.</li><li>آزمون را با شرایط واقعی اجرا کن و بعد از آن زمان کافی برای تحلیل تک‌تک سؤال‌ها در نظر بگیر.</li><li>سؤال‌های نزده، غلط و درست شانسی را جداگانه بررسی کن؛ هر سه گروه اطلاعات ارزشمند دارند.</li><li>فرمول‌ها را در قالب نقشه ارتباطی و همراه با مثال مرور کن؛ حفظ جداگانه فرمول‌ها معمولاً شکننده است.</li><li>در سؤال‌های طولانی، داده‌ها و خواسته را مشخص کن و پیش از محاسبه، مسیر حل را طراحی کن.</li><li>کتاب درسی و تمرین‌های آن مرجع اصلی تعریف‌ها، نمادگذاری و ترتیب مفاهیم است.</li><li>از یک منبع آموزشی اصلی و یک منبع تست متناسب با سطح خود استفاده کن؛ تعدد منابع بدون تکمیل تمرین‌ها بازده را کاهش می‌دهد.</li><li>برای آمار کنکور، دفترچه‌های رسمی سازمان سنجش و کلیدهای معتبر همان سال مبنا قرار گیرند. تا پیش از راستی‌آزمایی، هیچ عددی نباید به‌عنوان آمار قطعی درج شود.</li></ul><p className="mt-4 rounded-xl bg-amber-50 p-4 text-amber-950">موفقیت در ریاضی و حسابان حاصل فهم مفهومی، حل مستقل مسئله، تمرین پیوسته و تحلیل دقیق خطاهاست. هر مبحث را تا جایی ادامه بده که بتوانی مفهوم را توضیح دهی، سؤال استاندارد را بدون راهنمایی حل کنی و راه‌حل خود را بررسی کنی. پیوستگی مطالعه از مطالعه فشرده و مقطعی مؤثرتر است.</p></Section>
 <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-8 text-amber-950"><strong>یادداشت تحریریه:</strong> این راهنما چارچوب مطالعه و برنامه‌ریزی است؛ برنامه نهایی باید با سطح فعلی، زمان باقی‌مانده و عملکرد آزمون‌های آزمایشی تنظیم شود. آمار تست‌های سال‌های مختلف تنها پس از بررسی دفترچه‌ها و کلیدهای رسمی درج خواهد شد.</div>
 </article>
 <aside className="h-fit lg:sticky lg:top-28"><div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-[#14233e]"><BookOpen size={19}/><h2 className="font-black">فهرست راهنما</h2></div><nav className="mt-4 space-y-1 text-sm">{nav.map(([id,label])=><a key={id} href={"#" + id} className="block rounded-xl px-3 py-2.5 text-slate-600 hover:bg-amber-50 hover:text-amber-800">{label}</a>)}</nav></div><div className="mt-4 rounded-3xl border border-amber-100 bg-amber-50/70 p-5"><div className="flex items-center gap-2 font-black text-[#14233e]"><Calculator size={18}/> نکته کلیدی</div><p className="mt-2 text-sm leading-7 text-slate-600">ریاضی و حسابان را با قلم و کاغذ یاد بگیر؛ فهم مسیر حل و تمرین مستقل از حفظ فرمول مهم‌تر است.</p></div></aside>
 </div>
 </main>;
}
