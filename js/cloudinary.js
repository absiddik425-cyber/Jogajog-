// Client-side Cloudinary uploads using an unsigned preset.
// Never put the Cloudinary API Secret in this app.
const CLOUD_NAME = "zydzo51k";
const UPLOAD_PRESET = "jogajog_unsigned";
const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;

export async function uploadMedia(file, { uid, kind = "media" } = {}) {
  if (!file) return null;
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("ভিডিও/ফাইলের সাইজ ১০০ MB-এর বেশি। ছোট ফাইল দিন।");
  }

  // Use Cloudinary's video endpoint for video files and image endpoint for images.
  const resourceType = file.type?.startsWith("video/") ? "video" : "image";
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
  } catch {
    throw new Error("ইন্টারনেট সংযোগের কারণে ভিডিও আপলোড হয়নি। আবার চেষ্টা করুন।");
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result?.error?.message || `Cloudinary ${resourceType} আপলোড ব্যর্থ হয়েছে (HTTP ${response.status})।`);
  }
  if (!result.secure_url) throw new Error("Cloudinary কোনো ভিডিও URL ফেরত দেয়নি।");
  return result;
}
