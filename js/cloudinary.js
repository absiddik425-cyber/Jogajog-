// Client-side Cloudinary uploads using an unsigned preset.
// Never put the Cloudinary API Secret in this app.
const CLOUD_NAME = "zydzo51k";
const UPLOAD_PRESET = "jogajog_unsigned";
const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;

export async function uploadMedia(file, { uid, kind = "media" } = {}) {
  if (!file) return null;
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("ফাইলের সাইজ ২৫ MB-এর বেশি হতে পারবে না।");
  }

  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", UPLOAD_PRESET);
  if (uid) form.append("tags", `jogajog,uid_${uid},${kind}`);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`, {
    method: "POST",
    body: form
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result?.error?.message || "Cloudinary-তে ফাইল আপলোড করা যায়নি।");
  }
  if (!result.secure_url) throw new Error("Cloudinary কোনো ফাইল URL ফেরত দেয়নি।");
  return result;
}
