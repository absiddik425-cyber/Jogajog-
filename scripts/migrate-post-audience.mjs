import { execFileSync } from "node:child_process";

const projectId = "jogajog-social-b54fe";
const endpoint = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/posts`;
const accessToken = execFileSync("gcloud", ["auth", "print-access-token"], { encoding: "utf8" }).trim();
if (!accessToken) throw new Error("Google Cloud access token পাওয়া যায়নি। Cloud Shell-এ লগইন করুন।");

let pageToken = "";
let checked = 0;
let migrated = 0;
do {
  const url = new URL(endpoint);
  url.searchParams.set("pageSize", "500");
  if (pageToken) url.searchParams.set("pageToken", pageToken);
  const response = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!response.ok) throw new Error(`Posts তালিকা পড়া যায়নি: ${response.status} ${await response.text()}`);
  const data = await response.json();
  const docs = data.documents || [];
  checked += docs.length;
  const legacy = docs.filter(d => !d.fields?.audience || !d.fields?.profileVisibility);
  for (let i = 0; i < legacy.length; i += 20) {
    const batch = legacy.slice(i, i + 20);
    const results = await Promise.all(batch.map(async d => {
      const patchUrl = new URL(`https://firestore.googleapis.com/v1/${d.name}`);
      const fields = {};
      if (!d.fields?.audience) { fields.audience = { stringValue: "everyone" }; patchUrl.searchParams.append("updateMask.fieldPaths", "audience"); }
      if (!d.fields?.profileVisibility) { fields.profileVisibility = { stringValue: "everyone" }; patchUrl.searchParams.append("updateMask.fieldPaths", "profileVisibility"); }
      const patch = await fetch(patchUrl, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ fields })
      });
      if (!patch.ok) throw new Error(`Post ${d.name.split("/").pop()} আপডেট হয়নি: ${patch.status} ${await patch.text()}`);
      return true;
    }));
    migrated += results.length;
  }
  pageToken = data.nextPageToken || "";
} while (pageToken);

console.log(`পুরোনো পোস্ট পরীক্ষা: ${checked}টি। আগের মতো সবার জন্য দৃশ্যমান হিসেবে আপডেট: ${migrated}টি।`);
