# YASIN'S MOTION — GitHub Pages ও Android APK নির্দেশিকা

এই প্রজেক্টে দুটি স্বয়ংক্রিয় GitHub Actions workflow দেওয়া আছে:
- `.github/workflows/pages.yml` — `main` branch-এ push হলে GitHub Pages প্রকাশ করে।
- `.github/workflows/android-apk.yml` — Actions থেকে হাতে চালালে Debug APK তৈরি করে; `v*` tag push করলেও চালু হয়।

## A. GitHub Pages চালু করা (ফোন বা কম্পিউটার)
1. GitHub-এ নতুন repository তৈরি করো; নাম দিতে পারো `yasins-motion`। Public repository বেছে নিলে Pages সাধারণত সহজে ব্যবহার করা যায়।
2. এই ZIP Extract করে **ভেতরের সব ফাইল ও `.github` ফোল্ডারসহ** repository-র root-এ upload করো। ZIP-কে ZIP হিসেবেই repository-তে রেখো না।
3. Commit changes করে `main` branch-এ push করো।
4. Repository → Settings → Pages → Build and deployment → Source-এ **GitHub Actions** নির্বাচন করো।
5. Actions tab-এ “Deploy YASIN'S MOTION to GitHub Pages” workflow চলবে। সবুজ Success হলে Pages-এর URL পাওয়া যাবে। সাধারণত `https://YOUR-USERNAME.github.io/yasins-motion/`।
6. ফোনের Chrome-এ URL খোলো → তিন ডট → Install app / Add to Home screen।

## B. Android APK তৈরি করা (GitHub Actions দিয়ে)
1. Repository-তে `.github/workflows/android-apk.yml` ফাইলটি থাকতে হবে।
2. GitHub repository → Actions → “Build Android APK” নির্বাচন করো।
3. **Run workflow** চাপো এবং branch `main` রেখে নিশ্চিত করো।
4. Build শেষ হলে workflow run-এর নিচে **Artifacts** অংশে `yasins-motion-debug-apk` ডাউনলোড করো।
5. ZIP artifact Extract করলে `app-debug.apk` পাবে। নিজের Android ফোনে APK কপি করে খুলে ইনস্টল করো। Android চাইলে Settings থেকে ওই ফাইল ম্যানেজার/ব্রাউজারের জন্য “Install unknown apps” অনুমতি দিতে হবে। ইনস্টল শেষে সেই অনুমতি বন্ধ করে দিতে পারো।

## C. নিজের কম্পিউটারে APK build
প্রয়োজন: Node.js 20+, Java JDK 21, Android Studio/Android SDK।

```bash
npm install
npm run build:web
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

APK পাওয়া যাবে: `android/app/build/outputs/apk/debug/app-debug.apk`।

## নিরাপত্তা ও সীমাবদ্ধতা
- প্রথম APK হলো **debug APK**, Play Store release/signing-ready APK নয়। Publicly distribute করার আগে release keystore দিয়ে signed release build করতে হবে; keystore/password কখনো GitHub repository-তে commit করবে না।
- GitHub Pages-এ repository-র web files public হতে পারে। কোনো private media, password, API key বা ব্যক্তিগত তথ্য commit করবে না।
- APK workflow-তে Android project CI-তে তৈরি হয়; Android Studio project ফোল্ডার ZIP-এ আগে থেকে রাখা নেই।
- এই অ্যাপটি এখনকার browser prototype-কে Capacitor WebView-তে প্যাক করে। Native timeline/media engine বা AI/3D features এতে আপনা-আপনি যুক্ত হয় না।
- Offline ব্যবহার প্রথমবার সফলভাবে লোড হওয়ার পর service worker cache এবং local media storage-এর ওপর নির্ভর করে।


## Mobile interface update
এই সংস্করণে ছোট স্ক্রিনে Studio, Assets ও Properties-এর জন্য নিচে আলাদা navigation tabs যোগ করা হয়েছে। Studio-তে Preview/Timeline, Assets-এ Library/Import, Properties-এ Layer/Audio/Export controls দেখা যাবে।
