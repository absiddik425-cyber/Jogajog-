(() => {
"use strict";
const dictionaries = {
  "bn": {},
  "en": {
    "যোগাযোগে খুঁজুন": "Search JOGAJOG",
    "লগইন": "Log in",
    "JOGAJOG-এ স্বাগতম": "Welcome to JOGAJOG",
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
const names={bn:"বাংলা",en:"English",ur:"اردو",hi:"हिन्दी","zh-CN":"中文（简体）"};
const supported=Object.keys(dictionaries), originals=new WeakMap(), attrOriginals=new WeakMap();
const attrs=["placeholder","aria-label","title"];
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
 for(const child of node.childNodes)translateNode(child);
}
function setLanguage(next){
 language=supported.includes(next)?next:"bn";
 document.documentElement.lang=language;
 document.documentElement.dir=language==="ur"?"rtl":"ltr";
 
 translateNode(document.body);
 const select=document.getElementById("languageSelect");if(select&&select.value!==language)select.value=language;
 try{localStorage.setItem("jogajog-language",language)}catch{}
 document.dispatchEvent(new CustomEvent("jogajog:language-changed",{detail:{language}}));
}
function t(key){return (dictionaries[language]||{})[key]||key}
window.JOGAJOG_I18N={setLanguage,getLanguage:()=>language,t,supported:[...supported],names};
function init(){
 const select=document.getElementById("languageSelect");let saved="bn";
 try{saved=localStorage.getItem("jogajog-language")||"bn"}catch{}
 if(select){select.value=supported.includes(saved)?saved:"bn";select.addEventListener("change",()=>setLanguage(select.value))}
 setLanguage(saved);
 observer=new MutationObserver(records=>{for(const r of records){if(r.type==="characterData")translateNode(r.target);else for(const n of r.addedNodes)translateNode(n)}});
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();