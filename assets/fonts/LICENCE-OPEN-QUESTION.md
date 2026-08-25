# The two licensed faces — one unresolved question (2026-08-25)

`Casual Human` (TomatStudio) and `Editorial Today` are Simi's purchases, not open fonts.
Everything they are currently used for is fine. **One future use is not yet cleared.**

## What is settled

Local use is not in doubt: rendering PNGs, building internal documents, running the audit,
installing the faces on her own machine. A stock-marketplace font licence covers commercial
work made with the font. Nothing produced in this studio so far is at risk.

## What is not settled

**Serving the font file itself from a public website** — a self-hosted `@font-face`, or
`next/font/local` on `simianand-site`. That is the clause that varies between marketplaces
and between licence tiers, because it puts the font FILE on a public URL where anyone can
download it, which is a different act from using the font to make a picture.

This matters now because `Finished Work/System Build/simianand-site_editorial-today-swap/`
is a ready-to-apply patch that does exactly that.

## Why this is still open rather than answered

**The vendor is not established.** Both packs arrived as `*-utc.zip`, a naming pattern used
by stock marketplaces, and Casual Human's readme says only "Thank you for Purchasing" and
gives the author's email. That is suggestive, not proof, and a licence question is the wrong
place to reason from a filename. The one authoritative source — the licence attached to the
actual purchase — is in Simi's account, not in this folder. Attempts to read the likely
vendor's public licence terms returned 403.

**Nothing here should be read as legal advice, and no term below is quoted as fact.**

## What to check, in one minute

Open the download page or receipt for each face and look for the clause about **web fonts**,
**@font-face**, or **embedding**. You are looking for one of three answers:

1. web/self-hosting is included — apply the site patch;
2. it needs a separate or upgraded webfont licence — buy it, then apply the patch;
3. it is excluded — the site keeps Fraunces for body, and these two faces stay on
   locally-rendered artifacts, which is where they already earn their place.

Whichever it is, write the answer here and delete this file's uncertainty. Until then the
site swap stays prepared and unapplied on purpose.

## If the answer is "no"

Nothing already shipped has to be undone. The studio renders PNGs; the font is baked into
pixels, not served. The only change would be that `simianand-site` keeps Fraunces on
`--font-tz-body`, and KEEL canon gains a line saying the web body and the artifact body are
deliberately different faces — which is a legitimate system, not a defeat.
