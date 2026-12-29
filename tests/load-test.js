
import http from "k6/http";
import { check, sleep } from "k6";
import { Trend } from "k6/metrics";

const pageMetrics = {
  "/": new Trend("home_duration"),
  "/about": new Trend("about_duration"),
  "/programs": new Trend("programs_duration"),
  "/contact": new Trend("contact_duration"),
  "/free-demo": new Trend("demo_duration"),
  "/gallery": new Trend("gallery_duration"),
  "/course-fees": new Trend("fees_duration"),
  "/teaching-methodology": new Trend("methodology_duration"),
};

export const options = {
  vus: 3,
  duration: "30s",
};

const BASE_URL = "https://zunooo-website.vercel.app";

const pages = Object.keys(pageMetrics);

export default function () {
  for (const page of pages) {
    const response = http.get(`${BASE_URL}${page}`);

    pageMetrics[page].add(response.timings.duration);

    check(response, {
      [`${page} returns 200`]: (r) => r.status === 200,
    });

    sleep(1);
  }
}
