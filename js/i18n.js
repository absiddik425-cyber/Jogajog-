(() => {
"use strict";
const dictionaries = {
  "bn": {},
  "es": {},
  "pt": {},
  "de": {},
  "ru": {},
  "ja": {},
  "ko": {},
  "it": {},
  "tr": {},
  "id": {},
  "sw": {},
  "nl": {},
  "fa": {},

  "en": {
    "যোগাযোগে খুঁজুন": "Search JOGAJOG",
    "লগইন": "Log in",
    "JOGAJOG-এ স্বাগতম": "Welcome to JOGAJOG",
    "ভাষা নির্বাচন করুন": "Select Language",
    "পাসওয়ার্ড ভুলে গেছেন?": "Forgot Password?",
    "আপনার অ্যাকাউন্টে প্রবেশ করুন অথবা নতুন অ্যাকাউন্ট খুলুন।": "Sign in to your account or create a new one.",
    "আপনার অ্যাকাউন্টে প্রবেশ করুন।": "Sign in to your account.",
    "নতুন JOGAJOG অ্যাকাউন্ট তৈরি করুন।": "Create a new JOGAJOG account.",
    "আপনার নাম": "Your name",
    "ইমেইল": "Email",
    "পাসওয়ার্ড": "Password",
    "অ্যাকাউন্ট খুলুন": "Create account",
    "নতুন অ্যাকাউন্ট": "Create account",
    "আগে থেকেই অ্যাকাউন্ট আছে?": "Already have an account?",
    "অপেক্ষা করুন…": "Please wait…",
    "অ্যাকাউন্ট তৈরি হয়েছে এবং লগইন সম্পন্ন!": "Account created and signed in!",
    "লগইন সফল হয়েছে!": "Login successful!",
    "＋ তৈরি করুন": "＋ Create",
    "আমার প্রোফাইল": "My profile",
    "প্রোফাইল সেটআপ": "Set up profile",
    "নিউজ ফিড": "News Feed",
    "বন্ধু খুঁজুন": "Find Friends",
    "রিলস ও ভিডিও": "Reels & Videos",
    "গ্রুপ": "Groups",
    "পেজ": "Pages",
    "মার্কেটপ্লেস": "Marketplace",
    "ইভেন্ট": "Events",
    "লাইভ": "Live",
    "সেটিংস": "Settings",
    "সামাজিক যোগাযোগের নতুন ঠিকানা": "A new place to connect",
    "স্টোরি": "Stories",
    "সব দেখুন": "See all",
    "স্টোরি তৈরি": "Create story",
    "রহিম": "Rahim",
    "সুমাইয়া": "Sumaiya",
    "মাহি": "Mahi",
    "আরিফ": "Arif",
    "আপনার মনে কী চলছে?": "What's on your mind?",
    "ছবি/ভিডিও": "Photo/Video",
    "অনুভূতি": "Feeling",
    "আপনার নিউজ ফিড": "Your News Feed",
    "স্বাগতম · পরিচিত হোন নতুন মানুষের সঙ্গে": "Welcome · Meet new people",
    "স্বাগতম JOGAJOG যোগাযোগে! এখানে বন্ধুদের সঙ্গে যুক্ত থাকুন, আপনার মুহূর্ত শেয়ার করুন এবং নতুন কমিউনিটি খুঁজে নিন। 🇧🇩": "Welcome to JOGAJOG! Connect with friends, share your moments, and discover new communities. 🇧🇩",
    "যোগাযোগ · একসাথে এগিয়ে চলি": "Connect · Moving forward together",
    "১২": "12",
    "৩টি মন্তব্য": "3 comments",
    "♡ লাইক": "♡ Like",
    "▢ মন্তব্য": "▢ Comment",
    "↗ শেয়ার": "↗ Share",
    "আপনার শর্টকাট": "Your shortcuts",
    "ট্রেন্ডিং": "Trending",
    "জনপ্রিয় বিষয় ও হ্যাশট্যাগ এখানে দেখা যাবে।": "Popular topics and hashtags will appear here.",
    "জরুরি তথ্য": "Important information",
    "বিজ্ঞাপন ও পেজ ব্যবস্থাপনা পরবর্তী ধাপে যুক্ত হবে।": "Ads and page management will be added in a later update.",
    "গোপনীয়তা · শর্তাবলি · সহায়তা": "Privacy · Terms · Help",
    "প্রাথমিক ইন্টারফেস চালু আছে — অ্যাকাউন্ট, পোস্ট সংরক্ষণ ও অনলাইন সেবা চালু করতে নতুন JOGAJOG Social Firebase সংযোগ প্রয়োজন。": "The initial interface is ready — Firebase connection is needed for accounts, saved posts, and online services.",
    "হোম": "Home",
    "বন্ধু": "Friends",
    "প্রোফাইল": "Profile",
    "নতুন পোস্ট তৈরি করুন": "Create a post",
    "×": "×",
    "আমার মনে কী চলছে?": "What's on your mind?",
    "পাবলিক": "Public",
    "পোস্ট করুন": "Post",
    "আপনার মন্তব্য লিখুন": "Write your comment",
    "এই ডিভাইসে সংরক্ষিত": "Saved on this device",
    "এখনো কোনো পোস্ট নেই। আপনার প্রথম পোস্ট তৈরি করুন।": "No posts yet. Create your first post.",
    "পোস্টে কিছু লিখুন অথবা ছবি/ভিডিও যোগ করুন": "Write something or add a photo/video",
    "পোস্টটি এই ডিভাইসে সংরক্ষিত হয়েছে। অনলাইনে প্রকাশ করতে অ্যাকাউন্ট ও সার্ভার সংযোগ লাগবে।": "Your post was saved on this device. An account and server connection are needed to publish online.",
    "পোস্ট সংরক্ষণ করা যায়নি: ": "Could not save post: ",
    "আপনি:": "You:",
    "এই পোস্টটি মুছে ফেলবেন?": "Delete this post?",
    "পোস্ট মুছে ফেলা হয়েছে": "Post deleted",
    "পোস্টের লেখা কপি হয়েছে": "Post text copied",
    "এই ডিভাইসে শেয়ার সুবিধা পাওয়া যায়নি": "Sharing is not available on this device",
    "স্টোরির প্রিভিউ দেখানো হয়েছে; প্রকাশ করতে অনলাইন স্টোরেজ লাগবে": "Story preview opened; online storage is needed to publish it",
    "স্টোরি দেখার ফিচার শিগগিরই যুক্ত হবে": "Story viewing will be available soon",
    "মেসেজিং সেবা পরবর্তী ধাপে যুক্ত হবে": "Messaging will be added in a later update",
    "নোটিফিকেশন সেবা পরবর্তী ধাপে যুক্ত হবে": "Notifications will be added in a later update",
    "লাইভ সম্প্রচার পরবর্তী ধাপে যুক্ত হবে": "Live streaming will be added in a later update",
    "সেটিংস পরবর্তী ধাপে যুক্ত হবে": "Settings will be added in a later update",
    "লাইভ ফিচার পরবর্তী ধাপে যুক্ত হবে": "Live features will be added in a later update",
    "অনুভূতি ফিচার পরবর্তী ধাপে যুক্ত হবে": "Feeling feature will be added in a later update",
    "ফিড সাজানোর অপশন পরবর্তী ধাপে যুক্ত হবে": "Feed sorting will be added in a later update",
    "পোস্ট অপশন পরবর্তী ধাপে যুক্ত হবে": "Post options will be added in a later update",
    "শেয়ার ফিচার পরবর্তী ধাপে যুক্ত হবে": "Sharing will be added in a later update",
    "প্রোফাইল পরবর্তী ধাপে যুক্ত হবে": "Profile will be added in a later update",
    "এই বিভাগের পূর্ণ অনলাইন সুবিধা পরবর্তী ধাপে তৈরি হচ্ছে।": "Full online features for this section are under development.",
    "ভিডিও": "Video",
    "অ্যাকাউন্ট": "Account",
    "ভাষা নির্বাচন": "Choose language",
    "বাংলা": "Bengali",
    "English": "English",
    "উর্দু": "Urdu",
    "हिन्दी": "Hindi",
    "চীনা (简体)": "Chinese (Simplified)",
    "ছবি": "Photos",
    "ভিডিও পোস্ট": "Video post",
    "গোপনীয়তা": "Privacy",
    "সেটিংস ও গোপনীয়তা": "Settings & Privacy",
    "প্রোফাইল সম্পাদনা": "Edit profile",
    "পোস্ট": "Posts",
    "সম্পর্কে": "About",
    "ইনবক্স": "Inbox",
    "চ্যাট": "Chats",
    "কল": "Calls",
    "মেসেজ লিখুন…": "Write a message…",
    "নতুন মেসেজ": "New message",
    "নতুন গ্রুপ": "New group",
    "গ্রুপ তৈরি করুন": "Create group",
    "পোস্টের রং": "Post color",
    "বন্ধ করুন": "Close",
    "নাম": "Name",
    "দেশ": "Country",
    "ফোন নম্বর": "Phone number",
    "সংরক্ষণ": "Save",
    "লগআউট": "Log out",
    "নোটিফিকেশন": "Notifications",
    "নোটিফিকেশন লোড হচ্ছে…": "Loading notifications…",
    "এখনো কোনো নোটিফিকেশন নেই।": "No notifications yet.",
    "নোটিফিকেশন দেখতে আগে লগইন করুন।": "Log in to view notifications.",
    "অনলাইন": "Online",
    "অফলাইন": "Offline",
    "সবাই": "Everyone",
    "শুধু বন্ধু": "Friends only",
    "শুধু আমি": "Only me",
    "অনুসন্ধান": "Search",
    "খুঁজুন": "Search",
    "মন্তব্য": "Comment",
    "লাইক": "Like",
    "শেয়ার": "Share",
    "নতুন ব্যবহারকারী": "New user",
    "আমার অ্যাকাউন্ট": "My account"
  },
  "ur": {
    "হোম": "ہوم",
    "বন্ধু": "دوست",
    "ভিডিও": "ویڈیو",
    "লগইন": "لاگ اِن",
    "অ্যাকাউন্ট": "اکاؤنٹ",
    "ভাষা নির্বাচন": "زبان منتخب کریں",
    "বাংলা": "بنگالی",
    "English": "انگریزی",
    "উর্দু": "اردو",
    "हिन्दी": "ہندی",
    "চীনা (简体)": "چینی (آسان)",
    "স্টোরি": "اسٹوریز",
    "সব দেখুন": "سب دیکھیں",
    "স্টোরি তৈরি": "اسٹوری بنائیں",
    "আপনার মনে কী চলছে?": "آپ کے ذہن میں کیا ہے؟",
    "ছবি": "تصاویر",
    "ছবি/ভিডিও": "تصویر/ویڈیو",
    "ভিডিও পোস্ট": "ویڈیو پوسٹ",
    "আপনার নিউজ ফিড": "آپ کی نیوز فیڈ",
    "নিউজ ফিড": "نیوز فیڈ",
    "বন্ধু খুঁজুন": "دوست تلاش کریں",
    "রিলস ও ভিডিও": "ریلز اور ویڈیوز",
    "গ্রুপ": "گروپس",
    "পেজ": "صفحات",
    "মার্কেটপ্লেস": "مارکیٹ پلیس",
    "ইভেন্ট": "ایونٹس",
    "সেটিংস": "ترتیبات",
    "গোপনীয়তা": "رازداری",
    "সেটিংস ও গোপনীয়তা": "ترتیبات اور رازداری",
    "প্রোফাইল": "پروفائل",
    "আমার প্রোফাইল": "میرا پروفائل",
    "প্রোফাইল সম্পাদনা": "پروفائل میں ترمیم",
    "পোস্ট": "پوسٹس",
    "সম্পর্কে": "تعارف",
    "ইনবক্স": "ان باکس",
    "চ্যাট": "چیٹس",
    "কল": "کالز",
    "মেসেজ লিখুন…": "پیغام لکھیں…",
    "নতুন মেসেজ": "نیا پیغام",
    "নতুন গ্রুপ": "نیا گروپ",
    "গ্রুপ তৈরি করুন": "گروپ بنائیں",
    "নতুন পোস্ট তৈরি করুন": "نئی پوسٹ بنائیں",
    "পোস্ট করুন": "پوسٹ کریں",
    "পোস্টের রং": "پوسٹ کا رنگ",
    "পাবলিক": "عوامی",
    "বন্ধ করুন": "بند کریں",
    "নাম": "نام",
    "দেশ": "ملک",
    "ফোন নম্বর": "فون نمبر",
    "ইমেইল": "ای میل",
    "পাসওয়ার্ড": "پاس ورڈ",
    "সংরক্ষণ": "محفوظ کریں",
    "লগআউট": "لاگ آؤٹ",
    "নোটিফিকেশন": "اطلاعات",
    "নোটিফিকেশন লোড হচ্ছে…": "اطلاعات لوڈ ہو رہی ہیں…",
    "এখনো কোনো নোটিফিকেশন নেই।": "ابھی کوئی اطلاع نہیں۔",
    "নোটিফিকেশন দেখতে আগে লগইন করুন।": "اطلاعات دیکھنے کے لیے لاگ اِن کریں۔",
    "অনলাইন": "آن لائن",
    "অফলাইন": "آف لائن",
    "সবাই": "ہر کوئی",
    "শুধু বন্ধু": "صرف دوست",
    "শুধু আমি": "صرف میں",
    "অনুসন্ধান": "تلاش",
    "খুঁজুন": "تلاش کریں",
    "মন্তব্য": "تبصرہ",
    "লাইক": "پسند",
    "শেয়ার": "شیئر",
    "নতুন ব্যবহারকারী": "نیا صارف",
    "আমার অ্যাকাউন্ট": "میرا اکاؤنٹ"
  },
  "hi": {
    "হোম": "होम",
    "বন্ধু": "मित्र",
    "ভিডিও": "वीडियो",
    "লগইন": "लॉग इन",
    "অ্যাকাউন্ট": "खाता",
    "ভাষা নির্বাচন": "भाषा चुनें",
    "বাংলা": "बंगाली",
    "English": "अंग्रेज़ी",
    "উর্দু": "उर्दू",
    "हिन्दी": "हिन्दी",
    "চীনা (简体)": "चीनी (सरलीकृत)",
    "স্টোরি": "स्टोरीज़",
    "সব দেখুন": "सभी देखें",
    "স্টোরি তৈরি": "स्टोरी बनाएँ",
    "আপনার মনে কী চলছে?": "आपके मन में क्या चल रहा है?",
    "ছবি": "फ़ोटो",
    "ছবি/ভিডিও": "फ़ोटो/वीडियो",
    "ভিডিও পোস্ট": "वीडियो पोस्ट",
    "আপনার নিউজ ফিড": "आपकी न्यूज़ फ़ीड",
    "নিউজ ফিড": "न्यूज़ फ़ीड",
    "বন্ধু খুঁজুন": "मित्र खोजें",
    "রিলস ও ভিডিও": "रील्स और वीडियो",
    "গ্রুপ": "समूह",
    "পেজ": "पेज",
    "মার্কেটপ্লেস": "मार्केटप्लेस",
    "ইভেন্ট": "इवेंट",
    "সেটিংস": "सेटिंग्स",
    "গোপনীয়তা": "गोपनीयता",
    "সেটিংস ও গোপনীয়তা": "सेटिंग्स और गोपनीयता",
    "প্রোফাইল": "प्रोफ़ाइल",
    "আমার প্রোফাইল": "मेरी प्रोफ़ाइल",
    "প্রোফাইল সম্পাদনা": "प्रोफ़ाइल संपादित करें",
    "পোস্ট": "पोस्ट",
    "সম্পর্কে": "परिचय",
    "ইনবক্স": "इनबॉक्स",
    "চ্যাট": "चैट",
    "কল": "कॉल",
    "মেসেজ লিখুন…": "संदेश लिखें…",
    "নতুন মেসেজ": "नया संदेश",
    "নতুন গ্রুপ": "नया समूह",
    "গ্রুপ তৈরি করুন": "समूह बनाएँ",
    "নতুন পোস্ট তৈরি করুন": "नई पोस्ट बनाएँ",
    "পোস্ট করুন": "पोस्ट करें",
    "পোস্টের রং": "पोस्ट का रंग",
    "পাবলিক": "सार्वजनिक",
    "বন্ধ করুন": "बंद करें",
    "নাম": "नाम",
    "দেশ": "देश",
    "ফোন নম্বর": "फ़ोन नंबर",
    "ইমেইল": "ईमेल",
    "পাসওয়ার্ড": "पासवर्ड",
    "সংরক্ষণ": "सहेजें",
    "লগআউট": "लॉग आउट",
    "নোটিফিকেশন": "सूचनाएँ",
    "নোটিফিকেশন লোড হচ্ছে…": "सूचनाएँ लोड हो रही हैं…",
    "এখনো কোনো নোটিফিকেশন নেই।": "अभी कोई सूचना नहीं है।",
    "নোটিফিকেশন দেখতে আগে লগইন করুন।": "सूचनाएँ देखने के लिए लॉग इन करें।",
    "অনলাইন": "ऑनलाइन",
    "অফলাইন": "ऑफ़लाइन",
    "সবাই": "सभी",
    "শুধু বন্ধু": "केवल मित्र",
    "শুধু আমি": "केवल मैं",
    "অনুসন্ধান": "खोजें",
    "খুঁজুন": "खोजें",
    "মন্তব্য": "टिप्पणी",
    "লাইক": "पसंद",
    "শেয়ার": "शेयर",
    "নতুন ব্যবহারকারী": "नया उपयोगकर्ता",
    "আমার অ্যাকাউন্ট": "मेरा खाता"
  },
  "zh-CN": {
    "হোম": "主页",
    "বন্ধু": "好友",
    "ভিডিও": "视频",
    "লগইন": "登录",
    "অ্যাকাউন্ট": "账户",
    "ভাষা নির্বাচন": "选择语言",
    "বাংলা": "孟加拉语",
    "English": "英语",
    "উর্দু": "乌尔都语",
    "हिन्दी": "印地语",
    "চীনা (简体)": "中文（简体）",
    "স্টোরি": "动态",
    "সব দেখুন": "查看全部",
    "স্টোরি তৈরি": "创建动态",
    "আপনার মনে কী চলছে?": "有什么新鲜事？",
    "ছবি": "照片",
    "ছবি/ভিডিও": "照片/视频",
    "ভিডিও পোস্ট": "视频帖子",
    "আপনার নিউজ ফিড": "你的动态消息",
    "নিউজ ফিড": "动态消息",
    "বন্ধু খুঁজুন": "寻找好友",
    "রিলস ও ভিডিও": "短视频",
    "গ্রুপ": "群组",
    "পেজ": "主页",
    "মার্কেটপ্লেস": "Marketplace",
    "ইভেন্ট": "活动",
    "সেটিংস": "设置",
    "গোপনীয়তা": "隐私",
    "সেটিংস ও গোপনীয়তা": "设置与隐私",
    "প্রোফাইল": "个人主页",
    "আমার প্রোফাইল": "我的主页",
    "প্রোফাইল সম্পাদনা": "编辑个人资料",
    "পোস্ট": "帖子",
    "সম্পর্কে": "关于",
    "ইনবক্স": "收件箱",
    "চ্যাট": "聊天",
    "কল": "通话",
    "মেসেজ লিখুন…": "写消息…",
    "নতুন মেসেজ": "新消息",
    "নতুন গ্রুপ": "新建群组",
    "গ্রুপ তৈরি করুন": "创建群组",
    "নতুন পোস্ট তৈরি করুন": "创建帖子",
    "পোস্ট করুন": "发布",
    "পোস্টের রং": "帖子颜色",
    "পাবলিক": "公开",
    "বন্ধ করুন": "关闭",
    "নাম": "姓名",
    "দেশ": "国家",
    "ফোন নম্বর": "电话号码",
    "ইমেইল": "电子邮件",
    "পাসওয়ার্ড": "密码",
    "সংরক্ষণ": "保存",
    "লগআউট": "退出登录",
    "নোটিফিকেশন": "通知",
    "নোটিফিকেশন লোড হচ্ছে…": "正在加载通知…",
    "এখনো কোনো নোটিফিকেশন নেই।": "暂时没有通知。",
    "নোটিফিকেশন দেখতে আগে লগইন করুন।": "登录后查看通知。",
    "অনলাইন": "在线",
    "অফলাইন": "离线",
    "সবাই": "所有人",
    "শুধু বন্ধু": "仅好友",
    "শুধু আমি": "仅自己",
    "অনুসন্ধান": "搜索",
    "খুঁজুন": "搜索",
    "মন্তব্য": "评论",
    "লাইক": "赞",
    "শেয়ার": "分享",
    "নতুন ব্যবহারকারী": "新用户",
    "আমার অ্যাকাউন্ট": "我的账户"
  }
};
dictionaries.en["ইনবক্স ব্যবহার করতে আগে লগইন করুন"]="Log in to use the inbox";dictionaries.ur["ইনবক্স ব্যবহার করতে আগে লগইন করুন"]="ان باکس استعمال کرنے کے لیے لاگ اِن کریں";dictionaries.hi["ইনবক্স ব্যবহার করতে আগে লগইন করুন"]="इनबॉक्स इस्तेमाल करने के लिए लॉग इन करें";dictionaries["zh-CN"]["ইনবক্স ব্যবহার করতে আগে লগইন করুন"]="登录后使用收件箱";
dictionaries.en["নতুন মেসেজ বাটনে চাপ দিয়ে নাম খুঁজুন।"]="Tap New Message and search for a name.";dictionaries.ur["নতুন মেসেজ বাটনে চাপ দিয়ে নাম খুঁজুন।"]="نئے پیغام پر ٹیپ کرکے نام تلاش کریں۔";dictionaries.hi["নতুন মেসেজ বাটনে চাপ দিয়ে নাম খুঁজুন।"]="नया संदेश दबाएँ और नाम खोजें।";dictionaries["zh-CN"]["নতুন মেসেজ বাটনে চাপ দিয়ে নাম খুঁজুন।"]="点击“新消息”并搜索姓名。";
dictionaries.en["এখনো কিছু নেই।"]="Nothing here yet.";dictionaries.ur["এখনো কিছু নেই।"]="ابھی یہاں کچھ نہیں ہے۔";dictionaries.hi["এখনো কিছু নেই।"]="अभी यहाँ कुछ नहीं है।";dictionaries["zh-CN"]["এখনো কিছু নেই।"]="这里还没有内容。";
dictionaries.en["ব্যবহারকারী"]="User";dictionaries.ur["ব্যবহারকারী"]="صارف";dictionaries.hi["ব্যবহারকারী"]="उपयोगकर्ता";dictionaries["zh-CN"]["ব্যবহারকারী"]="用户";
dictionaries.en["ভিডিও কল"]="Video call";dictionaries.ur["ভিডিও কল"]="ویڈیو کال";dictionaries.hi["ভিডিও কল"]="वीडियो कॉल";dictionaries["zh-CN"]["ভিডিও কল"]="视频通话";
dictionaries.en["অডিও কল"]="Audio call";dictionaries.ur["অডিও কল"]="آڈیو کال";dictionaries.hi["অডিও কল"]="ऑडियो कॉल";dictionaries["zh-CN"]["অডিও কল"]="语音通话";
dictionaries.en["নতুন চ্যাট"]="New chat";dictionaries.ur["নতুন চ্যাট"]="نئی چیٹ";dictionaries.hi["নতুন চ্যাট"]="नई चैट";dictionaries["zh-CN"]["নতুন চ্যাট"]="新聊天";
dictionaries.en["অনলাইন"]="Online";dictionaries.ur["অনলাইন"]="آن لائن";dictionaries.hi["অনলাইন"]="ऑनलाइन";dictionaries["zh-CN"]["অনলাইন"]="在线";
dictionaries.en["অফলাইন"]="Offline";dictionaries.ur["অফলাইন"]="آف لائن";dictionaries.hi["অফলাইন"]="ऑफ़लाइन";dictionaries["zh-CN"]["অফলাইন"]="离线";
dictionaries.en["গ্রুপের নাম দিন এবং কমপক্ষে ২ জন বন্ধুকে বাছুন"]="Enter a group name and select at least 2 friends";dictionaries.ur["গ্রুপের নাম দিন এবং কমপক্ষে ২ জন বন্ধুকে বাছুন"]="گروپ کا نام لکھیں اور کم از کم ۲ دوست منتخب کریں";dictionaries.hi["গ্রুপের নাম দিন এবং কমপক্ষে ২ জন বন্ধুকে বাছুন"]="समूह का नाम दें और कम से कम 2 मित्र चुनें";dictionaries["zh-CN"]["গ্রুপের নাম দিন এবং কমপক্ষে ২ জন বন্ধুকে বাছুন"]="输入群组名称并至少选择 2 位好友";
dictionaries.en["গ্রুপ তৈরি হয়েছে"]="Group created";dictionaries.ur["গ্রুপ তৈরি হয়েছে"]="گروپ بن گیا";dictionaries.hi["গ্রুপ তৈরি হয়েছে"]="समूह बनाया गया";dictionaries["zh-CN"]["গ্রুপ তৈরি হয়েছে"]="群组已创建";
dictionaries.en["গ্রুপ কল"]="Group call";dictionaries.ur["গ্রুপ কল"]="گروپ کال";dictionaries.hi["গ্রুপ কল"]="ग्रुप कॉल";dictionaries["zh-CN"]["গ্রুপ কল"]="群组通话";
dictionaries.en["ইনকামিং কল"]="Incoming call";dictionaries.ur["ইনকামিং কল"]="آنے والی کال";dictionaries.hi["ইনকামিং কল"]="इनकमिंग कॉल";dictionaries["zh-CN"]["ইনকামিং কল"]="来电";
dictionaries.en["আপনাকে কল করা হচ্ছে"]="You are receiving a call";dictionaries.ur["আপনাকে কল করা হচ্ছে"]="آپ کو کال آ رہی ہے";dictionaries.hi["আপনাকে কল করা হচ্ছে"]="आपको कॉल आ रही है";dictionaries["zh-CN"]["আপনাকে কল করা হচ্ছে"]="有人正在呼叫你";
dictionaries.en["আগে লগইন করুন"]="Please log in first";dictionaries.ur["আগে লগইন করুন"]="پہلے لاگ اِن کریں";dictionaries.hi["আগে লগইন করুন"]="पहले लॉग इन करें";dictionaries["zh-CN"]["আগে লগইন করুন"]="请先登录";
dictionaries.en["ভিডিও পোস্ট করতে আগে লগইন করুন"]="Log in before posting a video";dictionaries.ur["ভিডিও পোস্ট করতে আগে লগইন করুন"]="ویڈیو پوسٹ کرنے سے پہلے لاگ اِن کریں";dictionaries.hi["ভিডিও পোস্ট করতে আগে লগইন করুন"]="वीडियो पोस्ट करने से पहले लॉग इन करें";dictionaries["zh-CN"]["ভিডিও পোস্ট করতে আগে লগইন করুন"]="发布视频前请先登录";
dictionaries.en["শুধু ছবি অথবা ভিডিও ফাইল নির্বাচন করুন"]="Select an image or video file only";dictionaries.ur["শুধু ছবি অথবা ভিডিও ফাইল নির্বাচন করুন"]="صرف تصویر یا ویڈیو فائل منتخب کریں";dictionaries.hi["শুধু ছবি অথবা ভিডিও ফাইল নির্বাচন করুন"]="केवल फ़ोटो या वीडियो फ़ाइल चुनें";dictionaries["zh-CN"]["শুধু ছবি অথবা ভিডিও ফাইল নির্বাচন করুন"]="只能选择图片或视频文件";
dictionaries.en["একটি ভিডিও ফাইল নির্বাচন করুন"]="Select a video file";dictionaries.ur["একটি ভিডিও ফাইল নির্বাচন করুন"]="ویڈیو فائل منتخب کریں";dictionaries.hi["একটি ভিডিও ফাইল নির্বাচন করুন"]="वीडियो फ़ाइल चुनें";dictionaries["zh-CN"]["একটি ভিডিও ফাইল নির্বাচন করুন"]="请选择视频文件";
dictionaries.en["ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।"]="Video added. Add a caption if you like, then post.";dictionaries.ur["ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।"]="ویڈیو شامل ہوگئی۔ چاہیں تو کیپشن لکھ کر پوسٹ کریں۔";dictionaries.hi["ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।"]="वीडियो जोड़ दिया गया। चाहें तो कैप्शन लिखकर पोस्ट करें।";dictionaries["zh-CN"]["ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।"]="视频已添加。可添加说明后发布。";
dictionaries.en["পোস্টে কিছু লিখুন অথবা ছবি/ভিডিও যোগ করুন"]="Write something or add a photo/video";dictionaries.ur["পোস্টে কিছু লিখুন অথবা ছবি/ভিডিও যোগ করুন"]="پوسٹ میں کچھ لکھیں یا تصویر/ویڈیو شامل کریں";dictionaries.hi["পোস্টে কিছু লিখুন অথবা ছবি/ভিডিও যোগ করুন"]="पोस्ट में कुछ लिखें या फ़ोटो/वीडियो जोड़ें";dictionaries["zh-CN"]["পোস্টে কিছু লিখুন অথবা ছবি/ভিডিও যোগ করুন"]="写点内容或添加照片/视频";
dictionaries.en["প্রকাশ হচ্ছে…"]="Publishing…";dictionaries.ur["প্রকাশ হচ্ছে…"]="شائع کیا جا رہا ہے…";dictionaries.hi["প্রকাশ হচ্ছে…"]="प्रकाशित हो रहा है…";dictionaries["zh-CN"]["প্রকাশ হচ্ছে…"]="正在发布…";
dictionaries.en["লাইক দিতে লগইন করুন"]="Log in to like";dictionaries.ur["লাইক দিতে লগইন করুন"]="لائک کرنے کے لیے لاگ اِن کریں";dictionaries.hi["লাইক দিতে লগইন করুন"]="पसंद करने के लिए लॉग इन करें";dictionaries["zh-CN"]["লাইক দিতে লগইন করুন"]="登录后点赞";
dictionaries.en["লাইক সরানো হয়েছে"]="Like removed";dictionaries.ur["লাইক সরানো হয়েছে"]="لائک ہٹا دیا گیا";dictionaries.hi["লাইক সরানো হয়েছে"]="पसंद हटाई गई";dictionaries["zh-CN"]["লাইক সরানো হয়েছে"]="已取消点赞";
dictionaries.en["লাইক দেওয়া হয়েছে"]="Liked";dictionaries.ur["লাইক দেওয়া হয়েছে"]="لائک کر دیا گیا";dictionaries.hi["লাইক দেওয়া হয়েছে"]="पसंद किया गया";dictionaries["zh-CN"]["লাইক দেওয়া হয়েছে"]="已点赞";
dictionaries.en["মন্তব্য করতে লগইন করুন"]="Log in to comment";dictionaries.ur["মন্তব্য করতে লগইন করুন"]="تبصرہ کرنے کے لیے لاگ اِن کریں";dictionaries.hi["মন্তব্য করতে লগইন করুন"]="टिप्पणी करने के लिए लॉग इन करें";dictionaries["zh-CN"]["মন্তব্য করতে লগইন করুন"]="登录后评论";
dictionaries.en["আপনার মন্তব্য লিখুন"]="Write your comment";dictionaries.ur["আপনার মন্তব্য লিখুন"]="اپنا تبصرہ لکھیں";dictionaries.hi["আপনার মন্তব্য লিখুন"]="अपनी टिप्पणी लिखें";dictionaries["zh-CN"]["আপনার মন্তব্য লিখুন"]="写下你的评论";
dictionaries.en["ব্যবহারকারী পাওয়া যায়নি"]="No users found";dictionaries.ur["ব্যবহারকারী পাওয়া যায়নি"]="کوئی صارف نہیں ملا";dictionaries.hi["ব্যবহারকারী পাওয়া যায়নি"]="कोई उपयोगकर्ता नहीं मिला";dictionaries["zh-CN"]["ব্যবহারকারী পাওয়া যায়নি"]="未找到用户";
dictionaries.en["ব্যবহারকারীর প্রোফাইল"]="User profile";dictionaries.ur["ব্যবহারকারীর প্রোফাইল"]="صارف کا پروفائل";dictionaries.hi["ব্যবহারকারীর প্রোফাইল"]="उपयोगकर्ता प्रोफ़ाइल";dictionaries["zh-CN"]["ব্যবহারকারীর প্রোফাইল"]="用户主页";
dictionaries.en["স্টোরি দিতে আগে লগইন করুন"]="Log in before creating a story";dictionaries.ur["স্টোরি দিতে আগে লগইন করুন"]="اسٹوری بنانے سے پہلے لاگ اِن کریں";dictionaries.hi["স্টোরি দিতে আগে লগইন করুন"]="स्टोरी बनाने से पहले लॉग इन करें";dictionaries["zh-CN"]["স্টোরি দিতে আগে লগইন করুন"]="创建动态前请先登录";
dictionaries.en["ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে"]="Video stories must be under 100 MB";dictionaries.ur["ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে"]="ویڈیو اسٹوری ۱۰۰ MB سے کم ہونی چاہیے";dictionaries.hi["ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে"]="वीडियो स्टोरी 100 MB से कम होनी चाहिए";dictionaries["zh-CN"]["ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে"]="视频动态必须小于 100 MB";
dictionaries.en["স্টোরি ২৪ ঘণ্টার জন্য প্রকাশিত হয়েছে"]="Story published for 24 hours";dictionaries.ur["স্টোরি ২৪ ঘণ্টার জন্য প্রকাশিত হয়েছে"]="اسٹوری ۲۴ گھنٹے کے لیے شائع ہوگئی";dictionaries.hi["স্টোরি ২৪ ঘণ্টার জন্য প্রকাশিত হয়েছে"]="स्टोरी 24 घंटे के लिए प्रकाशित हुई";dictionaries["zh-CN"]["স্টোরি ২৪ ঘণ্টার জন্য প্রকাশিত হয়েছে"]="动态已发布，有效期为 24 小时";
dictionaries.en["পোস্ট দেখতে আগে লগইন করুন।"]="Log in to view posts.";dictionaries.ur["পোস্ট দেখতে আগে লগইন করুন।"]="پوسٹس دیکھنے کے لیے پہلے لاگ اِن کریں۔";dictionaries.hi["পোস্ট দেখতে আগে লগইন করুন।"]="पोस्ट देखने के लिए पहले लॉग इन करें।";dictionaries["zh-CN"]["পোস্ট দেখতে আগে লগইন করুন।"]="登录后查看帖子。";
dictionaries.en["লগইন করুন"]="Log in";dictionaries.ur["লগইন করুন"]="لاگ اِن کریں";dictionaries.hi["লগইন করুন"]="लॉग इन करें";dictionaries["zh-CN"]["লগইন করুন"]="登录";
dictionaries.en["প্রোফাইল দেখতে আপনার অ্যাকাউন্টে প্রবেশ করুন"]="Sign in to view your profile";dictionaries.ur["প্রোফাইল দেখতে আপনার অ্যাকাউন্টে প্রবেশ করুন"]="پروفائل دیکھنے کے لیے اپنے اکاؤنٹ میں لاگ اِن کریں";dictionaries.hi["প্রোফাইল দেখতে আপনার অ্যাকাউন্টে প্রবেশ করুন"]="अपनी प्रोफ़ाइल देखने के लिए अपने खाते में लॉग इन करें";dictionaries["zh-CN"]["প্রোফাইল দেখতে আপনার অ্যাকাউন্টে প্রবেশ করুন"]="登录以查看个人主页";
dictionaries.en["পুরো নাম"]="Full name";dictionaries.ur["পুরো নাম"]="پورا نام";dictionaries.hi["পুরো নাম"]="पूरा नाम";dictionaries["zh-CN"]["পুরো নাম"]="全名";
dictionaries.en["জন্মতারিখ"]="Date of birth";dictionaries.ur["জন্মতারিখ"]="تاریخ پیدائش";dictionaries.hi["জন্মতারিখ"]="जन्मतिथि";dictionaries["zh-CN"]["জন্মতারিখ"]="出生日期";
dictionaries.en["রিজন / বিভাগ"]="Region / Division";dictionaries.ur["রিজন / বিভাগ"]="علاقہ / ڈویژن";dictionaries.hi["রিজন / বিভাগ"]="क्षेत्र / বিভাগ";dictionaries["zh-CN"]["রিজন / বিভাগ"]="地区 / বিভাগ";
dictionaries.en["ধর্ম (ঐচ্ছিক)"]="Religion (optional)";dictionaries.ur["ধর্ম (ঐচ্ছিক)"]="مذہب (اختیاری)";dictionaries.hi["ধর্ম (ঐচ্ছিক)"]="धर्म (वैकल्पिक)";dictionaries["zh-CN"]["ধর্ম (ঐচ্ছিক)"]="宗教（可选）";
dictionaries.en["জেলা"]="District";dictionaries.ur["জেলা"]="ضلع";dictionaries.hi["জেলা"]="ज़िला";dictionaries["zh-CN"]["জেলা"]="县/区";
dictionaries.en["শহর"]="City";dictionaries.ur["শহর"]="شہر";dictionaries.hi["শহর"]="शहर";dictionaries["zh-CN"]["শহর"]="城市";
dictionaries.en["এলাকা"]="Area";dictionaries.ur["এলাকা"]="علاقہ";dictionaries.hi["এলাকা"]="इलाका";dictionaries["zh-CN"]["এলাকা"]="区域";
dictionaries.en["বাসা / বাড়ির নম্বর"]="House number";dictionaries.ur["বাসা / বাড়ির নম্বর"]="گھر کا نمبر";dictionaries.hi["বাসা / বাড়ির নম্বর"]="मकान नंबर";dictionaries["zh-CN"]["বাসা / বাড়ির নম্বর"]="门牌号";
dictionaries.en["পছন্দের গান"]="Favorite songs";dictionaries.ur["পছন্দের গান"]="پسندیدہ گانے";dictionaries.hi["পছন্দের গান"]="पसंदीदा गाने";dictionaries["zh-CN"]["পছন্দের গান"]="喜欢的歌曲";
dictionaries.en["প্রিয় শিল্পী"]="Favorite artists";dictionaries.ur["প্রিয় শিল্পী"]="پسندیدہ فنکار";dictionaries.hi["প্রিয় শিল্পী"]="पसंदीदा कलाकार";dictionaries["zh-CN"]["প্রিয় শিল্পী"]="喜欢的艺术家";
dictionaries.en["পছন্দের ভিডিও"]="Favorite videos";dictionaries.ur["পছন্দের ভিডিও"]="پسندیدہ ویڈیوز";dictionaries.hi["পছন্দের ভিডিও"]="पसंदीदा वीडियो";dictionaries["zh-CN"]["পছন্দের ভিডিও"]="喜欢的视频";
dictionaries.en["পছন্দের ভিডিও গেম"]="Favorite video games";dictionaries.ur["পছন্দের ভিডিও গেম"]="پسندیدہ ویڈیو گیمز";dictionaries.hi["পছন্দের ভিডিও গেম"]="पसंदीदा वीडियो गेम";dictionaries["zh-CN"]["পছন্দের ভিডিও গেম"]="喜欢的电子游戏";
dictionaries.en["পছন্দের খেলাধুলা"]="Favorite sports";dictionaries.ur["পছন্দের খেলাধুলা"]="پسندیدہ کھیل";dictionaries.hi["পছন্দের খেলাধুলা"]="पसंदीदा खेल";dictionaries["zh-CN"]["পছন্দের খেলাধুলা"]="喜欢的运动";
dictionaries.en["পড়াশোনা"]="Education";dictionaries.ur["পড়াশোনা"]="تعلیم";dictionaries.hi["পড়াশোনা"]="शिक्षा";dictionaries["zh-CN"]["পড়াশোনা"]="教育";
dictionaries.en["পেশা"]="Profession";dictionaries.ur["পেশা"]="پیشہ";dictionaries.hi["পেশা"]="पेशा";dictionaries["zh-CN"]["পেশা"]="职业";
dictionaries.en["শখ"]="Hobbies";dictionaries.ur["শখ"]="مشاغل";dictionaries.hi["শখ"]="शौक";dictionaries["zh-CN"]["শখ"]="爱好";
dictionaries.en["নিজের সম্পর্কে"]="About me";dictionaries.ur["নিজের সম্পর্কে"]="میرے بارے میں";dictionaries.hi["নিজের সম্পর্কে"]="मेरे बारे में";dictionaries["zh-CN"]["নিজের সম্পর্কে"]="关于我";
dictionaries.en["সংরক্ষণ হচ্ছে…"]="Saving…";dictionaries.ur["সংরক্ষণ হচ্ছে…"]="محفوظ کیا جا رہا ہے…";dictionaries.hi["সংরক্ষণ হচ্ছে…"]="सहेजा जा रहा है…";dictionaries["zh-CN"]["সংরক্ষণ হচ্ছে…"]="正在保存…";
dictionaries.en["প্রোফাইল সংরক্ষিত হয়েছে।"]="Profile saved.";dictionaries.ur["প্রোফাইল সংরক্ষিত হয়েছে।"]="پروفائل محفوظ ہوگیا۔";dictionaries.hi["প্রোফাইল সংরক্ষিত হয়েছে।"]="प्रोफ़ाइल सहेजी गई।";dictionaries["zh-CN"]["প্রোফাইল সংরক্ষিত হয়েছে।"]="个人资料已保存。";
dictionaries.en["সেটিংস দেখতে আগে লগইন করুন।"]="Log in to view settings.";dictionaries.ur["সেটিংস দেখতে আগে লগইন করুন।"]="ترتیبات دیکھنے کے لیے لاگ اِن کریں۔";dictionaries.hi["সেটিংস দেখতে আগে লগইন করুন।"]="सेटिंग्स देखने के लिए लॉग इन करें।";dictionaries["zh-CN"]["সেটিংস দেখতে আগে লগইন করুন।"]="登录后查看设置。";
dictionaries.en["সেটিংস লোড হচ্ছে…"]="Loading settings…";dictionaries.ur["সেটিংস লোড হচ্ছে…"]="ترتیبات لوڈ ہو رہی ہیں…";dictionaries.hi["সেটিংস লোড হচ্ছে…"]="सेटिंग्स लोड हो रही हैं…";dictionaries["zh-CN"]["সেটিংস লোড হচ্ছে…"]="正在加载设置…";
dictionaries.en["আপনার সেটিংস লোড হয়েছে।"]="Your settings have loaded.";dictionaries.ur["আপনার সেটিংস লোড হয়েছে।"]="آپ کی ترتیبات لوڈ ہوگئی ہیں۔";dictionaries.hi["আপনার সেটিংস লোড হয়েছে।"]="आपकी सेटिंग्स लोड हो गई हैं।";dictionaries["zh-CN"]["আপনার সেটিংস লোড হয়েছে।"]="设置已加载。";
dictionaries.en["গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।"]="Privacy settings saved securely.";dictionaries.ur["গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।"]="رازداری کی ترتیبات محفوظ طریقے سے محفوظ ہوگئیں۔";dictionaries.hi["গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।"]="गोपनीयता सेटिंग्स सुरक्षित रूप से सहेजी गईं।";dictionaries["zh-CN"]["গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।"]="隐私设置已安全保存。";
dictionaries.en["পাসওয়ার্ড পরিবর্তন"]="Change password";dictionaries.ur["পাসওয়ার্ড পরিবর্তন"]="پاس ورڈ تبدیل کریں";dictionaries.hi["পাসওয়ার্ড পরিবর্তন"]="पासवर्ड बदलें";dictionaries["zh-CN"]["পাসওয়ার্ড পরিবর্তন"]="修改密码";
dictionaries.en["পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।"]="A password reset link was sent to your email.";dictionaries.ur["পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।"]="پاس ورڈ ری سیٹ لنک آپ کے ای میل پر بھیج دیا گیا ہے۔";dictionaries.hi["পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।"]="पासवर्ड रीसेट लिंक आपके ईमेल पर भेज दिया गया है।";dictionaries["zh-CN"]["পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।"]="密码重置链接已发送到你的邮箱。";
dictionaries.en["এই ডিভাইস থেকে লগআউট হয়েছে।"]="Logged out on this device.";dictionaries.ur["এই ডিভাইস থেকে লগআউট হয়েছে।"]="اس ڈیوائس سے لاگ آؤٹ ہوگیا۔";dictionaries.hi["এই ডিভাইস থেকে লগআউট হয়েছে।"]="इस डिवाइस से लॉग आउट हो गया।";dictionaries["zh-CN"]["এই ডিভাইস থেকে লগআউট হয়েছে।"]="已从此设备退出登录。";
dictionaries.en["নোটিফিকেশন দেখতে আগে লগইন করুন।"]="Log in to view notifications.";dictionaries.ur["নোটিফিকেশন দেখতে আগে লগইন করুন।"]="اطلاعات دیکھنے کے لیے لاگ اِن کریں۔";dictionaries.hi["নোটিফিকেশন দেখতে আগে লগইন করুন।"]="सूचनाएँ देखने के लिए लॉग इन करें।";dictionaries["zh-CN"]["নোটিফিকেশন দেখতে আগে লগইন করুন।"]="登录后查看通知。";
dictionaries.en["নোটিফিকেশন লোড হচ্ছে…"]="Loading notifications…";dictionaries.ur["নোটিফিকেশন লোড হচ্ছে…"]="اطلاعات لوڈ ہو رہی ہیں…";dictionaries.hi["নোটিফিকেশন লোড হচ্ছে…"]="सूचनाएँ लोड हो रही हैं…";dictionaries["zh-CN"]["নোটিফিকেশন লোড হচ্ছে…"]="正在加载通知…";
dictionaries.en["এখনো কোনো নোটিফিকেশন নেই।"]="No notifications yet.";dictionaries.ur["এখনো কোনো নোটিফিকেশন নেই।"]="ابھی کوئی اطلاع نہیں۔";dictionaries.hi["এখনো কোনো নোটিফিকেশন নেই।"]="अभी कोई सूचना नहीं है।";dictionaries["zh-CN"]["এখনো কোনো নোটিফিকেশন নেই।"]="暂时没有通知。";
dictionaries.en["মেসেজ"]="Message";dictionaries.ur["মেসেজ"]="پیغام";dictionaries.hi["মেসেজ"]="संदेश";dictionaries["zh-CN"]["মেসেজ"]="消息";
dictionaries.en["কমেন্ট"]="Comment";dictionaries.ur["কমেন্ট"]="تبصرہ";dictionaries.hi["কমেন্ট"]="टिप्पणी";dictionaries["zh-CN"]["কমেন্ট"]="评论";
dictionaries.en["আপনার পরিচিতি যোগ করুন।"]="Add your bio.";
dictionaries.ur["আপনার পরিচিতি যোগ করুন।"]="اپنا تعارف شامل کریں۔";
dictionaries.hi["আপনার পরিচিতি যোগ করুন।"]="अपना परिचय जोड़ें।";
dictionaries["zh-CN"]["আপনার পরিচিতি যোগ করুন।"]="添加个人简介。";
dictionaries.en["About · আমার সম্পর্কে"]="About · About me";
dictionaries.ur["About · আমার সম্পর্কে"]="关于 · 我的简介";
dictionaries.hi["About · আমার সম্পর্কে"]="परिचय · मेरे बारे में";
dictionaries["zh-CN"]["About · আমার সম্পর্কে"]="关于 · 关于我";
dictionaries.en["ফিল্টার"]="Filter";
dictionaries.ur["ফিল্টার"]="فلٹر";
dictionaries.hi["ফিল্টার"]="फ़िल्टर";
dictionaries["zh-CN"]["ফিল্টার"]="筛选";
dictionaries.en["ইনবক্স লোড হচ্ছে…"]="Loading inbox…";
dictionaries.ur["ইনবক্স লোড হচ্ছে…"]="اِن باکس لوڈ ہو رہا ہے…";
dictionaries.hi["ইনবক্স লোড হচ্ছে…"]="इनबॉक्स लोड हो रहा है…";
dictionaries["zh-CN"]["ইনবক্স লোড হচ্ছে…"]="正在加载收件箱…";
dictionaries.en["আপনার যোগাযোগ, এক জায়গায়"]="Your conversations, all in one place";
dictionaries.ur["আপনার যোগাযোগ, এক জায়গায়"]="آپ کی گفتگو، ایک ہی جگہ";
dictionaries.hi["আপনার যোগাযোগ, এক জায়গায়"]="आपकी बातचीत, एक ही जगह";
dictionaries["zh-CN"]["আপনার যোগাযোগ, এক জায়গায়"]="让你的交流汇聚一处";
dictionaries.en["চ্যাট শুরু করতে বাম পাশ থেকে কাউকে নির্বাচন করুন।"]="Select someone on the left to start chatting.";
dictionaries.ur["চ্যাট শুরু করতে বাম পাশ থেকে কাউকে নির্বাচন করুন।"]="چیٹ شروع کرنے کے لیے بائیں جانب سے کسی کو منتخب کریں۔";
dictionaries.hi["চ্যাট শুরু করতে বাম পাশ থেকে কাউকে নির্বাচন করুন।"]="चैट शुरू करने के लिए बाईं ओर किसी को चुनें।";
dictionaries["zh-CN"]["চ্যাট শুরু করতে বাম পাশ থেকে কাউকে নির্বাচন করুন।"]="从左侧选择联系人以开始聊天。";
dictionaries.en["বন্ধুর নাম লিখুন"]="Enter a friend's name";
dictionaries.ur["বন্ধুর নাম লিখুন"]="دوست کا نام لکھیں";
dictionaries.hi["বন্ধুর নাম লিখুন"]="मित्र का नाम लिखें";
dictionaries["zh-CN"]["বন্ধুর নাম লিখুন"]="输入朋友姓名";
dictionaries.en["গ্রুপের নাম"]="Group name";
dictionaries.ur["গ্রুপের নাম"]="گروپ کا نام";
dictionaries.hi["গ্রুপের নাম"]="ग्रुप का नाम";
dictionaries["zh-CN"]["গ্রুপের নাম"]="群组名称";
dictionaries.en["খুঁজুন"]="Search";
dictionaries.ur["খুঁজুন"]="تلاش کریں";
dictionaries.hi["খুঁজুন"]="खोजें";
dictionaries["zh-CN"]["খুঁজুন"]="搜索";
dictionaries.en["কল হচ্ছে…"]="Calling…";
dictionaries.ur["কল হচ্ছে…"]="کال ہو رہی ہے…";
dictionaries.hi["কল হচ্ছে…"]="कॉल हो रही है…";
dictionaries["zh-CN"]["কল হচ্ছে…"]="正在呼叫…";
dictionaries.en["সংযোগের অপেক্ষায়"]="Waiting for connection";
dictionaries.ur["সংযোগের অপেক্ষায়"]="کنکشن کا انتظار ہے";
dictionaries.hi["সংযোগের অপেক্ষায়"]="कनेक्शन की प्रतीक्षा है";
dictionaries["zh-CN"]["সংযোগের অপেক্ষায়"]="等待连接";
dictionaries.en["ইনকামিং কল"]="Incoming call";
dictionaries.ur["ইনকামিং কল"]="آنے والی کال";
dictionaries.hi["ইনকামিং কল"]="इनकमिंग कॉल";
dictionaries["zh-CN"]["ইনকামিং কল"]="来电";
dictionaries.en["আপনাকে কল করা হচ্ছে"]="You are receiving a call";
dictionaries.ur["আপনাকে কল করা হচ্ছে"]="آپ کو کال آ رہی ہے";
dictionaries.hi["আপনাকে কল করা হচ্ছে"]="आपको कॉल आ रही है";
dictionaries["zh-CN"]["আপনাকে কল করা হচ্ছে"]="有人正在呼叫你";
dictionaries.en["কেটে দিন"]="Decline";
dictionaries.ur["কেটে দিন"]="رد کریں";
dictionaries.hi["কেটে দিন"]="अस्वीकार करें";
dictionaries["zh-CN"]["কেটে দিন"]="拒接";
dictionaries.en["রিসিভ"]="Answer";
dictionaries.ur["রিসিভ"]="جواب دیں";
dictionaries.hi["রিসিভ"]="उत्तर दें";
dictionaries["zh-CN"]["রিসিভ"]="接听";
dictionaries.en["আরও"]="More";
dictionaries.ur["আরও"]="مزید";
dictionaries.hi["আরও"]="और";
dictionaries["zh-CN"]["আরও"]="更多";
dictionaries.en["ছবি বা ফাইল"]="Photo or file";
dictionaries.ur["ছবি বা ফাইল"]="تصویر یا فائل";
dictionaries.hi["ছবি বা ফাইল"]="फ़ोटो या फ़ाइल";
dictionaries["zh-CN"]["ছবি বা ফাইল"]="照片或文件";
dictionaries.en["মেসেজ লিখুন…"]="Write a message…";
dictionaries.ur["মেসেজ লিখুন…"]="پیغام لکھیں…";
dictionaries.hi["মেসেজ লিখুন…"]="संदेश लिखें…";
dictionaries["zh-CN"]["মেসেজ লিখুন…"]="输入消息…";
dictionaries.en["নাম বা মেসেজ খুঁজুন"]="Search names or messages";
dictionaries.ur["নাম বা মেসেজ খুঁজুন"]="نام یا پیغام تلاش کریں";
dictionaries.hi["নাম বা মেসেজ খুঁজুন"]="नाम या संदेश खोजें";
dictionaries["zh-CN"]["নাম বা মেসেজ খুঁজুন"]="搜索姓名或消息";
dictionaries.en["নতুন মেসেজ"]="New message";
dictionaries.ur["নতুন মেসেজ"]="نیا پیغام";
dictionaries.hi["নতুন মেসেজ"]="नया संदेश";
dictionaries["zh-CN"]["নতুন মেসেজ"]="新消息";
dictionaries.en["নতুন গ্রুপ"]="New group";
dictionaries.ur["নতুন গ্রুপ"]="نیا گروپ";
dictionaries.hi["নতুন গ্রুপ"]="नया समूह";
dictionaries["zh-CN"]["নতুন গ্রুপ"]="新建群组";
dictionaries.en["গ্রুপ তৈরি করুন"]="Create group";
dictionaries.ur["গ্রুপ তৈরি করুন"]="گروپ بنائیں";
dictionaries.hi["গ্রুপ তৈরি করুন"]="ग्रुप बनाएँ";
dictionaries["zh-CN"]["গ্রুপ তৈরি করুন"]="创建群组";
dictionaries.en["পোস্টের রং"]="Post color";
dictionaries.ur["পোস্টের রং"]="پوسٹ کا رنگ";
dictionaries.hi["পোস্টের রং"]="पोस्ट का रंग";
dictionaries["zh-CN"]["পোস্টের রং"]="帖子颜色";
dictionaries.en["ছবি/ভিডিও যোগ করুন"]="Add photo/video";
dictionaries.ur["ছবি/ভিডিও যোগ করুন"]="تصویر/ویڈیو شامل کریں";
dictionaries.hi["ছবি/ভিডিও যোগ করুন"]="फ़ोटो/वीडियो जोड़ें";
dictionaries["zh-CN"]["ছবি/ভিডিও যোগ করুন"]="添加照片/视频";
dictionaries.en["সাদা"]="White";
dictionaries.ur["সাদা"]="سفید";
dictionaries.hi["সাদা"]="सफ़ेद";
dictionaries["zh-CN"]["সাদা"]="白色";
dictionaries.en["লাল"]="Red";
dictionaries.ur["লাল"]="سرخ";
dictionaries.hi["লাল"]="लाल";
dictionaries["zh-CN"]["লাল"]="红色";
dictionaries.en["কমলা"]="Orange";
dictionaries.ur["কমলা"]="نارنجی";
dictionaries.hi["কমলা"]="नारंगी";
dictionaries["zh-CN"]["কমলা"]="橙色";
dictionaries.en["হলুদ"]="Yellow";
dictionaries.ur["হলুদ"]="پیلا";
dictionaries.hi["হলুদ"]="पीला";
dictionaries["zh-CN"]["হলুদ"]="黄色";
dictionaries.en["সবুজ"]="Green";
dictionaries.ur["সবুজ"]="سبز";
dictionaries.hi["সবুজ"]="हरा";
dictionaries["zh-CN"]["সবুজ"]="绿色";
dictionaries.en["নীল"]="Blue";
dictionaries.ur["নীল"]="نیلا";
dictionaries.hi["নীল"]="नीला";
dictionaries["zh-CN"]["নীল"]="蓝色";
dictionaries.en["বেগুনি"]="Purple";
dictionaries.ur["বেগুনি"]="جامنی";
dictionaries.hi["বেগুনি"]="बैंगनी";
dictionaries["zh-CN"]["বেগুনি"]="紫色";
dictionaries.en["গোলাপি"]="Pink";
dictionaries.ur["গোলাপি"]="گلابی";
dictionaries.hi["গোলাপি"]="गुलाबी";
dictionaries["zh-CN"]["গোলাপি"]="粉色";
dictionaries.en["নীল বেগুনি"]="Blue-purple";
dictionaries.ur["নীল বেগুনি"]="نیلا جامنی";
dictionaries.hi["নীল বেগুনি"]="नीला-बैंगनी";
dictionaries["zh-CN"]["নীল বেগুনি"]="蓝紫色";
dictionaries.en["সবুজ কমলা"]="Green-orange";
dictionaries.ur["সবুজ কমলা"]="سبز نارنجی";
dictionaries.hi["সবুজ কমলা"]="हरा-नारंगी";
dictionaries["zh-CN"]["সবুজ কমলা"]="绿橙色";
dictionaries.en["সেটিংস ও গোপনীয়তা"]="Settings & Privacy";
dictionaries.ur["সেটিংস ও গোপনীয়তা"]="ترتیبات اور رازداری";
dictionaries.hi["সেটিংস ও গোপনীয়তা"]="सेटिंग्स और गोपनीयता";
dictionaries["zh-CN"]["সেটিংস ও গোপনীয়তা"]="设置与隐私";
dictionaries.en["আপনার অ্যাকাউন্ট ও নিরাপত্তা নিয়ন্ত্রণ করুন"]="Manage your account and security";
dictionaries.ur["আপনার অ্যাকাউন্ট ও নিরাপত্তা নিয়ন্ত্রণ করুন"]="اپنے اکاؤنٹ اور سیکیورٹی کو کنٹرول کریں";
dictionaries.hi["আপনার অ্যাকাউন্ট ও নিরাপত্তা নিয়ন্ত্রণ করুন"]="अपने खाते और सुरक्षा को नियंत्रित करें";
dictionaries["zh-CN"]["আপনার অ্যাকাউন্ট ও নিরাপত্তা নিয়ন্ত্রণ করুন"]="管理你的账户和安全";
dictionaries.en["গোপনীয়তা"]="Privacy";
dictionaries.ur["গোপনীয়তা"]="رازداری";
dictionaries.hi["গোপনীয়তা"]="गोपनीयता";
dictionaries["zh-CN"]["গোপনীয়তা"]="隐私";
dictionaries.en["প্রোফাইল কে দেখতে পারবে"]="Who can see your profile";
dictionaries.ur["প্রোফাইল কে দেখতে পারবে"]="آپ کا پروفائل کون دیکھ سکتا ہے";
dictionaries.hi["প্রোফাইল কে দেখতে পারবে"]="आपकी प्रोफ़ाइल कौन देख सकता है";
dictionaries["zh-CN"]["প্রোফাইল কে দেখতে পারবে"]="谁可以查看你的个人资料";
dictionaries.en["কে আপনাকে বন্ধু অনুরোধ পাঠাতে পারবে"]="Who can send you friend requests";
dictionaries.ur["কে আপনাকে বন্ধু অনুরোধ পাঠাতে পারবে"]="آپ کو دوستی کی درخواست کون بھیج سکتا ہے";
dictionaries.hi["কে আপনাকে বন্ধু অনুরোধ পাঠাতে পারবে"]="आपको मित्र अनुरोध कौन भेज सकता है";
dictionaries["zh-CN"]["কে আপনাকে বন্ধু অনুরোধ পাঠাতে পারবে"]="谁可以向你发送好友请求";
dictionaries.en["কে আপনাকে মেসেজ করতে পারবে"]="Who can message you";
dictionaries.ur["কে আপনাকে মেসেজ করতে পারবে"]="آپ کو پیغام کون بھیج سکتا ہے";
dictionaries.hi["কে আপনাকে মেসেজ করতে পারবে"]="आपको संदेश कौन भेज सकता है";
dictionaries["zh-CN"]["কে আপনাকে মেসেজ করতে পারবে"]="谁可以给你发消息";
dictionaries.en["অনলাইন অবস্থা দেখান"]="Show online status";
dictionaries.ur["অনলাইন অবস্থা দেখান"]="آن لائن حیثیت دکھائیں";
dictionaries.hi["অনলাইন অবস্থা দেখান"]="ऑनलाइन स्थिति दिखाएँ";
dictionaries["zh-CN"]["অনলাইন অবস্থা দেখান"]="显示在线状态";
dictionaries.en["মেসেজে Seen/পড়ার রসিদ চালু রাখুন"]="Enable message read receipts";
dictionaries.ur["মেসেজে Seen/পড়ার রসিদ চালু রাখুন"]="پیغام پڑھنے کی رسیدیں فعال کریں";
dictionaries.hi["মেসেজে Seen/পড়ার রসিদ চালু রাখুন"]="संदेश पढ़ने की रसीदें चालू करें";
dictionaries["zh-CN"]["মেসেজে Seen/পড়ার রসিদ চালু রাখুন"]="启用消息已读回执";
dictionaries.en["ইমেইল দিয়ে আমাকে খুঁজে পাওয়া যাবে"]="Allow people to find me by email";
dictionaries.ur["ইমেইল দিয়ে আমাকে খুঁজে পাওয়া যাবে"]="ای میل کے ذریعے مجھے تلاش کرنے دیں";
dictionaries.hi["ইমেইল দিয়ে আমাকে খুঁজে পাওয়া যাবে"]="ईमेल से मुझे खोजने दें";
dictionaries["zh-CN"]["ইমেইল দিয়ে আমাকে খুঁজে পাওয়া যাবে"]="允许通过电子邮件找到我";
dictionaries.en["গোপনীয়তা সংরক্ষণ"]="Save privacy settings";
dictionaries.ur["গোপনীয়তা সংরক্ষণ"]="رازداری کی ترتیبات محفوظ کریں";
dictionaries.hi["গোপনীয়তা সংরক্ষণ"]="गोपनीयता सेटिंग्स सहेजें";
dictionaries["zh-CN"]["গোপনীয়তা সংরক্ষণ"]="保存隐私设置";
dictionaries.en["লগইন ও নিরাপত্তা"]="Login & Security";
dictionaries.ur["লগইন ও নিরাপত্তা"]="لاگ اِن اور سیکیورٹی";
dictionaries.hi["লগইন ও নিরাপত্তা"]="लॉगिन और सुरक्षा";
dictionaries["zh-CN"]["লগইন ও নিরাপত্তা"]="登录与安全";
dictionaries.en["শক্তিশালী, অন্য কোথাও ব্যবহার করেন না—এমন পাসওয়ার্ড ব্যবহার করুন।"]="Use a strong password that you do not use elsewhere.";
dictionaries.ur["শক্তিশালী, অন্য কোথাও ব্যবহার করেন না—এমন পাসওয়ার্ড ব্যবহার করুন।"]="مضبوط پاس ورڈ استعمال کریں جو آپ کہیں اور استعمال نہیں کرتے۔";
dictionaries.hi["শক্তিশালী, অন্য কোথাও ব্যবহার করেন না—এমন পাসওয়ার্ড ব্যবহার করুন।"]="ऐसा मज़बूत पासवर्ड इस्तेमाल करें जिसे आप कहीं और इस्तेमाल नहीं करते।";
dictionaries["zh-CN"]["শক্তিশালী, অন্য কোথাও ব্যবহার করেন না—এমন পাসওয়ার্ড ব্যবহার করুন।"]="请使用未在其他地方使用过的强密码。";
dictionaries.en["বর্তমান পাসওয়ার্ড"]="Current password";
dictionaries.ur["বর্তমান পাসওয়ার্ড"]="موجودہ پاس ورڈ";
dictionaries.hi["বর্তমান পাসওয়ার্ড"]="वर्तमान पासवर्ड";
dictionaries["zh-CN"]["বর্তমান পাসওয়ার্ড"]="当前密码";
dictionaries.en["নতুন পাসওয়ার্ড"]="New password";
dictionaries.ur["নতুন পাসওয়ার্ড"]="نیا پاس ورڈ";
dictionaries.hi["নতুন পাসওয়ার্ড"]="नया पासवर्ड";
dictionaries["zh-CN"]["নতুন পাসওয়ার্ড"]="新密码";
dictionaries.en["কমপক্ষে ৮ অক্ষর"]="At least 8 characters";
dictionaries.ur["কমপক্ষে ৮ অক্ষর"]="کم از کم 8 حروف";
dictionaries.hi["কমপক্ষে ৮ অক্ষর"]="कम से कम 8 अक्षर";
dictionaries["zh-CN"]["কমপক্ষে ৮ অক্ষর"]="至少 8 个字符";
dictionaries.en["ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠান"]="Send password reset link by email";
dictionaries.ur["ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠান"]="ای میل کے ذریعے پاس ورڈ ری سیٹ لنک بھیجیں";
dictionaries.hi["ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠান"]="ईमेल से पासवर्ड रीसेट लिंक भेजें";
dictionaries["zh-CN"]["ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠান"]="通过电子邮件发送密码重置链接";
dictionaries.en["দুই-ধাপ যাচাইকরণ (2FA)"]="Two-factor authentication (2FA)";
dictionaries.ur["দুই-ধাপ যাচাইকরণ (2FA)"]="دو مرحلوں کی توثیق (2FA)";
dictionaries.hi["দুই-ধাপ যাচাইকরণ (2FA)"]="दो-चरणीय सत्यापन (2FA)";
dictionaries["zh-CN"]["দুই-ধাপ যাচাইকরণ (2FA)"]="双重身份验证 (2FA)";
dictionaries.en["অতিরিক্ত যাচাইকরণ চালু করার সুবিধা এখানে দেখানো হচ্ছে। Firebase SMS Multi-Factor Authentication সম্পূর্ণ কনফিগার না হওয়া পর্যন্ত এটি সক্রিয় দেখানো হবে না।"]="The option for additional verification is shown here. It will not appear active until Firebase SMS Multi-Factor Authentication is fully configured.";
dictionaries.ur["অতিরিক্ত যাচাইকরণ চালু করার সুবিধা এখানে দেখানো হচ্ছে। Firebase SMS Multi-Factor Authentication সম্পূর্ণ কনফিগার না হওয়া পর্যন্ত এটি সক্রিয় দেখানো হবে না।"]="اضافی تصدیق کا اختیار یہاں دکھایا گیا ہے۔ Firebase SMS Multi-Factor Authentication مکمل طور پر ترتیب دیے جانے تک اسے فعال نہیں دکھایا جائے گا۔";
dictionaries.hi["অতিরিক্ত যাচাইকরণ চালু করার সুবিধা এখানে দেখানো হচ্ছে। Firebase SMS Multi-Factor Authentication সম্পূর্ণ কনফিগার না হওয়া পর্যন্ত এটি সক্রিয় দেখানো হবে না।"]="अतिरिक्त सत्यापन का विकल्प यहाँ दिखाया गया है। Firebase SMS Multi-Factor Authentication पूरी तरह कॉन्फ़िगर होने तक इसे सक्रिय नहीं दिखाया जाएगा।";
dictionaries["zh-CN"]["অতিরিক্ত যাচাইকরণ চালু করার সুবিধা এখানে দেখানো হচ্ছে। Firebase SMS Multi-Factor Authentication সম্পূর্ণ কনফিগার না হওয়া পর্যন্ত এটি সক্রিয় দেখানো হবে না।"]="此处显示了额外验证选项。在 Firebase SMS 多重身份验证完成配置之前，它不会显示为已启用。";
dictionaries.en["এখনো সক্রিয় নয়"]="Not active yet";
dictionaries.ur["এখনো সক্রিয় নয়"]="ابھی فعال نہیں";
dictionaries.hi["এখনো সক্রিয় নয়"]="अभी सक्रिय नहीं है";
dictionaries["zh-CN"]["এখনো সক্রিয় নয়"]="尚未启用";
dictionaries.en["সেশন ও ডিভাইস"]="Sessions & Devices";
dictionaries.ur["সেশন ও ডিভাইস"]="سیشنز اور ڈیوائسز";
dictionaries.hi["সেশন ও ডিভাইস"]="सत्र और डिवाइस";
dictionaries["zh-CN"]["সেশন ও ডিভাইস"]="会话与设备";
dictionaries.en["বর্তমান ডিভাইস থেকে নিরাপদে লগআউট করতে নিচের বাটন ব্যবহার করুন। অন্য ডিভাইসের সেশন বাতিল করতে সার্ভার-সাইড প্রশাসনিক ব্যবস্থা প্রয়োজন।"]="Use the button below to securely log out from this device. Revoking sessions on other devices requires server-side administration.";
dictionaries.ur["বর্তমান ডিভাইস থেকে নিরাপদে লগআউট করতে নিচের বাটন ব্যবহার করুন। অন্য ডিভাইসের সেশন বাতিল করতে সার্ভার-সাইড প্রশাসনিক ব্যবস্থা প্রয়োজন।"]="اس ڈیوائس سے محفوظ طریقے سے لاگ آؤٹ کرنے کے لیے نیچے دیا گیا بٹن استعمال کریں۔ دیگر ڈیوائسز کے سیشن ختم کرنے کے لیے سرور سائیڈ انتظام درکار ہے۔";
dictionaries.hi["বর্তমান ডিভাইস থেকে নিরাপদে লগআউট করতে নিচের বাটন ব্যবহার করুন। অন্য ডিভাইসের সেশন বাতিল করতে সার্ভার-সাইড প্রশাসনিক ব্যবস্থা প্রয়োজন।"]="इस डिवाइस से सुरक्षित रूप से लॉग आउट करने के लिए नीचे दिया गया बटन इस्तेमाल करें। अन्य डिवाइसों के सत्र रद्द करने के लिए सर्वर-साइड प्रशासन आवश्यक है।";
dictionaries["zh-CN"]["বর্তমান ডিভাইস থেকে নিরাপদে লগআউট করতে নিচের বাটন ব্যবহার করুন। অন্য ডিভাইসের সেশন বাতিল করতে সার্ভার-সাইড প্রশাসনিক ব্যবস্থা প্রয়োজন।"]="使用下面的按钮安全退出此设备。撤销其他设备上的会话需要服务器端管理。";
dictionaries.en["এই ডিভাইস থেকে লগআউট"]="Log out from this device";
dictionaries.ur["এই ডিভাইস থেকে লগআউট"]="اس ڈیوائس سے لاگ آؤٹ کریں";
dictionaries.hi["এই ডিভাইস থেকে লগআউট"]="इस डिवाइस से लॉग आउट करें";
dictionaries["zh-CN"]["এই ডিভাইস থেকে লগআউট"]="退出此设备";
dictionaries.en["প্রোফাইল সম্পাদনা"]="Edit profile";
dictionaries.ur["প্রোফাইল সম্পাদনা"]="پروفائل میں ترمیم کریں";
dictionaries.hi["প্রোফাইল সম্পাদনা"]="प्रोफ़ाइल संपादित करें";
dictionaries["zh-CN"]["প্রোফাইল সম্পাদনা"]="编辑个人资料";
dictionaries.en["ব্যক্তিগত তথ্য"]="Personal information";
dictionaries.ur["ব্যক্তিগত তথ্য"]="ذاتی معلومات";
dictionaries.hi["ব্যক্তিগত তথ্য"]="व्यक्तिगत जानकारी";
dictionaries["zh-CN"]["ব্যক্তিগত তথ্য"]="个人信息";
dictionaries.en["ঠিকানা ও অবস্থান"]="Address & Location";
dictionaries.ur["ঠিকানা ও অবস্থান"]="پتہ اور مقام";
dictionaries.hi["ঠিকানা ও অবস্থান"]="पता और स्थान";
dictionaries["zh-CN"]["ঠিকানা ও অবস্থান"]="地址与位置";
dictionaries.en["যোগাযোগ"]="Contact";
dictionaries.ur["যোগাযোগ"]="رابطہ";
dictionaries.hi["যোগাযোগ"]="संपर्क";
dictionaries["zh-CN"]["যোগাযোগ"]="联系方式";
dictionaries.en["পছন্দ ও আগ্রহ"]="Preferences & Interests";
dictionaries.ur["পছন্দ ও আগ্রহ"]="پسند اور دلچسپیاں";
dictionaries.hi["পছন্দ ও আগ্রহ"]="पसंद और रुचियाँ";
dictionaries["zh-CN"]["পছন্দ ও আগ্রহ"]="偏好与兴趣";
dictionaries.en["শিক্ষা ও পেশা"]="Education & Profession";
dictionaries.ur["শিক্ষা ও পেশা"]="تعلیم اور پیشہ";
dictionaries.hi["শিক্ষা ও পেশা"]="शिक्षा और पेशा";
dictionaries["zh-CN"]["শিক্ষা ও পেশা"]="教育与职业";
dictionaries.en["পুরো নাম"]="Full name";
dictionaries.ur["পুরো নাম"]="پورا نام";
dictionaries.hi["পুরো নাম"]="पूरा नाम";
dictionaries["zh-CN"]["পুরো নাম"]="全名";
dictionaries.en["জন্মতারিখ"]="Date of birth";
dictionaries.ur["জন্মতারিখ"]="تاریخ پیدائش";
dictionaries.hi["জন্মতারিখ"]="जन्मतिथि";
dictionaries["zh-CN"]["জন্মতারিখ"]="出生日期";
dictionaries.en["নিজের সম্পর্কে"]="About me";
dictionaries.ur["নিজের সম্পর্কে"]="میرے بارے میں";
dictionaries.hi["নিজের সম্পর্কে"]="मेरे बारे में";
dictionaries["zh-CN"]["নিজের সম্পর্কে"]="关于我";
dictionaries.en["রিজন / বিভাগ"]="Region / Division";
dictionaries.ur["রিজন / বিভাগ"]="علاقہ / ڈویژن";
dictionaries.hi["রিজন / বিভাগ"]="क्षेत्र / विभाग";
dictionaries["zh-CN"]["রিজন / বিভাগ"]="地区 / 省";
dictionaries.en["ধর্ম (ঐচ্ছিক)"]="Religion (optional)";
dictionaries.ur["ধর্ম (ঐচ্ছিক)"]="مذہب (اختیاری)";
dictionaries.hi["ধর্ম (ঐচ্ছিক)"]="धर्म (वैकल्पिक)";
dictionaries["zh-CN"]["ধর্ম (ঐচ্ছিক)"]="宗教（可选）";
dictionaries.en["জেলা"]="District";
dictionaries.ur["জেলা"]="ضلع";
dictionaries.hi["জেলা"]="ज़िला";
dictionaries["zh-CN"]["জেলা"]="区";
dictionaries.en["শহর"]="City";
dictionaries.ur["শহর"]="شہر";
dictionaries.hi["শহর"]="शहर";
dictionaries["zh-CN"]["শহর"]="城市";
dictionaries.en["এলাকা"]="Area";
dictionaries.ur["এলাকা"]="علاقہ";
dictionaries.hi["এলাকা"]="इलाका";
dictionaries["zh-CN"]["এলাকা"]="区域";
dictionaries.en["বাসা / বাড়ির নম্বর"]="House / Home number";
dictionaries.ur["বাসা / বাড়ির নম্বর"]="گھر / مکان نمبر";
dictionaries.hi["বাসা / বাড়ির নম্বর"]="मकान / घर नंबर";
dictionaries["zh-CN"]["বাসা / বাড়ির নম্বর"]="门牌号";
dictionaries.en["ফোন নম্বর"]="Phone number";
dictionaries.ur["ফোন নম্বর"]="فون نمبر";
dictionaries.hi["ফোন নম্বর"]="फ़ोन नंबर";
dictionaries["zh-CN"]["ফোন নম্বর"]="电话号码";
dictionaries.en["যোগাযোগের ইমেইল"]="Contact email";
dictionaries.ur["যোগাযোগের ইমেইল"]="رابطے کا ای میل";
dictionaries.hi["যোগাযোগের ইমেইল"]="संपर्क ईमेल";
dictionaries["zh-CN"]["যোগাযোগের ইমেইল"]="联系邮箱";
dictionaries.en["পছন্দের গান"]="Favorite songs";
dictionaries.ur["পছন্দের গান"]="پسندیدہ گانے";
dictionaries.hi["পছন্দের গান"]="पसंदीदा गाने";
dictionaries["zh-CN"]["পছন্দের গান"]="喜欢的歌曲";
dictionaries.en["প্রিয় শিল্পী"]="Favorite artists";
dictionaries.ur["প্রিয় শিল্পী"]="پسندیدہ فنکار";
dictionaries.hi["প্রিয় শিল্পী"]="पसंदीदा कलाकार";
dictionaries["zh-CN"]["প্রিয় শিল্পী"]="喜欢的艺人";
dictionaries.en["পছন্দের ভিডিও"]="Favorite videos";
dictionaries.ur["পছন্দের ভিডিও"]="پسندیدہ ویڈیوز";
dictionaries.hi["পছন্দের ভিডিও"]="पसंदीदा वीडियो";
dictionaries["zh-CN"]["পছন্দের ভিডিও"]="喜欢的视频";
dictionaries.en["পছন্দের ভিডিও গেম"]="Favorite video games";
dictionaries.ur["পছন্দের ভিডিও গেম"]="پسندیدہ ویڈیو گیمز";
dictionaries.hi["পছন্দের ভিডিও গেম"]="पसंदीदा वीडियो गेम";
dictionaries["zh-CN"]["পছন্দের ভিডিও গেম"]="喜欢的电子游戏";
dictionaries.en["পছন্দের খেলাধুলা"]="Favorite sports";
dictionaries.ur["পছন্দের খেলাধুলা"]="پسندیدہ کھیل";
dictionaries.hi["পছন্দের খেলাধুলা"]="पसंदीदा खेल";
dictionaries["zh-CN"]["পছন্দের খেলাধুলা"]="喜欢的运动";
dictionaries.en["শখ"]="Hobbies";
dictionaries.ur["শখ"]="مشاغل";
dictionaries.hi["শখ"]="शौक";
dictionaries["zh-CN"]["শখ"]="爱好";
dictionaries.en["অন্যান্য পছন্দ ও আগ্রহ"]="Other preferences and interests";
dictionaries.ur["অন্যান্য পছন্দ ও আগ্রহ"]="دیگر پسند اور دلچسپیاں";
dictionaries.hi["অন্যান্য পছন্দ ও আগ্রহ"]="अन्य पसंद और रुचियाँ";
dictionaries["zh-CN"]["অন্যান্য পছন্দ ও আগ্রহ"]="其他偏好与兴趣";
dictionaries.en["পড়াশোনা"]="Education";
dictionaries.ur["পড়াশোনা"]="تعلیم";
dictionaries.hi["পড়াশোনা"]="शिक्षा";
dictionaries["zh-CN"]["পড়াশোনা"]="教育";
dictionaries.en["পেশা"]="Profession";
dictionaries.ur["পেশা"]="پیشہ";
dictionaries.hi["পেশা"]="पेशा";
dictionaries["zh-CN"]["পেশা"]="职业";
dictionaries.en["প্রোফাইল ছবি"]="Profile photo";
dictionaries.ur["প্রোফাইল ছবি"]="پروفائل تصویر";
dictionaries.hi["প্রোফাইল ছবি"]="प्रोफ़ाइल फ़ोटो";
dictionaries["zh-CN"]["প্রোফাইল ছবি"]="头像";
dictionaries.en["About কারা দেখতে পারবে?"]="Who can see your About information?";
dictionaries.ur["About কারা দেখতে পারবে?"]="آپ کی تعارفی معلومات کون دیکھ سکتا ہے؟";
dictionaries.hi["About কারা দেখতে পারবে?"]="आपकी परिचय जानकारी कौन देख सकता है?";
dictionaries["zh-CN"]["About কারা দেখতে পারবে?"]="谁可以查看你的个人简介？";
dictionaries.en["Friends (বন্ধুরা)"]="Friends";
dictionaries.ur["Friends (বন্ধুরা)"]="دوست";
dictionaries.hi["Friends (বন্ধুরা)"]="मित्र";
dictionaries["zh-CN"]["Friends (বন্ধুরা)"]="好友";
dictionaries.en["Followers (ফলোয়াররা)"]="Followers";
dictionaries.ur["Followers (ফলোয়াররা)"]="فالوورز";
dictionaries.hi["Followers (ফলোয়াররা)"]="फ़ॉलोअर्स";
dictionaries["zh-CN"]["Followers (ফলোয়াররা)"]="关注者";
dictionaries.en["আপনি যে তথ্য লিখবেন শুধু সেই তথ্যই দেখানোর জন্য নির্বাচন হবে; ফাঁকা ঘর দেখানো হবে না। বাসার নম্বর, ফোন ও ধর্মের মতো সংবেদনশীল তথ্য শেয়ার করার আগে ভেবে নিন। এই সংস্করণে পছন্দগুলো সংরক্ষিত হবে; বন্ধু/ফলোয়ার যাচাইসহ অন্যের প্রোফাইলে প্রদর্শনের সংযোগ এখনো সম্পূর্ণ নয়।"]="Only information you enter will be selected for display; empty fields will not be shown. Consider carefully before sharing sensitive details such as your house number, phone number, or religion. In this version, preferences are saved; displaying them on other profiles with friend/follower checks is not yet fully connected.";
dictionaries.ur["আপনি যে তথ্য লিখবেন শুধু সেই তথ্যই দেখানোর জন্য নির্বাচন হবে; ফাঁকা ঘর দেখানো হবে না। বাসার নম্বর, ফোন ও ধর্মের মতো সংবেদনশীল তথ্য শেয়ার করার আগে ভেবে নিন। এই সংস্করণে পছন্দগুলো সংরক্ষিত হবে; বন্ধু/ফলোয়ার যাচাইসহ অন্যের প্রোফাইলে প্রদর্শনের সংযোগ এখনো সম্পূর্ণ নয়।"]="صرف وہی معلومات دکھانے کے لیے منتخب ہوں گی جو آپ درج کریں گے؛ خالی خانے نہیں دکھائے جائیں گے۔ گھر کا نمبر، فون اور مذہب جیسی حساس معلومات شیئر کرنے سے پہلے سوچیں۔ اس ورژن میں ترجیحات محفوظ ہوں گی؛ دوستوں/فالوورز کی تصدیق کے ساتھ دوسرے پروفائلز پر دکھانے کا نظام ابھی مکمل نہیں۔";
dictionaries.hi["আপনি যে তথ্য লিখবেন শুধু সেই তথ্যই দেখানোর জন্য নির্বাচন হবে; ফাঁকা ঘর দেখানো হবে না। বাসার নম্বর, ফোন ও ধর্মের মতো সংবেদনশীল তথ্য শেয়ার করার আগে ভেবে নিন। এই সংস্করণে পছন্দগুলো সংরক্ষিত হবে; বন্ধু/ফলোয়ার যাচাইসহ অন্যের প্রোফাইলে প্রদর্শনের সংযোগ এখনো সম্পূর্ণ নয়।"]="केवल आपके द्वारा भरी गई जानकारी दिखाने के लिए चुनी जाएगी; खाली फ़ील्ड नहीं दिखेंगे। घर का नंबर, फ़ोन और धर्म जैसी संवेदनशील जानकारी साझा करने से पहले सोचें। इस संस्करण में प्राथमिकताएँ सहेजी जाएँगी; मित्र/फ़ॉलोअर सत्यापन के साथ अन्य प्रोफ़ाइल पर दिखाने की सुविधा अभी पूरी नहीं है।";
dictionaries["zh-CN"]["আপনি যে তথ্য লিখবেন শুধু সেই তথ্যই দেখানোর জন্য নির্বাচন হবে; ফাঁকা ঘর দেখানো হবে না। বাসার নম্বর, ফোন ও ধর্মের মতো সংবেদনশীল তথ্য শেয়ার করার আগে ভেবে নিন। এই সংস্করণে পছন্দগুলো সংরক্ষিত হবে; বন্ধু/ফলোয়ার যাচাইসহ অন্যের প্রোফাইলে প্রদর্শনের সংযোগ এখনো সম্পূর্ণ নয়।"]="只会选择显示你填写的信息；空白字段不会显示。分享门牌号、电话和宗教等敏感信息前请谨慎考虑。此版本会保存偏好设置；带好友/关注者验证的其他个人资料展示功能尚未完成。";
dictionaries.en["পরিবর্তন সংরক্ষণ"]="Save changes";
dictionaries.ur["পরিবর্তন সংরক্ষণ"]="تبدیلیاں محفوظ کریں";
dictionaries.hi["পরিবর্তন সংরক্ষণ"]="परिवर्तन सहेजें";
dictionaries["zh-CN"]["পরিবর্তন সংরক্ষণ"]="保存更改";
dictionaries.en["সংরক্ষণ হচ্ছে…"]="Saving…";
dictionaries.ur["সংরক্ষণ হচ্ছে…"]="محفوظ کیا جا رہا ہے…";
dictionaries.hi["সংরক্ষণ হচ্ছে…"]="सहेजा जा रहा है…";
dictionaries["zh-CN"]["সংরক্ষণ হচ্ছে…"]="正在保存…";
dictionaries.en["ছবি ৮ MB-এর কম হতে হবে।"]="Photo must be smaller than 8 MB.";
dictionaries.ur["ছবি ৮ MB-এর কম হতে হবে।"]="تصویر 8 MB سے کم ہونی چاہیے۔";
dictionaries.hi["ছবি ৮ MB-এর কম হতে হবে।"]="फ़ोटो 8 MB से कम होनी चाहिए।";
dictionaries["zh-CN"]["ছবি ৮ MB-এর কম হতে হবে।"]="图片必须小于 8 MB。";
dictionaries.en["প্রোফাইল সংরক্ষিত হয়েছে।"]="Profile saved.";
dictionaries.ur["প্রোফাইল সংরক্ষিত হয়েছে।"]="پروفائل محفوظ ہوگیا۔";
dictionaries.hi["প্রোফাইল সংরক্ষিত হয়েছে।"]="प्रोफ़ाइल सहेजी गई।";
dictionaries["zh-CN"]["প্রোফাইল সংরক্ষিত হয়েছে।"]="个人资料已保存。";
dictionaries.en["সেটিংস লোড হচ্ছে…"]="Loading settings…";
dictionaries.ur["সেটিংস লোড হচ্ছে…"]="ترتیبات لوڈ ہو رہی ہیں…";
dictionaries.hi["সেটিংস লোড হচ্ছে…"]="सेटिंग्स लोड हो रही हैं…";
dictionaries["zh-CN"]["সেটিংস লোড হচ্ছে…"]="正在加载设置…";
dictionaries.en["আপনার সেটিংস লোড হয়েছে।"]="Your settings have loaded.";
dictionaries.ur["আপনার সেটিংস লোড হয়েছে।"]="آپ کی ترتیبات لوڈ ہوگئی ہیں۔";
dictionaries.hi["আপনার সেটিংস লোড হয়েছে।"]="आपकी सेटिंग्स लोड हो गई हैं।";
dictionaries["zh-CN"]["আপনার সেটিংস লোড হয়েছে।"]="设置已加载。";
dictionaries.en["গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।"]="Privacy settings saved securely.";
dictionaries.ur["গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।"]="رازداری کی ترتیبات محفوظ طریقے سے محفوظ ہوگئیں۔";
dictionaries.hi["গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।"]="गोपनीयता सेटिंग्स सुरक्षित रूप से सहेजी गईं।";
dictionaries["zh-CN"]["গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।"]="隐私设置已安全保存。";
dictionaries.en["পাসওয়ার্ড পরিবর্তন"]="Change password";
dictionaries.ur["পাসওয়ার্ড পরিবর্তন"]="پاس ورڈ تبدیل کریں";
dictionaries.hi["পাসওয়ার্ড পরিবর্তন"]="पासवर्ड बदलें";
dictionaries["zh-CN"]["পাসওয়ার্ড পরিবর্তন"]="修改密码";
dictionaries.en["পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।"]="A password reset link was sent to your email.";
dictionaries.ur["পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।"]="پاس ورڈ ری سیٹ لنک آپ کے ای میل پر بھیج دیا گیا ہے۔";
dictionaries.hi["পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।"]="पासवर्ड रीसेट लिंक आपके ईमेल पर भेज दिया गया है।";
dictionaries["zh-CN"]["পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।"]="密码重置链接已发送到你的邮箱。";
dictionaries.en["এই ডিভাইস থেকে লগআউট হয়েছে।"]="Logged out on this device.";
dictionaries.ur["এই ডিভাইস থেকে লগআউট হয়েছে।"]="اس ڈیوائس سے لاگ آؤٹ ہوگیا۔";
dictionaries.hi["এই ডিভাইস থেকে লগআউট হয়েছে।"]="इस डिवाइस से लॉग आउट हो गया।";
dictionaries["zh-CN"]["এই ডিভাইস থেকে লগআউট হয়েছে।"]="已从此设备退出登录。";
dictionaries.en["গ্রুপ তৈরি হয়েছে"]="Group created";
dictionaries.ur["গ্রুপ তৈরি হয়েছে"]="گروپ بن گیا";
dictionaries.hi["গ্রুপ তৈরি হয়েছে"]="समूह बनाया गया";
dictionaries["zh-CN"]["গ্রুপ তৈরি হয়েছে"]="群组已创建";
dictionaries.en["গ্রুপ তৈরি হয়েছে"]="Group created";
dictionaries.ur["গ্রুপ তৈরি হয়েছে"]="گروپ بن گیا";
dictionaries.hi["গ্রুপ তৈরি হয়েছে"]="समूह बनाया गया";
dictionaries["zh-CN"]["গ্রুপ তৈরি হয়েছে"]="群组已创建";
dictionaries.en["গ্রুপ কলে সংযুক্ত"]="Connected to group call";
dictionaries.ur["গ্রুপ কলে সংযুক্ত"]="گروپ کال سے منسلک";
dictionaries.hi["গ্রুপ কলে সংযুক্ত"]="ग्रुप कॉल से जुड़ गए";
dictionaries["zh-CN"]["গ্রুপ কলে সংযুক্ত"]="已加入群组通话";
dictionaries.en["সংযুক্ত"]="Connected";
dictionaries.ur["সংযুক্ত"]="منسلک";
dictionaries.hi["সংযুক্ত"]="कनेक्ट किया गया";
dictionaries["zh-CN"]["সংযুক্ত"]="已连接";
dictionaries.en["কল করা হচ্ছে…"]="Calling…";
dictionaries.ur["কল করা হচ্ছে…"]="کال کی جا رہی ہے…";
dictionaries.hi["কল করা হচ্ছে…"]="कॉल की जा रही है…";
dictionaries["zh-CN"]["কল করা হচ্ছে…"]="正在呼叫…";
dictionaries.en["ভিডিও"]="Video";
dictionaries.ur["ভিডিও"]="ویڈیو";
dictionaries.hi["ভিডিও"]="वीडियो";
dictionaries["zh-CN"]["ভিডিও"]="视频";
dictionaries.en["অডিও"]="Audio";
dictionaries.ur["অডিও"]="آڈیو";
dictionaries.hi["অডিও"]="ऑडियो";
dictionaries["zh-CN"]["অডিও"]="音频";
dictionaries.en["গ্রুপ কল"]="Group call";
dictionaries.ur["গ্রুপ কল"]="گروپ کال";
dictionaries.hi["গ্রুপ কল"]="ग्रुप कॉल";
dictionaries["zh-CN"]["গ্রুপ কল"]="群组通话";
dictionaries.en["কাউকে পাওয়া যায়নি"]="No one found";
dictionaries.ur["কাউকে পাওয়া যায়নি"]="کوئی نہیں ملا";
dictionaries.hi["কাউকে পাওয়া যায়নি"]="कोई नहीं मिला";
dictionaries["zh-CN"]["কাউকে পাওয়া যায়নি"]="未找到任何人";
dictionaries.en["নোটিফিকেশন "]="Notification ";
dictionaries.ur["নোটিফিকেশন "]="اطلاع ";
dictionaries.hi["নোটিফিকেশন "]="सूचना ";
dictionaries["zh-CN"]["নোটিফিকেশন "]="通知";
dictionaries.en["নতুন আপডেট"]="New update";
dictionaries.ur["নতুন আপডেট"]="نئی تازہ کاری";
dictionaries.hi["নতুন আপডেট"]="नया अपडेट";
dictionaries["zh-CN"]["নতুন আপডেট"]="新动态";
dictionaries.en["আপডেট"]="Update";
dictionaries.ur["আপডেট"]="تازہ کاری";
dictionaries.hi["আপডেট"]="अपडेट";
dictionaries["zh-CN"]["আপডেট"]="更新";
dictionaries.en["সংযোগ সমস্যা"]="Connection problem";
dictionaries.ur["সংযোগ সমস্যা"]="کنکشن کا مسئلہ";
dictionaries.hi["সংযোগ সমস্যা"]="कनेक्शन समस्या";
dictionaries["zh-CN"]["সংযোগ সমস্যা"]="连接问题";
dictionaries.en["অজানা সমস্যা"]="Unknown problem";
dictionaries.ur["অজানা সমস্যা"]="نامعلوم مسئلہ";
dictionaries.hi["অজানা সমস্যা"]="अज्ञात समस्या";
dictionaries["zh-CN"]["অজানা সমস্যা"]="未知问题";
dictionaries.en["ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।"]="Video added. Add a caption if you like, then post.";
dictionaries.ur["ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।"]="ویڈیو شامل ہوگئی۔ چاہیں تو کیپشن لکھ کر پوسٹ کریں۔";
dictionaries.hi["ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।"]="वीडियो जोड़ दिया गया है। चाहें तो कैप्शन लिखकर पोस्ट करें।";
dictionaries["zh-CN"]["ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।"]="视频已添加。你可以添加说明后发布。";
dictionaries.en["পোস্ট অনলাইনে প্রকাশ হয়েছে।"]="Post published online.";
dictionaries.ur["পোস্ট অনলাইনে প্রকাশ হয়েছে।"]="پوسٹ آن لائن شائع ہوگئی۔";
dictionaries.hi["পোস্ট অনলাইনে প্রকাশ হয়েছে।"]="पोस्ट ऑनलाइन प्रकाशित हो गई।";
dictionaries["zh-CN"]["পোস্ট অনলাইনে প্রকাশ হয়েছে।"]="帖子已在线发布。";
dictionaries.en["স্টোরি ২৪ ঘণ্টার জন্য প্রকাশিত হয়েছে"]="Story published for 24 hours";
dictionaries.ur["স্টোরি ২৪ ঘণ্টার জন্য প্রকাশিত হয়েছে"]="اسٹوری 24 گھنٹوں کے لیے شائع ہوگئی";
dictionaries.hi["স্টোরি ২৪ ঘণ্টার জন্য প্রকাশিত হয়েছে"]="स्टोरी 24 घंटे के लिए प्रकाशित हुई";
dictionaries["zh-CN"]["স্টোরি ২৪ ঘণ্টার জন্য প্রকাশিত হয়েছে"]="动态已发布，有效期 24 小时";
dictionaries.en["এখনো কোনো অনলাইন পোস্ট নেই।"]="No online posts yet.";
dictionaries.ur["এখনো কোনো অনলাইন পোস্ট নেই।"]="ابھی کوئی آن لائن پوسٹ نہیں۔";
dictionaries.hi["এখনো কোনো অনলাইন পোস্ট নেই।"]="अभी तक कोई ऑनलाइन पोस्ट नहीं है।";
dictionaries["zh-CN"]["এখনো কোনো অনলাইন পোস্ট নেই।"]="暂无在线帖子。";
dictionaries.en["অনলাইন পোস্ট লোড হচ্ছে…"]="Loading online posts…";
dictionaries.ur["অনলাইন পোস্ট লোড হচ্ছে…"]="آن لائن پوسٹس لوڈ ہو رہی ہیں…";
dictionaries.hi["অনলাইন পোস্ট লোড হচ্ছে…"]="ऑनलाइन पोस्ट लोड हो रही हैं…";
dictionaries["zh-CN"]["অনলাইন পোস্ট লোড হচ্ছে…"]="正在加载在线帖子…";
dictionaries.en["পোস্ট লেখার ঘর লোড হয়নি। পেজটি রিফ্রেশ করুন।"]="The post editor did not load. Refresh the page.";
dictionaries.ur["পোস্ট লেখার ঘর লোড হয়নি। পেজটি রিফ্রেশ করুন।"]="پوسٹ ایڈیٹر لوڈ نہیں ہوا۔ صفحہ ریفریش کریں۔";
dictionaries.hi["পোস্ট লেখার ঘর লোড হয়নি। পেজটি রিফ্রেশ করুন।"]="पोस्ट एडिटर लोड नहीं हुआ। पेज रीफ़्रेश करें।";
dictionaries["zh-CN"]["পোস্ট লেখার ঘর লোড হয়নি। পেজটি রিফ্রেশ করুন।"]="帖子编辑器未加载，请刷新页面。";
dictionaries.en["স্টোরি লোড হচ্ছে…"]="Loading stories…";
dictionaries.ur["স্টোরি লোড হচ্ছে…"]="اسٹوریز لوڈ ہو رہی ہیں…";
dictionaries.hi["স্টোরি লোড হচ্ছে…"]="स्टोरी लोड हो रही हैं…";
dictionaries["zh-CN"]["স্টোরি লোড হচ্ছে…"]="正在加载动态…";
dictionaries.en["স্টোরি লোড হয়নি।"]="Stories could not be loaded.";
dictionaries.ur["স্টোরি লোড হয়নি।"]="اسٹوریز لوڈ نہیں ہو سکیں۔";
dictionaries.hi["স্টোরি লোড হয়নি।"]="स्टोरी लोड नहीं हो सकीं।";
dictionaries["zh-CN"]["স্টোরি লোড হয়নি।"]="动态加载失败。";
dictionaries.en["স্টোরি দেখতে আগে লগইন করুন।"]="Log in to view stories.";
dictionaries.ur["স্টোরি দেখতে আগে লগইন করুন।"]="اسٹوریز دیکھنے کے لیے لاگ اِن کریں۔";
dictionaries.hi["স্টোরি দেখতে আগে লগইন করুন।"]="स्टोरी देखने के लिए लॉग इन करें।";
dictionaries["zh-CN"]["স্টোরি দেখতে আগে লগইন করুন।"]="登录后查看动态。";
dictionaries.en["প্রোফাইল লোড হয়নি।"]="Profile could not be loaded.";
dictionaries.ur["প্রোফাইল লোড হয়নি।"]="پروفائل لوڈ نہیں ہو سکا۔";
dictionaries.hi["প্রোফাইল লোড হয়নি।"]="प्रोफ़ाइल लोड नहीं हो सकी।";
dictionaries["zh-CN"]["প্রোফাইল লোড হয়নি।"]="个人资料加载失败。";
dictionaries.en["সেটিংস লোড হয়নি।"]="Settings could not be loaded.";
dictionaries.ur["সেটিংস লোড হয়নি।"]="ترتیبات لوڈ نہیں ہو سکیں۔";
dictionaries.hi["সেটিংস লোড হয়নি।"]="सेटिंग्स लोड नहीं हो सकीं।";
dictionaries["zh-CN"]["সেটিংস লোড হয়নি।"]="设置加载失败。";
dictionaries.en["মেসেজ মুছে ফেলা হয়েছে"]="Message deleted";
dictionaries.ur["মেসেজ মুছে ফেলা হয়েছে"]="پیغام حذف کر دیا گیا";
dictionaries.hi["মেসেজ মুছে ফেলা হয়েছে"]="संदेश हटा दिया गया";
dictionaries["zh-CN"]["মেসেজ মুছে ফেলা হয়েছে"]="消息已删除";
dictionaries.en["ফাইল"]="File";
dictionaries.ur["ফাইল"]="فائل";
dictionaries.hi["ফাইল"]="फ़ाइल";
dictionaries["zh-CN"]["ফাইল"]="文件";
dictionaries.en["কাউকে পাওয়া যায়নি"]="No one found";
dictionaries.ur["কাউকে পাওয়া যায়নি"]="کوئی نہیں ملا";
dictionaries.hi["কাউকে পাওয়া যায়নি"]="कोई नहीं मिला";
dictionaries["zh-CN"]["কাউকে পাওয়া যায়নি"]="未找到任何人";
dictionaries.en["খোঁজা যায়নি: "]="Could not search: ";
dictionaries.ur["খোঁজা যায়নি: "]="تلاش نہیں ہو سکی: ";
dictionaries.hi["খোঁজা যায়নি: "]="खोज नहीं हो सकी: ";
dictionaries["zh-CN"]["খোঁজা যায়নি: "]="搜索失败：";
dictionaries.en["গ্রুপ তৈরি হয়নি: "]="Could not create group: ";
dictionaries.ur["গ্রুপ তৈরি হয়নি: "]="گروپ نہیں بن سکا: ";
dictionaries.hi["গ্রুপ তৈরি হয়নি: "]="समूह नहीं बन सका: ";
dictionaries["zh-CN"]["গ্রুপ তৈরি হয়নি: "]="无法创建群组：";
dictionaries.en["কল শুরু হয়নি: "]="Call could not start: ";
dictionaries.ur["কল শুরু হয়নি: "]="کال شروع نہیں ہو سکی: ";
dictionaries.hi["কল শুরু হয়নি: "]="कॉल शुरू नहीं हो सकी: ";
dictionaries["zh-CN"]["কল শুরু হয়নি: "]="无法开始通话：";
dictionaries.en["কল রিসিভ হয়নি: "]="Call could not be answered: ";
dictionaries.ur["কল রিসিভ হয়নি: "]="کال کا جواب نہیں دیا جا سکا: ";
dictionaries.hi["কল রিসিভ হয়নি: "]="कॉल का जवाब नहीं दिया जा सका: ";
dictionaries["zh-CN"]["কল রিসিভ হয়নি: "]="无法接听来电：";
dictionaries.en["গ্রুপের নাম দিন"]="Enter a group name";
dictionaries.ur["গ্রুপের নাম দিন"]="گروپ کا نام درج کریں";
dictionaries.hi["গ্রুপের নাম দিন"]="समूह का नाम दर्ज करें";
dictionaries["zh-CN"]["গ্রুপের নাম দিন"]="输入群组名称";
dictionaries.en["নিজেসহ কমপক্ষে ৩ জন সদস্য নির্বাচন করুন"]="Select at least 3 members including yourself";
dictionaries.ur["নিজেসহ কমপক্ষে ৩ জন সদস্য নির্বাচন করুন"]="اپنے سمیت کم از کم 3 اراکین منتخب کریں";
dictionaries.hi["নিজেসহ কমপক্ষে ৩ জন সদস্য নির্বাচন করুন"]="अपने सहित कम से कम 3 सदस्य चुनें";
dictionaries["zh-CN"]["নিজেসহ কমপক্ষে ৩ জন সদস্য নির্বাচন করুন"]="至少选择 3 位成员（包括你自己）";
dictionaries.en["কমপক্ষে ২ অক্ষর লিখুন"]="Enter at least 2 characters";
dictionaries.ur["কমপক্ষে ২ অক্ষর লিখুন"]="کم از کم 2 حروف لکھیں";
dictionaries.hi["কমপক্ষে ২ অক্ষর লিখুন"]="कम से कम 2 अक्षर लिखें";
dictionaries["zh-CN"]["কমপক্ষে ২ অক্ষর লিখুন"]="请输入至少 2 个字符";
dictionaries.en["আরও চ্যাট সেটিংস পরবর্তী ধাপে যুক্ত হবে"]="More chat settings will be added in a later update";
dictionaries.ur["আরও চ্যাট সেটিংস পরবর্তী ধাপে যুক্ত হবে"]="مزید چیٹ ترتیبات اگلی اپ ڈیٹ میں شامل ہوں گی";
dictionaries.hi["আরও চ্যাট সেটিংস পরবর্তী ধাপে যুক্ত হবে"]="अधिक चैट सेटिंग्स अगले अपडेट में जोड़ी जाएँगी";
dictionaries["zh-CN"]["আরও চ্যাট সেটিংস পরবর্তী ধাপে যুক্ত হবে"]="更多聊天设置将在后续更新中加入";
dictionaries.en["নোটিফিকেশন চালু করা যায়নি: "]="Could not start notifications: ";
dictionaries.ur["নোটিফিকেশন চালু করা যায়নি: "]="اطلاعات شروع نہیں ہو سکیں: ";
dictionaries.hi["নোটিফিকেশন চালু করা যায়নি: "]="सूचनाएँ शुरू नहीं हो सकीं: ";
dictionaries["zh-CN"]["নোটিফিকেশন চালু করা যায়নি: "]="无法启动通知：";
dictionaries.en["নোটিফিকেশন লোড হয়নি: "]="Notifications could not load: ";
dictionaries.ur["নোটিফিকেশন লোড হয়নি: "]="اطلاعات لوڈ نہیں ہو سکیں: ";
dictionaries.hi["নোটিফিকেশন লোড হয়নি: "]="सूचनाएँ लोड नहीं हो सकीं: ";
dictionaries["zh-CN"]["নোটিফিকেশন লোড হয়নি: "]="通知加载失败：";
dictionaries.en["নোটিফিকেশন দেখতে আগে লগইন করুন।"]="Log in to view notifications.";
dictionaries.ur["নোটিফিকেশন দেখতে আগে লগইন করুন।"]="اطلاعات دیکھنے کے لیے لاگ اِن کریں۔";
dictionaries.hi["নোটিফিকেশন দেখতে আগে লগইন করুন।"]="सूचनाएँ देखने के लिए लॉग इन करें।";
dictionaries["zh-CN"]["নোটিফিকেশন দেখতে আগে লগইন করুন।"]="登录后查看通知。";
dictionaries.en["অনলাইন পোস্ট লোড হচ্ছে…"]="Loading online posts…";
dictionaries.ur["অনলাইন পোস্ট লোড হচ্ছে…"]="آن لائن پوسٹس لوڈ ہو رہی ہیں…";
dictionaries.hi["অনলাইন পোস্ট লোড হচ্ছে…"]="ऑनलाइन पोस्ट लोड हो रही हैं…";
dictionaries["zh-CN"]["অনলাইন পোস্ট লোড হচ্ছে…"]="正在加载在线帖子…";
dictionaries.en["পোস্ট প্রকাশ হয়নি: "]="Post could not be published: ";
dictionaries.ur["পোস্ট প্রকাশ হয়নি: "]="پوسٹ شائع نہیں ہو سکی: ";
dictionaries.hi["পোস্ট প্রকাশ হয়নি: "]="पोस्ट प्रकाशित नहीं हो सकी: ";
dictionaries["zh-CN"]["পোস্ট প্রকাশ হয়নি: "]="帖子发布失败：";
dictionaries.en["লাইক দেওয়া যায়নি: "]="Could not like: ";
dictionaries.ur["লাইক দেওয়া যায়নি: "]="لائیک نہیں ہو سکا: ";
dictionaries.hi["লাইক দেওয়া যায়নি: "]="लाइक नहीं हो सका: ";
dictionaries["zh-CN"]["লাইক দেওয়া যায়নি: "]="无法点赞：";
dictionaries.en["মন্তব্য করা যায়নি: "]="Could not comment: ";
dictionaries.ur["মন্তব্য করা যায়নি: "]="تبصرہ نہیں کیا جا سکا: ";
dictionaries.hi["মন্তব্য করা যায়নি: "]="टिप्पणी नहीं की जा सकी: ";
dictionaries["zh-CN"]["মন্তব্য করা যায়নি: "]="无法评论：";
dictionaries.en["প্রোফাইল খোলা যায়নি: "]="Could not open profile: ";
dictionaries.ur["প্রোফাইল খোলা যায়নি: "]="پروفائل نہیں کھل سکا: ";
dictionaries.hi["প্রোফাইল খোলা যায়নি: "]="प्रोफ़ाइल नहीं खुल सकी: ";
dictionaries["zh-CN"]["প্রোফাইল খোলা যায়নি: "]="无法打开个人资料：";
dictionaries.en["প্রোফাইল লোড হয়নি: "]="Profile could not load: ";
dictionaries.ur["প্রোফাইল লোড হয়নি: "]="پروفائل لوڈ نہیں ہو سکا: ";
dictionaries.hi["প্রোফাইল লোড হয়নি: "]="प्रोफ़ाइल लोड नहीं हो सकी: ";
dictionaries["zh-CN"]["প্রোফাইল লোড হয়নি: "]="个人资料加载失败：";
dictionaries.en["সেটিংস লোড হয়নি: "]="Settings could not load: ";
dictionaries.ur["সেটিংস লোড হয়নি: "]="ترتیبات لوڈ نہیں ہو سکیں: ";
dictionaries.hi["সেটিংস লোড হয়নি: "]="सेटिंग्स लोड नहीं हो सकीं: ";
dictionaries["zh-CN"]["সেটিংস লোড হয়নি: "]="设置加载失败：";
dictionaries.en["সংরক্ষণ হয়নি: "]="Could not save: ";
dictionaries.ur["সংরক্ষণ হয়নি: "]="محفوظ نہیں ہو سکا: ";
dictionaries.hi["সংরক্ষণ হয়নি: "]="सहेजा नहीं जा सका: ";
dictionaries["zh-CN"]["সংরক্ষণ হয়নি: "]="保存失败：";
dictionaries.en["লিংক পাঠানো যায়নি: "]="Could not send link: ";
dictionaries.ur["লিংক পাঠানো যায়নি: "]="لنک نہیں بھیجا جا سکا: ";
dictionaries.hi["লিংক পাঠানো যায়নি: "]="लिंक नहीं भेजा जा सका: ";
dictionaries["zh-CN"]["লিংক পাঠানো যায়নি: "]="无法发送链接：";
dictionaries.en["লগআউট হয়নি: "]="Could not log out: ";
dictionaries.ur["লগআউট হয়নি: "]="لاگ آؤٹ نہیں ہو سکا: ";
dictionaries.hi["লগআউট হয়নি: "]="लॉग आउट नहीं हो सका: ";
dictionaries["zh-CN"]["লগআউট হয়নি: "]="退出登录失败：";
dictionaries.en["ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে"]="Video story must be smaller than 100 MB";
dictionaries.ur["ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে"]="ویڈیو اسٹوری 100 MB سے کم ہونی چاہیے";
dictionaries.hi["ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে"]="वीडियो स्टोरी 100 MB से कम होनी चाहिए";
dictionaries["zh-CN"]["ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে"]="视频动态必须小于 100 MB";

dictionaries.ar = {
  "যোগাযোগে খুঁজুন": "ابحث في JOGAJOG",
  "লগইন": "تسجيل الدخول",
  "＋ তৈরি করুন": "＋ إنشاء",
  "আমার প্রোফাইল": "ملفي الشخصي",
  "প্রোফাইল সেটআপ": "إعداد الملف الشخصي",
  "নিউজ ফিড": "آخر الأخبار",
  "বন্ধু খুঁজুন": "اكتشف المتابعين",
  "রিলস ও ভিডিও": "ريلز والفيديوهات",
  "গ্রুপ": "المجموعات",
  "পেজ": "الصفحات",
  "মার্কেটপ্লেস": "السوق",
  "ইভেন্ট": "الفعاليات",
  "লাইভ": "بث مباشر",
  "সেটিংস": "الإعدادات",
  "স্টোরি": "القصص",
  "সব দেখুন": "عرض الكل",
  "স্টোরি তৈরি": "إنشاء قصة",
  "আপনার মনে কী চলছে?": "بماذا تفكر؟",
  "ছবি/ভিডিও": "صورة/فيديو",
  "অনুভূতি": "شعور",
  "আপনার নিউজ ফিড": "آخر أخبارك",
  "আপনার শর্টকাট": "اختصاراتك",
  "ট্রেন্ডিং": "الرائج",
  "জরুরি তথ্য": "معلومات مهمة",
  "হোম": "الرئيسية",
  "বন্ধু": "الأصدقاء",
  "প্রোফাইল": "الملف الشخصي",
  "নতুন পোস্ট তৈরি করুন": "إنشاء منشور",
  "পাবলিক": "عام",
  "পোস্ট করুন": "نشر",
  "আপনার মন্তব্য লিখুন": "اكتب تعليقك",
  "ভিডিও": "فيديو",
  "অ্যাকাউন্ট": "الحساب",
  "ভাষা নির্বাচন": "اختر اللغة",
  "বাংলা": "البنغالية",
  "English": "الإنجليزية",
  "উর্দু": "الأردية",
  "हिन्दी": "الهندية",
  "চীনা (简体)": "الصينية المبسطة",
  "ছবি": "صور",
  "ভিডিও পোস্ট": "منشور فيديو",
  "গোপনীয়তা": "الخصوصية",
  "সেটিংস ও গোপনীয়তা": "الإعدادات والخصوصية",
  "প্রোফাইল সম্পাদনা": "تعديل الملف الشخصي",
  "পোস্ট": "المنشورات",
  "সম্পর্কে": "حول",
  "ইনবক্স": "صندوق الوارد",
  "চ্যাট": "الدردشات",
  "কল": "المكالمات",
  "মেসেজ লিখুন…": "اكتب رسالة…",
  "নতুন মেসেজ": "رسالة جديدة",
  "নতুন গ্রুপ": "مجموعة جديدة",
  "গ্রুপ তৈরি করুন": "إنشاء مجموعة",
  "পোস্টের রং": "لون المنشور",
  "বন্ধ করুন": "إغلاق",
  "নাম": "الاسم",
  "দেশ": "الدولة",
  "ফোন নম্বর": "رقم الهاتف",
  "ইমেইল": "البريد الإلكتروني",
  "পাসওয়ার্ড": "كلمة المرور",
  "সংরক্ষণ": "حفظ",
  "লগআউট": "تسجيل الخروج",
  "নোটিফিকেশন": "الإشعارات",
  "নোটিফিকেশন লোড হচ্ছে…": "جارٍ تحميل الإشعارات…",
  "এখনো কোনো নোটিফিকেশন নেই।": "لا توجد إشعارات حتى الآن.",
  "অনলাইন": "متصل",
  "অফলাইন": "غير متصل",
  "সবাই": "الجميع",
  "শুধু বন্ধু": "الأصدقاء فقط",
  "শুধু আমি": "أنا فقط",
  "অনুসন্ধান": "بحث",
  "খুঁজুন": "ابحث",
  "মন্তব্য": "تعليق",
  "লাইক": "إعجاب",
  "শেয়ার": "مشاركة",
  "নতুন ব্যবহারকারী": "مستخدم جديد",
  "আমার অ্যাকাউন্ট": "حسابي",
  "আপনার পরিচিতি যোগ করুন।": "أضف نبذة عنك.",
  "ফিল্টার": "تصفية",
  "আপনার যোগাযোগ, এক জায়গায়": "كل تواصلك في مكان واحد",
  "চ্যাট শুরু করতে বাম পাশ থেকে কাউকে নির্বাচন করুন।": "اختر شخصًا من القائمة لبدء محادثة.",
  "বন্ধুর নাম লিখুন": "اكتب اسم الشخص",
  "গ্রুপের নাম": "اسم المجموعة",
  "কল হচ্ছে…": "جارٍ الاتصال…",
  "সংযোগের অপেক্ষায়": "في انتظار الاتصال",
  "কেটে দিন": "إنهاء",
  "রিসিভ": "رد",
  "আরও": "المزيد",
  "ছবি বা ফাইল": "صورة أو ملف",
  "নাম বা মেসেজ খুঁজুন": "ابحث بالاسم أو الرسالة",
  "ছবি/ভিডিও যোগ করুন": "إضافة صورة/فيديو",
  "আপনার অ্যাকাউন্ট ও নিরাপত্তা নিয়ন্ত্রণ করুন": "تحكم في حسابك وأمانك",
  "প্রোফাইল কে দেখতে পারবে": "من يمكنه رؤية ملفك الشخصي",
  "অনলাইন অবস্থা দেখান": "إظهار حالة الاتصال",
  "গোপনীয়তা সংরক্ষণ": "حفظ الخصوصية",
  "লগইন ও নিরাপত্তা": "تسجيل الدخول والأمان",
  "বর্তমান পাসওয়ার্ড": "كلمة المرور الحالية",
  "নতুন পাসওয়ার্ড": "كلمة المرور الجديدة",
  "কমপক্ষে ৮ অক্ষর": "٨ أحرف على الأقل",
  "দুই-ধাপ যাচাইকরণ (2FA)": "التحقق بخطوتين (2FA)",
  "এখনো সক্রিয় নয়": "غير مفعّل بعد",
  "সেশন ও ডিভাইস": "الجلسات والأجهزة",
  "ব্যক্তিগত তথ্য": "معلومات شخصية",
  "ঠিকানা ও অবস্থান": "العنوان والموقع",
  "যোগাযোগ": "التواصل",
  "পছন্দ ও আগ্রহ": "التفضيلات والاهتمامات",
  "শিক্ষা ও পেশা": "التعليم والعمل",
  "Followers": "المتابعون",
  "Following": "يتابع"
};
dictionaries.fr = {
  "যোগাযোগে খুঁজুন": "Rechercher sur JOGAJOG",
  "লগইন": "Se connecter",
  "＋ তৈরি করুন": "＋ Créer",
  "আমার প্রোফাইল": "Mon profil",
  "প্রোফাইল সেটআপ": "Configurer le profil",
  "নিউজ ফিড": "Fil d’actualité",
  "বন্ধু খুঁজুন": "Découvrir des abonnements",
  "রিলস ও ভিডিও": "Reels et vidéos",
  "গ্রুপ": "Groupes",
  "পেজ": "Pages",
  "মার্কেটপ্লেস": "Marketplace",
  "ইভেন্ট": "Événements",
  "লাইভ": "En direct",
  "সেটিংস": "Paramètres",
  "স্টোরি": "Stories",
  "সব দেখুন": "Tout voir",
  "স্টোরি তৈরি": "Créer une story",
  "আপনার মনে কী চলছে?": "Que voulez-vous partager ?",
  "ছবি/ভিডিও": "Photo/Vidéo",
  "অনুভূতি": "Humeur",
  "আপনার নিউজ ফিড": "Votre fil d’actualité",
  "আপনার শর্টকাট": "Vos raccourcis",
  "ট্রেন্ডিং": "Tendances",
  "জরুরি তথ্য": "Informations importantes",
  "হোম": "Accueil",
  "বন্ধু": "Amis",
  "প্রোফাইল": "Profil",
  "নতুন পোস্ট তৈরি করুন": "Créer une publication",
  "পাবলিক": "Public",
  "পোস্ট করুন": "Publier",
  "আপনার মন্তব্য লিখুন": "Écrivez votre commentaire",
  "ভিডিও": "Vidéo",
  "অ্যাকাউন্ট": "Compte",
  "ভাষা নির্বাচন": "Choisir la langue",
  "বাংলা": "Bengali",
  "English": "Anglais",
  "উর্দু": "Ourdou",
  "हिन्दी": "Hindi",
  "চীনা (简体)": "Chinois simplifié",
  "ছবি": "Photos",
  "ভিডিও পোস্ট": "Publication vidéo",
  "গোপনীয়তা": "Confidentialité",
  "সেটিংস ও গোপনীয়তা": "Paramètres et confidentialité",
  "প্রোফাইল সম্পাদনা": "Modifier le profil",
  "পোস্ট": "Publications",
  "সম্পর্কে": "À propos",
  "ইনবক্স": "Boîte de réception",
  "চ্যাট": "Discussions",
  "কল": "Appels",
  "মেসেজ লিখুন…": "Écrire un message…",
  "নতুন মেসেজ": "Nouveau message",
  "নতুন গ্রুপ": "Nouveau groupe",
  "গ্রুপ তৈরি করুন": "Créer un groupe",
  "পোস্টের রং": "Couleur de la publication",
  "বন্ধ করুন": "Fermer",
  "নাম": "Nom",
  "দেশ": "Pays",
  "ফোন নম্বর": "Numéro de téléphone",
  "ইমেইল": "E-mail",
  "পাসওয়ার্ড": "Mot de passe",
  "সংরক্ষণ": "Enregistrer",
  "লগআউট": "Se déconnecter",
  "নোটিফিকেশন": "Notifications",
  "নোটিফিকেশন লোড হচ্ছে…": "Chargement des notifications…",
  "এখনো কোনো নোটিফিকেশন নেই।": "Aucune notification pour le moment.",
  "অনলাইন": "En ligne",
  "অফলাইন": "Hors ligne",
  "সবাই": "Tout le monde",
  "শুধু বন্ধু": "Amis uniquement",
  "শুধু আমি": "Moi uniquement",
  "অনুসন্ধান": "Recherche",
  "খুঁজুন": "Rechercher",
  "মন্তব্য": "Commenter",
  "লাইক": "J’aime",
  "শেয়ার": "Partager",
  "নতুন ব্যবহারকারী": "Nouvel utilisateur",
  "আমার অ্যাকাউন্ট": "Mon compte",
  "আপনার পরিচিতি যোগ করুন।": "Ajoutez une présentation.",
  "ফিল্টার": "Filtrer",
  "আপনার যোগাযোগ, এক জায়গায়": "Toutes vos conversations au même endroit",
  "চ্যাট শুরু করতে বাম পাশ থেকে কাউকে নির্বাচন করুন।": "Sélectionnez une personne à gauche pour commencer une discussion.",
  "বন্ধুর নাম লিখুন": "Saisissez un nom",
  "গ্রুপের নাম": "Nom du groupe",
  "কল হচ্ছে…": "Appel en cours…",
  "সংযোগের অপেক্ষায়": "En attente de connexion",
  "কেটে দিন": "Raccrocher",
  "রিসিভ": "Répondre",
  "আরও": "Plus",
  "ছবি বা ফাইল": "Photo ou fichier",
  "নাম বা মেসেজ খুঁজুন": "Rechercher un nom ou un message",
  "ছবি/ভিডিও যোগ করুন": "Ajouter une photo/vidéo",
  "আপনার অ্যাকাউন্ট ও নিরাপত্তা নিয়ন্ত্রণ করুন": "Gérez votre compte et sa sécurité",
  "প্রোফাইল কে দেখতে পারবে": "Qui peut voir votre profil",
  "অনলাইন অবস্থা দেখান": "Afficher le statut en ligne",
  "গোপনীয়তা সংরক্ষণ": "Enregistrer la confidentialité",
  "লগইন ও নিরাপত্তা": "Connexion et sécurité",
  "বর্তমান পাসওয়ার্ড": "Mot de passe actuel",
  "নতুন পাসওয়ার্ড": "Nouveau mot de passe",
  "কমপক্ষে ৮ অক্ষর": "Au moins 8 caractères",
  "দুই-ধাপ যাচাইকরণ (2FA)": "Authentification à deux facteurs (2FA)",
  "এখনো সক্রিয় নয়": "Pas encore activé",
  "সেশন ও ডিভাইস": "Sessions et appareils",
  "ব্যক্তিগত তথ্য": "Informations personnelles",
  "ঠিকানা ও অবস্থান": "Adresse et localisation",
  "যোগাযোগ": "Contact",
  "পছন্দ ও আগ্রহ": "Préférences et centres d’intérêt",
  "শিক্ষা ও পেশা": "Études et profession",
  "Followers": "Abonnés",
  "Following": "Abonnements"
};

/* Complete common interface coverage for Arabic and French. User-written
   posts, comments, messages, names and profile biographies remain untouched. */
Object.assign(dictionaries.ar, {
 "JOGAJOG-এ স্বাগতম":"مرحبًا بك في JOGAJOG",
 "আপনার অ্যাকাউন্টে প্রবেশ করুন অথবা নতুন অ্যাকাউন্ট খুলুন।":"سجّل الدخول إلى حسابك أو أنشئ حسابًا جديدًا.",
 "আপনার অ্যাকাউন্টে প্রবেশ করুন।":"سجّل الدخول إلى حسابك.",
 "নতুন JOGAJOG অ্যাকাউন্ট তৈরি করুন।":"أنشئ حسابًا جديدًا في JOGAJOG.",
 "আপনার নাম":"اسمك",
 "ইমেইল":"البريد الإلكتروني",
 "পাসওয়ার্ড":"كلمة المرور",
 "অ্যাকাউন্ট খুলুন":"إنشاء حساب",
 "নতুন অ্যাকাউন্ট":"حساب جديد",
 "আগে থেকেই অ্যাকাউন্ট আছে?":"لديك حساب بالفعل؟",
 "অপেক্ষা করুন…":"يرجى الانتظار…",
 "অ্যাকাউন্ট তৈরি হয়েছে এবং লগইন সম্পন্ন!":"تم إنشاء الحساب وتسجيل الدخول بنجاح!",
 "লগইন সফল হয়েছে!":"تم تسجيل الدخول بنجاح!",
 "স্বাগতম · পরিচিত হোন নতুন মানুষের সঙ্গে":"مرحبًا · تعرّف على أشخاص جدد",
 "স্বাগতম JOGAJOG যোগাযোগে! এখানে বন্ধুদের সঙ্গে যুক্ত থাকুন, আপনার মুহূর্ত শেয়ার করুন এবং নতুন কমিউনিটি খুঁজে নিন। 🇧🇩":"مرحبًا بك في JOGAJOG! تواصل مع الأصدقاء وشارك لحظاتك واكتشف مجتمعات جديدة. 🇧🇩",
 "যোগাযোগ · একসাথে এগিয়ে চলি":"تواصل · لنتقدم معًا",
 "সবার সাথে, সব সময়":"مع الجميع، في كل وقت",
 "এগিয়ে যান":"متابعة",
 "Connecting...":"جارٍ الاتصال...",
 "৩টি মন্তব্য":"٣ تعليقات",
 "♡ লাইক":"♡ إعجاب",
 "▢ মন্তব্য":"▢ تعليق",
 "↗ শেয়ার":"↗ مشاركة",
 "জনপ্রিয় বিষয় ও হ্যাশট্যাগ এখানে দেখা যাবে।":"ستظهر الموضوعات الشائعة والوسوم هنا.",
 "বিজ্ঞাপন ও পেজ ব্যবস্থাপনা পরবর্তী ধাপে যুক্ত হবে।":"ستُضاف الإعلانات وإدارة الصفحات في مرحلة لاحقة.",
 "গোপনীয়তা · শর্তাবলি · সহায়তা":"الخصوصية · الشروط · المساعدة",
 "অনুসরণ":"متابعة",
 "Follow খুঁজুন":"اكتشف أشخاصًا لمتابعتهم",
 "0 Followers":"0 متابع",
 "0 Following":"0 يتابعهم",
 "About · আমার সম্পর্কে":"حول · نبذة عني",
 "ছবি":"الصور",
 "পোস্টে কিছু লিখুন অথবা ছবি/ভিডিও যোগ করুন":"اكتب شيئًا أو أضف صورة/فيديو",
 "এই ডিভাইসে সংরক্ষিত":"محفوظ على هذا الجهاز",
 "এখনো কোনো পোস্ট নেই। আপনার প্রথম পোস্ট তৈরি করুন।":"لا توجد منشورات بعد. أنشئ أول منشور لك.",
 "পোস্টটি এই ডিভাইসে সংরক্ষিত হয়েছে। অনলাইনে প্রকাশ করতে অ্যাকাউন্ট ও সার্ভার সংযোগ লাগবে।":"تم حفظ المنشور على هذا الجهاز. يلزم حساب واتصال بالخادم لنشره عبر الإنترنت.",
 "পোস্ট মুছে ফেলা হয়েছে":"تم حذف المنشور",
 "পোস্টের লেখা কপি হয়েছে":"تم نسخ نص المنشور",
 "এই পোস্টটি মুছে ফেলবেন?":"هل تريد حذف هذا المنشور؟",
 "আপনি:":"أنت:",
 "ইনবক্স লোড হচ্ছে…":"جارٍ تحميل صندوق الوارد…",
 "নাম":"الاسم",
 "ইনকামিং কল":"مكالمة واردة",
 "আপনাকে কল করা হচ্ছে":"هناك مكالمة واردة إليك",
 "ভিডিও কল":"مكالمة فيديو",
 "অডিও কল":"مكالمة صوتية",
 "সংযুক্ত":"متصل",
 "কল করা হচ্ছে…":"جارٍ إجراء المكالمة…",
 "গ্রুপ কল":"مكالمة جماعية",
 "গ্রুপ কলে সংযুক্ত":"متصل بالمكالمة الجماعية",
 "মেসেজ পাঠানো যায়নি: ":"تعذّر إرسال الرسالة: ",
 "ফাইল পাঠানো যায়নি: ":"تعذّر إرسال الملف: ",
 "খোঁজা যায়নি: ":"تعذّر البحث: ",
 "নতুন চ্যাট":"محادثة جديدة",
 "ব্যবহারকারী":"مستخدم",
 "নতুন চ্যাট বাটনে চাপ দিয়ে নাম খুঁজুন।":"اضغط على زر محادثة جديدة وابحث عن اسم.",
 "এখনো কিছু নেই।":"لا يوجد شيء حتى الآن.",
 "মেসেজ মুছে ফেলা হয়েছে":"تم حذف الرسالة",
 "ফাইল":"ملف",
 "কমেন্ট":"تعليق",
 "লাইক":"إعجاب",
 "রিপ্লে":"رد",
 "উত্তর দিন":"رد",
 "ফলো করুন":"متابعة",
 "ফলো করা হচ্ছে":"تتابعه",
 "আনফলো":"إلغاء المتابعة",
 "ফলোয়ার":"المتابعون",
 "ফলোয়িং":"يتابعهم",
 "কে আপনাকে বন্ধু অনুরোধ পাঠাতে পারবে":"من يمكنه إرسال طلب متابعة إليك",
 "কে আপনাকে মেসেজ করতে পারবে":"من يمكنه مراسلتك",
 "বন্ধুর বন্ধুরা":"أصدقاء الأصدقاء",
 "কেউ নয়":"لا أحد",
 "মেসেজে Seen/পড়ার রসিদ চালু রাখুন":"تفعيل إشعارات قراءة الرسائل",
 "ইমেইল দিয়ে আমাকে খুঁজে পাওয়া যাবে":"السماح بالعثور عليّ عبر البريد الإلكتروني",
 "পাসওয়ার্ড পরিবর্তন":"تغيير كلمة المرور",
 "ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠান":"إرسال رابط إعادة تعيين كلمة المرور إلى البريد",
 "শক্তিশালী, অন্য কোথাও ব্যবহার করেন না—এমন পাসওয়ার্ড ব্যবহার করুন।":"استخدم كلمة مرور قوية لا تستخدمها في مواقع أخرى.",
 "সাদা":"أبيض","লাল":"أحمر","কমলা":"برتقالي","হলুদ":"أصفر","সবুজ":"أخضر","নীল":"أزرق","বেগুনি":"بنفسجي","গোলাপি":"وردي","নীল বেগুনি":"أزرق وبنفسجي","সবুজ কমলা":"أخضر وبرتقالي"
});
Object.assign(dictionaries.fr, {
 "JOGAJOG-এ স্বাগতম":"Bienvenue sur JOGAJOG",
 "আপনার অ্যাকাউন্টে প্রবেশ করুন অথবা নতুন অ্যাকাউন্ট খুলুন।":"Connectez-vous à votre compte ou créez-en un nouveau.",
 "আপনার অ্যাকাউন্টে প্রবেশ করুন।":"Connectez-vous à votre compte.",
 "নতুন JOGAJOG অ্যাকাউন্ট তৈরি করুন।":"Créez un nouveau compte JOGAJOG.",
 "আপনার নাম":"Votre nom",
 "ইমেইল":"E-mail",
 "পাসওয়ার্ড":"Mot de passe",
 "অ্যাকাউন্ট খুলুন":"Créer un compte",
 "নতুন অ্যাকাউন্ট":"Nouveau compte",
 "আগে থেকেই অ্যাকাউন্ট আছে?":"Vous avez déjà un compte ?",
 "অপেক্ষা করুন…":"Veuillez patienter…",
 "অ্যাকাউন্ট তৈরি হয়েছে এবং লগইন সম্পন্ন!":"Compte créé et connexion réussie !",
 "লগইন সফল হয়েছে!":"Connexion réussie !",
 "স্বাগতম · পরিচিত হোন নতুন মানুষের সঙ্গে":"Bienvenue · Rencontrez de nouvelles personnes",
 "স্বাগতম JOGAJOG যোগাযোগে! এখানে বন্ধুদের সঙ্গে যুক্ত থাকুন, আপনার মুহূর্ত শেয়ার করুন এবং নতুন কমিউনিটি খুঁজে নিন। 🇧🇩":"Bienvenue sur JOGAJOG ! Restez en contact avec vos amis, partagez vos moments et découvrez de nouvelles communautés. 🇧🇩",
 "যোগাযোগ · একসাথে এগিয়ে চলি":"Connectons-nous · Avançons ensemble",
 "সবার সাথে, সব সময়":"Avec tous, à tout moment",
 "এগিয়ে যান":"Continuer",
 "Connecting...":"Connexion en cours…",
 "৩টি মন্তব্য":"3 commentaires",
 "♡ লাইক":"♡ J’aime",
 "▢ মন্তব্য":"▢ Commenter",
 "↗ শেয়ার":"↗ Partager",
 "জনপ্রিয় বিষয় ও হ্যাশট্যাগ এখানে দেখা যাবে।":"Les sujets populaires et les hashtags apparaîtront ici.",
 "বিজ্ঞাপন ও পেজ ব্যবস্থাপনা পরবর্তী ধাপে যুক্ত হবে।":"Les publicités et la gestion des pages seront ajoutées ultérieurement.",
 "গোপনীয়তা · শর্তাবলি · সহায়তা":"Confidentialité · Conditions · Aide",
 "অনুসরণ":"Suivre",
 "Follow খুঁজুন":"Découvrir des comptes à suivre",
 "0 Followers":"0 abonné",
 "0 Following":"0 abonnement",
 "About · আমার সম্পর্কে":"À propos · À mon sujet",
 "ছবি":"Photos",
 "পোস্টে কিছু লিখুন অথবা ছবি/ভিডিও যোগ করুন":"Écrivez quelque chose ou ajoutez une photo/vidéo",
 "এই ডিভাইসে সংরক্ষিত":"Enregistré sur cet appareil",
 "এখনো কোনো পোস্ট নেই। আপনার প্রথম পোস্ট তৈরি করুন।":"Aucune publication pour le moment. Créez votre première publication.",
 "পোস্টটি এই ডিভাইসে সংরক্ষিত হয়েছে। অনলাইনে প্রকাশ করতে অ্যাকাউন্ট ও সার্ভার সংযোগ লাগবে।":"La publication a été enregistrée sur cet appareil. Un compte et une connexion au serveur sont nécessaires pour la publier en ligne.",
 "পোস্ট মুছে ফেলা হয়েছে":"Publication supprimée",
 "পোস্টের লেখা কপি হয়েছে":"Texte de la publication copié",
 "এই পোস্টটি মুছে ফেলবেন?":"Voulez-vous supprimer cette publication ?",
 "আপনি:":"Vous :",
 "ইনবক্স লোড হচ্ছে…":"Chargement de la boîte de réception…",
 "ইনকামিং কল":"Appel entrant",
 "আপনাকে কল করা হচ্ছে":"Vous recevez un appel",
 "ভিডিও কল":"Appel vidéo",
 "অডিও কল":"Appel audio",
 "সংযুক্ত":"Connecté",
 "কল করা হচ্ছে…":"Appel en cours…",
 "গ্রুপ কল":"Appel de groupe",
 "গ্রুপ কলে সংযুক্ত":"Connecté à l’appel de groupe",
 "মেসেজ পাঠানো যায়নি: ":"Impossible d’envoyer le message : ",
 "ফাইল পাঠানো যায়নি: ":"Impossible d’envoyer le fichier : ",
 "খোঁজা যায়নি: ":"Recherche impossible : ",
 "নতুন চ্যাট":"Nouvelle discussion",
 "ব্যবহারকারী":"Utilisateur",
 "নতুন চ্যাট বাটনে চাপ দিয়ে নাম খুঁজুন।":"Appuyez sur Nouvelle discussion et recherchez un nom.",
 "এখনো কিছু নেই।":"Rien pour le moment.",
 "মেসেজ মুছে ফেলা হয়েছে":"Message supprimé",
 "ফাইল":"Fichier",
 "কমেন্ট":"Commentaire",
 "লাইক":"J’aime",
 "রিপ্লে":"Répondre",
 "উত্তর দিন":"Répondre",
 "ফলো করুন":"Suivre",
 "ফলো করা হচ্ছে":"Abonné",
 "আনফলো":"Ne plus suivre",
 "ফলোয়ার":"Abonnés",
 "ফলোয়িং":"Abonnements",
 "কে আপনাকে বন্ধু অনুরোধ পাঠাতে পারবে":"Qui peut vous envoyer une demande de suivi",
 "কে আপনাকে মেসেজ করতে পারবে":"Qui peut vous envoyer des messages",
 "বন্ধুর বন্ধুরা":"Amis d’amis",
 "কেউ নয়":"Personne",
 "মেসেজে Seen/পড়ার রসিদ চালু রাখুন":"Activer les confirmations de lecture",
 "ইমেইল দিয়ে আমাকে খুঁজে পাওয়া যাবে":"Autoriser la recherche par e-mail",
 "পাসওয়ার্ড পরিবর্তন":"Modifier le mot de passe",
 "ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠান":"Envoyer un lien de réinitialisation par e-mail",
 "শক্তিশালী, অন্য কোথাও ব্যবহার করেন না—এমন পাসওয়ার্ড ব্যবহার করুন।":"Utilisez un mot de passe robuste et unique.",
 "সাদা":"Blanc","লাল":"Rouge","কমলা":"Orange","হলুদ":"Jaune","সবুজ":"Vert","নীল":"Bleu","বেগুনি":"Violet","গোলাপি":"Rose","নীল বেগুনি":"Bleu et violet","সবুজ কমলা":"Vert et orange"
});


Object.assign(dictionaries.ar, {
 "▧ ছবি":"▧ صور","▶ ভিডিও পোস্ট":"▶ منشور فيديو","◉ লাইভ":"◉ مباشر","☺ অনুভূতি":"☺ الحالة","☷ ফিল্টার":"☷ تصفية",
 "▧ ছবি/ভিডিও যোগ করুন":"▧ إضافة صورة/فيديو","🌐 পাবলিক":"🌐 عام",
 "JOGAJOG যোগাযোগ · সামাজিক যোগাযোগের নতুন ঠিকানা":"JOGAJOG التواصل · مكان جديد للتواصل الاجتماعي",
 "ইনবক্স লোড হচ্ছে…":"جارٍ تحميل صندوق الوارد…","ইনকামিং কল":"مكالمة واردة","আপনাকে কল করা হচ্ছে":"هناك مكالمة واردة إليك",
 "কে আপনাকে বন্ধু অনুরোধ পাঠাতে পারবে":"من يمكنه إرسال طلب متابعة إليك","কে আপনাকে মেসেজ করতে পারবে":"من يمكنه مراسلتك",
 "বন্ধুর বন্ধুরা":"أصدقاء الأصدقاء","কেউ নয়":"لا أحد","মেসেজে Seen/পড়ার রসিদ চালু রাখুন":"تفعيل إشعارات قراءة الرسائل",
 "ইমেইল দিয়ে আমাকে খুঁজে পাওয়া যাবে":"السماح بالعثور عليّ عبر البريد الإلكتروني",
 "শক্তিশালী, অন্য কোথাও ব্যবহার করেন না—এমন পাসওয়ার্ড ব্যবহার করুন।":"استخدم كلمة مرور قوية وفريدة لا تستخدمها في أي مكان آخر.",
 "পাসওয়ার্ড পরিবর্তন":"تغيير كلمة المرور","ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠান":"إرسال رابط إعادة تعيين كلمة المرور عبر البريد الإلكتروني",
 "অতিরিক্ত যাচাইকরণ চালু করার সুবিধা এখানে দেখানো হচ্ছে। Firebase SMS Multi-Factor Authentication সম্পূর্ণ কনফিগার না হওয়া পর্যন্ত এটি সক্রিয় দেখানো হবে না।":"تظهر هنا معلومات التحقق الإضافي. لن يتم تفعيله حتى يكتمل إعداد المصادقة متعددة العوامل عبر رسائل Firebase.",
 "বর্তমান ডিভাইস থেকে নিরাপদে লগআউট করতে নিচের বাটন ব্যবহার করুন। অন্য ডিভাইসের সেশন বাতিল করতে সার্ভার-সাইড প্রশাসনিক ব্যবস্থা প্রয়োজন।":"استخدم الزر أدناه لتسجيل الخروج بأمان من هذا الجهاز. يتطلب إنهاء جلسات الأجهزة الأخرى إدارة من الخادم.",
 "এই ডিভাইস থেকে লগআউট":"تسجيل الخروج من هذا الجهاز",
 "সংক্ষিপ্ত পরিচিতি":"نبذة مختصرة","পুরো নাম":"الاسم الكامل","জন্মতারিখ":"تاريخ الميلاد","নিজের সম্পর্কে":"نبذة عنك",
 "রিজন / বিভাগ":"المنطقة / المقاطعة","ধর্ম (ঐচ্ছিক)":"الديانة (اختياري)","জেলা":"المنطقة","শহর":"المدينة","এলাকা":"الحي",
 "বাসা / বাড়ির নম্বর":"رقم المنزل","যোগাযোগের ইমেইল":"البريد الإلكتروني للتواصل","পছন্দের গান":"الموسيقى المفضلة",
 "প্রিয় শিল্পী":"الفنان المفضل","পছন্দের ভিডিও":"الفيديوهات المفضلة","পছন্দের ভিডিও গেম":"ألعاب الفيديو المفضلة",
 "পছন্দের খেলাধুলা":"الرياضة المفضلة","শখ":"الهوايات","অন্যান্য পছন্দ ও আগ্রহ":"اهتمامات وتفضيلات أخرى",
 "পড়াশোনা":"التعليم","পেশা":"المهنة","প্রোফাইল ছবি":"صورة الملف الشخصي","About কারা দেখতে পারবে?":"من يمكنه رؤية قسم «حول»؟",
 "Friends (বন্ধুরা)":"الأصدقاء","Followers (ফলোয়াররা)":"المتابعون",
 "আপনি যে তথ্য লিখবেন শুধু সেই তথ্যই দেখানোর জন্য নির্বাচন হবে; ফাঁকা ঘর দেখানো হবে না। বাসার নম্বর, ফোন ও ধর্মের মতো সংবেদনশীল তথ্য শেয়ার করার আগে ভেবে নিন। এই সংস্করণে পছন্দগুলো সংরক্ষিত হবে; বন্ধু/ফলোয়ার যাচাইসহ অন্যের প্রোফাইলে প্রদর্শনের সংযোগ এখনো সম্পূর্ণ নয়।":"سيتم عرض المعلومات التي تختار مشاركتها فقط، ولن تظهر الحقول الفارغة. فكّر جيدًا قبل مشاركة معلومات حساسة مثل رقم المنزل أو الهاتف أو الديانة. تُحفظ اختياراتك في هذا الإصدار، لكن عرضها في ملفات الآخرين والتحقق من المتابعين لم يكتمل بعد.",
 "পরিবর্তন সংরক্ষণ":"حفظ التغييرات"
});
Object.assign(dictionaries.fr, {
 "▧ ছবি":"▧ Photos","▶ ভিডিও পোস্ট":"▶ Publication vidéo","◉ লাইভ":"◉ En direct","☺ অনুভূতি":"☺ Humeur","☷ ফিল্টার":"☷ Filtrer",
 "▧ ছবি/ভিডিও যোগ করুন":"▧ Ajouter une photo/vidéo","🌐 পাবলিক":"🌐 Public",
 "JOGAJOG যোগাযোগ · সামাজিক যোগাযোগের নতুন ঠিকানা":"JOGAJOG যোগাযোগ · Un nouvel espace de rencontre",
 "ইনবক্স লোড হচ্ছে…":"Chargement de la boîte de réception…","ইনকামিং কল":"Appel entrant","আপনাকে কল করা হচ্ছে":"Vous recevez un appel",
 "কে আপনাকে বন্ধু অনুরোধ পাঠাতে পারবে":"Qui peut vous envoyer une demande de suivi","কে আপনাকে মেসেজ করতে পারবে":"Qui peut vous envoyer des messages",
 "বন্ধুর বন্ধুরা":"Amis d’amis","কেউ নয়":"Personne","মেসেজে Seen/পড়ার রসিদ চালু রাখুন":"Activer les confirmations de lecture",
 "ইমেইল দিয়ে আমাকে খুঁজে পাওয়া যাবে":"Autoriser la recherche par e-mail",
 "শক্তিশালী, অন্য কোথাও ব্যবহার করেন না—এমন পাসওয়ার্ড ব্যবহার করুন।":"Utilisez un mot de passe robuste et unique.",
 "পাসওয়ার্ড পরিবর্তন":"Modifier le mot de passe","ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠান":"Envoyer un lien de réinitialisation par e-mail",
 "অতিরিক্ত যাচাইকরণ চালু করার সুবিধা এখানে দেখানো হচ্ছে। Firebase SMS Multi-Factor Authentication সম্পূর্ণ কনফিগার না হওয়া পর্যন্ত এটি সক্রিয় দেখানো হবে না।":"Les informations sur la vérification supplémentaire sont affichées ici. Elle ne sera activée qu’après la configuration complète de l’authentification multifacteur par SMS Firebase.",
 "বর্তমান ডিভাইস থেকে নিরাপদে লগআউট করতে নিচের বাটন ব্যবহার করুন। অন্য ডিভাইসের সেশন বাতিল করতে সার্ভার-সাইড প্রশাসনিক ব্যবস্থা প্রয়োজন।":"Utilisez le bouton ci-dessous pour vous déconnecter de cet appareil en toute sécurité. La fermeture des sessions sur d’autres appareils nécessite une gestion côté serveur.",
 "এই ডিভাইস থেকে লগআউট":"Se déconnecter de cet appareil",
 "সংক্ষিপ্ত পরিচিতি":"Présentation courte","পুরো নাম":"Nom complet","জন্মতারিখ":"Date de naissance","নিজের সম্পর্কে":"À propos de vous",
 "রিজন / বিভাগ":"Région / province","ধর্ম (ঐচ্ছিক)":"Religion (facultatif)","জেলা":"Département","শহর":"Ville","এলাকা":"Quartier",
 "বাসা / বাড়ির নম্বর":"Numéro du domicile","যোগাযোগের ইমেইল":"E-mail de contact","পছন্দের গান":"Musique préférée",
 "প্রিয় শিল্পী":"Artiste préféré","পছন্দের ভিডিও":"Vidéos préférées","পছন্দের ভিডিও গেম":"Jeux vidéo préférés",
 "পছন্দের খেলাধুলা":"Sport préféré","শখ":"Loisirs","অন্যান্য পছন্দ ও আগ্রহ":"Autres préférences et centres d’intérêt",
 "পড়াশোনা":"Études","পেশা":"Profession","প্রোফাইল ছবি":"Photo de profil","About কারা দেখতে পারবে?":"Qui peut voir la rubrique « À propos » ?",
 "Friends (বন্ধুরা)":"Amis","Followers (ফলোয়াররা)":"Abonnés",
 "আপনি যে তথ্য লিখবেন শুধু সেই তথ্যই দেখানোর জন্য নির্বাচন হবে; ফাঁকা ঘর দেখানো হবে না। বাসার নম্বর, ফোন ও ধর্মের মতো সংবেদনশীল তথ্য শেয়ার করার আগে ভেবে নিন। এই সংস্করণে পছন্দগুলো সংরক্ষিত হবে; বন্ধু/ফলোয়ার যাচাইসহ অন্যের প্রোফাইলে প্রদর্শনের সংযোগ এখনো সম্পূর্ণ নয়।":"Seules les informations que vous choisissez seront affichées ; les champs vides resteront masqués. Réfléchissez avant de partager des données sensibles comme votre adresse, votre téléphone ou votre religion. Vos choix sont enregistrés dans cette version, mais leur affichage sur les profils d’autrui et la vérification des abonnés ne sont pas encore terminés.",
 "পরিবর্তন সংরক্ষণ":"Enregistrer les modifications"
});


Object.assign(dictionaries.ar, {
 "JOGAJOG ব্যবহারকারী":"مستخدم JOGAJOG","♥ লাইক":"♥ إعجاب","একটি ভিডিও ফাইল নির্বাচন করুন":"اختر ملف فيديو",
 "ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।":"تمت إضافة الفيديو. يمكنك كتابة تعليق قبل النشر.",
 "আগে লগইন করুন":"سجّل الدخول أولاً","প্রকাশ হচ্ছে…":"جارٍ النشر…","পোস্ট অনলাইনে প্রকাশ হয়েছে।":"تم نشر المنشور عبر الإنترنت.",
 "পোস্ট প্রকাশ হয়নি:":"تعذّر نشر المنشور:","লাইক দিতে লগইন করুন":"سجّل الدخول للإعجاب",
 "কমেন্টে লাইক দেওয়া যায়নি:":"تعذّر الإعجاب بالتعليق:","রিপ্লাই দিতে লগইন করুন":"سجّل الدخول للرد",
 "আপনার রিপ্লাই লিখুন":"اكتب ردك","রিপ্লাই দেওয়া যায়নি:":"تعذّر إرسال الرد:",
 "আপনার পোস্টে লাইক দিয়েছেন":"أعجب بمنشورك","লাইক সরানো হয়েছে":"تمت إزالة الإعجاب","লাইক দেওয়া হয়েছে":"تم تسجيل الإعجاب",
 "লাইক দেওয়া যায়নি:":"تعذّر تسجيل الإعجاب:","মন্তব্য করতে লগইন করুন":"سجّل الدخول للتعليق",
 "আপনাকে Follow করেন":"يتابعك","Unfollow করা হয়েছে":"تم إلغاء المتابعة","Follow করা হয়েছে":"تمت المتابعة",
 "Follow পরিবর্তন হয়নি:":"لم يتغير إعداد المتابعة:","তালিকা লোড হচ্ছে…":"جارٍ تحميل القائمة…",
 "এই তালিকায় এখনো কেউ নেই।":"لا يوجد أحد في هذه القائمة بعد.","আপনি Follow করছেন":"أنت تتابعه",
 "প্রোফাইল দেখুন":"عرض الملف الشخصي","সার্চ করা যায়নি। লগইন ও Firestore Rules পরীক্ষা করুন।":"تعذّر البحث. تحقّق من تسجيل الدخول وقواعد Firestore.",
 "স্টোরি লোড হয়নি:":"تعذّر تحميل القصة:","স্টোরি দিতে আগে লগইন করুন":"سجّل الدخول لنشر قصة",
 "ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে":"يجب أن يكون حجم فيديو القصة أقل من 100 ميغابايت",
 "পোস্ট দেখতে আগে লগইন করুন।":"سجّل الدخول لعرض المنشورات.","সেটিংস দেখতে আগে লগইন করুন।":"سجّل الدخول لعرض الإعدادات.",
 "সেটিংস লোড হচ্ছে…":"جارٍ تحميل الإعدادات…","আপনার সেটিংস লোড হয়েছে।":"تم تحميل إعداداتك.",
 "সেটিংস লোড হয়নি:":"تعذّر تحميل الإعدادات:","আগে লগইন করুন।":"سجّل الدخول أولاً.",
 "গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।":"تم حفظ إعدادات الخصوصية بأمان.",
 "সংরক্ষণ হয়নি:":"تعذّر الحفظ:","আগে ইমেইল দিয়ে লগইন করুন।":"سجّل الدخول باستخدام بريدك الإلكتروني أولاً.",
 "পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।":"تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.",
 "লিংক পাঠানো যায়নি:":"تعذّر إرسال الرابط:","নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।":"يجب ألا تقل كلمة المرور الجديدة عن 8 أحرف.",
 "লগইন করা আছে":"تم تسجيل الدخول","লগইন / নতুন অ্যাকাউন্ট":"تسجيل الدخول / حساب جديد",
 "ইনবক্স ব্যবহার করতে আগে লগইন করুন":"سجّل الدخول لاستخدام صندوق الوارد","JOGAJOG-এ":"على JOGAJOG",
 "কল শুরু হয়নি:":"تعذّر بدء المكالمة:","কল রিসিভ হয়নি:":"تعذّر الرد على المكالمة:",
 "আরও চ্যাট সেটিংস পরবর্তী ধাপে যুক্ত হবে":"ستُضاف إعدادات دردشة أخرى لاحقًا",
 "নোটিফিকেশন দেখতে আগে লগইন করুন।":"سجّل الدخول لعرض الإشعارات.",
 "নোটিফিকেশন লোড হয়নি:":"تعذّر تحميل الإشعارات:","সংযোগ সমস্যা":"مشكلة في الاتصال",
 "স্টোরি তৈরি":"إنشاء قصة","আপনি Follow করছেন":"أنت تتابع"
});
Object.assign(dictionaries.fr, {
 "JOGAJOG ব্যবহারকারী":"Utilisateur JOGAJOG","♥ লাইক":"♥ J’aime","একটি ভিডিও ফাইল নির্বাচন করুন":"Sélectionnez un fichier vidéo",
 "ভিডিও যোগ হয়েছে। চাইলে ক্যাপশন লিখে পোস্ট করুন।":"Vidéo ajoutée. Vous pouvez ajouter une légende avant de publier.",
 "আগে লগইন করুন":"Connectez-vous d’abord","প্রকাশ হচ্ছে…":"Publication en cours…","পোস্ট অনলাইনে প্রকাশ হয়েছে।":"Publication mise en ligne.",
 "পোস্ট প্রকাশ হয়নি:":"Échec de la publication :","লাইক দিতে লগইন করুন":"Connectez-vous pour aimer",
 "কমেন্টে লাইক দেওয়া যায়নি:":"Impossible d’aimer le commentaire :","রিপ্লাই দিতে লগইন করুন":"Connectez-vous pour répondre",
 "আপনার রিপ্লাই লিখুন":"Écrivez votre réponse","রিপ্লাই দেওয়া যায়নি:":"Impossible d’envoyer la réponse :",
 "আপনার পোস্টে লাইক দিয়েছেন":"a aimé votre publication","লাইক সরানো হয়েছে":"J’aime retiré","লাইক দেওয়া হয়েছে":"J’aime ajouté",
 "লাইক দেওয়া যায়নি:":"Impossible d’ajouter J’aime :","মন্তব্য করতে লগইন করুন":"Connectez-vous pour commenter",
 "আপনাকে Follow করেন":"Vous suit","Unfollow করা হয়েছে":"Désabonnement effectué","Follow করা হয়েছে":"Abonnement effectué",
 "Follow পরিবর্তন হয়নি:":"Le suivi n’a pas été modifié :","তালিকা লোড হচ্ছে…":"Chargement de la liste…",
 "এই তালিকায় এখনো কেউ নেই।":"Personne dans cette liste pour le moment.","আপনি Follow করছেন":"Vous suivez",
 "প্রোফাইল দেখুন":"Voir le profil","সার্চ করা যায়নি। লগইন ও Firestore Rules পরীক্ষা করুন।":"Recherche impossible. Vérifiez la connexion et les règles Firestore.",
 "স্টোরি লোড হয়নি:":"Impossible de charger la story :","স্টোরি দিতে আগে লগইন করুন":"Connectez-vous pour publier une story",
 "ভিডিও স্টোরি ১০০ MB-এর কম হতে হবে":"La vidéo de la story doit faire moins de 100 Mo",
 "পোস্ট দেখতে আগে লগইন করুন।":"Connectez-vous pour voir les publications.","সেটিংস দেখতে আগে লগইন করুন।":"Connectez-vous pour voir les paramètres.",
 "সেটিংস লোড হচ্ছে…":"Chargement des paramètres…","আপনার সেটিংস লোড হয়েছে।":"Vos paramètres ont été chargés.",
 "সেটিংস লোড হয়নি:":"Impossible de charger les paramètres :","আগে লগইন করুন।":"Connectez-vous d’abord.",
 "গোপনীয়তা সেটিংস নিরাপদভাবে সংরক্ষিত হয়েছে।":"Les paramètres de confidentialité ont été enregistrés en toute sécurité.",
 "সংরক্ষণ হয়নি:":"Échec de l’enregistrement :","আগে ইমেইল দিয়ে লগইন করুন।":"Connectez-vous d’abord avec votre adresse e-mail.",
 "পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।":"Le lien de réinitialisation a été envoyé à votre adresse e-mail.",
 "লিংক পাঠানো যায়নি:":"Impossible d’envoyer le lien :","নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।":"Le nouveau mot de passe doit comporter au moins 8 caractères.",
 "লগইন করা আছে":"Connecté","লগইন / নতুন অ্যাকাউন্ট":"Connexion / Nouveau compte",
 "ইনবক্স ব্যবহার করতে আগে লগইন করুন":"Connectez-vous pour utiliser la boîte de réception","JOGAJOG-এ":"sur JOGAJOG",
 "কল শুরু হয়নি:":"Impossible de démarrer l’appel :","কল রিসিভ হয়নি:":"Impossible de répondre à l’appel :",
 "আরও চ্যাট সেটিংস পরবর্তী ধাপে যুক্ত হবে":"D’autres paramètres de discussion seront ajoutés ultérieurement",
 "নোটিফিকেশন দেখতে আগে লগইন করুন।":"Connectez-vous pour consulter les notifications.",
 "নোটিফিকেশন লোড হয়নি:":"Impossible de charger les notifications :","সংযোগ সমস্যা":"Problème de connexion",
 "স্টোরি তৈরি":"Créer une story","আপনি Follow করছেন":"Vous suivez"
});

Object.assign(dictionaries.es, {
  "হোম": "Inicio",
  "বন্ধু খুঁজুন": "Amigos",
  "ভিডিও": "Vídeos",
  "গ্রুপ": "Grupos",
  "পেজ": "Páginas",
  "মার্কেটপ্লেস": "Mercado",
  "ইভেন্ট": "Eventos",
  "লাইভ": "En directo",
  "সেটিংস": "Configuración",
  "স্টোরি": "Historias",
  "সব দেখুন": "Ver todo",
  "স্টোরি তৈরি": "Crear historia",
  "প্রোফাইল": "Perfil",
  "প্রোফাইল সম্পাদনা": "Editar perfil",
  "পোস্ট": "Publicaciones",
  "সম্পর্কে": "Acerca de",
  "ইনবক্স": "Bandeja de entrada",
  "চ্যাট": "Chats",
  "কল": "Llamadas",
  "লগইন": "Iniciar sesión",
  "অ্যাকাউন্ট": "Cuenta",
  "ভাষা নির্বাচন": "Elegir idioma",
  "নতুন পোস্ট তৈরি করুন": "Crear publicación",
  "পোস্ট করুন": "Publicar",
  "মন্তব্য": "Comentar",
  "লাইক": "Me gusta",
  "শেয়ার": "Compartir",
  "নোটিফিকেশন": "Notificaciones",
  "খুঁজুন": "Buscar",
  "দেশ": "País",
  "নাম": "Nombre"
});

Object.assign(dictionaries.pt, {
  "হোম": "Início",
  "বন্ধু খুঁজুন": "Amigos",
  "ভিডিও": "Vídeos",
  "গ্রুপ": "Grupos",
  "পেজ": "Páginas",
  "মার্কেটপ্লেস": "Marketplace",
  "ইভেন্ট": "Eventos",
  "লাইভ": "Ao vivo",
  "সেটিংস": "Configurações",
  "স্টোরি": "Stories",
  "সব দেখুন": "Ver tudo",
  "স্টোরি তৈরি": "Criar story",
  "প্রোফাইল": "Perfil",
  "প্রোফাইল সম্পাদনা": "Editar perfil",
  "পোস্ট": "Publicações",
  "সম্পর্কে": "Sobre",
  "ইনবক্স": "Caixa de entrada",
  "চ্যাট": "Conversas",
  "কল": "Chamadas",
  "লগইন": "Entrar",
  "অ্যাকাউন্ট": "Conta",
  "ভাষা নির্বাচন": "Escolher idioma",
  "নতুন পোস্ট তৈরি করুন": "Criar publicação",
  "পোস্ট করুন": "Publicar",
  "মন্তব্য": "Comentar",
  "লাইক": "Curtir",
  "শেয়ার": "Compartilhar",
  "নোটিফিকেশন": "Notificações",
  "খুঁজুন": "Pesquisar",
  "দেশ": "País",
  "নাম": "Nome"
});

Object.assign(dictionaries.de, {
  "হোম": "Startseite",
  "বন্ধু খুঁজুন": "Freunde",
  "ভিডিও": "Videos",
  "গ্রুপ": "Gruppen",
  "পেজ": "Seiten",
  "মার্কেটপ্লেস": "Marktplatz",
  "ইভেন্ট": "Veranstaltungen",
  "লাইভ": "Live",
  "সেটিংস": "Einstellungen",
  "স্টোরি": "Stories",
  "সব দেখুন": "Alle ansehen",
  "স্টোরি তৈরি": "Story erstellen",
  "প্রোফাইল": "Profil",
  "প্রোফাইল সম্পাদনা": "Profil bearbeiten",
  "পোস্ট": "Beiträge",
  "সম্পর্কে": "Über",
  "ইনবক্স": "Posteingang",
  "চ্যাট": "Chats",
  "কল": "Anrufe",
  "লগইন": "Anmelden",
  "অ্যাকাউন্ট": "Konto",
  "ভাষা নির্বাচন": "Sprache auswählen",
  "নতুন পোস্ট তৈরি করুন": "Beitrag erstellen",
  "পোস্ট করুন": "Veröffentlichen",
  "মন্তব্য": "Kommentieren",
  "লাইক": "Gefällt mir",
  "শেয়ার": "Teilen",
  "নোটিফিকেশন": "Benachrichtigungen",
  "খুঁজুন": "Suchen",
  "দেশ": "Land",
  "নাম": "Name"
});

Object.assign(dictionaries.ru, {
  "হোম": "Главная",
  "বন্ধু খুঁজুন": "Друзья",
  "ভিডিও": "Видео",
  "গ্রুপ": "Группы",
  "পেজ": "Страницы",
  "মার্কেটপ্লেস": "Маркетплейс",
  "ইভেন্ট": "События",
  "লাইভ": "Эфир",
  "সেটিংস": "Настройки",
  "স্টোরি": "Истории",
  "সব দেখুন": "Смотреть все",
  "স্টোরি তৈরি": "Создать историю",
  "প্রোফাইল": "Профиль",
  "প্রোফাইল সম্পাদনা": "Редактировать профиль",
  "পোস্ট": "Публикации",
  "সম্পর্কে": "О себе",
  "ইনবক্স": "Входящие",
  "চ্যাট": "Чаты",
  "কল": "Звонки",
  "লগইন": "Войти",
  "অ্যাকাউন্ট": "Аккаунт",
  "ভাষা নির্বাচন": "Выбрать язык",
  "নতুন পোস্ট তৈরি করুন": "Создать публикацию",
  "পোস্ট করুন": "Опубликовать",
  "মন্তব্য": "Комментировать",
  "লাইক": "Нравится",
  "শেয়ার": "Поделиться",
  "নোটিফিকেশন": "Уведомления",
  "খুঁজুন": "Поиск",
  "দেশ": "Страна",
  "নাম": "Имя"
});

Object.assign(dictionaries.ja, {
  "হোম": "ホーム",
  "বন্ধু খুঁজুন": "友達",
  "ভিডিও": "動画",
  "গ্রুপ": "グループ",
  "পেজ": "ページ",
  "মার্কেটপ্লেস": "マーケットプレイス",
  "ইভেন্ট": "イベント",
  "লাইভ": "ライブ",
  "সেটিংস": "設定",
  "স্টোরি": "ストーリー",
  "সব দেখুন": "すべて見る",
  "স্টোরি তৈরি": "ストーリーを作成",
  "প্রোফাইল": "プロフィール",
  "প্রোফাইল সম্পাদনা": "プロフィールを編集",
  "পোস্ট": "投稿",
  "সম্পর্কে": "概要",
  "ইনবক্স": "受信トレイ",
  "চ্যাট": "チャット",
  "কল": "通話",
  "লগইন": "ログイン",
  "অ্যাকাউন্ট": "アカウント",
  "ভাষা নির্বাচন": "言語を選択",
  "নতুন পোস্ট তৈরি করুন": "投稿を作成",
  "পোস্ট করুন": "投稿する",
  "মন্তব্য": "コメント",
  "লাইক": "いいね",
  "শেয়ার": "シェア",
  "নোটিফিকেশন": "通知",
  "খুঁজুন": "検索",
  "দেশ": "国",
  "নাম": "名前"
});

Object.assign(dictionaries.ko, {
  "হোম": "홈",
  "বন্ধু খুঁজুন": "친구",
  "ভিডিও": "동영상",
  "গ্রুপ": "그룹",
  "পেজ": "페이지",
  "মার্কেটপ্লেস": "마켓플레이스",
  "ইভেন্ট": "이벤트",
  "লাইভ": "라이브",
  "সেটিংস": "설정",
  "স্টোরি": "스토리",
  "সব দেখুন": "모두 보기",
  "স্টোরি তৈরি": "스토리 만들기",
  "প্রোফাইল": "프로필",
  "প্রোফাইল সম্পাদনা": "프로필 수정",
  "পোস্ট": "게시물",
  "সম্পর্কে": "소개",
  "ইনবক্স": "받은편지함",
  "চ্যাট": "채팅",
  "কল": "통화",
  "লগইন": "로그인",
  "অ্যাকাউন্ট": "계정",
  "ভাষা নির্বাচন": "언어 선택",
  "নতুন পোস্ট তৈরি করুন": "게시물 만들기",
  "পোস্ট করুন": "게시",
  "মন্তব্য": "댓글",
  "লাইক": "좋아요",
  "শেয়ার": "공유",
  "নোটিফিকেশন": "알림",
  "খুঁজুন": "검색",
  "দেশ": "국가",
  "নাম": "이름"
});

Object.assign(dictionaries.it, {
  "হোম": "Home",
  "বন্ধু খুঁজুন": "Amici",
  "ভিডিও": "Video",
  "গ্রুপ": "Gruppi",
  "পেজ": "Pagine",
  "মার্কেটপ্লেস": "Marketplace",
  "ইভেন্ট": "Eventi",
  "লাইভ": "Live",
  "সেটিংস": "Impostazioni",
  "স্টোরি": "Storie",
  "সব দেখুন": "Vedi tutto",
  "স্টোরি তৈরি": "Crea storia",
  "প্রোফাইল": "Profilo",
  "প্রোফাইল সম্পাদনা": "Modifica profilo",
  "পোস্ট": "Post",
  "সম্পর্কে": "Informazioni",
  "ইনবক্স": "Posta in arrivo",
  "চ্যাট": "Chat",
  "কল": "Chiamate",
  "লগইন": "Accedi",
  "অ্যাকাউন্ট": "Account",
  "ভাষা নির্বাচন": "Scegli lingua",
  "নতুন পোস্ট তৈরি করুন": "Crea un post",
  "পোস্ট করুন": "Pubblica",
  "মন্তব্য": "Commenta",
  "লাইক": "Mi piace",
  "শেয়ার": "Condividi",
  "নোটিফিকেশন": "Notifiche",
  "খুঁজুন": "Cerca",
  "দেশ": "Paese",
  "নাম": "Nome"
});

Object.assign(dictionaries.tr, {
  "হোম": "Ana Sayfa",
  "বন্ধু খুঁজুন": "Arkadaşlar",
  "ভিডিও": "Videolar",
  "গ্রুপ": "Gruplar",
  "পেজ": "Sayfalar",
  "মার্কেটপ্লেস": "Pazar Yeri",
  "ইভেন্ট": "Etkinlikler",
  "লাইভ": "Canlı",
  "সেটিংস": "Ayarlar",
  "স্টোরি": "Hikâyeler",
  "সব দেখুন": "Tümünü gör",
  "স্টোরি তৈরি": "Hikâye oluştur",
  "প্রোফাইল": "Profil",
  "প্রোফাইল সম্পাদনা": "Profili düzenle",
  "পোস্ট": "Gönderiler",
  "সম্পর্কে": "Hakkında",
  "ইনবক্স": "Gelen kutusu",
  "চ্যাট": "Sohbetler",
  "কল": "Aramalar",
  "লগইন": "Giriş yap",
  "অ্যাকাউন্ট": "Hesap",
  "ভাষা নির্বাচন": "Dil seçin",
  "নতুন পোস্ট তৈরি করুন": "Gönderi oluştur",
  "পোস্ট করুন": "Paylaş",
  "মন্তব্য": "Yorum yap",
  "লাইক": "Beğen",
  "শেয়ার": "Paylaş",
  "নোটিফিকেশন": "Bildirimler",
  "খুঁজুন": "Ara",
  "দেশ": "Ülke",
  "নাম": "Ad"
});

Object.assign(dictionaries.id, {
  "হোম": "Beranda",
  "বন্ধু খুঁজুন": "Teman",
  "ভিডিও": "Video",
  "গ্রুপ": "Grup",
  "পেজ": "Halaman",
  "মার্কেটপ্লেস": "Marketplace",
  "ইভেন্ট": "Acara",
  "লাইভ": "Siaran langsung",
  "সেটিংস": "Pengaturan",
  "স্টোরি": "Cerita",
  "সব দেখুন": "Lihat semua",
  "স্টোরি তৈরি": "Buat cerita",
  "প্রোফাইল": "Profil",
  "প্রোফাইল সম্পাদনা": "Edit profil",
  "পোস্ট": "Postingan",
  "সম্পর্কে": "Tentang",
  "ইনবক্স": "Kotak masuk",
  "চ্যাট": "Obrolan",
  "কল": "Panggilan",
  "লগইন": "Masuk",
  "অ্যাকাউন্ট": "Akun",
  "ভাষা নির্বাচন": "Pilih bahasa",
  "নতুন পোস্ট তৈরি করুন": "Buat postingan",
  "পোস্ট করুন": "Terbitkan",
  "মন্তব্য": "Komentar",
  "লাইক": "Suka",
  "শেয়ার": "Bagikan",
  "নোটিফিকেশন": "Notifikasi",
  "খুঁজুন": "Cari",
  "দেশ": "Negara",
  "নাম": "Nama"
});

Object.assign(dictionaries.sw, {
  "হোম": "Nyumbani",
  "বন্ধু খুঁজুন": "Marafiki",
  "ভিডিও": "Video",
  "গ্রুপ": "Vikundi",
  "পেজ": "Kurasa",
  "মার্কেটপ্লেস": "Soko",
  "ইভেন্ট": "Matukio",
  "লাইভ": "Moja kwa moja",
  "সেটিংস": "Mipangilio",
  "স্টোরি": "Hadithi",
  "সব দেখুন": "Tazama zote",
  "স্টোরি তৈরি": "Unda hadithi",
  "প্রোফাইল": "Wasifu",
  "প্রোফাইল সম্পাদনা": "Hariri wasifu",
  "পোস্ট": "Machapisho",
  "সম্পর্কে": "Kuhusu",
  "ইনবক্স": "Kikasha",
  "চ্যাট": "Mazungumzo",
  "কল": "Simu",
  "লগইন": "Ingia",
  "অ্যাকাউন্ট": "Akaunti",
  "ভাষা নির্বাচন": "Chagua lugha",
  "নতুন পোস্ট তৈরি করুন": "Unda chapisho",
  "পোস্ট করুন": "Chapisha",
  "মন্তব্য": "Toa maoni",
  "লাইক": "Pendwa",
  "শেয়ার": "Shiriki",
  "নোটিফিকেশন": "Arifa",
  "খুঁজুন": "Tafuta",
  "দেশ": "Nchi",
  "নাম": "Jina"
});

Object.assign(dictionaries.nl, {
  "হোম": "Startpagina",
  "বন্ধু খুঁজুন": "Vrienden",
  "ভিডিও": "Video's",
  "গ্রুপ": "Groepen",
  "পেজ": "Pagina's",
  "মার্কেটপ্লেস": "Marktplaats",
  "ইভেন্ট": "Evenementen",
  "লাইভ": "Live",
  "সেটিংস": "Instellingen",
  "স্টোরি": "Verhalen",
  "সব দেখুন": "Alles bekijken",
  "স্টোরি তৈরি": "Verhaal maken",
  "প্রোফাইল": "Profiel",
  "প্রোফাইল সম্পাদনা": "Profiel bewerken",
  "পোস্ট": "Berichten",
  "সম্পর্কে": "Over",
  "ইনবক্স": "Inbox",
  "চ্যাট": "Chats",
  "কল": "Oproepen",
  "লগইন": "Inloggen",
  "অ্যাকাউন্ট": "Account",
  "ভাষা নির্বাচন": "Taal kiezen",
  "নতুন পোস্ট তৈরি করুন": "Bericht maken",
  "পোস্ট করুন": "Plaatsen",
  "মন্তব্য": "Reageren",
  "লাইক": "Vind ik leuk",
  "শেয়ার": "Delen",
  "নোটিফিকেশন": "Meldingen",
  "খুঁজুন": "Zoeken",
  "দেশ": "Land",
  "নাম": "Naam"
});

Object.assign(dictionaries.fa, {
  "হোম": "خانه",
  "বন্ধু খুঁজুন": "دوستان",
  "ভিডিও": "ویدئوها",
  "গ্রুপ": "گروه‌ها",
  "পেজ": "صفحه‌ها",
  "মার্কেটপ্লেস": "بازار",
  "ইভেন্ট": "رویدادها",
  "লাইভ": "پخش زنده",
  "সেটিংস": "تنظیمات",
  "স্টোরি": "داستان‌ها",
  "সব দেখুন": "مشاهده همه",
  "স্টোরি তৈরি": "ایجاد داستان",
  "প্রোফাইল": "نمایه",
  "প্রোফাইল সম্পাদনা": "ویرایش نمایه",
  "পোস্ট": "نوشته‌ها",
  "সম্পর্কে": "درباره",
  "ইনবক্স": "صندوق ورودی",
  "চ্যাট": "گفتگوها",
  "কল": "تماس‌ها",
  "লগইন": "ورود",
  "অ্যাকাউন্ট": "حساب",
  "ভাষা নির্বাচন": "انتخاب زبان",
  "নতুন পোস্ট তৈরি করুন": "ایجاد پست",
  "পোস্ট করুন": "انتشار",
  "মন্তব্য": "نظر",
  "লাইক": "پسندیدن",
  "শেয়ার": "اشتراک‌گذاری",
  "নোটিফিকেশন": "اعلان‌ها",
  "খুঁজুন": "جستجو",
  "দেশ": "کشور",
  "নাম": "نام"
});


// 19-language translations for post actions, comments, sharing and reactions.
const socialActionLabels = {
  "en": {"লাইক":"Like","লাভ":"Love","কেয়ার":"Care","হাহা":"Haha","অবাক":"Wow","কান্না":"Sad","রাগ":"Angry","♡ লাইক":"♡ Like","▢ মন্তব্য":"▢ Comment","↗ শেয়ার":"↗ Share","রিঅ্যাকশন":"Reactions","শেয়ার করেছেন":"shared","অনলাইন পোস্ট":"Online post","টি রিঅ্যাকশন":"reactions","টি মন্তব্য":"comments","একটি মন্তব্য লিখুন…":"Write a comment…","পাঠান":"Send","রিপ্লাই":"Reply","প্রোফাইল":"Profile","Like":"Like","Love":"Love","Care":"Care","Haha":"Haha","Wow":"Wow","Sad":"Sad","Angry":"Angry"},
  "ur": {"লাইক":"پسند","লাভ":"محبت","কেয়ার":"خیال","হাহা":"ہاہا","অবাক":"واہ","কান্না":"اداس","রাগ":"غصہ","♡ লাইক":"♡ پسند","▢ মন্তব্য":"▢ تبصرہ","↗ শেয়ার":"↗ شیئر","রিঅ্যাকশন":"ردِعمل","শেয়ার করেছেন":"شیئر کیا","অনলাইন পোস্ট":"آن لائن پوسٹ","টি রিঅ্যাকশন":"ردِعمل","টি মন্তব্য":"تبصرے","একটি মন্তব্য লিখুন…":"اپنا تبصرہ لکھیں…","পাঠান":"بھیجیں","রিপ্লাই":"جواب","প্রোফাইল":"پروفائل","Like":"پسند","Love":"محبت","Care":"خیال","Haha":"ہاہا","Wow":"واہ","Sad":"اداس","Angry":"غصہ"},
  "hi": {"লাইক":"पसंद","লাভ":"प्यार","কেয়ার":"परवाह","হাহা":"हाहा","অবাক":"वाह","কান্না":"उदास","রাগ":"गुस्सा","♡ লাইক":"♡ पसंद","▢ মন্তব্য":"▢ टिप्पणी","↗ শেয়ার":"↗ साझा करें","রিঅ্যাকশন":"रिएक्शन","শেয়ার করেছেন":"साझा किया","অনলাইন পোস্ট":"ऑनलाइन पोस्ट","টি রিঅ্যাকশন":"रिएक्शन","টি মন্তব্য":"टिप्पणियाँ","একটি মন্তব্য লিখুন…":"अपनी टिप्पणी लिखें…","পাঠান":"भेजें","রিপ্লাই":"जवाब दें","প্রোফাইল":"प्रोफ़ाइल","Like":"पसंद","Love":"प्यार","Care":"परवाह","Haha":"हाहा","Wow":"वाह","Sad":"उदास","Angry":"गुस्सा"},
  "zh-CN": {"লাইক":"赞","লাভ":"爱心","কেয়ার":"关怀","হাহা":"哈哈","অবাক":"哇","কান্না":"难过","রাগ":"生气","♡ লাইক":"♡ 赞","▢ মন্তব্য":"▢ 评论","↗ শেয়ার":"↗ 分享","রিঅ্যাকশন":"次互动","শেয়ার করেছেন":"分享了","অনলাইন পোস্ট":"在线帖子","টি রিঅ্যাকশন":"次互动","টি মন্তব্য":"条评论","একটি মন্তব্য লিখুন…":"写下评论…","পাঠান":"发送","রিপ্লাই":"回复","প্রোফাইল":"个人资料","Like":"赞","Love":"爱心","Care":"关怀","Haha":"哈哈","Wow":"哇","Sad":"难过","Angry":"生气"},
  "ar": {"লাইক":"إعجاب","লাভ":"أحببته","কেয়ার":"اهتمام","হাহা":"هاها","অবাক":"رائع","কান্না":"حزين","রাগ":"غاضب","♡ লাইক":"♡ إعجاب","▢ মন্তব্য":"▢ تعليق","↗ শেয়ার":"↗ مشاركة","রিঅ্যাকশন":"تفاعلات","শেয়ার করেছেন":"شارك","অনলাইন পোস্ট":"منشور عبر الإنترنت","টি রিঅ্যাকশন":"تفاعلات","টি মন্তব্য":"تعليقات","একটি মন্তব্য লিখুন…":"اكتب تعليقك…","পাঠান":"إرسال","রিপ্লাই":"رد","প্রোফাইল":"الملف الشخصي","Like":"إعجاب","Love":"أحببته","Care":"اهتمام","Haha":"هاها","Wow":"رائع","Sad":"حزين","Angry":"غاضب"},
  "fr": {"লাইক":"J’aime","লাভ":"J’adore","কেয়ার":"Solidaire","হাহা":"Haha","অবাক":"Waouh","কান্না":"Triste","রাগ":"En colère","♡ লাইক":"♡ J’aime","▢ মন্তব্য":"▢ Commenter","↗ শেয়ার":"↗ Partager","রিঅ্যাকশন":"réactions","শেয়ার করেছেন":"a partagé","অনলাইন পোস্ট":"Publication en ligne","টি রিঅ্যাকশন":"réactions","টি মন্তব্য":"commentaires","একটি মন্তব্য লিখুন…":"Écrire un commentaire…","পাঠান":"Envoyer","রিপ্লাই":"Répondre","প্রোফাইল":"Profil","Like":"J’aime","Love":"J’adore","Care":"Solidaire","Haha":"Haha","Wow":"Waouh","Sad":"Triste","Angry":"En colère"},
  "es": {"লাইক":"Me gusta","লাভ":"Me encanta","কেয়ার":"Me importa","হাহা":"Jaja","অবাক":"Guau","কান্না":"Triste","রাগ":"Enojado","♡ লাইক":"♡ Me gusta","▢ মন্তব্য":"▢ Comentar","↗ শেয়ার":"↗ Compartir","রিঅ্যাকশন":"reacciones","শেয়ার করেছেন":"compartió","অনলাইন পোস্ট":"Publicación en línea","টি রিঅ্যাকশন":"reacciones","টি মন্তব্য":"comentarios","একটি মন্তব্য লিখুন…":"Escribe un comentario…","পাঠান":"Enviar","রিপ্লাই":"Responder","প্রোফাইল":"Perfil","Like":"Me gusta","Love":"Me encanta","Care":"Me importa","Haha":"Jaja","Wow":"Guau","Sad":"Triste","Angry":"Enojado"},
  "pt": {"লাইক":"Curtir","লাভ":"Amei","কেয়ার":"Força","হাহা":"Haha","অবাক":"Uau","কান্না":"Triste","রাগ":"Bravo","♡ লাইক":"♡ Curtir","▢ মন্তব্য":"▢ Comentar","↗ শেয়ার":"↗ Compartilhar","রিঅ্যাকশন":"reações","শেয়ার করেছেন":"compartilhou","অনলাইন পোস্ট":"Publicação online","টি রিঅ্যাকশন":"reações","টি মন্তব্য":"comentários","একটি মন্তব্য লিখুন…":"Escreva um comentário…","পাঠান":"Enviar","রিপ্লাই":"Responder","প্রোফাইল":"Perfil","Like":"Curtir","Love":"Amei","Care":"Força","Haha":"Haha","Wow":"Uau","Sad":"Triste","Angry":"Bravo"},
  "de": {"লাইক":"Gefällt mir","লাভ":"Liebe","কেয়ার":"Fürsorge","হাহা":"Haha","অবাক":"Wow","কান্না":"Traurig","রাগ":"Wütend","♡ লাইক":"♡ Gefällt mir","▢ মন্তব্য":"▢ Kommentieren","↗ শেয়ার":"↗ Teilen","রিঅ্যাকশন":"Reaktionen","শেয়ার করেছেন":"hat geteilt","অনলাইন পোস্ট":"Online-Beitrag","টি রিঅ্যাকশন":"Reaktionen","টি মন্তব্য":"Kommentare","একটি মন্তব্য লিখুন…":"Kommentar schreiben…","পাঠান":"Senden","রিপ্লাই":"Antworten","প্রোফাইল":"Profil","Like":"Gefällt mir","Love":"Liebe","Care":"Fürsorge","Haha":"Haha","Wow":"Wow","Sad":"Traurig","Angry":"Wütend"},
  "ru": {"লাইক":"Нравится","লাভ":"Любовь","কেয়ার":"Забота","হাহা":"Ха-ха","অবাক":"Ого","কান্না":"Грустно","রাগ":"Злость","♡ লাইক":"♡ Нравится","▢ মন্তব্য":"▢ Комментировать","↗ শেয়ার":"↗ Поделиться","রিঅ্যাকশন":"реакции","শেয়ার করেছেন":"поделился","অনলাইন পোস্ট":"Публикация онлайн","টি রিঅ্যাকশন":"реакции","টি মন্তব্য":"комментарии","একটি মন্তব্য লিখুন…":"Напишите комментарий…","পাঠান":"Отправить","রিপ্লাই":"Ответить","প্রোফাইল":"Профиль","Like":"Нравится","Love":"Любовь","Care":"Забота","Haha":"Ха-ха","Wow":"Ого","Sad":"Грустно","Angry":"Злость"},
  "ja": {"লাইক":"いいね","লাভ":"大好き","কেয়ার":"応援","হাহা":"笑","অবাক":"すごい","কান্না":"悲しい","রাগ":"怒り","♡ লাইক":"♡ いいね","▢ মন্তব্য":"▢ コメント","↗ শেয়ার":"↗ シェア","রিঅ্যাকশন":"件のリアクション","শেয়ার করেছেন":"がシェア","অনলাইন পোস্ট":"オンライン投稿","টি রিঅ্যাকশন":"件のリアクション","টি মন্তব্য":"件のコメント","একটি মন্তব্য লিখুন…":"コメントを書く…","পাঠান":"送信","রিপ্লাই":"返信","প্রোফাইল":"プロフィール","Like":"いいね","Love":"大好き","Care":"応援","Haha":"笑","Wow":"すごい","Sad":"悲しい","Angry":"怒り"},
  "ko": {"লাইক":"좋아요","লাভ":"최고예요","কেয়ার":"힘내요","হাহা":"하하","অবাক":"멋져요","কান্না":"슬퍼요","রাগ":"화나요","♡ লাইক":"♡ 좋아요","▢ মন্তব্য":"▢ 댓글","↗ শেয়ার":"↗ 공유","রিঅ্যাকশন":"개 반응","শেয়ার করেছেন":"공유함","অনলাইন পোস্ট":"온라인 게시물","টি রিঅ্যাকশন":"개 반응","টি মন্তব্য":"개 댓글","একটি মন্তব্য লিখুন…":"댓글 작성…","পাঠান":"보내기","রিপ্লাই":"답글","প্রোফাইল":"프로필","Like":"좋아요","Love":"최고예요","Care":"힘내요","Haha":"하하","Wow":"멋져요","Sad":"슬퍼요","Angry":"화나요"},
  "it": {"লাইক":"Mi piace","লাভ":"Love","কেয়ার":"Abbraccio","হাহা":"Ahah","অবাক":"Wow","কান্না":"Triste","রাগ":"Arrabbiato","♡ লাইক":"♡ Mi piace","▢ মন্তব্য":"▢ Commenta","↗ শেয়ার":"↗ Condividi","রিঅ্যাকশন":"reazioni","শেয়ার করেছেন":"ha condiviso","অনলাইন পোস্ট":"Post online","টি রিঅ্যাকশন":"reazioni","টি মন্তব্য":"commenti","একটি মন্তব্য লিখুন…":"Scrivi un commento…","পাঠান":"Invia","রিপ্লাই":"Rispondi","প্রোফাইল":"Profilo","Like":"Mi piace","Love":"Love","Care":"Abbraccio","Haha":"Ahah","Wow":"Wow","Sad":"Triste","Angry":"Arrabbiato"},
  "tr": {"লাইক":"Beğen","লাভ":"Aşk","কেয়ার":"Önemsiyorum","হাহা":"Haha","অবাক":"Vay","কান্না":"Üzgün","রাগ":"Kızgın","♡ লাইক":"♡ Beğen","▢ মন্তব্য":"▢ Yorum yap","↗ শেয়ার":"↗ Paylaş","রিঅ্যাকশন":"tepki","শেয়ার করেছেন":"paylaştı","অনলাইন পোস্ট":"Çevrimiçi gönderi","টি রিঅ্যাকশন":"tepki","টি মন্তব্য":"yorum","একটি মন্তব্য লিখুন…":"Yorum yaz…","পাঠান":"Gönder","রিপ্লাই":"Yanıtla","প্রোফাইল":"Profil","Like":"Beğen","Love":"Aşk","Care":"Önemsiyorum","Haha":"Haha","Wow":"Vay","Sad":"Üzgün","Angry":"Kızgın"},
  "id": {"লাইক":"Suka","লাভ":"Cinta","কেয়ার":"Peduli","হাহা":"Haha","অবাক":"Wow","কান্না":"Sedih","রাগ":"Marah","♡ লাইক":"♡ Suka","▢ মন্তব্য":"▢ Komentar","↗ শেয়ার":"↗ Bagikan","রিঅ্যাকশন":"reaksi","শেয়ার করেছেন":"membagikan","অনলাইন পোস্ট":"Postingan online","টি রিঅ্যাকশন":"reaksi","টি মন্তব্য":"komentar","একটি মন্তব্য লিখুন…":"Tulis komentar…","পাঠান":"Kirim","রিপ্লাই":"Balas","প্রোফাইল":"Profil","Like":"Suka","Love":"Cinta","Care":"Peduli","Haha":"Haha","Wow":"Wow","Sad":"Sedih","Angry":"Marah"},
  "sw": {"লাইক":"Pendwa","লাভ":"Upendo","কেয়ার":"Kujali","হাহা":"Haha","অবাক":"Wow","কান্না":"Huzuni","রাগ":"Hasira","♡ লাইক":"♡ Pendwa","▢ মন্তব্য":"▢ Maoni","↗ শেয়ার":"↗ Shiriki","রিঅ্যাকশন":"miitikio","শেয়ার করেছেন":"ameshiriki","অনলাইন পোস্ট":"Chapisho la mtandaoni","টি রিঅ্যাকশন":"miitikio","টি মন্তব্য":"maoni","একটি মন্তব্য লিখুন…":"Andika maoni…","পাঠান":"Tuma","রিপ্লাই":"Jibu","প্রোফাইল":"Wasifu","Like":"Pendwa","Love":"Upendo","Care":"Kujali","Haha":"Haha","Wow":"Wow","Sad":"Huzuni","Angry":"Hasira"},
  "nl": {"লাইক":"Vind ik leuk","লাভ":"Geweldig","কেয়ার":"Zorgzaam","হাহা":"Haha","অবাক":"Wauw","কান্না":"Verdrietig","রাগ":"Boos","♡ লাইক":"♡ Vind ik leuk","▢ মন্তব্য":"▢ Reageren","↗ শেয়ার":"↗ Delen","রিঅ্যাকশন":"reacties","শেয়ার করেছেন":"heeft gedeeld","অনলাইন পোস্ট":"Online bericht","টি রিঅ্যাকশন":"reacties","টি মন্তব্য":"reacties","একটি মন্তব্য লিখুন…":"Schrijf een reactie…","পাঠান":"Verzenden","রিপ্লাই":"Beantwoorden","প্রোফাইল":"Profiel","Like":"Vind ik leuk","Love":"Geweldig","Care":"Zorgzaam","Haha":"Haha","Wow":"Wauw","Sad":"Verdrietig","Angry":"Boos"},
  "fa": {"লাইক":"پسندیدن","লাভ":"عشق","কেয়ার":"مراقبت","হাহা":"خنده","অবাক":"عالی","কান্না":"غمگین","রাগ":"عصبانی","♡ লাইক":"♡ پسندیدن","▢ মন্তব্য":"▢ نظر","↗ শেয়ার":"↗ اشتراک‌گذاری","রিঅ্যাকশন":"واکنش‌ها","শেয়ার করেছেন":"به اشتراک گذاشت","অনলাইন পোস্ট":"پست آنلاین","টি রিঅ্যাকশন":"واکنش","টি মন্তব্য":"نظرها","একটি মন্তব্য লিখুন…":"نظر خود را بنویسید…","পাঠান":"ارسال","রিপ্লাই":"پاسخ","প্রোফাইল":"نمایه","Like":"پسندیدن","Love":"عشق","Care":"مراقبت","Haha":"خنده","Wow":"عالی","Sad":"غمگین","Angry":"عصبانی"},
  "bn": {"লাইক":"লাইক","লাভ":"লাভ","কেয়ার":"কেয়ার","হাহা":"হাহা","অবাক":"অবাক","কান্না":"কান্না","রাগ":"রাগ","♡ লাইক":"♡ লাইক","▢ মন্তব্য":"▢ মন্তব্য","↗ শেয়ার":"↗ শেয়ার","রিঅ্যাকশন":"রিঅ্যাকশন","শেয়ার করেছেন":"শেয়ার করেছেন","অনলাইন পোস্ট":"অনলাইন পোস্ট","টি রিঅ্যাকশন":"টি রিঅ্যাকশন","টি মন্তব্য":"টি মন্তব্য","একটি মন্তব্য লিখুন…":"একটি মন্তব্য লিখুন…","পাঠান":"পাঠান","রিপ্লাই":"রিপ্লাই","প্রোফাইল":"প্রোফাইল","Like":"Like","Love":"Love","Care":"Care","Haha":"Haha","Wow":"Wow","Sad":"Sad","Angry":"Angry"},
};
for (const [code, labels] of Object.entries(socialActionLabels)) Object.assign(dictionaries[code], labels);
Object.assign(dictionaries.bn, {"Like":"লাইক","Love":"লাভ","Care":"কেয়ার","Haha":"হাহা","Wow":"অবাক","Sad":"কান্না","Angry":"রাগ"});

// Authentication form translations for every supported interface language.
const authLabels = {
  "bn": {"ইমেইল":"ইমেইল","পাসওয়ার্ড":"পাসওয়ার্ড","আপনার ইমেইল ঠিকানা":"আপনার ইমেইল ঠিকানা","আপনার পাসওয়ার্ড":"আপনার পাসওয়ার্ড","পাসওয়ার্ড ভুলে গেছেন?":"পাসওয়ার্ড ভুলে গেছেন?","ভাষা নির্বাচন করুন":"ভাষা নির্বাচন করুন","লগইন":"লগইন","অ্যাকাউন্ট খুলুন":"অ্যাকাউন্ট খুলুন","আগে থেকেই অ্যাকাউন্ট আছে?":"আগে থেকেই অ্যাকাউন্ট আছে?","নতুন অ্যাকাউন্ট":"নতুন অ্যাকাউন্ট"},
  "en": {"ইমেইল":"Email","পাসওয়ার্ড":"Password","আপনার ইমেইল ঠিকানা":"Your email address","আপনার পাসওয়ার্ড":"Your password","পাসওয়ার্ড ভুলে গেছেন?":"Forgot Password?","ভাষা নির্বাচন করুন":"Select Language","লগইন":"Log in","অ্যাকাউন্ট খুলুন":"Create account","আগে থেকেই অ্যাকাউন্ট আছে?":"Already have an account?","নতুন অ্যাকাউন্ট":"Create new account"},
  "ur": {"ইমেইল":"ای میل","পাসওয়ার্ড":"پاس ورڈ","আপনার ইমেইল ঠিকানা":"اپنا ای میل پتہ","আপনার পাসওয়ার্ড":"اپنا پاس ورڈ","পাসওয়ার্ড ভুলে গেছেন?":"پاس ورڈ بھول گئے؟","ভাষা নির্বাচন করুন":"زبان منتخب کریں","লগইন":"لاگ اِن","অ্যাকাউন্ট খুলুন":"اکاؤنٹ بنائیں","আগে থেকেই অ্যাকাউন্ট আছে?":"کیا آپ کا پہلے سے اکاؤنٹ ہے؟","নতুন অ্যাকাউন্ট":"نیا اکاؤنٹ"},
  "hi": {"ইমেইল":"ईमेल","পাসওয়ার্ড":"पासवर्ड","আপনার ইমেইল ঠিকানা":"अपना ईमेल पता","আপনার পাসওয়ার্ড":"अपना पासवर्ड","পাসওয়ার্ড ভুলে গেছেন?":"पासवर्ड भूल गए?","ভাষা নির্বাচন করুন":"भाषा चुनें","লগইন":"लॉग इन","অ্যাকাউন্ট খুলুন":"खाता बनाएँ","আগে থেকেই অ্যাকাউন্ট আছে?":"क्या आपका पहले से खाता है?","নতুন অ্যাকাউন্ট":"नया खाता"},
  "zh-CN": {"ইমেইল":"电子邮箱","পাসওয়ার্ড":"密码","আপনার ইমেইল ঠিকানা":"请输入电子邮箱地址","আপনার পাসওয়ার্ড":"请输入密码","পাসওয়ার্ড ভুলে গেছেন?":"忘记密码？","ভাষা নির্বাচন করুন":"选择语言","লগইন":"登录","অ্যাকাউন্ট খুলুন":"创建账户","আগে থেকেই অ্যাকাউন্ট আছে?":"已有账户？","নতুন অ্যাকাউন্ট":"创建新账户"},
  "ar": {"ইমেইল":"البريد الإلكتروني","পাসওয়ার্ড":"كلمة المرور","আপনার ইমেইল ঠিকানা":"أدخل عنوان بريدك الإلكتروني","আপনার পাসওয়ার্ড":"أدخل كلمة المرور","পাসওয়ার্ড ভুলে গেছেন?":"هل نسيت كلمة المرور؟","ভাষা নির্বাচন করুন":"اختر اللغة","লগইন":"تسجيل الدخول","অ্যাকাউন্ট খুলুন":"إنشاء حساب","আগে থেকেই অ্যাকাউন্ট আছে?":"هل لديك حساب بالفعل؟","নতুন অ্যাকাউন্ট":"حساب جديد"},
  "fr": {"ইমেইল":"E-mail","পাসওয়ার্ড":"Mot de passe","আপনার ইমেইল ঠিকানা":"Votre adresse e-mail","আপনার পাসওয়ার্ড":"Votre mot de passe","পাসওয়ার্ড ভুলে গেছেন?":"Mot de passe oublié ?","ভাষা নির্বাচন করুন":"Choisir la langue","লগইন":"Se connecter","অ্যাকাউন্ট খুলুন":"Créer un compte","আগে থেকেই অ্যাকাউন্ট আছে?":"Vous avez déjà un compte ?","নতুন অ্যাকাউন্ট":"Nouveau compte"},
  "es": {"ইমেইল":"Correo electrónico","পাসওয়ার্ড":"Contraseña","আপনার ইমেইল ঠিকানা":"Tu dirección de correo electrónico","আপনার পাসওয়ার্ড":"Tu contraseña","পাসওয়ার্ড ভুলে গেছেন?":"¿Olvidaste tu contraseña?","ভাষা নির্বাচন করুন":"Seleccionar idioma","লগইন":"Iniciar sesión","অ্যাকাউন্ট খুলুন":"Crear cuenta","আগে থেকেই অ্যাকাউন্ট আছে?":"¿Ya tienes una cuenta?","নতুন অ্যাকাউন্ট":"Crear cuenta nueva"},
  "pt": {"ইমেইল":"E-mail","পাসওয়ার্ড":"Senha","আপনার ইমেইল ঠিকানা":"Seu endereço de e-mail","আপনার পাসওয়ার্ড":"Sua senha","পাসওয়ার্ড ভুলে গেছেন?":"Esqueceu a senha?","ভাষা নির্বাচন করুন":"Selecionar idioma","লগইন":"Entrar","অ্যাকাউন্ট খুলুন":"Criar conta","আগে থেকেই অ্যাকাউন্ট আছে?":"Já tem uma conta?","নতুন অ্যাকাউন্ট":"Nova conta"},
  "de": {"ইমেইল":"E-Mail","পাসওয়ার্ড":"Passwort","আপনার ইমেইল ঠিকানা":"Ihre E-Mail-Adresse","আপনার পাসওয়ার্ড":"Ihr Passwort","পাসওয়ার্ড ভুলে গেছেন?":"Passwort vergessen?","ভাষা নির্বাচন করুন":"Sprache auswählen","লগইন":"Anmelden","অ্যাকাউন্ট খুলুন":"Konto erstellen","আগে থেকেই অ্যাকাউন্ট আছে?":"Hast du bereits ein Konto?","নতুন অ্যাকাউন্ট":"Neues Konto"},
  "ru": {"ইমেইল":"Электронная почта","পাসওয়ার্ড":"Пароль","আপনার ইমেইল ঠিকানা":"Ваш адрес электронной почты","আপনার পাসওয়ার্ড":"Ваш пароль","পাসওয়ার্ড ভুলে গেছেন?":"Забыли пароль?","ভাষা নির্বাচন করুন":"Выберите язык","লগইন":"Войти","অ্যাকাউন্ট খুলুন":"Создать аккаунт","আগে থেকেই অ্যাকাউন্ট আছে?":"Уже есть аккаунт?","নতুন অ্যাকাউন্ট":"Новый аккаунт"},
  "ja": {"ইমেইল":"メールアドレス","পাসওয়ার্ড":"パスワード","আপনার ইমেইল ঠিকানা":"メールアドレスを入力","আপনার পাসওয়ার্ড":"パスワードを入力","পাসওয়ার্ড ভুলে গেছেন?":"パスワードをお忘れですか？","ভাষা নির্বাচন করুন":"言語を選択","লগইন":"ログイン","অ্যাকাউন্ট খুলুন":"アカウントを作成","আগে থেকেই অ্যাকাউন্ট আছে?":"すでにアカウントをお持ちですか？","নতুন অ্যাকাউন্ট":"新規アカウント"},
  "ko": {"ইমেইল":"이메일","পাসওয়ার্ড":"비밀번호","আপনার ইমেইল ঠিকানা":"이메일 주소를 입력하세요","আপনার পাসওয়ার্ড":"비밀번호를 입력하세요","পাসওয়ার্ড ভুলে গেছেন?":"비밀번호를 잊으셨나요?","ভাষা নির্বাচন করুন":"언어 선택","লগইন":"로그인","অ্যাকাউন্ট খুলুন":"계정 만들기","আগে থেকেই অ্যাকাউন্ট আছে?":"이미 계정이 있으신가요?","নতুন অ্যাকাউন্ট":"새 계정"},
  "it": {"ইমেইল":"E-mail","পাসওয়ার্ড":"Password","আপনার ইমেইল ঠিকানা":"Il tuo indirizzo e-mail","আপনার পাসওয়ার্ড":"La tua password","পাসওয়ার্ড ভুলে গেছেন?":"Password dimenticata?","ভাষা নির্বাচন করুন":"Seleziona lingua","লগইন":"Accedi","অ্যাকাউন্ট খুলুন":"Crea account","আগে থেকেই অ্যাকাউন্ট আছে?":"Hai già un account?","নতুন অ্যাকাউন্ট":"Nuovo account"},
  "tr": {"ইমেইল":"E-posta","পাসওয়ার্ড":"Şifre","আপনার ইমেইল ঠিকানা":"E-posta adresiniz","আপনার পাসওয়ার্ড":"Şifreniz","পাসওয়ার্ড ভুলে গেছেন?":"Şifrenizi mi unuttunuz?","ভাষা নির্বাচন করুন":"Dil seçin","লগইন":"Giriş yap","অ্যাকাউন্ট খুলুন":"Hesap oluştur","আগে থেকেই অ্যাকাউন্ট আছে?":"Zaten bir hesabınız var mı?","নতুন অ্যাকাউন্ট":"Yeni hesap"},
  "id": {"ইমেইল":"Email","পাসওয়ার্ড":"Kata sandi","আপনার ইমেইল ঠিকানা":"Alamat email Anda","আপনার পাসওয়ার্ড":"Kata sandi Anda","পাসওয়ার্ড ভুলে গেছেন?":"Lupa kata sandi?","ভাষা নির্বাচন করুন":"Pilih Bahasa","লগইন":"Masuk","অ্যাকাউন্ট খুলুন":"Buat akun","আগে থেকেই অ্যাকাউন্ট আছে?":"Sudah punya akun?","নতুন অ্যাকাউন্ট":"Akun baru"},
  "sw": {"ইমেইল":"Barua pepe","পাসওয়ার্ড":"Nenosiri","আপনার ইমেইল ঠিকানা":"Anwani yako ya barua pepe","আপনার পাসওয়ার্ড":"Nenosiri lako","পাসওয়ার্ড ভুলে গেছেন?":"Umesahau nenosiri?","ভাষা নির্বাচন করুন":"Chagua lugha","লগইন":"Ingia","অ্যাকাউন্ট খুলুন":"Fungua akaunti","আগে থেকেই অ্যাকাউন্ট আছে?":"Tayari una akaunti?","নতুন অ্যাকাউন্ট":"Akaunti mpya"},
  "nl": {"ইমেইল":"E-mailadres","পাসওয়ার্ড":"Wachtwoord","আপনার ইমেইল ঠিকানা":"Uw e-mailadres","আপনার পাসওয়ার্ড":"Uw wachtwoord","পাসওয়ার্ড ভুলে গেছেন?":"Wachtwoord vergeten?","ভাষা নির্বাচন করুন":"Selecteer taal","লগইন":"Inloggen","অ্যাকাউন্ট খুলুন":"Account aanmaken","আগে থেকেই অ্যাকাউন্ট আছে?":"Heb je al een account?","নতুন অ্যাকাউন্ট":"Nieuw account"},
  "fa": {"ইমেইল":"ایمیل","পাসওয়ার্ড":"گذرواژه","আপনার ইমেইল ঠিকানা":"نشانی ایمیل خود را وارد کنید","আপনার পাসওয়ার্ড":"گذرواژه خود را وارد کنید","পাসওয়ার্ড ভুলে গেছেন?":"گذرواژه را فراموش کرده‌اید؟","ভাষা নির্বাচন করুন":"انتخاب زبان","লগইন":"ورود","অ্যাকাউন্ট খুলুন":"ایجاد حساب","আগে থেকেই অ্যাকাউন্ট আছে?":"از قبل حساب دارید؟","নতুন অ্যাকাউন্ট":"حساب جدید"},
};
for (const [code, labels] of Object.entries(authLabels)) Object.assign(dictionaries[code], labels);

const names={bn:"বাংলা",en:"English",ur:"اردو",hi:"हिन्दी","zh-CN":"中文（简体）",ar:"العربية",fr:"Français",es:"Español",pt:"Português",de:"Deutsch",ru:"Русский",ja:"日本語",ko:"한국어",it:"Italiano",tr:"Türkçe",id:"Bahasa Indonesia",sw:"Kiswahili",nl:"Nederlands",fa:"فارسی"};
const supported=Object.keys(dictionaries), originals=new WeakMap(), attrOriginals=new WeakMap();
const attrs=["placeholder","aria-label","title","alt"];
const excluded=".post-text,.post-content,.comment-text,.message-bubble,.inbox-message,.story-caption,[data-user-content],.user-generated,.profile-name,.author-name,.post>p,.comments p,.inbox-bubble,.story:not(.create-story) b,.story-viewer-meta b,.post-author b,.inbox-row-info b,.inbox-row-info small,.inbox-chat-title b,#profileName,#profileAbout";
let language="bn",observer;
function translateNode(node){
 if(node.nodeType===Node.TEXT_NODE){
  const parent=node.parentElement;
  if(parent&&parent.closest(excluded))return;
  if(!originals.has(node))originals.set(node,node.nodeValue);
  const original=originals.get(node),key=original.trim(),dict=dictionaries[language]||{};
  const translated=dict[key]||original;
  if(node.nodeValue!==translated)node.nodeValue=translated;
  return;
 }
 if(node.nodeType!==Node.ELEMENT_NODE&&node.nodeType!==Node.DOCUMENT_NODE)return;
 if(node.nodeType===Node.ELEMENT_NODE){
  if(node.matches("script,style,[contenteditable='true']")||node.closest(excluded))return;
  let saved=attrOriginals.get(node);if(!saved){saved={};attrOriginals.set(node,saved)}
  for(const attr of attrs){if(!node.hasAttribute(attr))continue;if(!(attr in saved))saved[attr]=node.getAttribute(attr);
   const original=saved[attr];node.setAttribute(attr,(dictionaries[language]||{})[original]||original)}
 }
 if(node.nodeType===Node.ELEMENT_NODE&&(node.matches("button,input[type=button],input[type=submit]"))&&node.hasAttribute("value")){
   const saved=attrOriginals.get(node)||{};
   if(!("value" in saved))saved.value=node.getAttribute("value");
   attrOriginals.set(node,saved);
   const original=saved.value;node.setAttribute("value",(dictionaries[language]||{})[original]||original);
  }
  for(const child of node.childNodes)translateNode(child);
}
function setLanguage(next,manual=false){
 language=supported.includes(next)?next:"bn";
 document.documentElement.lang=language;
 document.documentElement.dir=(language==="ur"||language==="ar"||language==="fa")?"rtl":"ltr";
 
 translateNode(document.body);
 document.querySelectorAll("[data-language-select]").forEach(select=>{if(select.value!==language)select.value=language;});
 try{localStorage.setItem("jogajog-language",language);if(manual)localStorage.setItem("jogajog-language-manual","1")}catch{}
 document.dispatchEvent(new CustomEvent("jogajog:language-changed",{detail:{language}}));
}
function t(key){return (dictionaries[language]||{})[key]||key}
window.JOGAJOG_I18N={setLanguage,getLanguage:()=>language,t,supported:[...supported],names};
function detectDeviceLanguage(){
 const locales=[...(navigator.languages||[]),navigator.language||""].map(x=>String(x).toLowerCase());
 for(const locale of locales){
  const exact=supported.find(code=>code.toLowerCase()===locale);
  if(exact)return exact;
  const base=locale.split("-")[0];
  if(base==="zh"&&supported.includes("zh-CN"))return "zh-CN";
  const match=supported.find(code=>code.toLowerCase()===base);
  if(match)return match;
 }
 return "bn";
}
function init(){
 const select=document.getElementById("languageSelect");let saved="",manual=false;
 try{saved=localStorage.getItem("jogajog-language")||"";manual=localStorage.getItem("jogajog-language-manual")==="1"}catch{}
 if(!manual)saved=detectDeviceLanguage();
 if(!supported.includes(saved))saved="bn";
 document.addEventListener("change",event=>{const target=event.target;if(target instanceof HTMLSelectElement&&target.matches("[data-language-select]"))setLanguage(target.value,true)});
 setLanguage(saved);
 observer=new MutationObserver(records=>{for(const r of records){if(r.type==="characterData")translateNode(r.target);else for(const n of r.addedNodes)translateNode(n)}});
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();