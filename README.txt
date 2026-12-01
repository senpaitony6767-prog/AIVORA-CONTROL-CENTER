AIVORA CONTROL CENTER — OWNER-UID BUILD
=======================================

This replaces the custom-claim bootstrap requirement with a fixed owner UID check.
It uses the existing Firebase Web SDK configuration in firebase-config.js and does
not require a Firebase Admin SDK private key, service-account JSON, or bootstrap secret.

IMPORTANT SECURITY NOTES
- The browser-side UID check controls the UI only. Firestore Security Rules are the
  actual security boundary and MUST also restrict writes to the exact owner UID.
- Do not replace your entire existing Firestore ruleset. Merge the match block below
  into the existing service cloud.firestore rules, inside the existing
  `match /databases/{database}/documents { ... }` block.
- This control center writes only to: site_control/public.
- Your main website still needs to read site_control/public to display maintenance
  mode and announcements. Saving here does not yet change the public website.
- This build does not provide user/premium management, payments, analytics, or Render
  service operations.

FIRESTORE RULES — MERGE THIS MATCH BLOCK

match /site_control/{docId} {
  allow read: if request.auth != null;
  allow create, update, delete: if request.auth != null
    && request.auth.uid == "ctTqsyFFHJcnpPThdruFFdyfTns2";
}

If there is already a match for /site_control/{docId}, edit that existing match instead
of adding a duplicate. Keep all unrelated rules unchanged. Review rules before Publish.

DEPLOY UPDATE
1. In GitHub, open the AIVORA-CONTROL-CENTER repository.
2. Upload/replace these files in the repository ROOT:
   - login.js
   - dashboard.js
   - README.txt
3. Also upload the NEW file owner-config.js to the repository ROOT.
4. Do not replace firebase-config.js, firebase.js, HTML, or CSS files.
5. Commit changes. Render should automatically redeploy the Static Site.

IMPORTANT CLEANUP
- The separate AIVORA-OWNER-BACKEND service is not needed for this build.
- Do not generate or upload a Firebase service-account private key.
- Do not enable BOOTSTRAP_ENABLED. Keep it false. Once the UID-based admin site is
  working, remove the unused owner-backend service and its private GitHub repository.
