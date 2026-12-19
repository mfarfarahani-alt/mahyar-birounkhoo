import { MetadataRoute } from "next";

// ============================================================
// آدرس اصلی سایت
// ============================================================
const BASE_URL = "https://www.mahyar-bironkhu.ir";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwqdva3YX0BihDGOj_g0JRLUj_UmzKObvAKU1iIk5YGn0LbEF3XkI1yAfsTDlIpfnAWGg/exec";

type NewsItem = {
  id?: string;
  title?: string;
  slug?: string;
  status?: string;
  date?: string;
};

// ============================================================
// دریافت لیست اخبار تأییدشده برای افزودن به sitemap
// ============================================================
async function getNewsEntries(): Promise<MetadataRoute.Sitemap> {
  try {
    const response = await fetch(
      `${GOOGLE_SCRIPT_URL}?action=getNews&_=${Date.now()}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();

    const items: NewsItem[] = Array.isArray(data)
      ? data
      : Array.isArray(data?.news)
        ? data.news
        : Array.isArray(data?.data)
          ? data.data
          : [];

    return items
      .filter(
        (item) =>
          String(item?.status || "")
            .trim()
            .toLowerCase() === "approved" &&
          (item?.id || item?.slug) &&
          item?.title
      )
      .map((item) => {
        const value =
          item.slug && item.slug.trim()
            ? item.slug.trim()
            : String(item.id);

        return {
          url: `${BASE_URL}/news/${encodeURIComponent(value)}`,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        };
      });
  } catch (error) {
    console.error("خطا در ساخت sitemap اخبار:", error);
    return [];
  }
}

// ============================================================
// sitemap
// ============================================================
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/planning`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/major-selection`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/news`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    // ---- مقالات (جدید) ----
    {
      url: `${BASE_URL}/articles`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/articles/tarahi-barname-moshavere-hamdeli-digital`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // ------------------------
    {
      url: `${BASE_URL}/assessments`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/assessments/holland`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/assessments/mbti`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/assessments/strong`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/percentage`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/exam-archive`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/magazines`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/magazines/art-entrance-exam`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/final-exam-archive`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/magazines/comparing-children-with-others`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/magazines/how-to-talk-to-concours-student`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/magazines/parents-mistakes-konkur`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/magazines/time-management`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/magazines/speed-reading-techniques`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/magazines/slow-reading-solutions`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/magazines/vasvas-motaleati`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/students`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/moshaver-konkur-shahre-rey`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const newsRoutes = await getNewsEntries();

  return [...staticRoutes, ...newsRoutes];
}
