AIVORA CONTROL CENTER — STARTER BUILD
======================================

This is a separate Render Static Site admin frontend. It is designed to connect to
your EXISTING Firebase project (aivora-5cc11). It does not replace or modify your
main AIVORA website.

IMPORTANT: This starter is not a fully deployed control system yet.
- Replace firebase-config.js placeholder values with the existing Firebase Web App config.
- Admin sign-in checks the Firebase custom claim: admin === true.
- Your owner account must be granted the admin custom claim by a trusted server-side
  process (Firebase Admin SDK). Do not set admin claims from browser JavaScript.
- The maintenance/announcement editor writes to Firestore:
  collection: site_control
  document: public
- Your MAIN WEBSITE still needs a small integration to read site_control/public
  and display the maintenance screen/announcement. Until that is integrated,
  saving settings here will not change the public website.
- Your Firestore rules must allow only the verified admin claim to write this document.
- Render API keys, Firebase service-account keys, and private credentials must NEVER
  be placed in this static site's HTML/JS files.

DEPLOY ON RENDER
1. Create a NEW GitHub repository: AIVORA-CONTROL-CENTER.
2. Upload all files from this ZIP into the repository root (not inside an extra folder).
3. In Render, create a NEW Static Site connected to that repository.
4. Build command: leave blank. Publish directory: .
5. Deploy. The public login page will appear, but sign-in will work only after Firebase
   config is added and the owner custom claim is provisioned.
6. Add a redirect/rewrite only if needed; keep dashboard.html protected by its own
   Firebase claim check (already included).

DO NOT DELETE OR REPLACE your existing AIVORA repository or Firebase project.

NEXT REQUIRED INTEGRATION
A. Confirm the exact existing Firebase web config file and current Firestore rules.
B. Provision admin:true custom claim for the owner's Firebase UID using a trusted
   Firebase Admin SDK environment.
C. Add the main website's maintenance/announcement reader.
D. Build a separate secure backend before enabling Render deployment operations.
