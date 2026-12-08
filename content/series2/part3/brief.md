# Consent: the gate between layers

**Part 3 of 3: what consent does in each layer of Pakistan's DPI, set against India, Brazil and the UK**

Evidence as of December 2026. Source markers such as [S2] refer to the source list at the end. Section numbers such as s. 7.2 refer to the State Bank of Pakistan's (SBP) draft Open Banking Regulations [S1].

## How it works: consent is the gate at each crossing between layers, and some crossings do not use it

Series 1 discussed what DPI is; this series looks at how it works at each layer, and this part looks at the consent that carries a person between them. In the identity layer, consent lets someone check who you are. In the payments layer, it is the instruction that moves your money; in the data sharing layer, it is a time bound permission for someone else to read your records.

Some crossings, such as a BISP payment or KYC at account opening, do not rest on consent at all. The law decides them.

Series 1 found SBP's draft Open Banking Regulations strong on paper but built for people with two apps. SBP published the draft on 30 October 2026 and took comments until 30 November 2026 [S2]. It is a consultation draft, not law. The draft itself prints no date or deadline [S1], and its legal basis is the Payment Systems and Electronic Fund Transfers Act 2007 [S1, s. 4, p. 5].

Consent is the gate at each crossing between layers. The table shows, for Pakistan only, what the gate does at each crossing and where it is weakest.

| Crossing | What consent does | The gate in Pakistan | Where the friction sits |
|---|---|---|---|
| Into identity (a check against NADRA) | Permits a check against the ID database | NADRA said in 2023 that a passcode to the registered mobile counts as consent for each verification [S24] | Described only in press reports, not a published rule [S24] |
| Identity to data sharing | Opens the consent journey | The draft runs NADRA BVS, then an OTP to the registered mobile [S1, s. 7.2] | Two identity checks and one SIM must all work |
| Into payments | Authorises one payment or a series | PIN per payment; the draft adds daily and monthly limits for third party payments [S1, s. 7]; Raast Request to Pay is approved per request [S30] | No Raast recurring mandate found; banks run direct debits outside Raast [S35, p. 26] |
| Payments to data sharing | Lets a third party read account data for a purpose and period | Explicit, specific, time bound [S1, s. 7] | No maximum period; consent is managed in apps |
| Crossings with no consent | Law orders the crossing | BISP runs on an Act of Parliament [S29]; KYC is a duty under the AML Act [S28] | People may believe they have a control they do not |

## How it works: in the identity layer, consent is a passcode practice, not a published rule

NADRA said that from 2 March 2023 its "Ijazat Ap Ki" service would send a six digit passcode to the citizen's registered mobile for each verification request, and that sharing the passcode counts as consent [S24]. That is a real control, and it works on any phone. But I found it described only in press reports, not in a published regulation [S24].

NADRA also issued Digital Identity Regulations 2025 and National Data Exchange Layer Regulations 2025 in October 2025 [S25]. An opinion piece describes the exchange layer as "built with consent based data sharing and transaction logging" [S26], but I could not find the text of either regulation, so I cannot say what they require.

In the draft, a provider first verifies the customer through NADRA's biometric service, then the bank sends a one time password to the customer's registered mobile [S1, s. 7.2, p. 7]. So one consent journey depends on two identity checks and one SIM.

## How it works: in the payments layer, consent is authorisation, and I found no standing mandate on Raast

In payments, consent and authorisation are the same act: the customer types a PIN and the money moves. The hard question is standing consent for repeat payments.

Raast has the request half but not the standing half. Raast Request to Pay lets a biller send a request, "Now" with a short expiry or "Later" with a longer one, and SBP required all institutions to process it by March 2024 [S30]. Each request is approved one at a time.

I found no Raast recurring mandate in the SBP circulars and payment reviews I read. Banks do process direct debits outside Raast: 2.2 million in FY26 [S35, Table A-4, p. 26].

The draft adds third party payment initiation. Consent must state daily and monthly limits [S1, s. 7, p. 7], and the customer approves with a bank MPIN or T PIN inside the bank's app [S1, s. 7.3]. Revoking consent does not undo payments already authorised [S1, s. 7.5, p. 8]. Allowed uses are business to business, consumer to business, transfers between a firm's own accounts, and any other use SBP approves [S1, s. 5.3.1].

## How it works: in the data sharing layer, the draft sets out a nine stage consent journey

| Stage | What the draft says |
|---|---|
| 1. Request | The customer starts on the provider's interface [S1, s. 7.1, p. 7]. Interface rules ban excess text, repeated requests and cross selling [S1, s. 14, p. 12]. |
| 2. Inform | The provider must show the bank, IBAN, timestamp, duration, data type, purpose and payment limit [S1, s. 7.1]. |
| 3. Authenticate | NADRA biometric check, then an OTP to the registered mobile, which the provider relays but may not store [S1, s. 7.2]. |
| 4. Grant | The customer confirms inside the bank's app with an MPIN or T PIN [S1, s. 7.3, pp. 7 to 8]. Providers may never hold bank credentials [S1, s. 7]. |
| 5. Use | Data flows through Raast's API hub [S1, s. 5.4, p. 6], and scores must stay within the consented purpose [S1, s. 13]. |
| 6. Log | The bank keeps authorisation records [S1, s. 7.3], and disputes go into an Open Banking Incident Register [S1, s. 8.2, p. 9]. |
| 7. Renew | Fresh consent is needed when scope, purpose or duration changes [S1, s. 7.1(ii)]. |
| 8. Revoke | Any time, through a dashboard, effective when either bank or provider receives it [S1, s. 7.4 and 7.5, p. 8]; data deleted within 30 days [S1, s. 13(ii), p. 11]. |
| 9. Redress | Interim finding within seven business days and resolution within 30 days [S1, s. 8.2; Annexure A, pp. 14 to 15]. Firms carry the burden of proof [S1, s. 8.2]. The bank is liable if it fails to honour a revocation, and the provider if it fails to delete [S1, s. 8.1]. |

On paper this is a complete journey. Pakistan has no live service yet: Neem, DigiKhata and Swich completed open banking tests in SBP's first sandbox cohort, which SBP says is not regulatory approval [S3].

## How it works: G2P payments and KYC run on law, so consent should not be promised there

**G2P.** BISP was set up by an Act of Parliament and selects families by economic deprivation [S29]. BISP beneficiaries, who are women by design, are not asked to consent and cannot revoke; their remedy is a complaint. If the public is taught that "consent protects you", beneficiaries may believe they have a control they do not have.

**KYC.** The AML Act obliges reporting entities to identify customers and verify identity from reliable sources [S28, s. 7A]. SBP turns that into mandatory NADRA biometric verification at onboarding, with fallbacks for people whose fingerprints fail [S27, F.1]. The framework contains no consent requirement for that check (my reading of the text), which is correct: refusing consent would not stop the check, only the account.

Using consent where the law already decides makes consent cheaper everywhere (my analysis).

## Where the friction lies: the journey assumes a reader with a smartphone, and many Pakistani women are neither

The draft assumes a customer with a smartphone, two apps, working fingerprints, a SIM of their own and the ability to read a consent screen. Pakistan's numbers point elsewhere.

| Measure | Figure |
|---|---|
| Literacy | 60.65 percent; 52.84 percent for women; 51.56 percent in rural areas [S31] |
| Financial literacy, K-FIS 2024 | 12 percent of women, 32 percent of men [S32, p. 11] |
| Mobile phone ownership, 2024 | 58 percent of women, 93 percent of men [S33, p. 25] |
| Internet enabled phone ownership, 2024 | 32 percent of women, 60 percent of men [S33, p. 25] |
| Registered call centre or IVR banking users | 46.1 million [S35, p. 9] |

These figures describe the population, not open banking users. At the inform stage, 39 percent of Pakistanis aged ten and over are not literate, and 47 percent of women (my calculation from [S31]). At the authenticate stage, a shared or missing SIM breaks the journey. At the revoke stage, the dashboard is online only.

## Where the friction lies: the draft leaves key terms open

- **No maximum period.** Consent must be explicit, specific and time bound, but the draft sets no maximum duration (my reading of [S1]).
- **Open purposes.** The allowed purposes for account information end with "any other use case" [S1, s. 5.3.2, p. 6].
- **Plain language only for complaints.** The draft uses the words "plain language" only for complaint procedures [S1, s. 11], though its interface rules ban confusing wording [S1, s. 14].
- **No standard consent record.** Section 7.1 lists the right content but no standard format (my reading).

## How to mitigate it: six proposals, with evidence where a fix has worked

These are my proposals for the final rules, not findings.

1. **Proposal: revoke without an app.** Allow revocation by SMS, IVR or at a branch. NADRA said in 2023 that it treats an SMS passcode as consent [S24], and the draft already lets customers check complaints by SMS and complain in branch [S1, Annexure A].
   - Evidence it works: Brazil requires revocation through at least the same channel used to grant it, immediately for data and within a day for payments, and bars the bank from proposing that customers revoke [S12, art. 15]. Since 22 October 2026 that ban has no fraud exception; instead, an institution with a well founded suspicion of fraud must treat the consent as void [S36, art. 15 §2 and §5]. India allows partial revocation [S4, para 20].
   - What changes for the customer: a consent can be stopped by text, phone call or at a branch, without a smartphone.
2. **Proposal: cap consent duration, with easy renewal.** Set a maximum period, renewed with one confirmation, so consents do not run forever unnoticed.
   - Evidence it works: Brazil capped validity at 12 months in 2020 [S12, art. 10 §1]; since October 2023 institutions may offer longer periods, and renewal takes one confirmation in the receiving institution's app [S13]. UK providers must reconfirm consent at least every 90 days, while banks may stop asking for reauthentication [S19].
   - What changes for the customer: an old permission cannot keep running in the background, and renewing a wanted one takes one step.
3. **Proposal: a short Urdu summary with read aloud.** Show five lines before the consent screen: who, what data, why, until when, how to stop.
   - Evidence it works: India requires the aggregator to explain each field and the right to complain at the moment of consent [S4, para 19]. Brazil requires "clear, objective and suitable language" [S12, art. 10 §1], bans consent by standard agreement, pre ticked box or presumption [S12, art. 10 §3], and splits the journey into consent, authentication and confirmation, run in sequence [S12, art. 8]; until October 2026 the stages also had to run without interruption [S36, art. 8].
   - What changes for the customer: who gets the data and how to stop it can be heard in Urdu, so the screen no longer assumes reading ability.
4. **Proposal: monthly public data.** RPP publishes active consents, revocations, disputes and hub availability each month.
   - Evidence it works: Open Banking Limited reported 40.16 million payments and 18.81 million user connections in June 2026, and more than one billion payments since launch [S22]. Brazil reported 96 million accounts connected and more than 154 million active consents at end 2025 [S15, p. 103]; a consultancy study puts active consents at 288.2 million in October 2026 [S16], a secondary figure. India's aggregators linked 372.57 million accounts and fulfilled 627.60 million consents by 31 October 2026 [S7], and Sahamati estimates they supported ₹3.82 lakh crore of loans in FY26 [S8]. Connections and consents are not unique people, and none of the three publishes unique users.
   - What changes for the customer: if consent is failing any group of customers, the numbers show it.
5. **Proposal: comprehension testing in the sandbox.** Before go live, test whether customers can say what they agreed to and how to cancel it.
   - What changes for the customer: the consent screen has already been tested on customers like them.
6. **Proposal: say where consent is not the basis.** Name G2P and KYC as legal duties, so consent is not oversold.
   - What changes for the customer: it is clear when saying no is possible, and when the remedy is a complaint instead.

**A standard consent record would support proposals 1, 2 and 4 (my analysis).** India turns consent into a signed machine file. Its Directions require identity, nature of information, purpose, recipients, a notification address, creation and expiry dates, and the aggregator's signature [S4, para 17], and the artefact must be "logged, audited and verified", with the customer able to see every consent and recipient [S4, paras 21, 35].

Sahamati's example adds data range, how long the receiver may keep the data (15 days for a loan), how often it may fetch, and whether data is stored or only viewed [S5]. DEPA's principles are that consent be open, revocable, granular, auditable, with notice to all parties and secure by design [S6, p. 16]. A shared record would let the Incident Register, the dashboard and any audit read the same thing.

**Two more fixes have worked elsewhere, though I make no proposal on them.**

- *Purpose limits.* India keeps the aggregator out of the data: it may not hold what it passes on [S4, para 14(7)], a design NITI Aayog calls "data blind" [S6, p. 15]. UK providers may not use data for any purpose beyond the service requested [S18, reg. 70(3)(f)].
- *Standing mandates.* UK law lets a payer consent to a series of payments and withdraw it at any time [S17, reg. 67]; sweeping payments reached 7.73 million in June 2026 [S22], and the UK Payments Initiative was announced in June 2026 [S21]. India's electronic mandates need an extra factor once, then run up to ₹15,000 per debit (₹1 lakh for insurance, mutual funds and card bills), with 24 hours' notice and the right to skip or withdraw [S10, paras 2, 4, 6, 8]. More than 50 million new UPI AutoPay mandates were registered in July 2025; press reports put revocations at 20 million a month, citing unnamed sources [S11]. Brazil's Pix Automático, launched 16 June 2025, lets a customer authorise once, set a cap and cancel any time [S14] [S15, p. 95].

**The final rules also need four things outside the consent journey** (my reading of the text):

- **A go live date for banks.** The draft obliges every bank, microfinance bank and EMI to expose APIs [S1, s. 5.1] but sets no deadline. The UK began with a timetable in a CMA order [S23].
- **A pricing rule between banks and providers.** RPP may not charge providers, and customers paying a business pay nothing. But prices between banks and providers need only be "reasonable" and "mutually agreed" with the banks' representative body [S1, s. 15, p. 12], which hands the incumbents a veto. Brazil bans reimbursement for payment initiation calls and for at least two registration data calls a month per customer [S12, art. 43].
- **An availability standard for the Raast hub.** Providers must use the hub [S1, s. 5.4], which makes it a single point of failure. The draft sets no uptime standard and no fallback, and leaves technical standards to RPP [S1, s. 5.4]; it only requires providers to report outages over 30 minutes to SBP within two hours [S1, s. 10(viii)]. Open Banking Limited publishes API availability: 99.80 percent weighted in June 2026 [S22].
- **A data protection law.** The draft relies on SBP circulars and on "data protection standards/laws issued from time to time" [S1, s. 10(i), 13(i)]. The Personal Data Protection Bill has been a draft since 2018 [S34] [S37]. The Incident Register is also internal [S1, s. 8.2], while Sahamati and Open Banking Limited publish monthly [S7] [S22].

## What changes for the customer: consent that can be understood, limited and withdrawn without an app

Today the draft assumes the customer can read a screen, holds a SIM and smartphone of their own, and manages consents online. Where those assumptions fail, its safeguards do not reach people.

With these changes, customers hear a short Urdu summary before they agree, know the permission will expire, and can stop it by text, call or at a branch. Where the law, not consent, decides, they are told so and know the remedy is a complaint.

## How Pakistan's DPI fits together: the handoffs decide who is served

Part 1 found that identity works well at the counter and only in pieces remotely. Part 2 found that a BISP payment and a data sharing request break at the handoffs between layers, not inside them. This part found that consent, the gate at those handoffs, matches India, Brazil and the UK on paper but assumes an app, a smartphone and a reader.

Pakistan built the rails. Adoption is the hard part, and it is decided where one layer hands a person to the next.

## Limits: the draft may change, and some evidence is press only

- The draft may change after consultation [S2].
- NADRA's passcode consent rests on press reports; the 2025 identity regulations were not found in full.
- I read the 2020 English text of Brazil's Joint Resolution 1 and checked each cited article against the Central Bank's consolidated text as amended to 22 October 2026 [S36]; articles 8 and 15 changed, article numbers did not.
- Adoption figures count accounts, consents or connections, not people.
- UK evidence comes from a regime in transition. Its oversight committee, JROC, has been wound down, the FCA now leads, and a not for profit body without enforcement powers will set standards [S20, pp. 3 to 4]. The FCA said it would consult on a long term framework by the end of 2026, subject to new legislation [S21].
- Where the draft already matches its peers, I left the comparison out of the main text. India and the UK also forbid providers from holding bank credentials [S4, para 14(9)] [S18, reg. 70(3)]. India gives one month for redress, then appeal to RBI [S4, paras 38, 39]. India writes identity consent into statute: a requesting entity must tell the person what will be shared, how it will be used and what the alternatives are [S9, s. 8(2)(a) and 8(3)], and offline verification carries the same duty [S9, s. 8A].

## Sources

- [S1] SBP, Open Banking Regulations (draft for public consultation). Primary.
- [S2] SBP press release, 30 October 2026. Primary.
- [S3] SBP press release, 15 September 2026. Primary.
- [S4] RBI, Account Aggregator Directions 2025. Primary.
- [S5] Sahamati, consent artefact example. Secondary.
- [S6] NITI Aayog, DEPA executive summary. Primary.
- [S7] Sahamati, AA ecosystem dashboard. Primary.
- [S8] Sahamati, FY26 impact press release. Primary.
- [S9] UIDAI, Aadhaar Act. Primary.
- [S10] RBI, Digital Payments E mandate Framework 2026. Primary.
- [S11] Business Standard, UPI AutoPay revocations. Secondary.
- [S12] CMN and BCB, Joint Resolution 1 of 2020 (English). Primary.
- [S13] Agência Gov, Joint Resolution 7 of 2023. Secondary.
- [S14] Agência Gov, Pix Automático launch. Secondary.
- [S15] BCB, Annual Report 2025. Primary.
- [S16] Let's Money, open finance consents October 2026. Secondary.
- [S17] UK Payment Services Regulations 2017, reg. 67. Primary.
- [S18] UK Payment Services Regulations 2017, reg. 70. Primary.
- [S19] FCA, Strong customer authentication. Primary.
- [S20] FCA, FS25/4 future entity. Primary.
- [S21] FCA statement, UK Payments Initiative, June 2026. Primary.
- [S22] Open Banking Limited, one billion payments, July 2026. Primary.
- [S23] CMA, Retail Banking Market Investigation Order 2017. Primary.
- [S24] Arab News, NADRA consent service, March 2023. Secondary.
- [S25] Geo News, NADRA regulations, October 2025. Secondary.
- [S26] Express Tribune, opinion on digital ID and NDEL. Secondary.
- [S27] SBP, Consolidated Customer Onboarding Framework 2025. Primary.
- [S28] Anti Money Laundering Act 2010 (amended to 2020). Primary.
- [S29] BISP, overview. Primary.
- [S30] SBP, Raast P2M circular, December 2023. Primary.
- [S31] PBS, Census 2023 literacy table. Primary.
- [S32] Karandaaz, K-FIS 2024 narrative report. Primary.
- [S33] GSMA, Mobile Gender Gap Report 2025. Primary.
- [S34] Dawn, "Pakistan's privacy debate", August 2026. Secondary.
- [S35] SBP, Annual Payment Systems Review FY26. Primary.
- [S36] Banco Central do Brasil, Joint Resolution 1 consolidated to 22 October 2026. Primary.
- [S37] Ministry of IT and Telecommunication, Personal Data Protection Bill 2018 draft. Primary.

Links are in the sources table for this part.
