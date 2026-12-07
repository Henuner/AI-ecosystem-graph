---
pretty_name: Sales conversations sample
language:
- en
license: other
task_categories:
- automatic-speech-recognition
- audio-classification
tags:
- audio
- speech
- conversation
- full-duplex
- turn-taking
- sales
size_categories:
- n<1K
configs:
- config_name: default
  data_files:
  - split: train
    path:
    - viewer/*.mp3
    - viewer/metadata.jsonl
extra_gated_heading: Request access to the sales conversations sample
extra_gated_description: Access is approved by hand. Tell us who you are and how you plan to use the recordings.
extra_gated_prompt: |
  **SAMPLE EVALUATION AGREEMENT**

  THIS SAMPLE EVALUATION AGREEMENT (this “Agreement”) is entered into between InWorks AI, Corp., a Delaware corporation (“Company”), and the company or other legal entity on whose behalf the individual accepting this Agreement acts (“Evaluator”), effective as of the earlier of the date Evaluator accepts this Agreement and the date Evaluator first accesses any Sample (the “Effective Date”). Evaluator accepts this Agreement by clicking “I Agree,” checking an acceptance box, or accessing any Sample, and the individual accepting represents that they may bind Evaluator. Company and Evaluator are each a “Party” and together the “Parties.”

  **1. Samples and Permitted Use.** “Samples” means the audio recordings, transcripts, metadata and other materials that Company makes available to Evaluator under this Agreement, and all copies, portions, extracts and derivatives of them. “App Samples” are the Samples that Company identifies, in the dataset card or file names, as recorded through Company’s app. Company provides the Samples solely for Evaluator to assess their quality and suitability for a possible data license from Company (the “Permitted Use”). Company grants Evaluator a limited, non-exclusive, non-transferable, non-sublicensable and revocable license, during the Evaluation Period, to access and use the Samples internally for the Permitted Use, including by running its own models and tools on the Samples to evaluate them (for example, to measure transcription accuracy) and, for App Samples only, by Test Training. “Test Training” means internal training or fine-tuning of a model on App Samples solely to measure whether they improve that model, and any model, checkpoint or weights created or modified by Test Training is a “Test Model.” All rights not expressly granted are reserved by Company.

  **2. Restrictions.** Evaluator will not, and will not permit any person to:

  (a) use any Sample to train, fine-tune, validate, improve or otherwise develop any artificial intelligence or machine learning model, product or service, except Test Training;

  (b) create from any Sample, including through Test Training, any voiceprint or other biometric identifier or template, or any voice clone or synthetic voice that imitates an individual whose voice appears in a Sample;

  (c) attempt to identify, re-identify, profile or contact any individual whose voice or information appears in a Sample;

  (d) disclose, sell, license or otherwise make any Sample available to any third party, or combine any Sample with other data;

  (e) input any Sample into any third-party or publicly accessible artificial intelligence tool, or into any tool that retains inputs or uses them to train or improve a model; or

  (f) use any Test Model for any purpose other than measuring the results of Test Training, or deploy, release, share or commercially use any Test Model or incorporate any of its weights into any other model.

  **3. Evaluation Period and Deletion.** The “Evaluation Period” begins on the Effective Date and ends 30 days later, unless Company ends it earlier by notice. Within five business days after the Evaluation Period ends, or sooner if Company requests, Evaluator will permanently delete all Samples and Test Models from its systems and from the systems of anyone to whom it gave access, and will certify the deletion in writing on request. Evaluator may keep internal evaluation notes and performance metrics that do not reproduce any Sample, contain any personal information or include any model weights.

  **4. Confidentiality.** The Samples, and any other non-public information Company discloses in connection with them, are Company’s confidential information (“Confidential Information”). Evaluator will hold the Confidential Information in strict confidence, protect it with no less than reasonable care, and limit access to its employees who need it for the Permitted Use and are bound by confidentiality obligations at least as protective as these. Evaluator is responsible for any breach of this Agreement by anyone who receives Confidential Information from or through Evaluator. These obligations do not apply to information that Evaluator can show was or became public through no fault of Evaluator, or was rightfully received by Evaluator free of any confidentiality obligation, but this never permits a use of a Sample that this Agreement prohibits. Evaluator may disclose Confidential Information to the extent required by a valid court or government order, after giving Company reasonable prior written notice where legally permitted. Evaluator will notify Company immediately of any unauthorized access to, or use or disclosure of, any Sample.

  **5. Personal Information.** The Samples may contain the voices and other personal information of identifiable individuals. Evaluator will process that personal information only for the Permitted Use and in compliance with all applicable data protection and privacy laws, maintain reasonable security measures, and promptly notify Company if it can no longer meet these obligations.

  **6. Ownership, Feedback and No Obligation.** The Samples and all rights in them remain the sole property of Company and its licensors, and nothing in this Agreement grants Evaluator any right in them other than the limited license above. Evaluator grants Company a perpetual, irrevocable, royalty-free and worldwide license to use, without restriction, any feedback or suggestions Evaluator provides about the Samples. Neither Party is obligated to enter into any further agreement.

  **7. Disclaimer and Limitation of Liability.** THE SAMPLES ARE PROVIDED “AS IS” FOR USE BY EVALUATOR AT ITS OWN RISK. COMPANY DISCLAIMS ALL WARRANTIES, WHETHER EXPRESS, IMPLIED OR STATUTORY, INCLUDING ANY IMPLIED WARRANTIES OF TITLE, NON-INFRINGEMENT, MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE. COMPANY WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, AND COMPANY’S TOTAL LIABILITY UNDER THIS AGREEMENT WILL NOT EXCEED ONE HUNDRED U.S. DOLLARS (US$100).

  **8. Remedies and Termination.** Company may seek injunctive relief for any breach of this Agreement, without posting bond or proving damages, in addition to any other remedy. Company may terminate this Agreement or Evaluator’s access to the Samples at any time on notice. The license ends with the Evaluation Period, and Evaluator’s other obligations survive.

  **9. General.**

  (a) This Agreement is governed by the laws of the State of Delaware, without giving effect to any conflicts of laws principles that require the application of the law of a different state. Any dispute under this Agreement will be brought in the state courts and the Federal courts for the county in which Company’s principal place of business is located, and the Parties consent to the personal jurisdiction and exclusive venue of these courts.

  (b) Evaluator may not assign this Agreement without Company’s prior written consent, and any attempted assignment in violation of this restriction is void. Company may assign this Agreement without consent. Notices may be given by email, to Evaluator at the email address used to accept this Agreement and to Company at the email address from which it provided the Samples.

  (c) This Agreement is the entire agreement of the Parties on its subject matter and supersedes all prior discussions and any terms in Evaluator’s purchase orders, portals or online terms. It may be amended only in a writing signed by both Parties.

  (d) If any provision of this Agreement is unenforceable, it will be enforced to the maximum extent permitted and the rest of this Agreement will remain in effect. No waiver on one occasion is a waiver on any other occasion. Acceptance by electronic means, including by clicking “I Agree,” binds Evaluator as if this Agreement had been signed in ink.
extra_gated_button_content: Request access
extra_gated_fields:
  Name: text
  Company: text
  Work email: text
  Intended use: text
  I agree to the Sample Evaluation Agreement above on behalf of my company: checkbox
---

# InWorks Conversational Speech: Sample

Real two-person conversations, one track per speaker.
Everything in this sample was recorded in our app.
This is a private sample of a larger dataset. We want feedback on it!

## Where our data comes from

**Our app.** People record roleplays and conversations in our app. It isn't
limited to calls: we can run any recording or labeling task through it, like video calls,
script reading, voice acting, transcription or data annotation.

We source from nearly 3 million followers across our accounts on YouTube,
Instagram and TikTok, in multiple countries, plus a 70,000-member community.

In our app, every speaker licenses their recordings for AI training before they
record. The recordings in this sample were made under the app's old voice consent
box, which didn't link to the terms or mention synthetic voices. We're replacing
that box with the new Voice Recording Consent wording and asking the people on
these recordings to accept it again. Until they do, the recordings stay only in
this gated sample under the old consent.

**Partner companies.** We partner with businesses that make calls every day and
collect their recordings with them.

## What's in this sample
| Folder        | What it is                                 | Calls | Hours |
|---------------|--------------------------------------------|-------|-------|
| roleplays/    | Sales roleplays and conversations, our app | 27    | 4.4   |
| sales_calls/  | A sales coaching session with roleplays    | 1     | 0.66  |

App Samples (recorded in our app, so test training is allowed under the agreement): everything in roleplays/ and the coaching session in sales_calls/ (s_imrbah6jx7j2hmoc_0007-3957).

## Each source in short
### Roleplays: built to order
We control every part of these: scenario, speakers (age, gender, country, accent),
devices, headphones, length. Anything you'd change, including how the data is
stored, we change for the next batch.

### Sales coaching session
The coaching session in sales_calls/ was recorded in our app, one 48 kHz track per
speaker, like the roleplays.

## What we'd like from you
Tell us what to change: audio, labels, speakers, scenarios, format, volume.
For this sample and for the full dataset you'd want.

## Details
Every format, method and number is in SPECS.md. Each folder's ABOUT.md says how
its calls were collected.

Ian Barbelo · me@barbelo.ai
