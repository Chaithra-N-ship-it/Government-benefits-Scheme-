SCHEME NAVIGATOR — SAME-LANGUAGE AI VOICE SETUP

This update makes each scheme guide request a real MP3 voice from Google Cloud Text-to-Speech.
The narration language follows the language selected in the video player:
English -> en-IN; Kannada -> kn-IN; Hindi -> hi-IN; Telugu -> te-IN; Tamil -> ta-IN.
The subtitles and spoken narration use the same localized scheme text.

IMPORTANT: This needs a Google Cloud Text-to-Speech API key and a Vercel deployment.
Do not put the API key in index.html or any browser JavaScript.

SETUP
1. Make a backup of your current website project.
2. Replace your current index.html with this package's index.html.
3. Copy the api folder into the root of your existing Vercel project. It should be:
      your-project/
        index.html
        api/
          tts.js
        (keep your existing firebase-config.js, push-client.js and other files)
4. In Google Cloud Console, create/select a project, enable the Cloud Text-to-Speech API, and create an API key.
5. Restrict the API key to the Cloud Text-to-Speech API. If available, also restrict it to your server-side usage.
6. In Vercel: Project -> Settings -> Environment Variables, add:
      Name: GOOGLE_CLOUD_TTS_API_KEY
      Value: your Google Cloud API key
   Add it for Production (and Preview if you test preview deployments), then save.
7. Redeploy the project in Vercel so the serverless function can read the new environment variable.
8. Open a scheme guide, select Kannada/Hindi/Telugu/Tamil/English, and press Play. Audio is generated for the selected language.

COST / LIMITS
Google Cloud Text-to-Speech may charge based on usage and has quotas. Check current pricing and quotas in Google Cloud before enabling it publicly. Set budget alerts and API restrictions. Never share the API key.

NOTE
This is generated AI text-to-speech narration, not a human-recorded or government-issued video. Confirm scheme rules and application steps using the official scheme portal.
