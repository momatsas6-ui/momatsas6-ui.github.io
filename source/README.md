# آریا‌ساخت — AriaSazt

وب‌سایت رسمی شرکت مهندسی و ساختمانی **آریا‌ساخت** (تهران) — صفحهٔ فرود تک‌صفحه‌ای، دوزبانهٔ فارسی/انگلیسی (RTL/LTR) با طراحی تیرهٔ صنعتی و اکسنت نارنجی.

ساخته‌شده با **Next.js 16** و **Tailwind CSS 4** و **SQLite داخلی Node.js** (ماژول `node:sqlite`) — بدون هیچ دیتابیس یا سرویس خارجی.

## امکانات

- بخش‌های سایت: هیرو، نشان اعتماد، دربارهٔ ما، خدمات، آمار، پروژه‌ها (با گالری)، فرایند اجرا، نظرات مشتریان، فرم مشاوره و فوتر کامل
- تغییر زندهٔ زبان فارسی ⇄ انگلیسی (سمت کلاینت، بدون روتینگ)
- فرم درخواست مشاوره در دو حالت:
  - **سرور:** ارسال به `POST /api/consultations` و ثبت در SQLite + صفحهٔ مدیریت `/admin`
  - **استاتیک:** هدایت خودکار به واتس‌اپ / ایمیل
- SEO کامل: متادیتا، JSON-LD (Schema.org)، `sitemap.xml`، `robots.txt`، `manifest.webmanifest` و favicon
- فونت وزیرمتن (متغیرهٔ وزن ۱۰۰ تا ۹۰۰) از پکیج npm

## پیش‌نیازها

Node.js نسخهٔ ۲۲.۱۳ یا بالاتر (پیشنهادی: ۲۴) — به هیچ دیتابیس خارجی نیازی نیست.

## اجرا در حالت توسعه

```bash
npm install
npm run dev
```

## نسخهٔ سرور (فرم دیتابیسی + /admin)

```bash
npm run build

# آماده‌سازی پوشه‌های استاتیک برای standalone:
cp -r .next/static .next/standalone/.next/static
cp -r public .next/standalone/public

SITE_URL=https://your-domain.com \
DATA_DIR=/var/lib/ariasazt \
node .next/standalone/server.js
```

| متغیر | کاربرد | پیش‌فرض |
| --- | --- | --- |
| `SITE_URL` | آدرس نهایی سایت برای SEO و canonical | — |
| `DATA_DIR` | پوشهٔ ذخیرهٔ فایل SQLite | پوشهٔ جاری |
| `DATABASE_URL` | مسیر دیتابیس | `file:./db.sqlite` |

## نسخهٔ استاتیک (GitHub Pages و هر هاست استاتیک)

```bash
SITE_URL=https://your-site.github.io npm run build:static
```

- خروجی در پوشهٔ `out/` قرار می‌گیرد؛ کافی است محتوایش را روی هاست استاتیک بگذارید.
- `app/api` و `app/admin` از این بیلد خارج می‌شوند (به سرور نیاز دارند) و فرم مشاوره به واتس‌اپ/ایمیل هدایت می‌شود.
- **شماره‌های تماس و ایمیل در `lib/i18n.ts`** تعریف شده‌اند — پیش از انتشار، مقادیر واقعی را جای‌گزین کنید (مقادیر فعلی نمایشی هستند).

## انتشار روی GitHub Pages

سورس پروژه در پوشهٔ `source/` ریپوی `momatsas6-ui.github.io` قرار دارد:

- **`source/`** — همین سورس کامل پروژه (همین پوشه)
- **ریشهٔ ریپو** — خروجی بیلد استاتیک؛ workflow «Build & publish static site» سورس را بیلد می‌کند و خروجی را در برنچ `main` همان ریپو commit می‌کند — سایت در https://momatsas6-ui.github.io منتشر می‌شود.

هر تغییر در `source/` که به برنچ `main` push شود، خودکار بیلد و منتشر می‌شود؛ یا در تب **Actions** همان ریپو دستی **Run workflow** کنید.

## ساختار پروژه

```
app/
  page.tsx              صفحهٔ اصلی (تک‌صفحه‌ای)
  layout.tsx            متادیتا، SEO و JSON-LD
  admin/page.tsx        صفحهٔ مدیریت درخواست‌ها (فقط سرور)
  api/consultations/    API ثبت/خواندن درخواست‌ها (فقط سرور)
  robots.ts / sitemap.ts / manifest.ts
components/             ۱۷ کامپوننت رابط کاربری
lib/
  i18n.ts               متن‌های دوزبانهٔ سایت (شماره‌ها و ایمیل هم اینجا)
  db.ts                 لایهٔ SQLite روی node:sqlite
scripts/
  build-static.sh       بیلد استاتیک برای GitHub Pages
```

## نکته‌ها

- تصاویر از CDN خارجی (`z-cdn.chatglan.cn`) بارگذاری می‌شوند؛ برای میزبانی کاملاً مستقل، فایل‌ها را در `public/` قرار داده و آدرس‌ها را در کامپوننت‌ها (`Hero.tsx`، `About.tsx`، `Projects.tsx`) جای‌گزین کنید.
- فونت Vazirmatn تحت مجوز OFL منتشر می‌شود؛ سایر کدها کد اختصاصی شرکت آریا‌ساخت است.
