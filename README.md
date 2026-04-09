# SocialHub — Social Media Management Dashboard

Dashboard quản lý nhiều kênh mạng xã hội (Facebook, Instagram, X, YouTube, TikTok, LinkedIn) và tích hợp Shopify. Xây dựng bằng **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

## Tính năng

- **Tổng quan**: stat cards, danh sách kênh, bài đăng gần đây, biểu đồ tương tác
- **Kênh**: quản lý kết nối các nền tảng mạng xã hội
- **Bài đăng**: danh sách + trạng thái (đã đăng / lên lịch / nháp)
- **Thống kê**: chỉ số hiệu suất chi tiết theo từng kênh
- **Shopify**: sản phẩm và đơn hàng đồng bộ từ cửa hàng

## Bắt đầu

```bash
# 1. Cài dependencies
npm install

# 2. Copy file env
cp .env.example .env.local

# 3. Chạy dev server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Kiến trúc

```
social-dashboard/
├── app/                   # Next.js App Router (pages)
│   ├── page.tsx           # Tổng quan
│   ├── channels/          # Quản lý kênh
│   ├── posts/             # Quản lý bài đăng
│   ├── analytics/         # Thống kê
│   └── shopify/           # Tích hợp Shopify
├── components/            # UI components tái sử dụng
└── lib/
    ├── types.ts           # Type definitions toàn dự án
    ├── mock-data.ts       # Mock data — chỉnh trực tiếp tại đây
    ├── utils.ts           # Helpers (format số, ngày, ...)
    └── api/               # ⭐ Adapter pattern
        ├── channels.ts
        ├── posts.ts
        ├── stats.ts
        └── shopify.ts
```

### Vì sao adapter pattern?

Toàn bộ UI gọi data qua `lib/api/*`. Khi sẵn sàng dùng data thật:

1. Đặt `NEXT_PUBLIC_USE_MOCK=false` trong `.env.local`
2. Thay phần `// TODO` trong từng file `lib/api/*.ts` bằng fetch tới API thật
3. UI **không cần thay đổi gì** → giảm rủi ro khi scale

## Tích hợp data thật

### Shopify

1. Vào Shopify Admin → Settings → Apps and sales channels → Develop apps
2. Tạo Custom App, cấp scopes: `read_products`, `read_orders`
3. Cài đặt app, copy Admin API access token
4. Điền vào `.env.local`:
   ```
   SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
   SHOPIFY_ADMIN_API_TOKEN=shpat_xxx
   NEXT_PUBLIC_USE_MOCK=false
   ```
5. Bỏ comment phần fetch trong `lib/api/shopify.ts`

### Meta (Facebook + Instagram)

- Tạo app tại [developers.facebook.com](https://developers.facebook.com)
- Lấy long-lived Page Access Token
- Implement trong `lib/api/channels.ts` và `lib/api/posts.ts`

### Database (tuỳ chọn)

Khuyến nghị **Supabase** (Postgres + Auth + Storage miễn phí):
- Tạo project tại [supabase.com](https://supabase.com)
- Cài `@supabase/supabase-js`
- Tạo bảng theo các type trong `lib/types.ts`

## Deploy

### Vercel (khuyến nghị)

```bash
npm i -g vercel
vercel
```

Hoặc push lên GitHub → import vào [vercel.com/new](https://vercel.com/new). Vercel tự build, deploy, cấp domain `*.vercel.app`. Push tiếp = auto-deploy.

### Netlify

```bash
npm run build
netlify deploy --prod
```

## Scripts

| Lệnh | Mô tả |
|---|---|
| `npm run dev` | Chạy dev server (hot reload) |
| `npm run build` | Build production |
| `npm start` | Chạy production server |
| `npm run lint` | Lint code |
| `npm run type-check` | Kiểm tra TypeScript |

## Roadmap

- [ ] Form tạo bài đăng + upload ảnh
- [ ] OAuth flow cho từng platform
- [ ] Schedule queue (BullMQ / Inngest)
- [ ] Multi-user / team workspace
- [ ] Dark mode
- [ ] Export báo cáo PDF/CSV

## License

MIT
