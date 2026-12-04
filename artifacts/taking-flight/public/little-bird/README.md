# Taking Flight · Little Bird

This branch deploys the intake service separately from the Taking Flight website. The live site's general contact form stays with Hostinger. The Netlify build publishes the owl, embed script, enquiry pages, agent questionnaire and connected-dots artwork. The optional Netlify Function is separate from the static assets.

## Netlify

Connect a separate Netlify project to BirdyChris/Taking-Flight, production branch `deploy/little-bird`. The root netlify.toml specifies the base directory `netlify`, command `node build-intake.mjs`, publish directory `dist` relative to that base, and functions directory `functions`. Use the assigned HTTPS Netlify URL. The TF domain does not need to be added to this project.

The production build uses TF's existing public Formspree enquiry endpoint. Add `?preview=1` to the standalone URL or `data-preview` to the loader for a rehearsal. Branch and local builds also use rehearsal mode. A service acknowledgement confirms the request was accepted. Verify that the test arrives in TF's enquiry inbox before enabling the launcher on the live site. Chris reviews quotes and the team fulfils requested email copies. The optional model function requires LITTLE_BIRD_MODEL and OPENAI_API_KEY in the Netlify function environment. Guided intake works without those settings. The widget has no access to the owner's private Dot or records.

## Hostinger

In the code below, replace NETLIFY_ORIGIN with the deployed service's HTTPS origin (no trailing slash). Add the script once after the website root. The existing website buttons may retain their own styling.

```html
<script defer src="NETLIFY_ORIGIN/embed.js"></script>
<a data-tf-chat href="NETLIFY_ORIGIN/index.html">Talk it through</a>
<a data-tf-qa href="/?tf-intake=qa">Fill in the Q&amp;A</a>
```

Use the two controls in the homepage hero and on Advisory. Keep the headline and an Explore Ventures link. The loader adds the owl to every page. Use NETLIFY_ORIGIN/network.webp for the hero's connected-dots background, layered with the existing TF mark. Keep the Contact link for investment and partnership enquiries.

The Q&A has a shareable TF URL, /?tf-intake=qa. The launcher and Q&A use the same embedded document when switching views so answers remain available even in browsers that partition embedded storage. The brief and transcript never travel in the URL. A direct Netlify visit is a separate browsing context and may start with an empty draft. Visitors choose if their transcript accompanies an email-copy request.
