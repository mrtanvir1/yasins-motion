# YASIN'S MOTION — GitHub Pages + Android APK starter

এই প্যাকেজে আগের YASIN'S MOTION Studio v4 ওয়েব এডিটর রাখা হয়েছে এবং GitHub Pages deployment ও Capacitor Android APK build-এর workflow যোগ করা হয়েছে।

## ১) GitHub Pages প্রকাশ

1. GitHub-এ নতুন **Public** repository তৈরি করো, নাম `yasins-motion` দিতে পারো।
2. ZIP extract করে এই ফোল্ডারের **ভেতরের সব ফাইল ও `.github` ফোল্ডার** repository-র root-এ upload করো। শুধু ZIP upload করলে হবে না।
3. GitHub repository → **Settings → Pages → Build and deployment → Source**-এ `GitHub Actions` নির্বাচন করো।
4. `main` branch-এ commit/push করো অথবা Actions tab থেকে `Deploy YASIN'S MOTION to GitHub Pages` workflow চালাও।
5. Actions workflow সবুজ হলে Settings → Pages-এ পাওয়া URL খুলবে। সাধারণত URL হবে `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`।
6. Android Chrome-এ URL খুলে browser menu → **Install app** / **Add to Home screen** ব্যবহার করা যায়, যদি Chrome install prompt দেখায়।

`web/` হলো Pages-এ প্রকাশিত ওয়েব ফাইল। মূল `index.html`-ও রাখা হয়েছে যাতে সাধারণ static hosting-এ root থেকে preview করা যায়। ওয়েব অ্যাপের পরিবর্তন করলে Pages-এ প্রকাশের আগে `web/`-এর কপিটিও আপডেট করবে।

## ২) GitHub Actions দিয়ে Android APK তৈরি

APK build GitHub-এর cloud runner-এ হয়; এই ZIP-এ আগে থেকে APK binary নেই।

1. উপরের মতো repository-তে সব ফাইল push করো।
2. Repository → **Settings → Actions → General → Workflow permissions**-এ `Read repository contents permission` যথেষ্ট; workflow artifact upload করে, repository-তে push করে না।
3. **Actions** tab → `Build Android APK` → **Run workflow** → Run workflow চাপো।
4. Build শেষ হলে workflow run-এর নিচে **Artifacts** অংশে `yasins-motion-debug-apk` ডাউনলোড করো।
5. ZIP artifact extract করে `app-debug.apk` পাবে। Android ফোনে সেটি খুলে ইনস্টল করো। ফোন চাইলে কেবল ওই ইনস্টল প্রক্রিয়ার জন্য browser/file manager-কে অনুমতি দিতে হবে। APK কেবল নিজের বিশ্বস্ত repository build থেকে ইনস্টল করো.

এটি **debug APK**—পরীক্ষা/ব্যক্তিগত ব্যবহারের জন্য। Play Store বা অন্যদের কাছে স্থায়ীভাবে বিতরণের আগে নিজস্ব release keystore দিয়ে signed release build, app icon, privacy policy ও পরীক্ষা দরকার। Keystore/password কখনো GitHub-এ upload করবে না।

## ৩) নিজের কম্পিউটারে Android project তৈরি (ঐচ্ছিক)

Node.js 20+ এবং Android Studio/Android SDK ইনস্টল করে এই ফোল্ডারে terminal চালাও:

```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```

Android Studio থেকে Build → Build APK(s) ব্যবহার করা যায়।

## ৪) কী অন্তর্ভুক্ত

- `web/`: Pages/PWA website source
- `.github/workflows/pages.yml`: GitHub Pages automatic deployment
- `.github/workflows/android-apk.yml`: GitHub Actions-এ debug APK build
- `capacitor.config.json`: Capacitor Android wrapper configuration
- `package.json`: Capacitor dependencies

## গুরুত্বপূর্ণ সীমাবদ্ধতা ও নিরাপত্তা

- এই package GitHub repository-তে তোমার হয়ে upload/publish করে না; GitHub account-এ তোমাকেই upload করতে হবে।
- GitHub Pages public website. Repository public হলে source code-ও public হবে। কোনো ব্যক্তিগত ছবি, গোপন project backup, API key, password বা private media repository-তে দেবে না।
- Android APK workflow প্রথমবার চালানোর সময় Capacitor Android project generate করে এবং debug APK তৈরি করে; এটি release-signed APK নয়।
- Capacitor WebView-এ browser MediaRecorder/MP4 codec support ডিভাইসভেদে আলাদা। MP4 নিশ্চিত নয়; WebM fallback হতে পারে।
- PWA service worker এবং Android WebView-এর offline behavior এক নয়। Android APK-তে web assets bundled থাকে, কিন্তু online/AI backend এই package-এ নেই।
- Editor এখনো prototype: professional 3D rigging, generative AI backend, multi-track audio timeline, cloud sync অন্তর্ভুক্ত নয়।
- বড় project render করতে ফোনের RAM/storage প্রয়োজন হবে। Project/media browser storage-এ থাকে; নিয়মিত JSON backup রাখবে।

## GitHub Pages ও Android APK
এই ZIP-এ এখন GitHub Pages এবং Capacitor Android build-এর প্রস্তুতি ফাইলও আছে। বিস্তারিত বাংলা নির্দেশিকা: `GITHUB_AND_ANDROID_GUIDE_BN.md`। GitHub Pages-এর জন্য repository Settings → Pages → Source = **GitHub Actions** করতে হবে। APK-এর জন্য Actions tab → **Build Android APK** → Run workflow; build সফল হলে Artifacts থেকে debug APK নামাতে হবে। Debug APK Play Store release-ready নয়।


## Mobile interface update
এই সংস্করণে ছোট স্ক্রিনে Studio, Assets ও Properties-এর জন্য নিচে আলাদা navigation tabs যোগ করা হয়েছে। Studio-তে Preview/Timeline, Assets-এ Library/Import, Properties-এ Layer/Audio/Export controls দেখা যাবে।


ইসলামিক ভিডিও অ্যাসিস্ট ও ফন্ট যোগ করার বাংলা নির্দেশিকা: `ISLAMIC_VIDEO_AND_FONTS_BN.md`।
