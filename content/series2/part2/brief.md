# Layers in motion: how DPI's layers interact, followed through a BISP payment and a data sharing request

**Part 2 of 3: how the layers of digital public infrastructure hand off to each other, and where each handoff breaks**

Evidence as of December 2026. Source markers such as [S2] refer to the source list at the end.

## How it works

**The layers form a chain, so a failure lower down travels upward.**

Identity hands a verified person to payments, payments hand money to an enabler such as a branchless agent, and data sharing draws on both identity and the payment history.

A failure at one handoff travels upward, and a strong upper layer cannot repair it. The friction sits at the handoffs: the NADRA check at cash out, the agent, the SIM that carries the OTP. Series 1 rated each layer on its own; this part follows two journeys through all of them, step by step.

### Pakistan's DPI has four layers, and people get stuck most often in the enablers {#four-layers}

UNDP describes digital public infrastructure as "a set of foundational digital systems" that enables "secure and seamless interactions between people, businesses and governments". It names three functions: proving who people are, fast and reliable payments, and safe data exchange [S1]. The G20 digital ministers in 2023 agreed on "a set of shared digital systems that should be secure and interoperable", with governance and community as core components [S2].

| Layer | In Pakistan |
|---|---|
| Identity | NADRA's CNIC and its biometric verification service (BVS) |
| Payments | Accounts and wallets, and Raast, the State Bank's instant payment system |
| Data sharing | Sharing a person's records with that person's consent. In finance this is SBP's draft Open Banking Regulations, a consultation draft whose comment period closed on 30 November 2026 [S21] |
| Enablers | Law, branchless agents, phones and networks, and grievance redress |

UNDP lists governance and safeguards as conditions for shared infrastructure [S1]. I treat them as a layer because people get stuck there most often.

### Five rules show how each layer depends on the one below {#five-rules}

These rules are my reading of how the layers connect in Pakistan.

1. **An account needs identity.** BISP issues the SIM that activates a wallet only to a beneficiary who brings an original CNIC and passes a biometric check [S7].
2. **A digital account needs a phone, and the phone needs identity.** PTA allows SIM activation only "after online verification from NADRA" [S18]. BISP pays only into the wallet linked to the SIM it issued [S8].
3. **Cash out needs a branchless agent, and the agent needs identity.** Withdrawal takes the original CNIC and a biometric check [S8]. When NADRA's link fails, the money is stuck [S15].
4. **Data sharing needs a payment history.** SBP's draft Open Banking Regulations cover only balances and transaction history [S20, s. 5.2, p. 5]. An account emptied on payday tells a lender little (analysis).
5. **Consent needs law behind it.** A permission is only as strong as the power to punish misuse. The draft ties data protection to SBP circulars [S20, s. 13(i), p. 11], and the national bill is still a draft [S23].

### Flow 1: a BISP payment can arrive in seconds and still fail at the agent {#flow-1}

The beneficiary, a woman, is enrolled in the Benazir Kafaalat programme; BISP pays women by design. The President's Secretariat reported in June 2026 that the quarterly stipend of Rs14,500 reaches 12 million households, with a planned rise to Rs18,000 from January 2027 [S4]. The Finance Division's Economic Survey counts 10.20 million beneficiaries of the cash transfer in FY2026, to March 2026 [S36, pp. 280 to 281], the figure Dawn also reported in August 2026 [S3]. One figure counts households and the other beneficiaries, and BISP's own website publishes no current count, so I report both.

#### Step 1. Identity: the beneficiary is enrolled {#flow-1-step-1}

Fingerprints are the weak point. In 2021 officials told a Senate committee that under 7 percent of beneficiaries could not be verified because of age and occupation, and were given 16 attempts before referral to a bank [S16].

#### Step 2. Identity to enablers: the beneficiary collects a SIM {#flow-1-step-2}

From November 2025, BISP began distributing 10.6 million free SIMs in three phases through its registration centres and tehsil campsites [S6]. Beneficiaries had to bring an original CNIC and a mobile phone [S7]. Friction: the process costs travel and time, and assumes a phone is already owned.

#### Step 3. Payments: the SIM opens a Social Protection Wallet {#flow-1-step-3}

Each beneficiary gets an individual account at one of six partner banks [S6] [S10]. In August 2026, BISP's Sindh director general said 94 percent of beneficiaries in Sindh had SIMs but about 30 percent were activated [S3].

By October 2026, BISP's Secretary reported 9.7 million SIMs activated and 9.3 million beneficiaries who had transacted through wallets [S5]. Activation seems to have caught up, as BISP counts it, but "transacted" probably includes cash withdrawal, so it does not show digital use (analysis).

#### Step 4. Payments: the government pays {#flow-1-step-4}

A Finance Ministry document reported that BISP payments moved directly to beneficiaries' wallets in July 2026. It said over 84 percent of government to person transaction volume, 39.5 million transactions, runs on Raast [S12].

Whether BISP credits themselves travel over Raast is not confirmed. In October 2025, reporting BISP's briefing to a National Assembly committee, Dawn wrote that funds would be held at the State Bank "before their transfer to beneficiaries through RAAST" [S11]. That was a plan.

I found no BISP, SBP or Finance Division document confirming that wallet credits move over Raast now. The State Bank's FY26 payments review does not mention BISP [S19], and the Finance Division's Economic Survey says partner institutions handle wallet creation, activation and transaction processing, without naming Raast [S36, p. 282]. The one official mention I found is narrower: a July 2025 SBP circular says that for BISP Sahulat bank accounts, piloted in eight cities, BISP will disburse "through RAAST/IBFT" [S37]. From 16 November 2026, payments from Asaan Assignment Accounts were to go through Raast and cheques on them stopped [S13] [S14]; those are government spending accounts, not BISP wallets.

#### Step 5. Enablers: an SMS confirms the money arrived {#flow-1-step-5}

BISP sends an SMS when funds land and another at withdrawal, and tells beneficiaries to quote the SMS if an agent underpays [S8]. Friction (analysis): the safeguard assumes the message is read on a phone the beneficiary controls. BISP warns that 8171 is its only official number [S10], a sign that fake messages circulate.

#### Step 6. Identity again: cash out at a branchless agent {#flow-1-step-6}

Withdrawal needs the original CNIC and a thumb check [S8]. On 11 March 2026, during Ramazan, a NADRA verification disruption in Charsadda suspended payments at several cash points. Dozens of men and women, elderly people among them, waited for hours and many went home without cash [S15].

Rule 3 in action: Raast and the wallet worked, the identity layer did not, and the payment was useless that day. A 2022 World Bank evaluation found that 9.5 percent of women paid under the biometric system reported having to return because of a long queue, and the share "very satisfied" fell from 72 to 54 percent [S17, pp. 14 and 16].

#### Step 7. Enablers: the agent hands over cash, minus deductions {#flow-1-step-7}

On 9 July 2026 the State Bank's Deputy Governor told the National Assembly's Standing Committee on Poverty Alleviation and Social Safety that "the transaction cost would be fixed at Rs. 280" for cash withdrawals from the wallet, while "online transfers and RAAST fund transfers would remain entirely free of charge" [S35] [S9]. The State Bank is to notify a schedule of charges every six months [S35]. By August, Dawn reported a standard Rs280 charge on each cash withdrawal [S10].

Rs280 is 1.9 percent of Rs14,500 (my calculation from [S35] and [S4]). But Dawn found agents in Sindh deducting Rs1,500 to Rs2,000 a payment, and in one case Rs11,620 [S3]. That is 10 to 14 percent of the stipend (my calculation from [S3]).

The World Bank's 2022 evaluation found 48 percent of endline households reported side payments, almost all to retail agents. It noted BISP's limited capacity to monitor agents in the field [S17, pp. 12 to 13].

#### Step 8. Enablers: the complaint {#flow-1-step-8}

BISP's helpline is 0800-26477 [S8]. In Sindh, the Integrated Grievance Management System did not hold details of the July 2026 disbursement, so officials could not check deduction complaints for that cycle [S3]. Friction: the grievance layer had no access to the payment layer's data.

#### Step 9. Payments: the better ending is spending inside the wallet {#flow-1-step-9}

Paying a shop by Raast QR avoids the agent, the Rs280 fee and the deduction. The rules already favour this: Raast transfers from the wallet are free [S35]. The Finance Ministry counts 1.73 million merchants actively using Raast QR [S12]. Friction: nothing I found measures how many BISP beneficiaries spend digitally.

| Step | Layer | Who fixes it |
|---|---|---|
| 1. Enrolment | Identity | NADRA, BISP |
| 2. SIM collection | Identity to enablers | BISP, PTA, mobile operators |
| 3. Wallet opening | Payments | BISP, partner banks |
| 4. Government pays | Payments | Finance Division, SBP, BISP |
| 5. Credit SMS | Enablers | BISP, operators |
| 6. Cash out check | Identity | NADRA, banks, BISP |
| 7. Cash and deductions | Enablers | Partner banks, BISP, SBP |
| 8. Complaint | Enablers | BISP, with partner banks feeding transaction records |
| 9. Spending in the wallet | Payments | SBP, banks, BISP |

### Flow 2: a data sharing request reuses every layer below it {#flow-2}

The customer is a small trader who wants a loan and agrees to let a lender see the account history. Every step below is in SBP's draft Open Banking Regulations, a consultation draft that is not law [S21].

#### Step 1. Enablers: the lender's partner is authorised {#flow-2-step-1}

SBP first grants in principle approval to an account information provider, which then tests with Raast Payments Pakistan in the sandbox; existing banks and payment firms give 30 days' notice [S20, s. 6, p. 6]. Friction (analysis): few providers at launch means few reasons to share.

#### Step 2. Data sharing: the customer sees the request {#flow-2-step-2}

The provider shows the bank name, account, duration, data type, purpose and, for payments, limits [S20, s. 7.1, p. 7]. Consent must be "explicit, specific and time-bound" [S20, s. 7, p. 7], but the draft sets no maximum duration (my reading of [S20]). Part 3 compares this gate with India, Brazil and the UK.

#### Step 3. Identity: NADRA BVS check {#flow-2-step-3}

The provider runs "NADRA BVS to verify customer identity" [S20, s. 7.2, p. 7]. The same layer failed in Charsadda [S15].

#### Step 4. Enablers: OTP to the registered number {#flow-2-step-4}

The bank sends a one time password to the customer's registered mobile [S20, s. 7.2, p. 7]. Friction (analysis): the step assumes the customer holds their own SIM; a shared or lost SIM breaks it, and a SIM registered to another family member sends the code to that person.

#### Step 5. Payments: MPIN in the bank's channel {#flow-2-step-5}

The customer authorises on the bank's platform with an MPIN or TPIN [S20, s. 7.3, pp. 7 to 8]. The journey now needs two apps or interfaces.

#### Step 6. Data sharing: the request travels through Raast {#flow-2-step-6}

Providers "shall use the centralized API Hub of Raast", with bilateral links also allowed for account information [S20, s. 5.4, p. 6]. Friction (analysis): one hub simplifies standards and statistics but becomes one point that must stay up.

#### Step 7. Payments: the bank returns the data {#flow-2-step-7}

It sends only balance and transaction history, from current, saving and "other account(s) used for payments" [S20, s. 5.2, p. 5]. Rule 4 bites here. If the account only receives a transfer and is emptied the same day, the lender sees one inflow and one withdrawal (analysis).

If the lender refuses or worsens terms because of the score, it must tell the customer and name the provider [S20, s. 11(iv), p. 10].

#### Step 8. Data sharing: the customer views or revokes {#flow-2-step-8}

Both bank and provider must offer an "online dashboard" of active and past consents; revocation through the dashboard takes effect when either receives it [S20, s. 7.4 and 7.5, p. 8]. The provider must delete or anonymise data within 30 days [S20, s. 13(ii), p. 11].

Friction: the draft names no offline route. Yet 46.1 million users are registered for IVR or call centre banking [S19, p. 9], and the State Bank's own Asaan Mobile Account works on basic phones without internet [S22].

#### Step 9. Enablers: redress {#flow-2-step-9}

Complaints must be acknowledged within an hour and disputes resolved within 30 days. The burden of proof sits with the bank and provider [S20, Annexure A, pp. 14 to 15; s. 8.2, p. 9].

#### Step 10. Enablers: law {#flow-2-step-10}

If data is misused outside the regulated chain, there is no data protection law to turn to. The bill has "sat in draft form since 2018" [S23] [S38].

| Step | Layer | Who fixes it |
|---|---|---|
| 1. Provider authorised | Enablers | SBP |
| 2. Consent request | Data sharing | See Part 3 |
| 3. NADRA BVS | Identity | NADRA |
| 4. OTP | Enablers | Banks, PTA, operators |
| 5. MPIN | Payments | Banks |
| 6. Raast hub | Data sharing | Raast Payments Pakistan |
| 7. Data returned | Payments | Banks, lenders |
| 8. Dashboard and revocation | Data sharing | Banks, providers, SBP |
| 9. Redress | Enablers | Banks, providers, SBP |
| 10. Law | Enablers | Parliament and the Ministry of IT and Telecom |

## Where the friction lies

**The flows break at the handoffs, not inside the layers.**

**Identity is called twice in Flow 1 and once in Flow 2, and each call can fail.** The Charsadda outage stopped payments that had already arrived [S15].

**The branchless agent is where value leaks.** Pakistan has 837,244 branchless banking agents [S19, p. 9]. Deductions of Rs1,500 to Rs2,000 [S3] are five to seven times the official Rs280 fee (my calculation from [S3] and [S35]). Side payments rose when biometric payments pushed women toward retail agents [S17, p. 12].

**Activation was the bottleneck, and the bottleneck may now be cash out.** Sindh's 30 percent activation in August [S3] against 9.7 million activated nationally in October [S5] suggests the problem is moving from opening wallets to what beneficiaries do with them (analysis).

**The grievance layer cannot see the payment layer.** The July cycle was missing from the complaints system [S3].

**The account base is thin, and thinnest for women.** In Findex 2024, 27.3 percent of adults had an account, 11.9 percent of women [S24, p. 121]. That survey predates BISP wallets. Flow 2 serves people with a payment history, and most women do not yet have one.

## How to mitigate it

**Four fixes, each aimed at a weak handoff.**

These are my proposals, not findings.

1. **Proposal: measure cash out and complaints, not only percent digital.** "Paid into a wallet" counts as digital even if every rupee leaves through an agent minutes later. BISP and SBP could publish, each quarter, the share of stipend withdrawn within a week, the share spent by QR or transfer, complaints received and resolved, and deductions reported.
   - **What changes for the customer:** problems at the agent, and complaints made, are counted and visible rather than lost.
2. **Proposal: make the agent fee visible.** Put "Fee Rs280. Nothing more." in the credit SMS and print it on the agent's receipt, with the helpline. The fee is fixed [S35]; beneficiaries should be able to check it.
   - **What changes for the customer:** the exact fee is known before reaching the agent, with proof in hand if more is taken.
3. **Proposal: plan for NADRA being down.** BISP already routes fingerprint failures to bank branches [S17, p. 17]. During an outage, a time bound fallback could let a beneficiary withdraw with an OTP on the BISP SIM plus CNIC, with later reconciliation. This needs NADRA, SBP and banks to agree on liability.
   - **What changes for the customer:** an outage no longer means a wasted trip and going home without the money.
4. **Proposal: make spending inside the wallet the default.** Raast transfers from the wallet are already free [S35]. Target Raast QR acceptance at shops near BISP campsites, and let bill payment run from the wallet.
   - **What changes for the customer:** a shop or a bill can be paid straight from the wallet, with no agent, no fee and no deduction.

### Evidence that these fixes work {#evidence-fixes}

Brazil's state bank opened 100 million digital social savings accounts by November 2020, with a virtual debit card and QR payments built in [S31]. By April 2021 its president said more than half of recipients spent the benefit before withdrawing [S32]. That is proposal 4, already tried at scale.

India and Brazil also show the identity to account handoff working at scale. India paired Aadhaar with Jan Dhan accounts, 59.09 crore by August 2026 and 32.92 crore held by women [S25], and credits direct benefit transfer and related reforms with Rs5.14 lakh crore in estimated gains to March 2025, mainly from removing duplicate and fake beneficiaries [S26]. Brazil checked aid applicants against more than 40 administrative registries and reached 68.3 million direct beneficiaries at its peak [S30].

Order matters too (analysis). Both countries made spending easy and built a large account base before data sharing launched. In India, person to merchant payments are 63 percent of UPI volume, 86 percent of them under ₹500 [S27]. At the end of 2025, Pix had 172 million individual users and Brazil's open finance 96.6 million customers [S33, p. 8]; gov.br had 175 million users, 83.4 million at the highest level [S29]; India's aggregators had fulfilled 627.60 million consents by October 2026 [S28]. Pakistan is doing these in reverse order.

## What changes for the customer

**The stipend arrives in full, and the payment history starts to count.**

Today a beneficiary may lose a trip to an outage, part of the stipend to an agent, and a complaint to a system that cannot see the payment.

Each payment made inside the wallet also builds the history that Flow 2 needs before a lender can learn anything from the account (analysis).

## Next

Part 3 sets out the consent mechanism in the identity, payments and data sharing layers, and compares SBP's draft Open Banking Regulations with India, Brazil and the UK.

## Limits

I would value other readings of the evidence.

## Sources

| # | Source | Type | Used for |
|---|---|---|---|
| S1 | [UNDP: Digital public infrastructure](https://www.undp.org/digital/digital-public-infrastructure) | Primary | DPI definition and functions |
| S2 | [UNDP: G20 Digital Ministers recognize DPI](https://www.undp.org/press-releases/g20-digital-ministers-recognize-digital-public-infrastructure-accelerator-global-goals) | Primary | G20 definition |
| S3 | [Dawn: Price of collecting BISP stipend](https://dawn.com/news/2021629/price-of-collecting-bisp-stipend) | Secondary | Deductions, Sindh activation, grievance gap, 10.2m beneficiaries (also in S36) |
| S4 | [President of Pakistan: First Lady briefed on BISP](https://president.gov.pk/first-lady-bibi-asifa-bhutto-zardari-briefed-on-benazir-income-support-programme-2) | Primary | Rs14,500 stipend, 12m households, Rs18,000 from Jan 2027 |
| S5 | [The Nation: First Lady reviews BISP initiatives](https://www.nation.com.pk/29-Oct-2026/first-lady-reviews-bisp-initiatives-stresses-financial-inclusion-women-s-empowerment) | Secondary | 9.7m SIMs activated, 9.3m transacted |
| S6 | [Business Recorder: 10.6m SIMs to be distributed](https://www.brecorder.com/news/amp/40393255) | Secondary | SIM rollout in three phases, individual accounts, interoperability |
| S7 | [ProPakistani: BISP rolls out new digital payment system](https://propakistani.pk/2025/11/18/bisp-rolls-out-new-digital-payment-system/) | Secondary | CNIC, phone, biometric check for SIM |
| S8 | [APP: BISP Digital Wallet to ensure transparent payments](https://www.app.com.pk/?p=1246347) | Secondary | SMS alerts, CNIC and biometric at cash out, helpline |
| S9 | [Profit: BISP beneficiaries to bear wallet cash withdrawal charges](https://profit.pakistantoday.com.pk/2026/07/10/bisp-beneficiaries-to-bear-digital-wallet-cash-withdrawal-charges-sbp-tells-na-panel) | Secondary | Rs280 fee, Raast transfers free |
| S10 | [Dawn: BISP introduces digital wallets](https://www.dawn.com/news/2025085) | Secondary | Six banks, Rs280 fee, 8171 |
| S11 | [Dawn: BISP opens 10 million digital wallet accounts](https://www.dawn.com/news/amp/1951050) | Secondary | Plan to transfer through Raast |
| S12 | [ProPakistani: Digital payments up by 300%](https://propakistani.pk/2026/10/16/digital-payments-up-by-300/) | Secondary | 84% of G2P volume on Raast, BISP to wallets, 1.73m QR merchants |
| S13 | [Radio Pakistan: Bilal Kayani calls for promotion of digital payments](https://radio.gov.pk/12-11-2026/bilal-kayani-calls-for-further-promotion-of-digital-payments) | Secondary | Asaan Assignment Accounts on Raast from 16 Nov |
| S14 | [Daily Pakistan: No more cheque payments after Nov 15](https://en.dailypakistan.com.pk/07-Nov-2026/no-more-cheque-payments-after-nov-15-as-pakistan-shifts-govt-transactions-to-raast) | Secondary | Scope of the cheque change |
| S15 | [Dawn: BISP beneficiaries suffer as Nadra verification disrupted in Charsadda](https://www.dawn.com/news/1981037) | Secondary | NADRA outage, 11 March 2026 |
| S16 | [Dawn: Senate body concerned over biometric issues](https://dawn.com/news/1661800) | Secondary | Under 7% fingerprint failures |
| S17 | [World Bank: Using Biometrics to Deliver Cash Payments to Women](https://documents1.worldbank.org/curated/en/099155004142238180/pdf/P1763410d1e1af00108e170e5754d04fed9.pdf) | Primary | Side payments, queues, satisfaction, branch fallback |
| S18 | [PTA: Biometric verification](https://www.pta.gov.pk/en/biometric-verification) | Primary | SIM needs NADRA verification |
| S19 | [SBP: Annual Payment Systems Review FY26](https://www.sbp.org.pk/assets/document/publications/Annual-Payment-Systems-Review-FY26.pdf) | Primary | Agents, IVR users, Raast bulk |
| S20 | [SBP: Open Banking Regulations (Draft)](https://www.sbp.org.pk/assets/document/Open_Banking_Regulations_for_Public_Consulatation_Draft.pdf) | Primary | Flow 2 steps |
| S21 | [SBP press release, 30 October 2026](https://www.sbp.org.pk/assets/documents/press-release/PR-30-October-2026.pdf) | Primary | Draft status, comment deadline |
| S22 | [SBP: Asaan Mobile Account scheme](https://www.sbp.org.pk/Finc/AMAscheme.html) | Primary | Accounts on any phone without internet |
| S23 | [Dawn: Pakistan's privacy debate](https://www.dawn.com/news/2021159) | Secondary | Data protection bill still a draft |
| S24 | [World Bank: Little Data Book on Financial Inclusion 2025](https://thedocs.worldbank.org/en/doc/be6615202d1f08a25855c8ac2d615122-0050012025/related/Little-Data-Book-2025-Web.pdf) | Primary | Account ownership |
| S25 | [PIB: 12 Years of PM Jan Dhan Yojana](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc_9716_20260827_14055201.pdf) | Primary | Jan Dhan accounts |
| S26 | [DBT Bharat: Estimated gains from DBT](https://www.dbtbharat.gov.in/static-page-content/spagecont?id=18) | Primary | DBT gains |
| S27 | [PIB: UPI completes 10 years](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2302657&reg=48&lang=2) | Primary | UPI merchant share |
| S28 | [Sahamati: Account Aggregator dashboard](https://sahamati.org.in/?p=2028) | Primary | AA consents and accounts |
| S29 | [Agência Gov: GOV.BR reaches 175 million users](https://agenciagov.ebc.com.br/noticias/202603/gov-br-alcanca-a-marca-de-175-milhoes-de-usuarios) | Primary | gov.br users and assurance levels |
| S30 | [World Bank: Lessons from Brazil's Auxílio Emergencial](https://documents1.worldbank.org/curated/en/099220101172240554/text/P17483609702e30c90b70f0a0d69d378aed.txt) | Primary | App registration, registry checks, 68.3m beneficiaries |
| S31 | [Mobile Time: Caixa reaches 100 million digital social savings accounts](https://www.mobiletime.com.br/coronavirus/04/11/2020/caixa-alcanca-a-marca-de-100-milhoes-de-poupancas-sociais-digitais/) | Secondary | Caixa Tem accounts, QR payments |
| S32 | [Jornal Contábil: More than half of beneficiaries spend aid digitally](https://jornalcontabil.com.br/noticia/mais-da-metade-dos-beneficiarios-gasta-auxilio-de-forma-digital/) | Secondary | Spending before withdrawal |
| S33 | [Banco Central do Brasil: Annual Report 2025](https://bcb.gov.br/content/publications/Annual_Report_docs/AR-2025.pdf) | Primary | Pix users, open finance customers |
| S34 | [State Bank of Pakistan: Raast](https://www.sbp.org.pk/dfs/Raast.html) | Primary | Raast as the instant payment system for individuals, businesses and government |
| S35 | [National Assembly of Pakistan: Standing Committee on Poverty Alleviation and Social Safety, 9 July 2026](https://na.gov.pk/en/pressrelease_detail.php?id=7921) | Primary | Rs280 cash withdrawal fee, Raast transfers free, charges notified every six months |
| S36 | [Finance Division: Pakistan Economic Survey 2025-26, Social Protection](https://www.finance.gov.pk/survey/chapter_26/16_Social_Protection.pdf) | Primary | 10.20m cash transfer beneficiaries to March 2026 (pp. 280 to 281); partner institutions process wallet transactions (p. 282) |
| S37 | [State Bank of Pakistan: BPRD Circular Letter No. 17 of 2025, BISP Sahulat Account](https://www.sbp.org.pk/bprd/2025/CL17.htm) | Primary | Pilot in eight cities; BISP disburses to these bank accounts through RAAST/IBFT |
| S38 | [Ministry of IT and Telecommunication: Personal Data Protection Bill 2018, draft](https://moitt.gov.pk/SiteImage/Legislations/PERSONAL-DATA-PROTECTION-BILL-July-18-Draft.pdf) | Primary | Bill published as a draft in 2018 |
