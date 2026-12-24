# Firebase registration setup

The site writes private form details to Firestore `registrations`. Only people
who opt in also get a limited, public record in `participants`; phone numbers,
T-shirt sizes and guest details are never written to that public collection.

1. In Firebase Console, create a Cloud Firestore database for `pkpsreunion-2027`.
2. Register the web app with Firebase App Check (reCAPTCHA v3). Set
   `VITE_FIREBASE_APPCHECK_SITE_KEY` to its site key in the local environment
   and Netlify environment variables, and authorize localhost and the deployed
   site domains in Firebase Console.
3. Install the Firebase CLI, sign in with an account that can administer this
   project, then deploy the included security rules:

   ```sh
   npm install --global firebase-tools
   firebase login
   firebase deploy --only firestore:rules
   ```

4. Redeploy the site and enable App Check enforcement for Cloud Firestore in
   Firebase Console. The Firestore rules require a verified App Check token for
   writes. The Firebase web API key in `assets/js/firebase-client.js` is public
   project configuration, not an access-control secret; Firestore rules and App
   Check protect the data.

The participants page lists only records whose registrant checked the public
display consent box. Firestore rules deny reads of the private registrations
collection and prevent creating a public participant record without a matching
consented registration.
