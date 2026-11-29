# Ludo333 APK — ludo333.org.pk

Next.js guide site for **Ludo333** (Android APK v1.1.3, 26MB, Android 5.0+). Independent download, wallet, and safety content for Pakistani players—JazzCash & EasyPaisa focused.

## Run

```bash
npm install
npm run dev
# or
npm run build && npm run start
```

## Replace placeholder images

Temporary placeholders are already in `public/`. Replace these files with your real assets (same filenames):

### Required
- `favicon.ico`
- `ludo333.webp` (hero / main app image)
- `ludo333-logo.webp`
- `ludo333-pakistan.webp`
- `ludo333-apk.webp`
- `ludo333-account.webp`
- `ludo333-deposit-money.webp`
- `ludo333-invite-friends-and-earn.webp`
- `feature/og-image.webp` (1200×630)

## Config

`.env.local`:
- `NEXT_PUBLIC_DOWNLOAD_URL` — real APK / offer link
- `NEXT_PUBLIC_GSC_VERIFICATION` — Search Console (optional)

## Key routes

- `/download-ludo333`
- `/deposit-money-in-ludo333`
- `/withdraw-money-from-ludo333`
- `/ludo333-for-pc`
- `/about-us`, `/contact-us`, `/privacy`, `/disclaimer`
- `/blog` and Ludo333 blog posts

## Brand

- Domain: https://ludo333.org.pk
- Version: V1.1.3 · Size: 26MB · Android 5.0+ · Rating: 3.6/5 (356 votes)