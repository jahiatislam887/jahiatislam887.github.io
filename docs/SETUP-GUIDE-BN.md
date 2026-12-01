# সেটআপ ও আপডেট গাইড (বাংলা)

এই গাইডটা Windows + VS Code ব্যবহারকারীদের জন্য। প্রতিটা কমান্ড কী করে, তা পাশে লেখা আছে।

## ১. প্রয়োজনীয় সফটওয়্যার ইনস্টল

1. **Node.js LTS**: https://nodejs.org থেকে "LTS" ভার্সন ডাউনলোড করে ইনস্টল করুন। এর সাথে `npm` নিজে থেকেই আসে।
2. **Git**: https://git-scm.com/download/win থেকে ইনস্টল করুন। সব অপশন default রাখলেই চলবে।
3. **VS Code**: https://code.visualstudio.com থেকে ইনস্টল করুন।

ইনস্টল ঠিক হয়েছে কিনা দেখতে VS Code খুলে **Terminal → New Terminal** দিন, তারপর লিখুন:

```
node --version    # Node.js এর ভার্সন দেখায়
npm --version     # npm এর ভার্সন দেখায়
git --version     # Git এর ভার্সন দেখায়
```

তিনটাই একটা করে ভার্সন নম্বর দেখালে সব ঠিক আছে।

## ২. Git এ নিজের পরিচয় সেট করা (একবারই)

```
git config --global user.name "Jahiat Islam"
git config --global user.email "236101505+jahiatislam887@users.noreply.github.com"
```

দ্বিতীয় লাইনে GitHub এর **no-reply email** ব্যবহার করা হয়েছে, যাতে আপনার আসল email commit এ প্রকাশ না পায়। GitHub → Settings → Emails এ গিয়ে "Keep my email addresses private" চালু রাখুন। সেখানে আপনার no-reply ঠিকানাটা দেখাবে।

## ৩. GitHub এ নিরাপদে লগইন

প্রথমবার `git push` করলে একটা ব্রাউজার উইন্ডো খুলবে (Git Credential Manager)। সেখানে GitHub এ লগইন করলেই হবে। **পাসওয়ার্ড বা token কখনো কাউকে চ্যাটে দেবেন না।**

## ৪. প্রজেক্ট নিজের কম্পিউটারে চালানো

```
cd Desktop                                   # Desktop ফোল্ডারে যান
git clone https://github.com/jahiatislam887/jahiatislam887.github.io.git   # প্রজেক্ট ডাউনলোড
cd jahiatislam887.github.io                  # প্রজেক্ট ফোল্ডারে ঢুকুন
npm install                                  # দরকারি প্যাকেজ ইনস্টল (প্রথমবার)
npm run dev                                  # লোকাল সার্ভার চালু করে
```

এরপর ব্রাউজারে http://localhost:5173 খুললে সাইটটা দেখা যাবে। বন্ধ করতে টার্মিনালে `Ctrl + C` চাপুন।

## ৫. তথ্য বদলানো

প্রায় সব তথ্য একটা ফাইলেই আছে: `src/data/portfolio.ts`। নতুন project, skill, achievement, research এর অগ্রগতি সব এখানেই লিখবেন। ফাইল save করলেই `npm run dev` চলা অবস্থায় ব্রাউজারে সাথে সাথে বদল দেখা যাবে।

- **ছবি বদলাতে:** `public/images/profile.webp` ফাইলটা নতুন ছবি দিয়ে বদলে দিন (৪:৫ মাপের portrait)।
- **CV যোগ করতে:** PDF টা `public/resume/Jahiat_Islam_CV.pdf` নামে রাখুন, তারপর `portfolio.ts` এ `resume.available` কে `true` করে দিন।

## ৬. আপডেট অনলাইনে পাঠানো

```
npm run build                                # আগে নিশ্চিত হোন build এ কোনো error নেই
git add .                                    # সব পরিবর্তন তালিকায় যোগ
git commit -m "Update portfolio content"     # পরিবর্তনের একটা নাম দিয়ে সেভ
git push                                     # GitHub এ পাঠানো
```

Push করার পর GitHub Actions নিজে থেকেই সাইট build করে ১–২ মিনিটের মধ্যে https://jahiatislam887.github.io/ এ আপডেট করে দেবে। অগ্রগতি দেখতে repository এর **Actions** ট্যাবে যান।

## ৭. প্রথমবার GitHub Pages চালু করা

Repository → **Settings** → **Pages** → **Build and deployment** → **Source** থেকে **GitHub Actions** বেছে নিন। এটা একবারই করতে হয়।
