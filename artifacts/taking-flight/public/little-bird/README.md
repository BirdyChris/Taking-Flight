# Little Bird website intake

The widget runs independently of the host CMS. The GitHub homepage includes the launcher and links to the same Q&A. The live Horizons site has its own source. For a future Horizons release, serve this folder as regular public assets and load the script once near the end of the page:

```html
<script src="/little-bird/embed.js" data-preview></script>
```

An optional button with `data-tf-chat` opens the same dialog. A link to `/little-bird/index.html?view=qa` opens the standalone questionnaire. Host the widget and the Q&A on the same origin so both can share the browser draft. The little-bird directory must serve its real files, including JavaScript modules, before the website’s single-page-app fallback.

## Owner controls

Little Bird can maintain the public welcome, questions, answers and routing text through approved changes to `guide.mjs` in GitHub. The uploaded owl is the avatar alone. The visitor-facing service cannot see the owner’s private Dot chats or accounts. Each visitor can review their answers before sharing. Drafts stay in the current browser tab unless the visitor chooses on-device saving.

## Preview and delivery

Preview mode is the default, including standalone Q&A. Its request action only exercises the review flow. Downloads work locally. For a separately approved production release, enable `deliveryEnabled` in the guide, remove `data-preview` from the Horizons embed (or set `VITE_TF_LITTLE_BIRD_LIVE=true` for the React launcher during build), then test delivery with the site owner. The widget uses the Formspree destination in both the existing site and its GitHub contact page. Submitting sends one request to TF. Chris handles quotes, and TF fulfils requested email copies. A transcript is attached only by explicit choice. The same browser session suppresses immediate duplicate submissions. A network timeout reports an unconfirmed delivery.

## Replies

The guided chat and conditional questions run in the browser. The optional Netlify function answers questions outside the approved FAQ when configured with an OpenAI-compatible `OPENAI_API_KEY`, optional `OPENAI_BASE_URL`, and an explicit `LITTLE_BIRD_MODEL`. Keys belong on the server. Only the current question is sent to the model. No model calls are made in preview. If the host has no model service, unmatched questions go into the brief for Chris. Browser-capable assistants may use Q&A under their founder’s direction. No public A2A protocol endpoint or private Dot runtime is connected.
