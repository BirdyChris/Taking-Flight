# Website release instructions

- Work on a GitHub branch and use a Netlify Deploy Preview or branch deploy for routine website changes. Do not publish each edit to the live site. Keep the primary public URL on the last approved release, even if its name includes “preview.”
- Check the rendered preview on desktop and mobile. Test changed routes and interactions, and for affected forms confirm a labelled test reaches the intended inbox when authorised. Check signed-out access before sharing a preview meant for outside reviewers.
- Batch related changes into one production release. Publish only after Chris approves that release. A genuinely urgent security or availability fix can be released separately with approval. Verify the live result after release and retain a rollback point.
- On Netlify, a production publish uses credits; true Deploy Preview and branch builds have no deployment charge, though AI, compute and traffic can still use credits. Check the team usage breakdown if a credit warning arrives. Do not buy credits, enable auto-recharge or change the plan without Chris’s approval.
- For a docs-only commit that should not deploy, include `[skip netlify]` in the commit message. Keep deployment configuration and the live site unchanged.
