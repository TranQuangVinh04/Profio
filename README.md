# Web Profile (Single Page)

Website CV **1 trang** viết bằng **React + TypeScript + Vite + TailwindCSS**.

## Chỉnh nội dung CV

- File data chính: `src/data/profile.ts`
- Avatar placeholder: `src/assets/avatar.svg` (bạn có thể thay bằng ảnh thật và sửa import trong `src/App.tsx`)

## Chạy local

```bash
npm run dev
```

## Build

```bash
npm run build
```

Output nằm ở thư mục `dist`.

## Deploy Vercel

- Import repo lên Vercel
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

Nếu cần custom domain, trỏ domain về Vercel theo hướng dẫn trong dashboard.
