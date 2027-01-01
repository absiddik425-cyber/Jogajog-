// Shared Cloudinary uploader for posts, stories, reels, profile photos and chat attachments.
// Keep this client-side uploader unsigned; never expose a Cloudinary API secret here.
const CLOUD_NAME = "zydzo51k";
const UPLOAD_PRESET = "jogajog_unsigned";
const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;

function resourceTypeFor(file) {
  const type = String(file?.type || "").toLowerCase();
  if (type.startsWith("image/") || type === "application/pdf") return "image";
  if (type.startsWith("video/") || type.startsWith("audio/")) return "video";
  return "raw";
}

export async function uploadMedia(file, { uid, kind = "media" } = {}) {
  if (!file) throw new Error("আপলোড করার জন্য কোনো ফাইল নির্বাচন করা হয়নি।");
  if (!file.size) throw new Error("নির্বাচিত ফাইলটি খালি। অন্য ফাইল নির্বাচন করুন।");
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("ফাইলের সাইজ ১০০ MB-এর বেশি। ১০০ MB-এর ছোট ফাইল দিন।");
  }

  const resourceType = resourceTypeFor(file);
  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", UPLOAD_PRESET);
  if (uid) form.append("tags", `jogajog,uid_${uid},${kind}`);

  let response;
  try {
    response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`, {
      method: "POST",
      body: form
    });
  } catch (error) {
    throw new Error("ইন্টারনেট সংযোগের কারণে ফাইল আপলোড হয়নি। নেটওয়ার্ক পরীক্ষা করে আবার চেষ্টা করুন।");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const providerError = result?.error?.message || response.headers.get("X-Cld-Error");
    if (response.status === 401 || response.status === 403) {
      throw new Error("Cloudinary আপলোড অনুমতি দেয়নি। Unsigned preset 'jogajog_unsigned' এবং Cloud name 'zydzo51k' পরীক্ষা করতে হবে।");
    }
    throw new Error(providerError || `Cloudinary আপলোড ব্যর্থ হয়েছে (HTTP ${response.status})।`);
  }
  if (!result.secure_url) throw new Error("Cloudinary আপলোড সম্পন্ন হলেও ফাইলের URL পাওয়া যায়নি।");
  return result;
}
