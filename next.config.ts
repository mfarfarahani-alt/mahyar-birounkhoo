import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for the Upweb cPanel / Passenger standalone deployment.
  output: "standalone",
  experimental: {
    cpus: 1,
  },
  async headers() {
    return [
      {
        source: "/files/final-exams/grade-11/Khordad-01-JameiShenasi3-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/Khordad-01-JameiShenasi3-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Arabi2-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-12/Khordad-03-Arabi2-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Arabi2-RT.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-11/Khordad-03-Arabi2-RT.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Dini2-RT.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-18/Khordad-03-Dini2-RT.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Ehtemal-R.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/Khordad-03-Ehtemal-R.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Falsafe2-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-20/Khordad-03-Falsafe2-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Farsi2.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-13/Khordad-03-Farsi2.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Fizik02-R.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-16/Khordad-03-Fizik02-R.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Fizik2-T.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-15/Khordad-03-Fizik2-T.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Fonoon2-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-14/Khordad-03-Fonoon2-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Hendese02-R.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-17/Khordad-03-Hendese02-R.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Hesaban1-R.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/Khordad-03-Hesaban1-R.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Jaamee2-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-02/Khordad-03-Jaamee2-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Mohit.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/Khordad-03-Mohit.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Ravan2-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-19/Khordad-03-Ravan2-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Riazi2_T.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-07/Khordad-03-Riazi2_T.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Tarikh2-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/Khordad-03-Tarikh2-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Zaban2.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-08/Khordad-03-Zaban2.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Zamin-Rt.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-09/Khordad-03-Zamin-Rt.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-03-Zist2.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-10/Khordad-03-Zist2.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Arabi02-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-12/Khordad-04-Arabi02-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Arabi02-RT.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-11/Khordad-04-Arabi02-RT.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Dini02-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-05/Khordad-04-Dini02-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Dini02-RT.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-18/Khordad-04-Dini02-RT.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Farsi02.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-13/Khordad-04-Farsi02.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Fizik02-R.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-16/Khordad-04-Fizik02-R.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Hendese02-R.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-17/Khordad-04-Hendese02-R.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Jamee02-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-02/Khordad-04-Jamee02-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Tarikh02-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-01/Khordad-04-Tarikh02-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Zaban02.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-08/Khordad-04-Zaban02.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Zamin03-T.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-09/Khordad-04-Zamin03-T.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-04-Zist02.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-10/Khordad-04-Zist02.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Khordad-1404-Fizik3R-[www.konkur.in].pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-11/Khordad-1404-Fizik3R-%5Bwww.konkur.in%5D.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Mordad-05-Arabi2-J \\(1\\).pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-11/Mordad-05-Arabi2-J%20(1).pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Mordad-05-Arabi2-J.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-11/Mordad-05-Arabi2-J%20(1).pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Mordad-05-Hendese2-J \\(1\\).pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-17/Mordad-05-Hendese2-J%20(1).pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Mordad-05-Hendese2-J.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-17/Mordad-05-Hendese2-J%20(1).pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Mordad-05-Tarikh2-J.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-01/Mordad-05-Tarikh2-J.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Mordad-05-Zaban2-J \\(1\\).pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-08/Mordad-05-Zaban2-J%20(1).pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Mordad-05-Zaban2-J.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-08/Mordad-05-Zaban2-J%20(1).pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Mordad-05-Zist2-J.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-10/Mordad-05-Zist2-J.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Arabi2-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-12/Tir-05-Arabi2-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Dini2-E.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-05/Tir-05-Dini2-E.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Dini2-RT.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-18/Tir-05-Dini2-RT.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Farsi2.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-13/Tir-05-Farsi2.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Fizik2-R.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-16/Tir-05-Fizik2-R.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Jamee2.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-02/Tir-05-Jamee2.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Tareikh2.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-01/Tir-05-Tareikh2.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Zaban2.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-08/Tir-05-Zaban2.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Zamin.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-09/Tir-05-Zamin.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/Tir-05-Zist2.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-10/Tir-05-Zist2.pdf>; rel=\"canonical\"",
          },
        ],
      },
      {
        source: "/files/final-exams/grade-11/جغرافی.pdf",
        headers: [
          {
            key: "Link",
            value: "<https://www.mahyar-bironkhu.ir/files/final-exams/grade-11/subject-03/%D8%AC%D8%BA%D8%B1%D8%A7%D9%81%DB%8C.pdf>; rel=\"canonical\"",
          },
        ],
      }
    ];
  },
};

export default nextConfig;
