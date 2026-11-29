"use client";

import Link from "next/link";
import { useEffect, useState } from "react";


// ============================================================
// نوع خبر
// ============================================================

type NewsItem = {
  id: string;
  rowNumber?: number;
  title: string;
  summary?: string;
  content?: string;
  source?: string;
  category?: string;
  date?: string;
  slug?: string;
  image?: string;
  sourceUrl?: string;
  status?: string;
};


// ============================================================
// تبدیل تاریخ
// ============================================================

function formatDate(
  value?: string
) {

  if (!value) {
    return "";
  }


  const normalized =
    value.replace(
      /\//g,
      "-"
    );


  const date =
    new Date(
      normalized
    );


  if (
    Number.isNaN(
      date.getTime()
    )
  ) {

    return value;
  }


  return new Intl.DateTimeFormat(
    "fa-IR",
    {
      year: "numeric",

      month: "long",

      day: "numeric",
    }
  ).format(date);
}


// ============================================================
// لینک خبر
// ============================================================

function getNewsHref(
  item: NewsItem
) {

  const value =
    item.slug &&
    item.slug.trim()
      ? item.slug.trim()
      : item.id;


  return (
    "/news/" +
    encodeURIComponent(
      value
    )
  );
}


// ============================================================
// دریافت اخبار
// ============================================================

async function getNews(): Promise<
  NewsItem[]
> {

  try {

    const response =
      await fetch(
        "/api/news",
        {
          method: "GET",

          cache: "no-store",

          headers: {
            Accept:
              "application/json",
          },
        }
      );


    if (!response.ok) {

      console.error(
        "News API error:",
        response.status
      );

      return [];
    }


    const data =
      await response.json();


    if (
      data?.success === false
    ) {

      console.error(
        "News API message:",
        data?.message
      );

      return [];
    }


    const items =
      Array.isArray(
        data?.news
      )
        ? data.news
        : [];


    return items

      .filter(
        (
          item: any
        ) =>
          String(
            item?.status || ""
          )
            .trim()
            .toLowerCase() ===
          "approved"
      )

      .map(
        (
          item: any
        ): NewsItem => ({

          id:
            String(
              item?.id ||
                item?.rowNumber ||
                ""
            ),

          rowNumber:
            item?.rowNumber
              ? Number(
                  item.rowNumber
                )
              : undefined,

          title:
            String(
              item?.title ||
                ""
            ),

          summary:
            String(
              item?.summary ||
                ""
            ),

          content:
            String(
              item?.content ||
                ""
            ),

          source:
            String(
              item?.source ||
                ""
            ),

          category:
            String(
              item?.category ||
                ""
            ),

          date:
            String(
              item?.date ||
                ""
            ),

          slug:
            String(
              item?.slug ||
                ""
            ),

          image:
            String(
              item?.image ||
                ""
            ),

          sourceUrl:
            String(
              item?.sourceUrl ||
                ""
            ),

          status:
            String(
              item?.status ||
                ""
            ),
        })
      )

      .filter(
        (
          item: NewsItem
        ) =>
          Boolean(
            item.id &&
            item.title
          )
      );

  } catch (error) {

    console.error(
      "HomeNews loading error:",
      error
    );

    return [];
  }
}


// ============================================================
// کامپوننت
// ============================================================

export default function HomeNews() {

  const [
    news,
    setNews
  ] = useState<
    NewsItem[]
  >([]);


  const [
    loading,
    setLoading
  ] = useState(
    true
  );


  useEffect(() => {

    let mounted =
      true;


    async function loadNews() {

      setLoading(
        true
      );


      const data =
        await getNews();


      if (
        !mounted
      ) {

        return;
      }


      setNews(
        data.slice(
          0,
          3
        )
      );


      setLoading(
        false
      );
    }


    loadNews();


    return () => {

      mounted =
        false;
    };

  }, []);


  return (

    <section
      id="news"
      dir="rtl"
      className="
        bg-slate-50
        px-5
        py-20
      "
    >

      <div
        className="
          mx-auto
          max-w-6xl
        "
      >

        {/* ==================================================
            Header
           ================================================== */}

        <div
          className="
            flex
            flex-col
            gap-6
            md:flex-row
            md:items-end
            md:justify-between
          "
        >

          <div>

            <span
              className="
                inline-flex
                rounded-full
                border
                border-amber-200
                bg-amber-50
                px-5
                py-2
                text-sm
                font-bold
                text-amber-700
              "
            >
              آخرین اخبار و اطلاعیه‌ها
            </span>


            <h2
              className="
                mt-5
                text-3xl
                font-black
                text-slate-900
                md:text-4xl
              "
            >
              اخبار کنکور و سازمان سنجش
            </h2>


            <p
              className="
                mt-4
                max-w-2xl
                leading-8
                text-slate-600
              "
            >
              آخرین اخبار، اطلاعیه‌ها و
              رویدادهای مهم آموزشی را از
              منابع معتبر دنبال کنید.
            </p>

          </div>


          <Link
            href="/news"
            className="
              inline-flex
              w-fit
              rounded-xl
              bg-slate-900
              px-5
              py-3
              font-bold
              text-white
              transition
              hover:bg-amber-500
            "
          >
            مشاهده همه اخبار
          </Link>

        </div>


        {/* ==================================================
            Loading
           ================================================== */}

        {loading && (

          <div
            className="
              mt-12
              grid
              gap-6
              md:grid-cols-3
            "
          >

            {[1, 2, 3].map(
              (
                item
              ) => (

                <div
                  key={item}
                  className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                  "
                >

                  <div
                    className="
                      aspect-video
                      animate-pulse
                      bg-slate-200
                    "
                  />


                  <div
                    className="
                      p-6
                    "
                  >

                    <div
                      className="
                        h-4
                        w-24
                        animate-pulse
                        rounded
                        bg-slate-200
                      "
                    />


                    <div
                      className="
                        mt-5
                        h-7
                        w-4/5
                        animate-pulse
                        rounded
                        bg-slate-200
                      "
                    />


                    <div
                      className="
                        mt-4
                        h-4
                        w-full
                        animate-pulse
                        rounded
                        bg-slate-100
                      "
                    />


                    <div
                      className="
                        mt-2
                        h-4
                        w-5/6
                        animate-pulse
                        rounded
                        bg-slate-100
                      "
                    />


                    <div
                      className="
                        mt-7
                        h-10
                        w-28
                        animate-pulse
                        rounded
                        bg-slate-200
                      "
                    />

                  </div>

                </div>

              )
            )}

          </div>

        )}


        {/* ==================================================
            News
           ================================================== */}

        {!loading &&
          news.length > 0 && (

            <div
              className="
                mt-12
                grid
                gap-6
                md:grid-cols-3
              "
            >

              {news.map(
                (
                  item
                ) => (

                  <article
                    key={
                      item.id
                    }
                    className="
                      group
                      overflow-hidden
                      rounded-3xl
                      border
                      border-slate-200
                      bg-white
                      shadow-sm
                      transition
                      duration-300
                      hover:-translate-y-1
                      hover:shadow-xl
                    "
                  >

                    {/* ========================================
                        Image
                       ======================================== */}

                    {item.image ? (

                      <div
                        className="
                          aspect-video
                          overflow-hidden
                          bg-slate-100
                        "
                      >

                        <img
                          src={
                            item.image
                          }
                          alt={
                            item.title
                          }
                          loading="lazy"
                          className="
                            h-full
                            w-full
                            object-cover
                            transition
                            duration-500
                            group-hover:scale-105
                          "
                        />

                      </div>

                    ) : (

                      <div
                        className="
                          flex
                          aspect-video
                          items-center
                          justify-center
                          bg-gradient-to-br
                          from-slate-900
                          to-slate-700
                          text-5xl
                        "
                      >
                        📰
                      </div>

                    )}


                    {/* ========================================
                        Content
                       ======================================== */}

                    <div
                      className="
                        p-6
                      "
                    >

                      {/* Category / Date */}

                      <div
                        className="
                          flex
                          items-center
                          justify-between
                          gap-3
                        "
                      >

                        {item.category ? (

                          <span
                            className="
                              rounded-lg
                              bg-amber-50
                              px-3
                              py-1
                              text-xs
                              font-bold
                              text-amber-700
                            "
                          >
                            {
                              item.category
                            }
                          </span>

                        ) : (

                          <span />

                        )}


                        <span
                          className="
                            text-xs
                            font-bold
                            text-slate-400
                          "
                        >
                          {
                            formatDate(
                              item.date
                            )
                          }
                        </span>

                      </div>


                      {/* Title */}

                      <h3
                        className="
                          mt-5
                          line-clamp-2
                          text-xl
                          font-black
                          leading-8
                          text-slate-900
                        "
                      >
                        {
                          item.title
                        }
                      </h3>


                      {/* Summary */}

                      <p
                        className="
                          mt-4
                          line-clamp-3
                          leading-7
                          text-slate-600
                        "
                      >
                        {
                          item.summary ||
                          item.content ||
                          "برای این خبر خلاصه‌ای ثبت نشده است."
                        }
                      </p>


                      {/* Source */}

                      {item.source && (

                        <div
                          className="
                            mt-4
                            text-xs
                            font-medium
                            text-slate-400
                          "
                        >
                          منبع:
                          {" "}
                          {
                            item.source
                          }
                        </div>

                      )}


                      {/* Button */}

                      <div
                        className="
                          mt-6
                        "
                      >

                        <Link
                          href={
                            getNewsHref(
                              item
                            )
                          }
                          className="
                            inline-flex
                            rounded-xl
                            bg-slate-900
                            px-5
                            py-3
                            text-sm
                            font-bold
                            text-white
                            transition
                            hover:bg-amber-500
                          "
                        >
                          ادامه خبر ←
                        </Link>

                      </div>

                    </div>

                  </article>

                )
              )}

            </div>

          )}


        {/* ==================================================
            Empty
           ================================================== */}

        {!loading &&
          news.length === 0 && (

            <div
              className="
                mt-12
                rounded-3xl
                border
                border-slate-200
                bg-white
                px-6
                py-16
                text-center
                shadow-sm
              "
            >

              <div
                className="
                  text-5xl
                "
              >
                📰
              </div>


              <h3
                className="
                  mt-5
                  text-2xl
                  font-black
                  text-slate-900
                "
              >
                فعلاً خبری برای نمایش وجود ندارد
              </h3>


              <p
                className="
                  mx-auto
                  mt-3
                  max-w-xl
                  leading-7
                  text-slate-500
                "
              >
                اخبار تأییدشده پس از ثبت در
                سامانه و تأیید مدیر در این
                بخش نمایش داده خواهند شد.
              </p>


              <Link
                href="/news"
                className="
                  mt-6
                  inline-flex
                  rounded-xl
                  bg-amber-500
                  px-6
                  py-3
                  font-bold
                  text-white
                  transition
                  hover:bg-amber-600
                "
              >
                صفحه اخبار
              </Link>

            </div>

          )}

      </div>

    </section>
  );
}