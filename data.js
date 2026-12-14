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
  lede: 'Same product, same verified facts, three different promises: a suggestion box, idea management software, and innovation challenges. Each concept is a complete listing with a title, descriptions, keywords and four screenshot sketches, shown next to today’s listing. We recommend testing concept B first; the reasoning is further down.',
  cardNote: 'Observed in Marketplace’s page code: a card with a rating clamps the excerpt to about one line, so only the first few words are sure to show.',
  webNote: 'Observed: the page title is the listing title plus “| Microsoft Marketplace” and the meta description is the short description. Search engines can rewrite both.',

  concepts: [
    {
      id: 'current', tab: 'Current', tabSub: 'Live listing, baseline',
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

## Easy Setup
1. Add Ideanote to the Sidebar
2. Click 'Connect Ideanote with Microsoft Teams' on behalf of all tenant users
3. Login to your Ideanote workspace as an admin or create a new workspace.
4. Add Ideanote to channels or tabs where you work with ideas.

Trial available, unpaid plan available, support included.

## Use Cases
- Idea Campaigns - launch idea challenges on specific topics.
- Idea Management - collect, develop, evaluate and track ideas.
- Employee Engagement - engage employees in shaping the future of your business and make them feel part of something bigger.
- Continuous Improvement - use Ideanote for lean, agile or kaizen workflows that let you spot and implement incremental improvements,
- Brainstorming - real-time ideation during meetings, video calls or asynchronous with remote teams.
- Open Innovation - involve customers, partners or external stakeholders in submitting solutions.
- Innovation Management - manage your innovation portfolio with advanced ROI analytics.

## How it works:
1. Create an idea collection for example on 'Cost Saving'.
2. Invite people or groups to submit ideas, comment, vote and more.
3. See ideas flowing in and the best ideas bubbling to the top.
4. Implement ideas and track your impact.
5. Add automations and integrations to save time.

## Features
- Idea Collections
- Custom Idea Form Fields
- Search, Sort and Filter Ideas
- Share, Like, Comment, Rate, Assign, Review
- Innovation Funnel
- Drag & Drop Kanban
- Custom Views incl. List View
- Bulk Actions
- Hidden Ideas & Activities
- Anonymous Ideas
- Tags and Mentions
- Status Labels
- Video Upload and Attachments
- Access, Permissions and Roles
- User Groups
- Real-Time Notifications
- Works on Mobile (iOS and Android)
- Custom Evaluation and Prioritization
- Leaderboard and Gamification
- Insights, Trends and ROI Analytics
- XLSX. Exports
- 100+ Integrations
- Automations
- Translation of Ideas
- Idea Linking
- Visual Idea Cluster
- AI Duplicate Detection across Languages
- Custom Branding
- Custom Fonts and Colors, Domain
- SSO Single Sign-On
- Microsoft Power Automate

## Languages and Benefits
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
      id: 'a', tab: 'A', tabSub: 'The employee suggestion box',
      name: 'Ideanote Suggestion Box',
      short: 'Employee suggestion box where ideas get discussed, decided on and followed up.',
      ratingLine: RATING,
      kicker: 'Acquisition hypothesis', hyp: 'People look for a “suggestion box” long before they look for “idea management”. Meet them with the familiar word and a better outcome.',
      audience: 'Team leads, HR and operations managers in small and mid-sized organizations. Often the first person to try the app, starting with one channel.',
      intent: '“Suggestion box”, “employee suggestion box”, “anonymous suggestions”, “employee feedback”. Marketplace search returns only **five** Teams apps for “suggestion box” and Ideanote is not among them.',
      trade: [
        'Widest reach, least qualified. Searchers may expect a free form or a low-cost HR add-on; Ideanote needs a paid workspace and an Owner to connect it.',
        'A mismatch could add poor ratings to a 3.5 average. The description states price model and setup early to filter.',
        '“Suggestion box” undersells rating, automation and analytics. Buyers running a formal program may pass.',
        'The store name is what every customer’s employees see in Teams. An organization running an innovation program would see “Suggestion Box” on its app. Customers have asked to rename the app to match their own program.',
        'Suggestion-box competitors post to channels and answer through a bot. Ideanote notifies individuals, and channel posts need Power Automate, so this audience may find it missing something they expect.',
      ],
      metaNote: 'Marketplace listings carry three keywords. The rest of the vocabulary sits naturally in the description.',
      kw: ['suggestion box', 'employee ideas', 'idea management'],
      cats: 'Collaboration, Human resources, Productivity (confirm names in Partner Center)',
      foot: foot('Collaboration, Human resources'),
      warn: [...ALL_WARN, 'Anonymous submission is a per-collection setting, and likes are never anonymous. Frame 2 must show the real control.'],
      fine: ALL_FINE,
      long: `Ideanote is an employee suggestion box for Microsoft Teams. Colleagues add ideas in the channel where they already work, and each idea stays visible with its comments, likes and status until someone decides what happens to it.

## Good ideas shouldn't get lost in chat
Someone suggests a fix in a thread on Monday. By Thursday it has scrolled out of sight and nobody remembers who was going to look into it. Ideanote gives suggestions a place of their own: a tab in the same channel, where each idea keeps its discussion and a visible next step.

## What your team can do
- **Ask a question.** Add a single idea collection, or just its submission form, to a channel as a tab. Give it a prompt such as "What slows us down every week?"
- **Suggest and discuss.** Colleagues submit ideas from the tab, then comment on and like each other's suggestions. A collection can also accept anonymous ideas.
- **Close the loop.** Move each idea through phases, from discussion to review to done. Whatever the decision, the person who suggested it can get a Teams notification when their idea receives a comment, a like or a new status.

## Who it's for
Team leads, HR and operations managers who want more than a form or a mailbox: a suggestion box where employees can see what became of their idea.

Organizations also use Ideanote for idea management, innovation challenges and continuous improvement programs, so the suggestion box can grow with you.
${NEED}`,
      shots: [
        { h: 'A suggestion box in the channel you already use', kind: 'form', bar: 'Operations · Posts · Files · **Suggestions**', q: 'What slows us down every week?', fields: ['One shared calendar for the demo room · 14 likes', 'Stop printing the Monday report · 9 likes'], btn: '+ Add your idea', note: 'one tap to join in', job: 'The place: a question and real suggestions, inside a familiar channel.', say: 'This is a suggestion box, and it lives in a Teams channel tab you already have.', see: 'The question. It tells the viewer what kind of thing gets posted here.' },
        { h: 'Share an idea without leaving Teams', kind: 'form', bar: 'Operations · **Suggestions** · New idea', q: 'One shared calendar for the demo room', fields: ['Why it matters: we double-book it twice a week', '[ ] Submit anonymously'], btn: 'Submit idea', note: '', job: 'The act: submitting takes one short form, with an anonymous option.', say: 'Adding an idea is quick, and you can stay anonymous where the collection allows it.', see: 'The idea title, written the way a colleague would write it.' },
        { h: 'See what colleagues think', kind: 'card', bar: 'Operations · **Suggestions**', title: 'One shared calendar for the demo room', lines: 1, chips: ['14 likes', '6 comments'], under: 'Priya: I can pilot this with my team next week.', note: 'same idea as frame 2', job: 'The response: the same idea, now with likes and a colleague offering to help.', say: 'Suggestions get a reaction. Other people add to them.', see: 'The comment from a second person offering to pilot the idea.' },
        { h: 'Know what happened to your idea', kind: 'chat', bar: '**Activity**', msgs: [{ t: 'Ideanote · Priya commented on your idea' }, { t: 'Your idea moved to Done', hl: 1, sub: ['*Done', 'One shared calendar for the demo room'] }], note: 'the payoff', job: 'The outcome: a Teams notification that the idea was carried out.', say: 'The box answers back. Contributors hear what was decided.', see: 'The status change to Done on the idea from frames 2 and 3.' },
      ],
      serp: {
        q: 'Search: suggestion box', webq: 'employee suggestion box app for teams',
        webTitle: 'Ideanote Suggestion Box | Microsoft Marketplace', webSnip: 'Employee suggestion box where ideas get discussed, decided on and followed up.',
        aiq: 'What is a good suggestion box app for Microsoft Teams?',
        ai: '==Ideanote is an employee suggestion box for Microsoft Teams.== Colleagues add ideas in a channel tab, comment on and like each other’s suggestions, and get a Teams notification when their idea changes status. It requires a paid Ideanote workspace; a trial is available.',
        aiNote: 'The highlighted sentence is the listing’s first line. It names the product, the category and the place in nine words, which is what an assistant needs in order to quote it.',
      },
    },

    {
      id: 'b', tab: 'B', tabSub: 'Idea management software',
      name: 'Ideanote Idea Management',
      short: 'Idea management software to collect, discuss, rate and track employee ideas.',
      ratingLine: RATING,
      kicker: 'Acquisition hypothesis', hyp: 'Buyers who already know the category convert best. Say the category in the name and show the whole process in one glance.',
      audience: 'Innovation managers, operations leaders and team leads who have decided they need a process for ideas and are comparing options.',
      intent: '“Idea management”, “idea management software”, “employee ideas”, “collect ideas”, “idea voting”. Ideanote is only 4th for “idea management” today, its core term, and 15th for “idea management software”. The goal of this concept is first place for that term.',
      trade: [
        'Highest intent, smallest pond: “idea management” returns 22 Teams apps. Winning it matters because these are the buyers who already want the product, not because the pond is large.',
        'Competes head-on with listings that have far more ratings, which Microsoft says influence ranking.',
        'Rational rather than emotional. The opening scene is a process, not a frustration.',
        'The most neutral name of the three for existing customers: “Idea Management” fits a suggestion box, a challenge and a continuous improvement program alike.',
      ],
      metaNote: 'Keeps the terms where Ideanote already ranks, and adds “employee ideas”, the phrase the category leader uses in its title.',
      kw: ['idea management', 'employee ideas', 'innovation management'],
      cats: 'Collaboration, Productivity, Workflow and business management (confirm names in Partner Center)',
      foot: foot('Collaboration, Productivity'),
      warn: [...ALL_WARN, 'Frame 2 names Similar Idea Detection. Confirm it is enabled by default in a new workspace before showing it.'],
      fine: ALL_FINE,
      long: `Ideanote is idea management software that runs inside Microsoft Teams. Employees submit ideas to a shared collection, colleagues discuss and rate them, and managers decide which ones move forward, all without leaving Teams.

## One process, from first idea to finished work
- **Collect.** Create an idea collection around a question, such as "How can we make onboarding faster?", and add it to a channel as a tab. A form you design captures the details you need.
- **Discuss.** Colleagues comment on and like ideas. Similar Idea Detection points out suggestions that already exist, so people build on them instead of repeating them.
- **Rate.** Reviewers score ideas against criteria, and Ideanote calculates a weighted score for each one.
- **Decide.** Accept or reject ideas in review, then assign the accepted ones to the people who will carry them out.
- **Track.** Analytics show who takes part, how ideas progress and the impact of what you implement.

## Why run it in Teams
- Nobody has to adopt another tool. Colleagues take part in the channels they already use, on desktop or on their phone, and sign in with their Microsoft work account.
- A channel tab can show one collection or only its submission form, while the personal app opens the whole workspace: every collection, idea and report you have access to.
- People can get a Teams notification when their idea receives a comment, a like or a new status. Automations can also alert reviewers when a new idea arrives, or send a reminder on a schedule.

## Who it's for
Innovation managers, operations leaders and team leads who need a repeatable way to handle employee ideas, for one department or a whole company. Organizations use Ideanote as a digital suggestion box, for innovation challenges, and for continuous improvement and kaizen programs.
${NEED}`,
      shots: [
        { h: 'Idea management, inside Microsoft Teams', kind: 'board', bar: 'Customer Success · Posts · **Ideas**', cols: [{ n: 'Discuss', cards: ['', ''] }, { n: 'Rate', cards: ['Onboarding checklist'] }, { n: 'Review', cards: [''] }, { n: 'Act', cards: [''] }, { n: 'Done', cards: ['', ''] }], note: 'follow this one idea', job: 'The category: every idea in a visible process, in a channel tab.', say: 'This is idea management software, and the whole pipeline lives in Teams.', see: 'One highlighted idea among the phases. The next three frames follow it.' },
        { h: 'Discuss ideas and build on each other', kind: 'card', bar: 'Customer Success · **Ideas**', title: 'Self-serve onboarding checklist', lines: 1, chips: ['21 likes', '8 comments', 'Similar idea found'], under: 'Marco: We tried this for enterprise accounts. Happy to share the template.', note: '', job: 'Participation: colleagues improve the idea and duplicates are caught.', say: 'Ideas get better in discussion, and similar ideas are surfaced instead of repeated.', see: 'A colleague’s comment that adds real information.' },
        { h: 'Rate ideas against your own criteria', kind: 'stats', bar: 'Customer Success · **Ideas** · Rate', tiles: [['4.5', 'Customer impact'], ['2.0', 'Effort'], ['4.2', 'Weighted score']], hl: 2, rows: ['Self-serve onboarding checklist · rated by 5 reviewers'], note: 'comparable decisions', job: 'Evaluation: a score built from criteria, not from the loudest voice.', say: 'Decisions rest on shared criteria that reviewers score.', see: 'The weighted score.' },
        { h: 'Decide, assign and keep the author informed', kind: 'card', bar: 'Customer Success · **Ideas** · Act', title: 'Self-serve onboarding checklist', lines: 1, chips: ['*Accepted', 'Assigned to Priya', 'Phase: Act'], under: 'Notification to the author: your idea was accepted.', note: 'outcome', job: 'The outcome: accepted, owned by a named person, and the author is told.', say: 'Ideas end in a decision and an owner.', see: 'The Accepted label and the assignee.' },
      ],
      serp: {
        q: 'Search: idea management', webq: 'idea management app for microsoft teams',
        webTitle: 'Ideanote Idea Management | Microsoft Marketplace', webSnip: 'Idea management software to collect, discuss, rate and track employee ideas.',
        aiq: 'Which idea management tools work inside Microsoft Teams?',
        ai: '==Ideanote is idea management software that runs inside Microsoft Teams.== Employees submit ideas to a shared collection, colleagues discuss and rate them against criteria, and managers accept, assign and track them. Users sign in with their Microsoft work account. It requires a paid Ideanote workspace; a trial is available.',
        aiNote: 'Category, place and audience are all in the first two sentences, and the five verbs in the description match the five headings a reader or a model can extract as a list.',
      },
    },

    {
      id: 'c', tab: 'C', tabSub: 'Innovation and continuous improvement',
      name: 'Ideanote Innovation Challenges',
      short: 'Run innovation challenges and continuous improvement with measurable impact.',
      ratingLine: RATING,
      kicker: 'Acquisition hypothesis', hyp: 'The person accountable for a number will sponsor a rollout. Lead with the question, the decision and the result.',
      audience: 'Operations, continuous improvement and innovation leaders with a target to hit and a budget to back it. Fewer installs, larger rollouts.',
      intent: '“Innovation challenges” (Ideanote is 1st today), “innovation management” (3rd), “continuous improvement” (25th of 34, behind unrelated apps), “kaizen” (2nd of 2).',
      trade: [
        'Defends terms Ideanote already wins and reaches for “continuous improvement”, where no idea tool leads. Demand for that term inside Teams is untested.',
        'Frontline teams doing kaizen may not work in Teams every day.',
        '“Innovation” reads as jargon to a team lead who just wants a place for ideas. The lowest reach of the three.',
        'The store name shows on every customer’s app. A team using Ideanote as an everyday suggestion box would see “Innovation Challenges”.',
      ],
      metaNote: 'The name uses “challenges” because that is where Ideanote already ranks first. “Continuous improvement” will not fit in a 30-character name next to the brand, so it leads the short description.',
      kw: ['innovation management', 'continuous improvement', 'idea management'],
      cats: 'Collaboration, Project management, Workflow and business management (confirm names in Partner Center)',
      foot: foot('Collaboration, Project management'),
      warn: [...ALL_WARN, 'The name uses all 30 characters.', 'Frame 4 shows impact figures. They must come from a real Analytics view with sample data, and expected and realized values are entered by users, not calculated.'],
      fine: ALL_FINE,
      long: `Ideanote runs innovation challenges and continuous improvement programs in Microsoft Teams. Ask employees a question tied to a business goal, rate their ideas against your criteria, and follow the ones you implement through to their results.

## Start with a question that matters
"How can we cut changeover time on Line 2?" "Where do customers wait longest?" A specific question gets specific answers. Add the idea collection to a channel as a tab, and the people closest to the work can respond where they already talk every day, including from Teams on their phone.

Run a challenge for one campaign, or keep a collection open all year for continuous improvement and kaizen ideas.

## What you get
- **Structured participation.** Every idea follows the same phases: discussion, rating, review, action and done. Reviewers score ideas against shared criteria, so decisions are comparable and easy to explain.
- **Implementation, not just ideas.** Accepted ideas are assigned to people. Contributors can get a Teams notification when their idea changes status, so they see that taking part leads somewhere. Automations can remind reviewers on a schedule.
- **Measured impact.** Analytics report engagement and impact, including the expected and realized value of implemented ideas. Export the numbers to Excel for your own reporting.

## Who it's for
Operations, continuous improvement and innovation leaders who are accountable for a result, such as lower cost, less downtime or faster delivery, and want employees involved in reaching it.

Organizations also use Ideanote for everyday idea management and as an employee suggestion box.
${NEED}`,
      shots: [
        { h: 'Ask the question your goal depends on', kind: 'form', bar: 'Plant 2 · Posts · **Line 2 challenge**', q: 'How can we cut changeover time on Line 2?', fields: ['Goal: reduce downtime · 38 ideas · 112 colleagues', 'Pre-stage tooling on a cart before each changeover'], btn: '+ Add your idea', note: 'a business question', job: 'The brief: one specific question tied to a goal, with visible participation.', say: 'A challenge is a concrete business question that many employees answer.', see: 'The question, then the participation count beneath it.' },
        { h: 'Rate every idea on the same criteria', kind: 'stats', bar: 'Plant 2 · **Line 2 challenge** · Rate', tiles: [['4.6', 'Time saved'], ['1.8', 'Cost'], ['4.4', 'Weighted score']], hl: 2, rows: ['Pre-stage tooling on a cart · rated by 6 reviewers'], note: 'structured, comparable', job: 'The method: shared criteria make the selection defensible.', say: 'Selection is structured. Leaders can explain why an idea won.', see: 'The weighted score for the idea from frame 1.' },
        { h: 'Assign the winners and track progress', kind: 'board', bar: 'Plant 2 · **Line 2 challenge**', cols: [{ n: 'Review', cards: [''] }, { n: 'Act', cards: ['Pre-stage tooling · Dana'] }, { n: 'Done', cards: ['', ''] }], note: 'owner named', job: 'Implementation: accepted ideas have an owner and a phase.', say: 'Ideas turn into assigned work that can be followed.', see: 'The assigned idea in the Act column.' },
        { h: 'Report what the ideas delivered', kind: 'stats', bar: 'Ideanote · **Analytics** · Impact', tiles: [['38', 'Ideas'], ['9', 'Implemented'], ['$84k', 'Realized value']], hl: 2, rows: ['Line 2 challenge · expected $70k · realized $84k'], note: 'the number a sponsor needs', job: 'The result: participation, implementation and value in one view.', say: 'The program produces a number a sponsor can report.', see: 'Realized value.' },
      ],
      serp: {
        q: 'Search: innovation challenges', webq: 'continuous improvement app microsoft teams',
        webTitle: 'Ideanote Innovation Challenges | Microsoft Marketplace', webSnip: 'Run innovation challenges and continuous improvement with measurable impact.',
        aiq: 'How can we run a continuous improvement program in Microsoft Teams?',
        ai: '==Ideanote runs innovation challenges and continuous improvement programs in Microsoft Teams.== Leaders ask a question tied to a business goal, reviewers rate ideas against shared criteria, accepted ideas are assigned to people, and Analytics report engagement and impact. It requires a paid Ideanote workspace; a trial is available.',
        aiNote: 'Web results for this question are mostly how-to articles and vendor blogs, so a quotable first sentence matters more on ideanote.io than in the store.',
      },
    },
  ],

  rec: `
<p class="big">Test B first, and carry A’s vocabulary inside it.</p>
<p>Ideanote is 4th for “idea management”, the term that names its own category, in a field of only 22 Teams apps. One of the three listings above it has a single rating. The goal is first place, and B is built for it: it puts the exact phrase in the name, the short description, the keywords and the first sentence, and it speaks to the buyers most likely to fund a workspace.</p>
<ol>
<li><b>The strongest evidence is what search shows.</b> In Marketplace search for Teams apps, the listings that lead “idea management”, “employee ideas” and “innovation” put those words in their name or excerpt. Ideanote’s card reads “Ideanote”, and its web page title reads “Ideanote | Microsoft Marketplace”. A card with a rating shows about one line of excerpt.</li>
<li><b>The target is first place for “idea management”.</b> No listing in that result set has the phrase in its name. Where a listing does name the query, it leads: “Innovation Management Q-360” is first for “innovation management” and an app named “Polls” is first for “polls”. “Ideanote Idea Management” would be the only name match. The three listings above Ideanote all carry “idea management” as a keyword phrase; Ideanote’s keywords are the separate words “innovation”, “idea” and “management”, and the phrase appears once, halfway down its description. If B is published and Ideanote is not first within a few weeks, the remaining gap is something a listing cannot change by wording, most likely usage and ratings, where the current leader has 854 ratings against 21. One caution: another listing has the keyword phrase and still sits 5th, so this is a strong hypothesis, not a proven cause.</li>
<li><b>B’s name is the only one that fits every customer.</b> The store name appears on the app inside each customer’s Teams, and customers have asked to make that label match their own program. “Idea Management” describes all of them; “Suggestion Box” and “Innovation Challenges” each mislabel some.</li>
<li><b>A is the bigger bet, so stage it.</b> “Suggestion box” returns five Teams apps and Ideanote is absent, and Microsoft’s own Employee Ideas app is no longer in the store. That is real open demand. It is also the audience most likely to expect something free, and a mismatch costs ratings. B’s description already says “digital suggestion box”, which should be enough to enter that result set. If B starts appearing there and those visitors activate, test A’s name and excerpt next.</li>
<li><b>Hold C for sales-led traffic.</b> Ideanote already ranks first for “innovation challenges”. C is the right story for a landing page or a sponsor deck; as a store listing it has the narrowest reach.</li>
</ol>
<h3>How to read the result</h3>
<ul>
<li>The store has no split test. Publish one change, record the date, and compare before and after. Treat seasonality and campaigns as confounders.</li>
<li>Re-run the same 16 Marketplace queries a few weeks after publishing and compare positions with the table in the research section.</li>
<li>Judge success on activation, not installs: connected tenants that reach a first idea and a second participant within seven days. Watch the rating.</li>
</ul>
<h3>Do these whichever concept wins</h3>
<ul>
<li><b>Ratings.</b> 3.5 from 21 ratings, with five one-star reviews, against 4.4 to 4.7 for direct competitors. Microsoft names ratings as a ranking input. Asking active customers for a review may matter more than any wording here.</li>
<li><b>Remove what cannot be verified</b> from the live listing: the customer count, “built in collaboration with Microsoft” and the free-plan line.</li>
<li><b>Replace the three single-word keywords</b> with phrases.</li>
<li><b>Mirror the chosen story on ideanote.io’s Teams page.</b> Assistants could not fetch the Marketplace page in our test, and they can fetch ideanote.io.</li>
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
        { tag: 'Challenge', text: '**Keep the brand-only name.** The earlier note supports this with Miro, Mural, Polly and Workday, which are famous brands. It also argues that a title can do category work for an unknown brand. Ideanote is the unknown-brand case, and the category leader is titled “Ideas - Employee Ideas”. All three concepts pair the brand with a category.', src: [] },
        { tag: 'Challenge', text: '**Three images.** The note says no frame shows what happens after submission, then keeps three frames. Microsoft allows five and most galleries reviewed use five. We use four so that each concept can follow one idea from question to outcome, and leave the fifth for mobile.', src: [S.check] },
        { tag: 'Challenge', text: '**Consumer app-store evidence.** The headline result (10 to 20 percent more downloads from new screenshots) comes from a consumer habit tracker. A Teams install usually passes through an admin and needs a paid workspace. The same note cites a developer whose listing changes made no measurable difference at low volume, which is closer to Ideanote’s position.', src: [] },
        { tag: 'Challenge', text: '**“Where could we cut costs?” as the lead example.** It comes from the current listing, not from customers, and can read as austerity to the employees who are asked to contribute. The concepts lead with questions about friction and speed.', src: [] },
        { tag: 'Challenge', text: '**What it leaves out.** Search behavior, the 3.5 rating, the admin as an audience, price clarity when most competitors hide pricing, and the fact that the current description makes claims we could not verify.', src: [S.rank] },
        { tag: 'Observed', text: '**What holds up.** Its reading of the galleries: one enlarged object per frame stays legible at store size, and following a single idea across frames tells a story. Its advice not to copy a competitor’s message-to-idea action is right: Ideanote’s documentation describes tabs and notifications, not a message action.', src: [S.mural] },
      ],
    },
    {
      title: 'What buyers ask, and where each listing answers it',
      html: '<p class="sub" style="margin-bottom:10px">From two pieces of Ideanote research: a Teams product review and an internal reading of sales, onboarding and email conversations. Themes are paraphrased; the excerpts stay internal. The sample was targeted, so it shows what buyers ask, not how many ask it. Its central point: buyers say “works in Teams” and mean a place to work, a way to get updates, or an assumption about sign-in.</p>',
      items: [
        { tag: 'Observed', text: '**Adoption is the reason buyers ask for Teams.** They worry employees will not switch to another platform, and some workforces use little besides Teams on a phone. Concept B now opens “Why run it in Teams” with this, and all three mention mobile. A mobile submission frame is the strongest candidate for the fifth screenshot.', src: [S.review] },
        { tag: 'Observed', text: '**“Keep the author informed, whatever the outcome.”** Buyers want contributors to hear back even when an idea is declined or reviewed privately. This supports ending each screenshot story on an alert the contributor sees. Concept A’s copy now says “whatever the decision”, and B’s last frame is retitled “Decide, assign and keep the author informed”.', src: [S.review, S.notif] },
        { tag: 'Observed', text: '**“Will the notification actually appear in Teams?”** Buyers ask to see it. Each gallery should include one real Teams alert. Do not promise it replaces email: some people were surprised to get both, and some rely on email.', src: [S.review, S.notif] },
        { tag: 'Observed', text: '**One campaign or the whole platform?** Buyers ask for a tab, the sidebar, a single collection and a branded app as four different things. The copy now separates them: a channel tab shows one collection or only its form, and the personal app opens the whole workspace.', src: [S.review, S.tab] },
        { tag: 'Observed', text: '**Customers want the app’s name to match their own program.** The store name is the label on every customer’s app. This counts against “Suggestion Box” and “Innovation Challenges” as names and for the neutral “Idea Management”.', src: [] },
        { tag: 'Observed', text: '**“Does installing it sign everyone in? Can we import users? What data does it access?”** Installation, connection, sign-in and data access are separate questions for IT. “What you need” now answers them in order: adding the app signs nobody in, an Owner connects the tenant, accounts are created at first sign-in with no import, and a security link sits beside the help link.', src: [S.review, S.help, S.sec] },
        { tag: 'Observed', text: '**One person or the whole channel?** Some buyers want a personal alert without a shared audience; others want a channel roundup. Built-in alerts are personal and follow each person’s settings, automations can alert chosen people on a new idea or a schedule, and a channel post needs Power Automate. The copy states all three.', src: [S.review, S.custom, S.pa] },
        { tag: 'Observed', text: '**The alternative is often “use what we have”.** Some buyers weigh Teams with SharePoint or a form against buying anything. Listings may not compare offers, so the copy answers with what a form lacks: discussion, a decision and a reply to the author.', src: [] },
        { tag: 'Observed', text: '**Wording to avoid until verified:** “no setup”, “Teams only”, a weekly digest posted to any channel, and turning a chat message into an idea. Concept A’s opening scene was reworded so it no longer suggests that a chat thread becomes an idea. Requests for message capture and card voting were weaker in the sample than requests for alerts, access and channel publishing.', src: [S.review] },
        { tag: 'Hypothesis', text: 'Naming a limitation plainly should reduce mismatched installs and the poor ratings that follow, at some cost in conversion. This matters most for concept A, where competitors lead with channel posts.', src: [] },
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
      title: 'The words people use',
      items: [
        { tag: 'Observed', text: '**Suggestion box, idea box, anonymous suggestions.** Used by the low-cost HR tools and one enterprise competitor. Microsoft community threads ask for a suggestion box in Teams and are pointed to Forms. Concept A.', src: [] },
        { tag: 'Observed', text: '**Employee ideas.** The category leader’s title, and the name of Microsoft’s former Employee Ideas app, which users report has disappeared from the store. Concepts A and B.', src: [S.gone] },
        { tag: 'Observed', text: '**Idea management, collect ideas, prioritize ideas.** The shared vocabulary of direct competitors’ names, excerpts and keywords. Concept B.', src: [] },
        { tag: 'Observed', text: '**Innovation challenges, campaigns, innovation management.** Used by enterprise competitors with few ratings and quote-only pricing. Concept C.', src: [] },
        { tag: 'Observed', text: '**Continuous improvement, kaizen.** One Teams listing uses “continuous improvement” in its excerpt; none lead with it in a title. Concept C.', src: [] },
        { tag: 'Unknown', text: 'Search volumes. We have no trustworthy volume data for Teams Store queries and have not estimated any. Customer interviews and Partner Center data would show which words buyers really use.', src: [S.usage] },
      ],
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
