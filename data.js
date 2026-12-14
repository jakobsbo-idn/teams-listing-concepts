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
- An Ideanote workspace. Ideanote is a paid subscription priced by number of users, and you can [request a trial workspace](https://ideanote.io/pricing).
- Adding the app does not sign anyone in by itself. A workspace Owner connects Ideanote to your Microsoft 365 tenant once, and your Teams admin may need to approve the app first.
- After that, colleagues sign in with their Microsoft work account. There is no user import and no invitation: an account is created the first time someone signs in.

Ideanote works in Teams on desktop and mobile. Built-in notifications go to individuals, according to each person's settings. Posting updates to a channel requires a Power Automate flow.

## Help
[Set up Ideanote in Microsoft Teams](https://ideanote.io/help/integrations-microsoft-teams-overview) · [Security and data handling](https://ideanote.io/security) · [Contact support](https://help.ideanote.io)`;

const ALL_WARN = [
  'The app name is also what existing users see in their Teams app bar. Check how a longer name truncates before changing it.',
  'None of the four frames is a mobile view. Buyers say a phone can be the main work device, and Microsoft suggests a mobile screenshot (good to fix). Use the free fifth slot for it.',
];
const ALL_FINE = ['States the account requirement, admin approval, a limitation and a help link, as validation requires. First mention reads “Microsoft Teams”.'];
const RATING = '3.5 out of 5 · 21 ratings';
const foot = (cats) => [['Publisher', 'Ideanote ApS'], ['Works with', 'Microsoft Teams'], ['Categories', cats], ['Pricing', 'Paid subscription, trial workspace available']];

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
      id: 'b', tab: 'Proposed', tabSub: 'Ideanote Idea Management',
      name: 'Ideanote Idea Management',
      short: 'Idea management software to collect, discuss, rate and track employee ideas.',
      ratingLine: RATING,
      kicker: 'Positioning', hyp: 'Own the category. Say “idea management” wherever a searcher or an assistant looks first, then show one idea travelling from a question to a decision the contributor hears about.',
      audience: 'Innovation managers, operations leaders and team leads who have decided they need a process for employee ideas and are comparing options. Their IT admin reads the same page before approving it.',
      intent: 'Target: **first place for “idea management”**, where Ideanote is 4th of 22 today. Also “idea management software” (15th), “employee ideas” (9th) and “suggestion box” (absent), while holding “innovation challenges” (1st) and “innovation management” (3rd).',
      trade: [
        'It leads with a process, not a feeling. The emotional hook, that contributors hear back, sits in the third sentence and the last screenshot.',
        'Existing users will see a longer name on their app. “Idea Management” is neutral enough to fit a suggestion box, a challenge or an improvement program, which matters because customers have asked for the app name to match their own program.',
        'It drops terms the current listing carries, such as “brainstorming”, “open innovation” and “employee engagement”. Ideanote ranks 34th or lower for those today, so little is lost.',
        'Wording cannot close the ratings gap: the current leader has 854 ratings against 21.',
      ],
      metaNote: 'Three keyword phrases instead of three single words. “Suggestion box” takes the third slot because that search returns five apps and none is Ideanote; “innovation management” stays in the description, which Marketplace search also reads. Suggested full name: Ideanote Idea Management Software.',
      kw: ['idea management', 'employee ideas', 'suggestion box'],
      cats: 'Collaboration, Productivity, Workflow and business management (confirm names in Partner Center)',
      foot: foot('Collaboration, Productivity'),
      warn: [
        'The app name is also what existing users see in their Teams app bar. Check how the longer name truncates before changing it.',
        'Frame 2 names Similar Idea Detection. Confirm it is on by default in a new workspace before showing it.',
        'Frame 5 must be captured in the Teams mobile client, with a real alert that opens the idea.',
        'There is no video yet. Microsoft recommends one, and the large listings we checked all have one.',
        'The short description opens with “Idea management”, which also appears in the name. Microsoft says a summary should not repeat the name. A reviewer could flag it; a fallback is “Collect, discuss, rate and track employee ideas, from first suggestion to decision.”',
        'Microsoft’s Teams guidance suggests around 1,000 characters for the long description; Partner Center says most users read 300 to 500 words. This one follows the second.',
      ],
      fine: ['Supplied in both formats Microsoft asks for: Markdown for the manifest and HTML for Partner Center, using only documented tags. Both are below the preview.', 'States the account requirement, admin approval, limitations, a help link and a security link, as validation requires. First mention reads “Microsoft Teams”.', 'Five screenshots, one of them mobile, each with one enlarged object and a caption.'],
      long: `Ideanote is idea management software that runs inside Microsoft Teams. Employees submit ideas to a shared collection, colleagues discuss and rate them, and managers decide which ones move forward. Contributors can follow what happens to their idea, whatever the decision.

## No new tool for employees to adopt
People take part in the Teams channels they already use, on desktop or on their phone, and sign in with their Microsoft work account. There is no separate password to remember.

## One process, from first idea to finished work
- **Collect.** Create an idea collection around a question, such as "How can we make onboarding faster?" A form you design captures the details you need.
- **Discuss.** Colleagues comment on and like ideas. Similar Idea Detection points out suggestions that already exist, so people build on them instead of repeating them.
- **Rate.** Reviewers score ideas against criteria, and Ideanote calculates a weighted score for each one.
- **Decide.** Accept or reject ideas in review, then assign the accepted ones to the people who will carry them out.
- **Track.** Analytics show who takes part, how ideas progress and the impact of what you implement.

## What works inside Teams
- **Channel tabs.** Add one idea collection, or only its submission form, to a channel.
- **Personal app.** Open the whole workspace from the Teams sidebar: every collection, idea and report you have access to.
- **Personal alerts.** Contributors can get a Teams notification when their idea receives a comment, a like or a new status. Automations can also alert reviewers about a new idea or send a reminder on a schedule.

## Who it's for
Innovation managers, operations leaders and team leads who need a repeatable way to handle employee ideas, in one department or across a company. Organizations use Ideanote as a digital suggestion box, for innovation challenges and innovation management, and for continuous improvement and kaizen programs.
${NEED}`,
      shots: [
        { h: 'Collect employee ideas in the channel your team already uses', kind: 'form', bar: 'Customer Success · Posts · Files · **Ideas**', q: 'How can we make onboarding faster?', fields: ['Self-serve onboarding checklist · 21 likes', 'Record the kickoff call for new admins · 12 likes'], btn: '+ Add your idea', note: 'a question, in a tab', job: 'The place: a clear question and real ideas in a channel tab the team already has.', say: 'Idea management happens inside Teams, in a channel people already open every day.', see: 'The question. It shows what kind of thing belongs here.' },
        { h: 'Discuss ideas and build on each other', kind: 'card', bar: 'Customer Success · **Ideas**', title: 'Self-serve onboarding checklist', lines: 1, chips: ['21 likes', '8 comments', 'Similar idea found'], under: 'Marco: We tried this for enterprise accounts. Happy to share the template.', note: 'the idea we follow', job: 'Participation: one idea, improved by a colleague, with duplicates caught.', say: 'Ideas get better in discussion, and similar ideas are surfaced instead of repeated.', see: 'A colleague’s comment that adds real information.' },
        { h: 'Rate ideas against your own criteria', kind: 'stats', bar: 'Customer Success · **Ideas** · Rate', tiles: [['4.5', 'Customer impact'], ['2.0', 'Effort'], ['4.2', 'Weighted score']], hl: 2, rows: ['Self-serve onboarding checklist · rated by 5 reviewers'], note: 'comparable decisions', job: 'Evaluation: a score built from criteria, not from the loudest voice.', say: 'Decisions rest on shared criteria that reviewers score.', see: 'The weighted score.' },
        { h: 'Decide what moves forward and who owns it', kind: 'board', bar: 'Customer Success · **Ideas**', cols: [{ n: 'Discuss', cards: ['', ''] }, { n: 'Rate', cards: [''] }, { n: 'Review', cards: [''] }, { n: 'Act', cards: ['Onboarding checklist · Priya'] }, { n: 'Done', cards: ['', ''] }], note: 'accepted and assigned', job: 'The decision: the whole pipeline, with our idea accepted and owned by a named person.', say: 'Every idea ends in a decision and an owner, and the process is visible to everyone.', see: 'The one highlighted idea in the Act column.' },
        { h: 'Keep the person who submitted the idea informed', kind: 'phones', bar: '', screens: [{ t: 'Activity', items: ['*Your idea was accepted', 'Priya commented on your idea'] }, { t: 'Idea', items: ['*Self-serve onboarding checklist', 'Accepted · Assigned to Priya'] }], job: 'The payoff, on a phone: a Teams alert that opens the idea and shows what was decided.', say: 'Contributors hear back in Teams, on the device they actually use.', see: 'The alert “Your idea was accepted”.' },
      ],
      serp: {
        q: 'Search: idea management', webq: 'idea management app for microsoft teams',
        webTitle: 'Ideanote Idea Management | Microsoft Marketplace', webSnip: 'Idea management software to collect, discuss, rate and track employee ideas.',
        aiq: 'Which idea management tools work inside Microsoft Teams?',
        ai: '==Ideanote is idea management software that runs inside Microsoft Teams.== Employees submit ideas to a shared collection, colleagues discuss and rate them against criteria, and managers accept, assign and track them. Users sign in with their Microsoft work account. It requires a paid Ideanote workspace; a trial is available.',
        aiNote: 'Category, place and audience are in the first two sentences, and the five verbs match five headings a reader or a model can lift as a list. The same sentences should appear on ideanote.io, which assistants can fetch.',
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
<li><b>The description</b> goes from 488 words with a 31-item feature list to 435 words in seven short sections, each answering a question buyers ask.</li>
<li><b>The formatting will render in both places.</b> Microsoft asks for Markdown in the app manifest and HTML in Partner Center. Today the Marketplace listing holds Markdown, so its headings, bullets and links show as asterisks and brackets. The proposal comes in both formats.</li>
<li><b>Three unverified claims are gone:</b> the customer count, “built in collaboration with Microsoft” and the free-plan line.</li>
<li><b>Five screenshots follow one idea</b> from a channel question to a Teams alert on a phone, each with one enlarged object.</li>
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
        { tag: 'Documented', text: 'Limits: short name 30 characters, full name 100, short description 80, long description 4,000. Validation treats a long description over 500 words as a must-fix. Up to five screenshots at 1366 × 768, each with a caption, showing the real UI.', src: [S.name, S.desc, S.valid, S.check] },
        { tag: 'Documented', text: 'An app name must not use “Teams” or another Microsoft product name, and common nouns should be paired with the publisher’s name. So “Idea management for Microsoft Teams” cannot be a title; “Ideanote Idea Management” can.', src: [S.valid] },
        { tag: 'Documented', text: 'The short description should be one sentence, lead with the most important information, include words customers search for, and not repeat the app name or use the word “app”. It must not be repeated inside the long description.', src: [S.valid, S.desc] },
        { tag: 'Documented', text: 'The long description must state limitations and account requirements, identify the audience, include a help link, and avoid unsourced superlatives, competitor comparisons and wording that implies Microsoft co-branding.', src: [S.valid] },
        { tag: 'Documented', text: 'Inside Teams, people also meet apps through “Built for your org” and through apps colleagues already use in shared chats and channels. Admins can pin apps. A listing does not control these.', src: [S.find] },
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
<tr><td>idea voting</td><td>6</td><td>Absent</td><td>Ideawake</td></tr>
<tr><td>crowdsourcing</td><td>7</td><td>Absent</td><td>IdeaScale</td></tr>
<tr><td>employee engagement</td><td>201</td><td>Not in first 60</td><td>Workday Peakon Employee Voice</td></tr></table>
<p class="note">Reading: 4th for “idea management” is the weak spot, because it is the core category term in a small field. Elsewhere Ideanote appears where its long description happens to contain the words and is invisible where it does not. “Brainstorming” is better left to Ideamap, Ideanote’s separate Teams app. “Employee engagement” is a broad HR category where a better description alone is unlikely to rank.</p>`,
    },
    {
      title: 'Where we disagree with the earlier research',
      items: [
        { tag: 'Challenge', text: '**Keep the brand-only name.** The earlier note supports this with Miro, Mural, Polly and Workday, which are famous brands. It also argues that a title can do category work for an unknown brand. Ideanote is the unknown-brand case, and the category leader is titled “Ideas - Employee Ideas”. The proposal pairs the brand with the category.', src: [] },
        { tag: 'Challenge', text: '**Three images.** The note says no frame shows what happens after submission, then keeps three frames. Microsoft allows five and most galleries reviewed use five. The proposal uses all five to follow one idea from question to outcome, ending on mobile.', src: [S.check] },
        { tag: 'Challenge', text: '**Consumer app-store evidence.** The headline result (10 to 20 percent more downloads from new screenshots) comes from a consumer habit tracker. A Teams install usually passes through an admin and needs a paid workspace. The same note cites a developer whose listing changes made no measurable difference at low volume, which is closer to Ideanote’s position.', src: [] },
        { tag: 'Challenge', text: '**“Where could we cut costs?” as the lead example.** It comes from the current listing, not from customers, and can read as austerity to the employees who are asked to contribute. The proposal leads with a question about speed: “How can we make onboarding faster?”', src: [] },
        { tag: 'Challenge', text: '**What it leaves out.** Search behavior, the 3.5 rating, the admin as an audience, price clarity when most competitors hide pricing, and the fact that the current description makes claims we could not verify.', src: [S.rank] },
        { tag: 'Observed', text: '**What holds up.** Its reading of the galleries: one enlarged object per frame stays legible at store size, and following a single idea across frames tells a story. Its advice not to copy a competitor’s message-to-idea action is right: Ideanote’s documentation describes tabs and notifications, not a message action.', src: [S.mural] },
      ],
    },
    {
      title: 'What buyers ask, and where the listing answers it',
      html: '<p class="sub" style="margin-bottom:10px">From two pieces of Ideanote research: a Teams product review and an internal reading of sales, onboarding and email conversations. Themes are paraphrased; the excerpts stay internal. The sample was targeted, so it shows what buyers ask, not how many ask it. Its central point: buyers say “works in Teams” and mean a place to work, a way to get updates, or an assumption about sign-in.</p>',
      items: [
        { tag: 'Observed', text: '**Adoption is the reason buyers ask for Teams.** They worry employees will not switch to another platform, and some workforces use little besides Teams on a phone. Answered by the second section, “No new tool for employees to adopt”, and by the mobile screenshot.', src: [S.review] },
        { tag: 'Observed', text: '**“Keep the author informed, whatever the outcome.”** Buyers want contributors to hear back even when an idea is declined. Answered in the first paragraph and by the last screenshot, whose headline uses this wording.', src: [S.review, S.notif] },
        { tag: 'Observed', text: '**“Will the notification actually appear in Teams?”** Buyers ask to see it, so the gallery ends on a real Teams alert. The copy does not promise it replaces email: some people were surprised to get both, and some rely on email.', src: [S.review, S.notif] },
        { tag: 'Observed', text: '**One campaign or the whole platform?** Buyers ask for a tab, the sidebar, a single collection and a branded app as different things. Answered by “What works inside Teams”, which separates channel tabs from the personal app.', src: [S.review, S.tab] },
        { tag: 'Observed', text: '**Customers want the app’s name to match their own program.** The store name is the label on every customer’s app, which is why the proposal uses the neutral “Idea Management” and not a single use case.', src: [] },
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
<tr><td>idea management</td><td>4th</td><td>Name, short description, keyword, first sentence</td></tr>
<tr><td>idea management software</td><td>15th</td><td>Short description, first sentence, suggested full name</td></tr>
<tr><td>employee ideas</td><td>9th</td><td>Short description, keyword, first screenshot, body</td></tr>
<tr><td>suggestion box</td><td>Absent</td><td>Keyword, body (“digital suggestion box”)</td></tr>
<tr><td>innovation management</td><td>3rd</td><td>Body</td></tr>
<tr><td>innovation challenges</td><td>1st</td><td>Body</td></tr>
<tr><td>continuous improvement, kaizen</td><td>25th, 2nd</td><td>Body</td></tr>
<tr><td>collect ideas</td><td>4th</td><td>Short description and first screenshot, as separate words</td></tr>
<tr><td>idea voting</td><td>Absent</td><td>Not targeted. The product has likes and ratings; “voting” would overstate it.</td></tr>
<tr><td>brainstorming</td><td>34th</td><td>Not targeted. Better served by Ideamap, Ideanote’s separate Teams app.</td></tr>
<tr><td>employee engagement</td><td>Not in first 60</td><td>Not targeted. A broad HR category of 201 apps.</td></tr></table>
<p class="note">Each phrase appears once or twice in natural sentences. Repetition beyond that is not supported by any evidence we found and reads badly.</p>`,
    },
    {
      title: 'Product facts the copy relies on',
      items: [
        { tag: 'Documented', text: 'Inside Teams: a personal app with the workspace; channel tabs for a specific idea collection, all collections, all ideas, idea creation, analytics or the feed; sign-in with a Microsoft work account without an invitation once the tenant is connected; desktop and mobile.', src: [S.help, S.tab] },
        { tag: 'Documented', text: 'Built-in Teams notifications are personal activity alerts for comments, replies, likes, status changes and phase changes, delivered according to each person’s settings. Automations can send a notification to chosen people on a new idea, on a schedule or on demand. Posting to a channel goes through Power Automate.', src: [S.notif, S.custom, S.pa] },
        { tag: 'Documented', text: 'Setup needs an existing Ideanote workspace, connected by an Owner, once per Microsoft tenant. Pricing is one plan priced by number of users, with a trial workspace on request.', src: [S.help, S.price] },
        { tag: 'Documented', text: 'In the product: collections around a question, custom forms, optional or full anonymity per collection, comments and likes, rating against weighted criteria, review with accept or reject, assignment, analytics for engagement and impact, Excel export, Similar Idea Detection.', src: [S.help] },
        { tag: 'Unknown', text: 'Left out because we could not verify them: a customer count, a free plan, a trial length, a message action or meeting integration, a built-in channel post, points or badges, and any certification beyond the SOC 2 Type II stated on the security page.', src: [S.sec] },
      ],
    },
  ],
};
})();
