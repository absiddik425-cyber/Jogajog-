(() => {
  "use strict";
  const translations = {
    "যোগাযোগে খুঁজুন":"Search JOGAJOG",
    "লগইন":"Log in",
    "JOGAJOG-এ স্বাগতম":"Welcome to JOGAJOG",
    "আপনার অ্যাকাউন্টে প্রবেশ করুন অথবা নতুন অ্যাকাউন্ট খুলুন।":"Sign in to your account or create a new one.",
    "আপনার অ্যাকাউন্টে প্রবেশ করুন।":"Sign in to your account.",
    "নতুন JOGAJOG অ্যাকাউন্ট তৈরি করুন।":"Create a new JOGAJOG account.",
    "আপনার নাম":"Your name",
    "ইমেইল":"Email",
    "পাসওয়ার্ড":"Password",
    "অ্যাকাউন্ট খুলুন":"Create account",
    "নতুন অ্যাকাউন্ট":"Create account",
    "আগে থেকেই অ্যাকাউন্ট আছে?":"Already have an account?",
    "অপেক্ষা করুন…":"Please wait…",
    "অ্যাকাউন্ট তৈরি হয়েছে এবং লগইন সম্পন্ন!":"Account created and signed in!",
    "লগইন সফল হয়েছে!":"Login successful!",
    "＋ তৈরি করুন":"＋ Create",
    "আমার প্রোফাইল":"My profile",
    "প্রোফাইল সেটআপ":"Set up profile",
    "নিউজ ফিড":"News Feed",
    "বন্ধু খুঁজুন":"Find Friends",
    "রিলস ও ভিডিও":"Reels & Videos",
    "গ্রুপ":"Groups",
    "পেজ":"Pages",
    "মার্কেটপ্লেস":"Marketplace",
    "ইভেন্ট":"Events",
    "লাইভ":"Live",
    "সেটিংস":"Settings",
    "সামাজিক যোগাযোগের নতুন ঠিকানা":"A new place to connect",
    "স্টোরি":"Stories",
    "সব দেখুন":"See all",
    "স্টোরি তৈরি":"Create story",
    "রহিম":"Rahim",
    "সুমাইয়া":"Sumaiya",
    "মাহি":"Mahi",
    "আরিফ":"Arif",
    "আপনার মনে কী চলছে?":"What's on your mind?",
    "ছবি/ভিডিও":"Photo/Video",
    "অনুভূতি":"Feeling",
    "আপনার নিউজ ফিড":"Your News Feed",
    "স্বাগতম · পরিচিত হোন নতুন মানুষের সঙ্গে":"Welcome · Meet new people",
    "স্বাগতম JOGAJOG যোগাযোগে! এখানে বন্ধুদের সঙ্গে যুক্ত থাকুন, আপনার মুহূর্ত শেয়ার করুন এবং নতুন কমিউনিটি খুঁজে নিন। 🇧🇩":"Welcome to JOGAJOG! Connect with friends, share your moments, and discover new communities. 🇧🇩",
    "যোগাযোগ · একসাথে এগিয়ে চলি":"Connect · Moving forward together",
    "১২":"12",
    "৩টি মন্তব্য":"3 comments",
    "♡ লাইক":"♡ Like",
    "▢ মন্তব্য":"▢ Comment",
    "↗ শেয়ার":"↗ Share",
    "আপনার শর্টকাট":"Your shortcuts",
    "ট্রেন্ডিং":"Trending",
    "জনপ্রিয় বিষয় ও হ্যাশট্যাগ এখানে দেখা যাবে।":"Popular topics and hashtags will appear here.",
    "জরুরি তথ্য":"Important information",
    "বিজ্ঞাপন ও পেজ ব্যবস্থাপনা পরবর্তী ধাপে যুক্ত হবে।":"Ads and page management will be added in a later update.",
    "গোপনীয়তা · শর্তাবলি · সহায়তা":"Privacy · Terms · Help",
    "প্রাথমিক ইন্টারফেস চালু আছে — অ্যাকাউন্ট, পোস্ট সংরক্ষণ ও অনলাইন সেবা চালু করতে নতুন JOGAJOG Social Firebase সংযোগ প্রয়োজন。":"The initial interface is ready — Firebase connection is needed for accounts, saved posts, and online services.",
    "হোম":"Home",
    "বন্ধু":"Friends",
    "প্রোফাইল":"Profile",
    "নতুন পোস্ট তৈরি করুন":"Create a post",
    "×":"×",
    "আমার মনে কী চলছে?":"What's on your mind?",
    "পাবলিক":"Public",
    "পোস্ট করুন":"Post",
    "আপনার মন্তব্য লিখুন":"Write your comment",
    "এই ডিভাইসে সংরক্ষিত":"Saved on this device",
    "এখনো কোনো পোস্ট নেই। আপনার প্রথম পোস্ট তৈরি করুন।":"No posts yet. Create your first post.",
    "পোস্টে কিছু লিখুন অথবা ছবি/ভিডিও যোগ করুন":"Write something or add a photo/video",
    "পোস্টটি এই ডিভাইসে সংরক্ষিত হয়েছে। অনলাইনে প্রকাশ করতে অ্যাকাউন্ট ও সার্ভার সংযোগ লাগবে।":"Your post was saved on this device. An account and server connection are needed to publish online.",
    "পোস্ট সংরক্ষণ করা যায়নি: ":"Could not save post: ",
    "আপনি:":"You:",
    "এই পোস্টটি মুছে ফেলবেন?":"Delete this post?",
    "পোস্ট মুছে ফেলা হয়েছে":"Post deleted",
    "পোস্টের লেখা কপি হয়েছে":"Post text copied",
    "এই ডিভাইসে শেয়ার সুবিধা পাওয়া যায়নি":"Sharing is not available on this device",
    "স্টোরির প্রিভিউ দেখানো হয়েছে; প্রকাশ করতে অনলাইন স্টোরেজ লাগবে":"Story preview opened; online storage is needed to publish it",
    "স্টোরি দেখার ফিচার শিগগিরই যুক্ত হবে":"Story viewing will be available soon",
    "মেসেজিং সেবা পরবর্তী ধাপে যুক্ত হবে":"Messaging will be added in a later update",
    "নোটিফিকেশন সেবা পরবর্তী ধাপে যুক্ত হবে":"Notifications will be added in a later update",
    "লাইভ সম্প্রচার পরবর্তী ধাপে যুক্ত হবে":"Live streaming will be added in a later update",
    "সেটিংস পরবর্তী ধাপে যুক্ত হবে":"Settings will be added in a later update",
    "লাইভ ফিচার পরবর্তী ধাপে যুক্ত হবে":"Live features will be added in a later update",
    "অনুভূতি ফিচার পরবর্তী ধাপে যুক্ত হবে":"Feeling feature will be added in a later update",
    "ফিড সাজানোর অপশন পরবর্তী ধাপে যুক্ত হবে":"Feed sorting will be added in a later update",
    "পোস্ট অপশন পরবর্তী ধাপে যুক্ত হবে":"Post options will be added in a later update",
    "শেয়ার ফিচার পরবর্তী ধাপে যুক্ত হবে":"Sharing will be added in a later update",
    "প্রোফাইল পরবর্তী ধাপে যুক্ত হবে":"Profile will be added in a later update",
    "এই বিভাগের পূর্ণ অনলাইন সুবিধা পরবর্তী ধাপে তৈরি হচ্ছে।":"Full online features for this section are under development."
  };
  const originals = new WeakMap();
  const attrOriginals = new WeakMap();
  let language = "bn";
  const attrs = ["placeholder", "aria-label", "title"];
  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node);
      const key = original.trim();
      const translated = language === "en" ? (translations[key] || original) : original;
      if (node.nodeValue !== translated) node.nodeValue = translated;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_NODE) return;
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.matches("script,style")) return;
      for (const attr of attrs) {
        if (!node.hasAttribute(attr)) continue;
        let saved = attrOriginals.get(node);
        if (!saved) { saved = {}; attrOriginals.set(node, saved); }
        if (!(attr in saved)) saved[attr] = node.getAttribute(attr);
        const original = saved[attr];
        node.setAttribute(attr, language === "en" ? (translations[original] || original) : original);
      }
    }
    for (const child of node.childNodes) translateNode(child);
  }
  function setLanguage(next) {
    language = next === "en" ? "en" : "bn";
    document.documentElement.lang = language;
    translateNode(document.body);
    const selector = document.getElementById("languageSelect");
    if (selector && selector.value !== language) selector.value = language;
    try { localStorage.setItem("jogajog-language", language); } catch {}
  }
  document.addEventListener("DOMContentLoaded", () => {
    const selector = document.getElementById("languageSelect");
    let saved = "bn";
    try { saved = localStorage.getItem("jogajog-language") || "bn"; } catch {}
    if (selector) {
      selector.value = saved;
      selector.addEventListener("change", () => setLanguage(selector.value));
    }
    setLanguage(saved);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData") translateNode(record.target);
        else for (const node of record.addedNodes) translateNode(node);
      }
    });
    observer.observe(document.body, {subtree:true, childList:true, characterData:true});
  });
})();