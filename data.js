// All listing copy, wireframe specs and research notes. Product claims were checked against
// Ideanote's published documentation on 14 December 2026; anything unverified is left out or flagged.
(() => {
const MS = 'https://learn.microsoft.com/en-us/';
const S = {
  rank: ['Teams Store ranking parameters', MS + 'microsoftteams/platform/concepts/deploy-and-publish/appsource/post-publish/teams-store-ranking-parameters'],
  valid: ['Teams Store validation guidelines', MS + 'microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/teams-store-validation-guidelines'],
  check: ['Submission checklist', MS + 'microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/submission-checklist'],
  name: ['Manifest: name', MS + 'microsoft-365/extensibility/schema/root-name'],
  desc: ['Manifest: description', MS + 'microsoft-365/extensibility/schema/root-description'],
  pc: ['Partner Center: effective listings', MS + 'partner-center/marketplace-offers/create-effective-office-store-listings'],
  find: ['Microsoft Support: find apps in Teams', 'https://support.microsoft.com/en-us/teams/apps-service/find-teams-and-personal-apps-in-microsoft-teams'],
  list: ['Current Ideanote listing', 'https://marketplace.microsoft.com/en-us/product/WA200003876'],
  robots: ['Marketplace robots.txt', 'https://marketplace.microsoft.com/robots.txt'],
  feat: ['ideanote.io: Microsoft Teams page', 'https://ideanote.io/feature/microsoft-teams-app'],
  cert: ['Microsoft Learn: Ideanote app attestation', MS + 'microsoft-365-app-certification/teams/ideanote-aps'],
  geo: ['Aggarwal et al., GEO (KDD 2024)', 'https://arxiv.org/abs/2311.09735'],
  google: ['Google: AI features and your website', 'https://developers.google.com/search/docs/appearance/ai-features'],
  openai: ['OpenAI: crawlers', 'https://developers.openai.com/api/docs/bots'],
  help: ['Ideanote help: Teams overview', 'https://ideanote.io/help/integrations-microsoft-teams-overview'],
  tab: ['Ideanote help: channel tabs', 'https://ideanote.io/help/add-ideanote-to-sidebar'],
  price: ['ideanote.io: pricing', 'https://ideanote.io/pricing'],
  sec: ['ideanote.io: security', 'https://ideanote.io/security'],
  gone: ['Microsoft Q&A: Employee Ideas app disappeared', MS + 'answers/questions/4418761/employee-ideas-app-disappeared'],
  review: ['Ideanote Teams product review', 'https://ideanote-teams-review-2026.ideanote-9275.chatgpt.site/'],
  notif: ['Ideanote help: notifications', 'https://ideanote.io/help/notifications'],
  custom: ['Ideanote help: custom notifications', 'https://ideanote.io/help/custom-notifications'],
  pa: ['ideanote.io: Power Automate', 'https://ideanote.io/feature/microsoft-power-automate'],
  html: ['Partner Center: supported HTML tags', MS + 'partner-center/marketplace-offers/supported-html-tags'],
  pcheck: ['Partner Center: publishing checklist', MS + 'partner-center/marketplace-offers/checklist'],
  mdq: ['Microsoft Q&A: Markdown in the manifest description', MS + 'answers/questions/1852279/long-description-in-teams-app-manifest-json-with-m'],
  mural: ['Microsoft: Mural on Teams', 'https://www.microsoft.com/en-us/microsoft-365/blog/2023/04/10/4-ways-isvs-like-mural-increase-revenue-and-retain-customers-on-microsoft-teams/'],
  usage: ['Partner Center: Teams apps usage', MS + 'partner-center/insights/teams-apps-usage'],
};

const NEED = `
## What you need
- An Ideanote workspace. Free plan, then fair pricing that scales with your number of users, support included. [Get started free or book a demo](https://ideanote.io/pricing).
- A workspace Owner connects your Microsoft 365 tenant once; your Teams admin may need to approve the app.
- Colleagues sign in with their Microsoft work account, with no import or invitation.

[Setup guide](https://ideanote.io/help/integrations-microsoft-teams-overview) · [Security](https://ideanote.io/security) · [Support](https://help.ideanote.io)`;

const ALL_WARN = [
  'The app name is also what existing users see in their Teams app bar. Check how a longer name truncates before changing it.',
  'None of the four frames is a mobile view. Buyers say a phone can be the main work device, and Microsoft suggests a mobile screenshot (good to fix). Use the free fifth slot for it.',
];
const ALL_FINE = ['States the account requirement, admin approval, a limitation and a help link, as validation requires. First mention reads “Microsoft Teams”.'];
const RATING = '3.5 out of 5 · 21 ratings';
const foot = (cats) => [['Publisher', 'Ideanote ApS'], ['Works with', 'Microsoft Teams'], ['Categories', cats], ['Pricing', 'Free plan · scales with users']];

const collection = 'Cost-Saving Ideas';
const idea = 'Reuse shipping boxes';
window.DATA = {
  date: '14 December 2026',
  start: 'b',
  publisher: 'Ideanote ApS',
  limits: { name: 30, short: 80, long: 4000, words: 500, shots: 5 },
  lede: 'One proposal, shown next to today’s listing: name the category, show one idea travelling from a question to a decision, and answer the questions buyers and IT admins actually ask. The target is first place for “idea management” in Teams app search, where Ideanote is 4th today.',
  cardNote: 'Observed in Marketplace’s page code: a card with a rating clamps the excerpt to about one line, so only the first few words are sure to show.',
  webNote: 'Observed: the page title is the listing title plus “| Microsoft Marketplace” and the meta description is the short description. Search engines can rewrite both.',

  concepts: [
    {
      id: 'current', tab: 'Current', tabSub: 'Live listing', raw: true,
      name: 'Ideanote',
      short: 'Collect, develop and manage ideas with goal-driven innovation.',
      ratingLine: RATING,
      kicker: 'Baseline', hyp: 'A known brand with a full feature set will be recognized and chosen.',
      audience: 'Unclear. The description names teams, startups, mid-market and enterprise across a dozen functions.',
      intent: 'Only 4th for “idea management”, its core category term, in a field of 22 Teams apps and behind a listing with a single rating. 1st for “innovation challenges” and 3rd for “innovation management”. Absent for every suggestion-box query.',
      trade: [
        'The title carries no category words, so a result card, a browser tab and a search snippet all read just “Ideanote”.',
        'The reader meets setup steps and a 31-item feature list before the one concrete example.',
        'Last updated 9 August 2024 (version 1.1.0).',
      ],
      metaNote: 'Live keywords are three single words. Competitors use phrases such as “idea management” and “idea box”.',
      kw: ['innovation', 'idea', 'management'],
      cats: 'Collaboration, Productivity · Industry: Manufacturing & Mobility',
      foot: [['Publisher', 'Ideanote ApS'], ['Works with', 'Microsoft Teams'], ['Categories', 'Collaboration, Productivity'], ['Pricing', 'Additional purchases required']],
      warn: [
        'The Marketplace copy of the description is Markdown in a field that takes HTML. It has no heading, bold, list or link tags, so asterisks and bracketed links show as plain characters on the web, as in this preview. Inside Teams, which reads the manifest, the same Markdown should render.',
        '“2.000+ other businesses”: we could not find this count on Ideanote’s current website. Verify or remove.',
        '“Built in collaboration with Microsoft”: no public basis found, and validation rejects wording that implies co-branding.',
        '“Unpaid plan available”: the current pricing page shows one paid plan and a trial, no free plan.',
        '“Leaderboard and Gamification”: leaderboards exist as charts; there is no points or badge system.',
        'Screenshot 2 says “Ideate right inside of conversations”. The documented integration is tabs and personal notifications, not a chat or message action.',
        'The three screenshots carry no captions in the listing data, and their content is unreadable at store size.',
      ],
      long: `With Ideanote you can engage your people in innovation and efficiently manage ideas right inside Microsoft Teams.

Collect, develop and prioritize ideas with a powerful platform that offers the structure and process you need to innovate faster and more effectively. Thoughtworks, Stanford and 2.000+ other businesses of all sizes - from small teams to Enterprises - use Ideanote to make ideas matter.

The Ideanote for Teams integration is built in collaboration with Microsoft.

**Easy Setup**
1. Add Ideanote to the Sidebar
2. Click 'Connect Ideanote with Microsoft Teams' on behalf of all tenant users
3. Login to your Ideanote workspace as an admin or create a new workspace.
4. Add Ideanote to channels or tabs where you work with ideas.

Trial available, unpaid plan available, support included.

**Use Cases**
* *Idea Campaigns* - launch idea challenges on specific topics.
* *Idea Management* - collect, develop, evaluate and track ideas.
* *Employee Engagement* - engage employees in shaping the future of your business and make them feel part of something bigger.
* *Continuous Improvement* - use Ideanote for lean, agile or kaizen workflows that let you spot and implement incremental improvements,
* *Brainstorming* - real-time ideation during meetings, video calls or asynchronous with remote teams.
* *Open Innovation* - involve customers, partners or external stakeholders in submitting solutions.
* *Innovation Management* - manage your innovation portfolio with advanced ROI analytics.

**How it works:**
1. Create an idea collection for example on 'Cost Saving'.
2. Invite people or groups to submit ideas, comment, vote and more.
3. See ideas flowing in and the best ideas bubbling to the top.
4. Implement ideas and track your impact.
5. Add automations and integrations to save time.

**Features**
* Idea Collections
* Custom Idea Form Fields
* Search, Sort and Filter Ideas
* Share, Like, Comment, Rate, Assign, Review
* Innovation Funnel
* Drag & Drop Kanban
* Custom Views incl. List View
* Bulk Actions
* Hidden Ideas & Activities
* Anonymous Ideas
* Tags and Mentions
* Status Labels
* Video Upload and Attachments
* Access, Permissions and Roles
* User Groups
* Real-Time Notifications
* Works on Mobile (iOS and Android)
* Custom Evaluation and Prioritization
* Leaderboard and Gamification
* Insights, Trends and ROI Analytics
* XLSX. Exports
* 100+ Integrations
* Automations
* Translation of Ideas
* Idea Linking
* Visual Idea Cluster
* AI Duplicate Detection across Languages
* AI Suggestions and Idea Generation
* Custom Branding
* Custom Fonts and Colors, Domain
* SSO Single Sign-On
* Microsoft Power Automate

**Languages and Benefits**
Available in Spanish (captura de ideas), French (recueillir des idées), German (ideen sammeln), Italian (raccogliere idee), Portuguese (coletar ideias), Dutch (ideeën verzamelen), Finnish, Swedish, Norwegian, Danish, Hungarian, Czech, Korean, Japanese, Vietnamese, Thai and Simplified Chinese.

Used by Teams, Early Stage, Startups, Mid-Market and Enterprise in Leadership, Customer Success, Sales, Consulting, Retail, Healthcare, Manufacturing, Nonprofits, Education and more.

Companies use Ideanote to identify challenges, reduce costs, invent products, achieve strategic goals, stay resilient in times of crisis, master digital transformation and lead with a better customer experience.

This app may contain AI-generated content. If you have any objections or feedback to AI-generated content please contact us at hello@ideanote.io.

[Go to our support page](https://help.ideanote.io)

[Request a free demo](https://ideanote.io/demo)`,
      shots: [
        { h: 'Give your innovation a home.', kind: 'stats', bar: 'Ideanote · **Home** · Feed · Ideas · Insights', tiles: [['', 'Collection'], ['', 'Collection'], ['', 'Collection']], rows: ['Human Resources'], job: 'Shows where Ideanote lives: the whole workspace in the personal app.', say: 'Today’s first image. It shows a gallery of collections and a slogan, not something a person does.', see: 'A full window. At store size the collection titles are too small to read.' },
        { h: 'Ideate right inside of conversations.', kind: 'card', bar: 'Brainstorm · Posts · **Future Proofing**', title: 'Select view', lines: 3, chips: ['Back', '*Save'], note: 'tab setup dialog', job: 'Shows a channel tab being configured.', say: 'The caption promises ideas inside conversations; the image shows a settings dialog for a tab.', see: 'A dialog over a busy channel. The idea content behind it is unreadable.' },
        { h: 'Collaborate on ideas from anywhere.', kind: 'phones', bar: '', screens: ['Home', 'Insights'], job: 'Shows two mobile screens.', say: 'Mobile availability. Useful, but no frame shows what happens to an idea after it is submitted.', see: 'Two tilted phones with small text.' },
      ],
      serp: {
        q: 'Search: idea management', webq: 'idea management app for microsoft teams',
        webTitle: 'Ideanote | Microsoft Marketplace', webSnip: 'Collect, develop and manage ideas with goal-driven innovation.',
        aiq: 'What is a good suggestion box app for Microsoft Teams?',
        ai: 'An assistant answering this today has little to quote. The listing’s first sentence is ==“With Ideanote you can engage your people in innovation and efficiently manage ideas right inside Microsoft Teams.”== It never says “suggestion box”, and it does not state what kind of product Ideanote is in a sentence that stands alone.',
        aiNote: 'The Marketplace page returned an access challenge to non-browser fetchers when we tested it, so assistants are more likely to read ideanote.io and third-party roundups.',
      },
    },

    {
      id: 'b', tab: 'Proposed', tabSub: 'Ideanote - Idea Management',
      name: 'Ideanote - Idea Management',
      short: 'Idea management software with AI and automation to prioritize employee ideas.',
      ratingLine: RATING,
      kicker: 'Positioning', hyp: 'Own the category, then show what sets Ideanote apart inside it: AI and automation that do the routine work, impact you can report, and hosting and languages for global organizations.',
      audience: 'Innovation managers, operations leaders and team leads who have decided they need a process for employee ideas and are comparing options. Their IT admin reads the same page before approving it.',
      intent: 'Target: **first place for “idea management”**, where Ideanote is 4th of 22 today. Also “idea management software” (15th), “employee ideas” (9th) and “suggestion box” (absent), while holding “innovation challenges” (1st) and “innovation management” (3rd).',
      trade: [
        'It leads with the category, then the pain: ideas get lost after submission. The same promise returns in the second screenshot.',
        'Existing users will see a longer name on their app. “Idea Management” is neutral enough to fit a suggestion box, a challenge or an improvement program, which matters because customers have asked for the app name to match their own program.',
        'It is longer than Microsoft’s guidance and uses nearly the whole 4,000-character manifest allowance. The guidelines list “exceed 500 words” as a must-fix; a 547-word listing is live, and this one is about 550. If a reviewer objects, cutting the 24 language names to six brings it close to 500.',
        'Several sentences are written for the store’s literal search (idea hub, idea portal, idea box, employee voice, idea tracking). They read as lists. That is a deliberate trade of polish for coverage.',
        'The short description carries “idea management software”, “AI and automation”, “prioritize” and “employee ideas” in 77 characters. It no longer lists the collect, rate and track steps; those are in the body.',
        'Use cases are named in the words people search for, one mention each. That gets the listing into those result sets; it does not by itself win them.',
        'Wording cannot close the ratings gap: the current leader has 854 ratings against 21.',
      ],
      metaNote: 'Three keyword phrases instead of three single words. “Suggestion box” takes the third slot because that search returns five apps and none is Ideanote; “innovation management” stays in the description, which Marketplace search also reads. Suggested full name, which has room for both target phrases: Ideanote - Idea Management for Employee Ideas.',
      kw: ['idea management', 'employee ideas', 'suggestion box'],
      cats: 'Collaboration, Productivity, Workflow and business management (confirm names in Partner Center)',
      foot: foot('Collaboration, Productivity'),
      warn: [
        'The app name is also what existing users see in their Teams app bar. Check how the longer name truncates before changing it.',
        'The name now uses a hyphen, as the current category leader does. We have not tested whether a hyphen changes how search matches “idea management”.',
        'Frame 1 uses a fictional ACME Inc. workspace cover. Capture Home in desktop and mobile Teams. The avatar pointers are editorial artwork outside the app. They do not represent live cursors or presence.',
        'Frame 2 enlarges a sample comment beside a mobile Teams alert. Confirm the delivery surface, wording and tap destination in the client. Capture the comment on the idea if the alert only shows a preview.',
        'Frame 3 is a collage of three separate captures. Use the Cost-Saving Ideas board and two Analytics charts for that collection. Configure a realized savings field and use demo data for all three views.',
        'Frame 4 groups workflow steps for readability. Verify the AI summary and classification, routing condition and personal Teams notification in a working automation before capture.',
        'Frame 5 still implies a comparison through the two narrow columns. For submission, use the actual workspace with its navigation visible if the comparison or lack of product UI poses a validation risk.',
        'Confirm what “AI and Copilot MCP” covers before submitting frame 5. This line is still unverified.',
        'Four claims rest on confirmation from the Ideanote team, not on the public pages we read: Saudi Arabia hosting, AI scoring, tagging and sentiment analysis, like-threshold automations, and automatic ROI. Make sure the security page and help docs say the same before submitting, because reviewers and buyers will check.',
        '“GDPR compliant” follows the wording on ideanote.io. The security page is more careful (“maps its privacy program to GDPR requirements”). Use the phrase your legal team accepts.',
        '“Easy-to-use” is a claim a reviewer could ask to be supported. Competitors use it freely.',
        'The description names IKEA, Toyota and Veeam and cites two results from ideanote.io case studies: Enreach (1,500+ ideas) and Usiminas ($15 million potential impact). Confirm the figures are current and that each customer agrees to be named in a store listing.',
        'The free plan is now advertised, as three competitors do. Make sure ideanote.io/pricing shows it, since that is where the link goes.',
        '“Free trial” and “book a demo” are in the copy because five competitor listings use “free trial”. Confirm the trial is free of charge.',
        'There is no video yet. Microsoft recommends one, and the large listings we checked all have one.',
        'The short description opens with “Idea management”, which also appears in the name. Microsoft says a summary should not repeat the name. A reviewer could flag it; a fallback is “Collect, rate and track employee ideas with AI, automation and impact reporting.”',
        'Microsoft’s Teams guidance suggests around 1,000 characters for the long description; Partner Center says most users read 300 to 500 words. This one follows the second.',
      ],
      fine: ['Supplied in both formats Microsoft asks for: Markdown for the manifest and HTML for Partner Center, using only documented tags. Both are below the preview.', 'States the account requirement, admin approval, limitations, a help link and a security link, as validation requires. First mention reads “Microsoft Teams”.', 'Five screenshots, one of them mobile, each with a caption. The first sentence and the language list satisfy the audience and language-dependency rules.'],
      long: `Ideanote is easy-to-use idea management software that runs natively inside Microsoft Teams. Too often, employee ideas get lost after they are submitted. With Ideanote, people share ideas in channels they already use, reviewers evaluate and prioritize ideas, and authors can get updates in Teams.

Used by teams at IKEA, Toyota and Veeam. Enreach collected 1,500+ ideas; Usiminas identified $15 million in potential impact.

## In Microsoft Teams
- **Channel tab.** Add one idea collection, or only its submission form, to a channel.
- **Personal app.** Open your branded idea collections, ideas and analytics in Teams on desktop or mobile.
- **Notifications.** Real-time Teams notifications for comments, likes and status changes, plus custom notifications from automations. Notifications are personal; posting to a channel requires Power Automate.

## Use cases
Innovation managers, operations leaders and team leads manage ideas with Ideanote:
- **Idea management.** One idea management platform, idea hub and idea portal to collect, develop, shortlist and track employee ideas.
- **Employee suggestion box.** A digital suggestion box or idea box for employee ideas, employee feedback and employee engagement. Collections can accept anonymous ideas, so people feel heard.
- **Innovation challenges.** Idea challenges, idea campaigns and hackathons for brainstorming, ideation and crowdsourcing around one question.
- **Continuous improvement.** Lean and kaizen programs that collect cost-saving ideas from frontline teams.
- **Innovation management.** Innovation management software with an idea pipeline, stage gates, a portfolio and trend management, plus open innovation with customers and partners.

## Managing ideas your way, start to finish
- **Collect.** Ask a question such as "How can we cut waste and costs?" in a customizable form. Colleagues submit and share ideas, comment and vote with likes.
- **Rate.** Reviewers score and rank ideas against your criteria, so the best rise.
- **Decide.** Move ideas through your own phases on a kanban board, transparent, with idea tracking and a named owner.

## AI and automation
- **AI, when you want it.** AI can summarize, score and tag ideas, find duplicates and translate ideas for each reader. Admins control each AI feature.
- **Workflow builder.** Automated workflows from triggers, conditions and actions: route a new idea to the right reviewer, move it forward at 10 likes, send scheduled reminders.

## Measure impact
Reports and dashboards show progress against each goal, with insights, trends, gamification and leaderboards on engagement. Set up expected and realized value once, and ROI is tracked automatically.

## Enterprise, privacy and languages
Secure and enterprise-ready: SOC 2 Type II audited and GDPR compliant, with data residency in the EU, the US, Canada, the UAE or Saudi Arabia and AI processing in the same region. Includes single sign-on (SSO), SCIM, roles and permissions, and integrations through Microsoft Power Automate and Zapier.

The interface follows each person's Teams language and is available in 24 languages: Arabic (right-to-left), Chinese (Simplified and Traditional), Czech, Danish, Dutch, English, Finnish, French, French (Canada), German, Greek, Hungarian, Italian, Norwegian, Polish, Portuguese (Brazil), Slovak, Slovenian, Spanish, Swedish, Thai, Turkish and Vietnamese.
${NEED}`,
      shots: [
        { kind: 'home', h: 'Collect ideas in Microsoft Teams', brand: 'ACME Inc.',
          collections: [[collection, 24, 'piggy-bank-ff9c804e'], ['Customer Feedback', 32, 'speech-bubbles-and-starburst-97678c24'], ['Greener Workplace', 18, 'sprouting-plant-f5c70e1a']],
          job: 'Open the Ideanote app in Teams and show a company’s own idea collections on desktop and mobile.', say: 'A branded workspace gives employees one place to find challenges and contribute ideas.', see: 'The selected Ideanote icon in the Teams sidebar and the ACME Inc. cover on both devices. Cost-Saving Ideas is the collection Maya contributes to.' },
        { kind: 'reply', h: 'See what happens to your idea', idea, comment: 'Maya, we’ll try reusing boxes for internal shipments on Monday.',
          job: 'Show Maya getting a personal Teams alert and reading Priya’s reply.', say: 'A contributor can hear who picked up the idea and what happens next.', see: 'Priya’s comment gives a concrete next step and a date. The text is an example.' },
        { kind: 'pipeline', h: 'Track ideas from review to impact',
          collection, phases: [['In review', 'LED lighting', 'Score · 4.2 / 5'], ['In pilot', 'Bulk orders', 'Owner · Leo'], ['Implemented', idea, '$12k saved']],
          implemented: 12, total: 24, savingsByMonthK: [6, 9, 14, 12, 19, 24],
          job: 'Show how ideas move through review and what the collection delivers.', say: 'Teams track individual ideas on a Kanban board and report progress and savings in Analytics.', see: 'Maya’s idea saved $12k in this example. The two charts behind the board cover the whole collection. These are separate views with sample data.' },
        { kind: 'route', h: 'Build your innovation machine',
          summary: 'Reuse boxes for internal shipments.', category: 'Shipping',
          routes: [['Shipping', 'Priya', 'Operations'], ['Billing', 'Leo', 'Finance']],
          job: 'Show how AI and automation turn a new idea into a summary and a Teams notification for the right reviewer.', say: 'AI summarizes and categorizes the idea. Routing rules decide who gets a personal notification in Teams.', see: 'Follow the solid line. Maya’s idea goes to Priya in Operations. Billing ideas take the other path.' },
        { kind: 'check', h: 'Full idea management in Teams',
          rows: [
            'Fully featured idea management workspace',
            'Channel tabs and submission forms',
            'Desktop and mobile access',
            'Challenges and suggestion boxes',
            'Anonymous ideas',
            'Voting, custom phases and review criteria',
            'Impact and ROI dashboards',
            'Visual automation builder and routing rules',
            'AI summaries, scoring and tagging',
            'AI duplicate detection',
            'Custom Teams notifications',
            'Scheduled reminders',
            'Microsoft sign-in without invitations',
            'Roles and permissions',
            '24 languages, including right-to-left Arabic',
            'Hosting in the EU, US, Canada, UAE and KSA',
            'AI and Copilot MCP',
          ],
          job: 'Show the breadth of the workspace in Teams.', say: 'Run challenges, evaluate ideas, automate reviews and measure impact inside Teams.', see: 'Follow the check marks down the Ideanote column. Expand the list below to read every row without the fade.' },
      ],
      serp: {
        q: 'Search: idea management', webq: 'idea management app for microsoft teams',
        webTitle: 'Ideanote - Idea Management | Microsoft Marketplace', webSnip: 'Idea management software with AI and automation to prioritize employee ideas.',
        aiq: 'Which idea management tools work inside Microsoft Teams?',
        ai: '==Ideanote is idea management software that runs inside Microsoft Teams.== Employees submit ideas to a shared collection, colleagues discuss and rate them against criteria, and managers accept and assign them. AI scores and tags ideas, catches duplicates and shows content in each reader’s language, automations move ideas between phases, and an Impact dashboard reports ROI. Workspaces can be hosted in the EU, US, Canada, UAE or Saudi Arabia, and the interface supports 24 languages including Arabic. It requires a paid Ideanote workspace; a trial is available.',
        aiNote: 'Category and place are in the first sentence, and each later section states plain facts (regions, languages, requirements) that a model can quote. The same sentences should appear on ideanote.io, which assistants can fetch.',
      },
    },
  ],

  rec: `
<p class="big">Publish this listing with one goal: first place for “idea management”.</p>
<p>Ideanote is 4th for the term that names its own category, in a field of only 22 Teams apps, and one of the three listings above it has a single rating. The proposal puts the exact phrase in the name, the short description, the keywords and the first sentence.</p>
<h3>Why this should work</h3>
<ul>
<li><b>No listing in that result set has the phrase in its name.</b> Where a name matches the query, it leads: “Innovation Management Q-360” is first for “innovation management” and an app named “Polls” is first for “polls”.</li>
<li><b>Ratings do not decide this search.</b> Miro has more than 13,000 ratings and is 18th for “whiteboard”. The apps above it have the word in their name.</li>
<li><b>The three listings above Ideanote all use “idea management” as a keyword phrase.</b> Ideanote’s keywords are the separate words “innovation”, “idea” and “management”.</li>
<li><b>One caution.</b> Another listing has the keyword phrase and still sits 5th, and field weights are not published. This is a strong hypothesis, not a guarantee.</li>
</ul>
<h3>What changes from today</h3>
<ul>
<li><b>Name and short description</b> say the category instead of a brand and a slogan. These are the only two fields shown before a click, and they become the web page title and snippet.</li>
<li><b>The description</b> replaces a 31-item feature list with eight short sections. It opens with use cases in the words people search for, then covers AI, automation and notifications, measuring impact, and regions and languages.</li>
<li><b>Length follows the phrases, not the other way round.</b> Across ten categories, longer descriptions do not rank better; the query in the name and exact phrases in the body do. The proposal runs slightly past Microsoft’s 500-word rule, which longer live listings show is not enforced, and every added word carries a phrase customers or searchers use.</li>
<li><b>The formatting will render in both places.</b> Microsoft asks for Markdown in the app manifest and HTML in Partner Center. Today the Marketplace listing holds Markdown, so its headings, bullets and links show as asterisks and brackets. The proposal comes in both formats.</li>
<li><b>Three unverified claims are gone:</b> the customer count, “built in collaboration with Microsoft” and the free-plan line.</li>
<li><b>Five screenshots, one job each:</b> a branded collections home on desktop and mobile, a personal Teams alert, a Kanban board in front of two Analytics charts, an AI workflow that routes ideas and alerts reviewers, and the full Teams workspace checklist.</li>
</ul>
<h3>How to read the result</h3>
<ul>
<li>The store has no split test. Publish, record the date, and compare before and after.</li>
<li>Re-run the same Marketplace queries a few weeks later and compare with the table in the research section. First for “idea management” is the pass mark.</li>
<li>If Ideanote is not first, the remaining gap is most likely usage and ratings, which wording cannot change.</li>
<li>Judge the business result on activation, not installs: connected tenants that reach a first idea and a second participant within seven days. Watch the rating.</li>
</ul>
<h3>Do alongside</h3>
<ul>
<li><b>Ratings.</b> 3.5 from 21 ratings, with eleven five-star and five one-star, against 4.4 to 4.7 for direct competitors. Ask active customers for a review.</li>
<li><b>Mirror the first paragraph on ideanote.io’s Teams page.</b> Assistants could not fetch the Marketplace page in our test, and they can fetch ideanote.io.</li>
<li><b>Add a short video.</b> Microsoft recommends a 60 to 90 second one, and the large listings we checked all have one.</li>
<li><b>Refresh Microsoft’s public attestation page for the app</b>, which still shows the old tagline from August 2024.</li>
</ul>`,

  research: [
    {
      title: 'How Teams apps are found, and what a listing controls',
      items: [
        { tag: 'Documented', text: 'Microsoft names four ranking inputs for the Teams Store: historical usage (globally and inside the organization), user engagement, app quality including ratings and reviews, and audience relevance by language and license type. It says the list is not exhaustive and applies only to some store surfaces.', src: [S.rank] },
        { tag: 'Documented', text: 'Limits: short name 30 characters, full name 100, short description 80, long description 4,000. Validation lists a long description over 500 words as a must-fix and recommends about 1,000 characters. Up to five screenshots at 1366 × 768, each with a caption, showing the real UI.', src: [S.name, S.desc, S.valid, S.check] },
        { tag: 'Documented', text: 'An app name must not use “Teams” or another Microsoft product name, and common nouns should be paired with the publisher’s name. So “Idea management for Microsoft Teams” cannot be a title; “Ideanote - Idea Management” can.', src: [S.valid] },
        { tag: 'Documented', text: 'The short description should be one sentence, lead with the most important information, include words customers search for, and not repeat the app name or use the word “app”. It must not be repeated inside the long description.', src: [S.valid, S.desc] },
        { tag: 'Documented', text: 'The long description must state limitations and account requirements, identify the audience, include a help link, and avoid unsourced superlatives, competitor comparisons and wording that implies Microsoft co-branding.', src: [S.valid] },
        { tag: 'Documented', text: 'Inside Teams, people also meet apps through “Built for your org” and through apps colleagues already use in shared chats and channels. Admins can pin apps. A listing does not control these.', src: [S.find] },
        { tag: 'Observed', text: 'The 500-word rule is not enforced consistently. Among the live listings we pulled, one has 547 words and was updated in November 2026; two more sit at about 495. None exceeds 4,000 characters of text, while two store more than 4,000 characters once HTML tags are counted, so the cap appears to apply to the text and not the markup.', src: [S.valid] },
        { tag: 'Observed', text: 'Marketplace search matches the long description, not only the name. Ideanote appears for “kaizen” (2nd of 2 results), a word found only once, deep in its long description. Queries with no matching word anywhere, such as “suggestion box”, do not return it.', src: [S.list] },
        { tag: 'Observed', text: 'Every listing we inspected carries exactly three search keywords. Ideanote’s are “innovation”, “idea” and “management”. One competitor ranks first for “crowdsourcing” with that word as a keyword.', src: [] },
        { tag: 'Observed', text: 'A Marketplace result card shows icon, name, publisher, excerpt and rating. The page code clamps the excerpt to roughly one line when a rating is present. The web page title is the listing name plus “| Microsoft Marketplace”, and the meta description is the short description.', src: [S.list] },
        { tag: 'Observed', text: 'For “idea management” the order is Ideas - Employee Ideas (854 ratings), Ideawake (1 rating), Brightidea (214), then Ideanote (21). All three above carry “idea management” as a keyword phrase, and Ideawake also has it in its short description. Ideanote has neither.', src: [S.list] },
        { tag: 'Observed', text: 'Ratings do not decide position in this search. Miro has more than 13,000 ratings and “whiteboard” as a keyword, yet is 18th for “whiteboard”; the apps above it have the word in their name. Polly is 4th for “poll” and 22nd for “polls”, where an app named “Polls” leads.', src: [] },
        { tag: 'Documented', text: 'The description is authored twice. For the app manifest, Microsoft’s Teams guidance says “Use Markdown to format your description.” For the Partner Center listing, it asks for “a long description of your app with HTML formatting” and warns that there is no preview, so formatting mistakes can mean another review. The two must match.', src: [S.valid, S.pcheck] },
        { tag: 'Documented', text: 'Supported HTML tags for Marketplace descriptions: bold, italics, line breaks, paragraphs, bulleted and numbered lists, and headings h1 to h6. Links are not in that table, but validation asks for hyperlinked help and sign-up details and several live listings use link tags.', src: [S.html, S.valid] },
        { tag: 'Observed', text: 'Ideanote’s Marketplace description contains only paragraph tags, with headings, bullets and links typed as Markdown. The listings with visible structure use HTML tags there: Sideways 6, Ideawake, IdeaScale, Miro and Polly. Brightidea, Hives and Viima use plain paragraphs. One other listing has the same literal-asterisk problem.', src: [S.list] },
        { tag: 'Observed', text: 'Microsoft staff have confirmed that Markdown links in a manifest description render in Teams. The Teams admin center did not render them until a late-2024 update for store apps. We did not view Ideanote’s listing inside a Teams client.', src: [S.mdq] },
        { tag: 'Documented', text: 'Microsoft sends people an email with a review link soon after they acquire an app, and advises asking for a rating inside the product once users have explored it, not too often.', src: [S.pc] },
        { tag: 'Hypothesis', text: 'Words in the name and excerpt weigh more than words in the body. The listings that lead generic queries have the query in their name or excerpt, and a listing with one rating outranks Ideanote for “idea management”. Field weights are not published, so this stays a hypothesis until a change is tested.', src: [] },
        { tag: 'Observed', text: '**How the leaders are built.** For “idea management”, the first-placed listing has the phrase as a keyword and three times in its body; the second has it in the short description, keyword and body. For “employee ideas”, all of the top four have the phrase in the short description and none relies on the body. The leaders are short: 145 to 303 words, against 490 for Ideanote today. Four of the top five have a video. The leader names six customers with results.', src: [] },
        { tag: 'Observed', text: '**How the proposal now compares.** “Idea management”: name, short description, keyword and three times in the body, more places than any listing in that result set. “Employee ideas”: short description, keyword, first screenshot and three times in the body. It still trails the leader on ratings (854 against 21), on video, and on having “employee ideas” in the name, which will not fit beside “idea management” in 30 characters.', src: [] },
        { tag: 'Observed', text: '**What the rewrite restored from the original.** A term-by-term comparison showed the proposal had dropped words the current listing may rank for. Restored: mobile, evaluate, prioritize, implement, platform, capture, kanban, funnel, portfolio, agile, translate, insights, trends, integrations, free trial and demo. Added from competitor listings: “best ideas”, “employee engagement” as an exact phrase, “organization” and “natively”. Still dropped: industry names, gamification, custom branding, attachments, mentions and the per-language phrases, which there is no room for within 500 words.', src: [] },
        { tag: 'Observed', text: '**Longer descriptions do not rank better.** Across ten queries (whiteboard, poll, meeting recording, task management, note taking, survey, project management, time tracking, idea management, employee ideas), taking the top 20 results of each, description length and rank show no consistent relationship: the correlation runs from slightly favoring shorter listings (whiteboard, employee ideas) to slightly favoring longer ones (idea management, project management), and is near zero for poll, task management and note taking. In seven of ten queries the top five are shorter than the rest.', src: [] },
        { tag: 'Observed', text: '**What does track rank:** the query in the app name, and how often the exact phrase appears in the body. For “poll”, all of the top five have the word in the name against four of the next fifteen; for “whiteboard”, three of five against none of fifteen. Exact-phrase mentions in the body correlate with rank in whiteboard, poll, survey and idea management. Samples are 20 listings per query on one day, so this is a pattern, not proof of cause.', src: [] },
        { tag: 'Observed', text: '**Customer wording now in the copy.** In first sales calls, buyers describe what they want as an “idea management platform”, “innovation management software”, an “idea portal”, an “idea pipeline” with “stage gates”, a way to “capture”, “evaluate”, “rank” and “prioritize ideas”, “automated workflows”, a “transparent” process where employees “feel heard”, and “single sign-on”. Each phrase now appears once in the description.', src: [] },
        { tag: 'Observed', text: '**Marketplace search is literal, not semantic.** “Staff proposals” and “suggestion scheme” return nothing, and “gather proposals from staff” returns apps with “Gather” in the name. Word forms are treated separately: “manage ideas” returns 28 apps, “managing ideas” 11 and “ideas management” 40. So a synonym only counts if the exact words are in the listing. Search inside the Teams client was not tested and may differ.', src: [] },
        { tag: 'Observed', text: '**Small result sets a single mention can enter.** Idea tracking (1 app), idea hub (1), innovation hub (1), idea box (2), idea board (2), idea portal (2), suggestion system (2), idea challenge (3), innovation challenge (3), trend management (4, none of them idea tools), hackathon (1), kaizen (2), and intrapreneurship (none). The description now contains idea hub, idea portal, idea box, idea tracking, idea challenges, trend management, intrapreneurship and employee voice.', src: [] },
        { tag: 'Observed', text: '**Words most competitor listings use that the proposal lacked:** customizable, share, efficiency, adoption, shortlist, easy, voting, reports, real-time, secure, leaderboards and enterprise. All are now in. Left out on purpose: “empower”, “culture”, “gamification” and “points”, which are either filler or describe features Ideanote does not have.', src: [] },
        { tag: 'Observed', text: '**Line-by-line comparison with twelve direct competitors, Miro and Polly.** Ahead of every direct competitor: security and data residency (none makes these claims), a plain “What you need” section, Teams-specific mechanics, and AI that admins control. Behind, now changed: quantified customer results (two published Ideanote results added), the Teams section (moved to second place, as Miro groups by Microsoft surface), a pain-first opening (Polly’s pattern), and “onboarding and support included”. Still behind: ratings and video.', src: [] },
        { tag: 'Unknown', text: 'How the search box inside the Teams client ranks results for a given tenant, how many characters of an excerpt it shows, how fields are weighted, and whether a listing update itself affects ranking. We inspected the public Marketplace only.', src: [] },
      ],
    },
    {
      title: 'Where Ideanote appears today, query by query',
      html: `<p class="sub" style="margin-bottom:10px">Observed on 14 December 2026 in public Marketplace search, filtered to Teams apps, US English. One day, one locale. Results inside a company’s Teams client can differ.</p>
<table class="q"><tr><th>Query</th><th>Teams apps returned</th><th>Ideanote</th><th>First result</th></tr>
<tr><td>innovation challenges</td><td>11</td><td><b>1st</b></td><td>Ideanote</td></tr>
<tr><td>kaizen</td><td>2</td><td><b>2nd</b></td><td>An unrelated app, matched on publisher name</td></tr>
<tr><td>innovation management</td><td>32</td><td><b>3rd</b></td><td>Innovation Management Q-360</td></tr>
<tr><td>idea management</td><td>22</td><td><b>4th</b></td><td>Ideas - Employee Ideas</td></tr>
<tr><td>collect ideas</td><td>11</td><td><b>4th</b></td><td>Hives.co</td></tr>
<tr><td>innovation</td><td>65</td><td>5th</td><td>Innovation - Accept Mission</td></tr>
<tr><td>feedback collection</td><td>8</td><td>7th</td><td>Flourish</td></tr>
<tr><td>employee ideas</td><td>18</td><td>9th</td><td>Ideas - Employee Ideas</td></tr>
<tr><td>idea management software</td><td>169</td><td>15th</td><td>Ideas - Employee Ideas</td></tr>
<tr><td>continuous improvement</td><td>34</td><td>25th</td><td>An unrelated coaching app</td></tr>
<tr><td>brainstorming</td><td>37</td><td>34th</td><td>Conceptboard</td></tr>
<tr><td>suggestion box</td><td>5</td><td>Absent</td><td>Suggestion Ox</td></tr>
<tr><td>employee suggestion box</td><td>312</td><td>Not in first 60</td><td>Suggestion Ox</td></tr>
<tr><td>manage ideas, managing ideas</td><td>Not checked</td><td>Use-case intro and section heading, as two literal forms</td></tr>
<tr><td>idea hub, idea portal, idea box, idea tracking</td><td>Absent</td><td>Use cases and process, one mention each</td></tr>
<tr><td>trend management, intrapreneurship, employee voice</td><td>Absent</td><td>Use cases</td></tr>
<tr><td>enterprise, GDPR, data residency</td><td>4th for “enterprise idea management”</td><td>Enterprise, privacy and languages section</td></tr>
<tr><td>idea voting</td><td>6</td><td>Absent</td><td>Ideawake</td></tr>
<tr><td>crowdsourcing</td><td>7</td><td>Absent</td><td>IdeaScale</td></tr>
<tr><td>employee engagement</td><td>201</td><td>Not in first 60</td><td>Workday Peakon Employee Voice</td></tr></table>
<p class="note">Reading: 4th for “idea management” is the weak spot, because it is the core category term in a small field. Elsewhere Ideanote appears where its long description happens to contain the words and is invisible where it does not. “Brainstorming” is better left to Ideamap, Ideanote’s separate Teams app. “Employee engagement” is a broad HR category where a better description alone is unlikely to rank.</p>`,
    },
    {
      title: 'Where we disagree with the earlier research',
      items: [
        { tag: 'Challenge', text: '**Keep the brand-only name.** The earlier note supports this with Miro, Mural, Polly and Workday, which are famous brands. It also argues that a title can do category work for an unknown brand. Ideanote is the unknown-brand case, and the category leader is titled “Ideas - Employee Ideas”. The proposal pairs the brand with the category.', src: [] },
        { tag: 'Challenge', text: '**Three images.** The note says no frame shows what happens after submission, then keeps three frames. Microsoft allows five and most galleries reviewed use five. The proposal uses all five to follow one idea from question to outcome, with the mobile reply second and a capability recap last.', src: [S.check] },
        { tag: 'Challenge', text: '**Consumer app-store evidence.** The headline result (10 to 20 percent more downloads from new screenshots) comes from a consumer habit tracker. A Teams install usually passes through an admin and needs a paid workspace. The same note cites a developer whose listing changes made no measurable difference at low volume, which is closer to Ideanote’s position.', src: [] },
        { tag: 'Challenge', text: '**How to ask for savings.** A broad request to cut costs can sound like austerity. The Cost-Saving Ideas collection asks about waste and shows an employee suggesting a specific change to packaging.', src: [] },
        { tag: 'Challenge', text: '**“The only fully-featured idea management app in Microsoft Teams.”** Not used. Microsoft treats unverified claims as a must-fix and bars comparisons with other offers, and at least one competitor makes a similar “number one” claim. The provable part is used instead: “The full workspace runs in Teams: ideas, analytics and settings.”', src: [S.valid] },
        { tag: 'Challenge', text: '**“The most powerful workflow builder.”** Not used, for the same reason: a superlative needs a source. The listing shows it instead, by naming what the builder does (triggers, conditions, actions) and giving it a screenshot shared with optional AI.', src: [S.valid] },
        { tag: 'Challenge', text: '**What it leaves out.** Search behavior, the 3.5 rating, the admin as an audience, price clarity when most competitors hide pricing, and the fact that the current description makes claims we could not verify.', src: [S.rank] },
        { tag: 'Observed', text: '**What holds up.** Its reading of the galleries: one enlarged object per frame stays legible at store size, and following a single idea across frames tells a story. Its advice not to copy a competitor’s message-to-idea action is right: Ideanote’s documentation describes tabs and notifications, not a message action.', src: [S.mural] },
      ],
    },
    {
      title: 'What buyers ask, and where the listing answers it',
      html: '<p class="sub" style="margin-bottom:10px">From two pieces of Ideanote research: a Teams product review and an internal reading of sales, onboarding and email conversations. Themes are paraphrased; the excerpts stay internal. The sample was targeted, so it shows what buyers ask, not how many ask it. Its central point: buyers say “works in Teams” and mean a place to work, a way to get updates, or an assumption about sign-in.</p>',
      items: [
        { tag: 'Observed', text: '**What buyers want from the process.** From a semantic search of customer-side speech in sales and support meetings, checked against a keyword pass. The main pain is that nothing happens after an idea is submitted: buyers describe a black hole or a void, no follow-up, manual routing and tracking, and no numbers for leadership. Two groups follow from it. Organizations with a running program need the tool to match their own gates, approvers and per-unit workflows. Organizations without one say they lack structure and want a basic flow: collect, route to the right manager or committee, evaluate, communicate back, implement. The third screenshot shows review, ownership and implementation on the board, with separate charts for progress and savings. The fourth shows how AI and automation can handle the work between submission and review. This is a qualitative reading of a targeted sample, not a count of demand.', src: [] },
        { tag: 'Observed', text: '**Adoption is the reason buyers ask for Teams.** They worry employees will not switch to another platform, and some workforces use little besides Teams on a phone. Answered by the second section, “No new tool for employees to adopt”, and by the mobile screenshot.', src: [S.review] },
        { tag: 'Observed', text: '**“Keep the author informed, whatever the outcome.”** Buyers want contributors to hear back even when an idea is declined. Answered in the first paragraph and by the second screenshot, which shows a reviewer explaining the next step.', src: [S.review, S.notif] },
        { tag: 'Observed', text: '**“Will the notification actually appear in Teams?”** Buyers ask to see it, so the second sketch calls for a personal Teams alert. The copy does not promise it replaces email: some people were surprised to get both, and some rely on email.', src: [S.review, S.notif] },
        { tag: 'Observed', text: '**One campaign or the whole platform?** Buyers ask for a tab, the sidebar, a single collection and a branded app as different things. The first screenshot shows a branded workspace in the personal app. The description also explains channel tabs.', src: [S.review, S.tab] },
        { tag: 'Observed', text: '**Customers want the app’s name to match their own program.** The cover carries the program identity while the Teams sidebar still shows Ideanote. The example makes no promise about changing the app name or icon.', src: [] },
        { tag: 'Observed', text: '**“Does installing it sign everyone in? Can we import users? What data does it access?”** Answered in order by “What you need”: adding the app signs nobody in, an Owner connects the tenant, accounts are created at first sign-in with no import, and a security link sits beside the help link.', src: [S.review, S.help, S.sec] },
        { tag: 'Observed', text: '**One person or the whole channel?** Built-in alerts are personal and follow each person’s settings, automations can alert chosen people on a new idea or a schedule, and a channel post needs Power Automate. The copy states all three.', src: [S.review, S.custom, S.pa] },
        { tag: 'Observed', text: '**The alternative is often “use what we have”,** such as a form or SharePoint. Listings may not compare offers, so the copy answers with what a form lacks: discussion, rating, a decision and a reply to the author.', src: [] },
        { tag: 'Observed', text: '**Wording avoided until verified:** “no setup”, “Teams only”, a weekly digest posted to any channel, and turning a chat message into an idea. Likely product gaps the listing does not imply: message-to-idea, voting on a card in a conversation, a meeting-stage experience and a chat bot.', src: [S.review] },
        { tag: 'Hypothesis', text: 'Naming limitations plainly should reduce mismatched installs and the poor ratings that follow, at some cost in conversion.', src: [] },
      ],
    },
    {
      title: 'Web search and AI assistants',
      items: [
        { tag: 'Observed', text: 'The Marketplace listing returned an access challenge (HTTP 403) to plain, non-browser requests. Its robots.txt does not block product pages or name any AI crawler. Search engines do index the page.', src: [S.robots, S.list] },
        { tag: 'Hypothesis', text: 'Assistants that fetch pages without a full browser probably cannot read the listing text. They can read ideanote.io’s Teams page and Microsoft’s public attestation page for the app, whose description still carries the old tagline and dates from August 2024.', src: [S.feat, S.cert] },
        { tag: 'Observed', text: 'In web searches for the target phrases, vendor pages and “best of” roundups dominate. A Marketplace listing appeared for about half the queries. For “suggestion box” queries a competitor’s listing page appeared; Ideanote’s did not. Ideanote’s own pages appeared for most idea-management queries. We could not inspect Google or Bing result pages directly.', src: [] },
        { tag: 'Documented', text: 'Google says AI features need no special markup: a page must be indexed and eligible for a snippet. OpenAI says a site must allow its search crawler to appear in ChatGPT search answers.', src: [S.google, S.openai] },
        { tag: 'Documented', text: 'In a controlled academic benchmark, adding statistics, quotations and citations and improving fluency raised a source’s visibility in generated answers, and keyword stuffing did not help. The benchmark did not test product listings.', src: [S.geo] },
        { tag: 'Hypothesis', text: 'What this means for the copy: open with one sentence that names the product, its category and where it runs; keep the same sentence on ideanote.io; use headings that read as answers (“Who it’s for”, “What you need”); state price model and requirements as plain facts.', src: [] },
        { tag: 'Unknown', text: 'Whether Microsoft 365 Copilot or Teams search uses listing text to recommend ordinary tab apps. Microsoft documents this only for agents and message extensions.', src: [] },
      ],
    },
    {
      title: 'Where each search term sits in the proposed listing',
      html: `<p class="sub" style="margin-bottom:10px">Terms come from competitor listings, Microsoft community threads and customer conversations. We have no trustworthy search volumes and have not estimated any.</p>
<table class="q"><tr><th>Term</th><th>Today</th><th>Where it appears in the proposal</th></tr>
<tr><td>idea management</td><td>4th</td><td>Name, short description, keyword, three times in the body</td></tr>
<tr><td>idea management software</td><td>15th</td><td>First sentence, suggested full name</td></tr>
<tr><td>employee ideas</td><td>9th</td><td>Short description, keyword, first screenshot, three times in the body</td></tr>
<tr><td>suggestion box, employee suggestion box</td><td>Absent</td><td>Keyword, first use case</td></tr>
<tr><td>innovation management</td><td>3rd</td><td>Use case heading</td></tr>
<tr><td>innovation challenges</td><td>1st</td><td>Use case heading</td></tr>
<tr><td>continuous improvement, lean, kaizen</td><td>25th, –, 2nd</td><td>Use case heading and text</td></tr>
<tr><td>crowdsourcing, hackathon</td><td>Absent (7 and 1 apps returned)</td><td>Use cases</td></tr>
<tr><td>employee feedback, employee engagement</td><td>Not in first 60</td><td>Use cases, as single mentions. Broad HR categories; entry, not a top position, is the realistic aim.</td></tr>
<tr><td>brainstorming, idea generation, open innovation</td><td>34th, –, –</td><td>Use cases</td></tr>
<tr><td>collect ideas</td><td>4th</td><td>Short description and first screenshot, as separate words</td></tr>
<tr><td>AI, automation, impact</td><td>Not checked</td><td>Short description (AI, automation), section headings, screenshots 3, 4 and 5</td></tr>
<tr><td>idea voting</td><td>Absent</td><td>“Vote with likes” in How it works. The product has likes and ratings, so the copy says exactly that.</td></tr>
<tr><td>notifications, reminders, automation, AI</td><td>Not checked</td><td>Section heading and three bullets; the words buyers use in sales conversations</td></tr></table>
<p class="note">Every use case named here has its own page on ideanote.io, so each is something Ideanote already claims. Each phrase appears once or twice. Marketplace search matches words anywhere in the description, so one natural mention is enough to enter a result set; repetition beyond that is not supported by any evidence we found.</p>`,
    },
    {
      title: 'Product facts the copy relies on',
      items: [
        { tag: 'Documented', text: 'Inside Teams: a personal app with the workspace; channel tabs for a specific idea collection, all collections, all ideas, idea creation, analytics or the feed; sign-in with a Microsoft work account without an invitation once the tenant is connected; desktop and mobile.', src: [S.help, S.tab] },
        { tag: 'Documented', text: 'Built-in Teams notifications are personal activity alerts for comments, replies, likes, status changes and phase changes, delivered according to each person’s settings. Automations can send a notification to chosen people on a new idea, on a schedule or on demand. Posting to a channel goes through Power Automate.', src: [S.notif, S.custom, S.pa] },
        { tag: 'Documented', text: 'Setup needs an existing Ideanote workspace, connected by an Owner, once per Microsoft tenant. Pricing is one plan priced by number of users, with a trial workspace on request.', src: [S.help, S.price] },
        { tag: 'Documented', text: 'In the product: collections around a question, custom forms, optional or full anonymity per collection, comments and likes, rating against weighted criteria, review with accept or reject, assignment, analytics for engagement and impact, Excel export, Similar Idea Detection.', src: [S.help] },
        { tag: 'Documented', text: '**AI.** Similar Idea Detection while someone fills in the form; idea suggestions and draft autofill; translation of ideas and comments; AI steps inside automations; building an automation or a chart from a written request. Admins switch AI features on or off, and on a regional deployment AI processing stays in the region.', src: [S.sec] },
        { tag: 'Confirmed', text: '**Confirmed by the Ideanote team, beyond the pages we read:** AI scoring, tagging and sentiment analysis work. An automation can act on a threshold, such as an idea reaching a number of likes, by adding a filter condition to a trigger. ROI is calculated automatically once expected and realized value are set up. Saudi Arabia is a supported hosting region.', src: [] },
        { tag: 'Documented', text: '**Automations.** A trigger plus actions, with conditions, delays and branches. Triggers include a new idea, a phase or status change, a completed rating or review, a like, a schedule and a manual run. Actions include moving ideas between phases, changing status, commenting, sending email or notifications and calling other systems. A threshold such as “when an idea reaches 10 likes” is a like trigger with a filter condition.', src: [S.custom, S.pa] },
        { tag: 'Documented', text: '**Impact.** New workspaces start with Overview, Engagement and Impact dashboards. Impact shows ideas by phase, collections and completed ideas by goal, and top opportunities by rating and likes. Financial value needs a one-time setup of expected and realized value fields; after that, ROI is tracked automatically.', src: [] },
        { tag: 'Documented', text: '**Regions.** The EU, US, Canada and UAE are listed on the security page, plus single-tenant and on-premises hosting. Saudi Arabia is supported according to the Ideanote team; the security page does not list it yet.', src: [S.sec] },
        { tag: 'Documented', text: '**Languages.** 24 interface languages, with a right-to-left interface for Arabic. Inside Teams, the interface follows the person’s Teams language.', src: [] },
        { tag: 'Unknown', text: 'Left out because we could not verify them: a customer count, a free plan, a trial length, a message action or meeting integration, a built-in channel post, points or badges, and any certification beyond the SOC 2 Type II stated on the security page.', src: [S.sec] },
      ],
    },
  ],
};
})();
