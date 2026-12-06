# YASIN'S MOTION — Android থেকে GitHub Upload

এই ZIP-টি GitHub Repository-এর root-এ বসানোর জন্য সাজানো। `site/` ও `www/` ইচ্ছাকৃতভাবে বাদ: GitHub Actions `scripts/prepare-web.mjs` দিয়ে এগুলো নিজে তৈরি করবে। `.github` ফোল্ডারটি অবশ্যই থাকবে।

## সবচেয়ে সহজ পদ্ধতি: Android + Termux

1. F-Droid-এর অফিসিয়াল Termux ইনস্টল করো।
2. GitHub-এ আগে `yasins-motion` নামে repository তৈরি করে রাখো (Public/Private যেকোনোটি)।
3. এই ZIP ফোনের Downloads-এ রাখো।
4. Termux খুলে নিচের কমান্ডগুলো একে একে চালাও। `YOUR_GITHUB_USERNAME`-এর জায়গায় নিজের GitHub username বসাবে।

```sh
termux-setup-storage
pkg update -y
pkg install git unzip -y
cd ~
git clone https://github.com/YOUR_GITHUB_USERNAME/yasins-motion.git
cd yasins-motion
rm -rf web www site
unzip -o ~/storage/downloads/YASINS_MOTION_Android_GitHub_Upload.zip -d .
git add -A
git commit -m "Update YASIN'S MOTION Islamic Studio"
git push -u origin main
```

যদি তোমার repository-র নাম `yasins-motion` না হয়, clone URL-এ সঠিক নাম বসাবে। ZIP Downloads-এ অন্য জায়গায় থাকলে unzip কমান্ডে সেই path দেবে।

## GitHub লগইন চাইলে
`git push` করার সময় Username চাইলে GitHub username দেবে। Password চাইলে GitHub account password নয়—GitHub Personal Access Token (PAT) ব্যবহার করবে। Token কাউকে দেবে না, চ্যাটে পাঠাবে না, screenshot-এ দেখাবে না। সম্ভব হলে token-এ শুধু ওই repository-র Contents read/write permission দেবে।

যদি `git commit`-এ identity error আসে, একবার চালাও:

```sh
git config --global user.name "Your Name"
git config --global user.email "YOUR_GITHUB_EMAIL"
```

তারপর আবার `git commit` এবং `git push` চালাও।

## আপলোডের পর
- GitHub repository → Actions: `Deploy YASIN'S MOTION to GitHub Pages` সফল হয়েছে কি না দেখো।
- Settings → Pages: Source `GitHub Actions` রাখো।
- APK-এর জন্য Actions → `Build Android APK` → `Run workflow`; সফল হলে Artifacts থেকে `yasins-motion-debug-apk` ডাউনলোড করো।

## নোট
- এই ZIP source project; APK এতে আগে থেকে নেই। APK GitHub Actions build করবে।
- Public repository হলে source code সবাই দেখতে পারবে। ব্যক্তিগত ছবি, পাসওয়ার্ড, API key বা ব্যক্তিগত ব্যাকআপ আপলোড কোরো না।
- এই পদ্ধতিতে GitHub ওয়েব আপলোড ফর্মে একে একে ফাইল বাছতে হয় না; Termux Git দিয়ে পুরো folder ও hidden `.github` folder পাঠায়।
