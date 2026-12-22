import type { ChapterData } from '../types/study';

export const chapter6: ChapterData = {
  id: 6,
  numberLabel: 'Chapter 06',
  title: 'The Service Recovery Journey: Conceptualization, Integration, and Directions for Future Research',
  subtitle: 'Turning Recovery from a One-Off Fix into a Dynamic Experience',
  sourceCitation:
    'Study Guide based on "The Service Recovery Journey: Conceptualization, Integration, and Directions for Future Research" by Yves Van Vaerenbergh, Dorottya Varga, Arne De Keyser, and Chiara Orsingher (Journal of Service Research, 2019).',
  tabLabel: 'SRJ Journey',
  iconName: 'Route',
  summary:
    '2017 Customer Rage Survey, 3 SRJ phases (Prerecovery, Recovery, Postrecovery), the 21-response 3×3 matrix across 230 studies, Goal Theory vs. Exchange Theory, 6 research rules, and 5 managerial implications.',
  palette: {
    card: '#F8E8B0',
    soft: '#FEF8E4',
    dark: '#38301B',
    darkSoft: '#282213',
    accent: '#B58A16',
  },
  keyTakeaways: [
    'Recovery is a Journey, Not a Moment: Every service failure triggers a Service Recovery Journey (SRJ) with three phases—Prerecovery, Recovery, and Postrecovery—that can pause, end, or run parallel to a customer\'s Regular Journey.',
    '21 Tools, Big Blind Spots: Across 230 studies, 96.9% focus on the middle Recovery phase (led by apologies and monetary compensation), leaving Prerecovery (4.8%) and Postrecovery (7%) critically under-explored.',
    'Match Post-Recovery to Recovery Outcome: Use follow-up calls/messages only when the initial recovery succeeded; use process recovery communication (explaining permanent fixes) when customers left dissatisfied!',
    'Think Goals, Not Just Transactions: Exchange theory replaces lost money with money; Goal Theory asks what life goal the failure blocked (like making a family vacation happy) and helps the customer still achieve it.',
    'Connect Channels & Context: With an average of 4.1 contacts per recovery, companies must destroy departmental silos, blend trained staff with smart AI/IoT, and measure financial returns (CLV, retention) to turn recovery from a "cost" into a competitive advantage.',
  ],
  sections: [
    {
      id: 'ch6-intro',
      chapterId: 6,
      code: 'Intro',
      title: 'Introduction: Why Do Most Service Recoveries Still Fail?',
      summary: '2017 National Customer Rage Survey (56% problem, ~20% completely satisfied), dynamic multi-step journey, and canceled flight example.',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Have you ever had a company mess up your order, only to leave you trapped in a frustrating maze of chatbots, hold music, and repeated explanations? You aren\'t alone! According to the **2017 National Customer Rage Survey**, **56% of U.S. households** ran into at least one product or service problem in the past year—yet **only about 20% were completely satisfied** with how the company fixed it!',
        },
        {
          type: 'paragraph',
          text: 'Why are companies still failing at recovery after decades of research? Van Vaerenbergh and his co-authors point to one massive blind spot: **most managers and researchers treat service recovery as a single, isolated event** (like handing out a quick $10 coupon and walking away), instead of what it *really* is—a **dynamic, multi-step journey** over time!',
        },
        {
          type: 'paragraph',
          text: 'By combining **service recovery** research with **customer experience** research, the authors introduce a brand-new lens: **The Service Recovery Journey (SRJ)**. Viewing recovery as a journey with distinct phases—before, during, and after you talk to the company—unlocks smarter ways to fix mistakes, rebuild trust, and keep customers loyal.',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Suppose your flight is canceled. That isn\'t just a single 2-minute moment at the airline counter! First, you get a text alert and panic while searching for a phone number (**before contact**). Next, you stand in line, talk to an agent, get rebooked, and ask for a hotel voucher (**during contact**). Finally, days later, you decide whether you still trust that airline or leave angry reviews (**after contact**). Treating it as a **journey** instead of a single ticket-swap changes everything!',
        },
      ],
    },
    {
      id: 'ch6-kc1',
      chapterId: 6,
      code: 'Key Concept 1',
      title: 'What Is the Service Recovery Journey (SRJ)?',
      summary: 'Regular Service Journey (Lemon & Verhoef, 2016), Three Phases of SRJ table (incl. Double Deviation), and 3 ways SRJ affects the Regular Journey.',
      tags: ['Definitions', 'Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'In marketing, a customer\'s **Regular Service Journey** has three stages: **Prepurchase** (searching/booking), **Purchase** (using the core service), and **Postpurchase** (follow-up/ongoing use) (Lemon & Verhoef, 2016).',
        },
        {
          type: 'paragraph',
          text: 'A **service failure** is a bump or crash that knocks the customer off that regular road—and it can happen in *any* stage (a broken booking webpage in prepurchase, a flight delay during purchase, or terrible billing follow-up in postpurchase). The moment a failure happens, a separate detour kicks off: **The Service Recovery Journey (SRJ)**.',
        },
        {
          type: 'table',
          table: {
            id: 'ch6-tbl-srj-phases',
            chapterId: 6,
            sectionId: 'ch6-kc1',
            title: 'The Three Phases of the SRJ',
            subtitle: 'Prerecovery, Recovery, and Postrecovery journey stages',
            examPriority: true,
            headers: ['SRJ Phase', 'When Does It Start & End?', 'What Is Happening Inside the Customer\'s Head?', 'Real-World Example'],
            rows: [
              [
                '1. Prerecovery Phase',
                'From initial awareness of the failure → until the first interaction with the company to fix it.',
                'Problem awareness & expectation building. Customers feel anxiety or anger, evaluate what happened, cope (venting to friends), hunt for contact info, or draft emails/Tweets. (Can be instant if a waiter spills soup right in front of you, or hours long during a power outage!)',
                'Your home Wi-Fi suddenly dies during an online movie. You feel annoyed, restart your router twice, vent to your roommate, and search Google for your provider\'s customer support phone number.',
              ],
              [
                '2. Recovery Phase',
                'From first contact with the company → until a satisfactory fix happens OR the customer gives up.',
                'Close interaction & problem-solving. Customers share their emotional distress, ask why it broke, explain how it ruins their plans, and demand a solution.',
                'You call the provider, explain how the outage ruins your remote work deadline, and wait while the support agent tests the line and schedules a technician.',
              ],
              [
                '3. Postrecovery Phase',
                'After recovery ends → lasting as long as the memory "sticks" with the customer.',
                'Evaluation & judgment. Two paths:\n• Success: Feel happy, valued, proud; regular journey resumes. (Rarely, satisfaction even exceeds pre-failure levels—the Service Recovery Paradox!)\n• Failure ("Double Deviation"): Feel angry, upset, or customer rage—and the SRJ may even restart!',
                'If the tech fixes it fast and gives a bill credit, you happily stream again. If the tech never shows up (double deviation), you feel pure rage, restart the complaint battle, or cancel your contract!',
              ],
            ],
            footnote: 'Note: Not every failure looks the same! A tiny, low-severity delay like slow coffee leads to a quick 1-minute SRJ with a simple apology, whereas a high-criticality failure like a canceled flight triggers a long, complex SRJ needing apologies, explanations, money, and follow-up.',
          },
        },
        {
          type: 'subheading',
          text: 'Three Ways the SRJ Affects the Regular Customer Journey',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Temporary Halt:',
              text: 'The regular journey pauses until the failure is fixed (e.g., waiting for home Internet to come back on before finishing work).',
            },
            {
              lead: 'Complete Abandonment:',
              text: 'The customer quits the regular journey altogether (e.g., checking out of a hotel early because the air conditioning broke).',
            },
            {
              lead: 'Parallel Running:',
              text: 'The SRJ runs *alongside* the regular journey and even continues after it ends (e.g., attending a business conference while simultaneously emailing an airline every evening to track down lost luggage).',
            },
          ],
        },
      ],
    },
    {
      id: 'ch6-kc2',
      chapterId: 6,
      code: 'Key Concept 2',
      title: 'The 21 Organizational Responses Across the SRJ',
      summary: 'Complete 3×3 SRJ Matrix from 230 academic articles with ALL 21 exact percentages, plus full toolkit breakdown & carryover rules.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'To see what tools businesses actually have, the authors analyzed **230 academic journal articles** and uncovered **21 distinct organizational responses**. They organized all 21 tools into a smart **3 × 3 Grid (Figure 1)**:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Columns (Time):',
              text: 'Pre-Recovery, Recovery, Post-Recovery.',
            },
            {
              lead: 'Rows (Type of Action):',
              text: '**Compensation** (what you give), **Favorable Employee Behavior** (how staff act), and **Organizational Procedures** (rules, speed, and systems).',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch6-tbl-srj-matrix',
            chapterId: 6,
            sectionId: 'ch6-kc2',
            title: 'The Complete SRJ Matrix (From 230 Studies)',
            subtitle: 'All 21 organizational responses organized by SRJ phase and action type (Figure 1)',
            examPriority: true,
            headers: [
              'Response Type',
              '1. Pre-Recovery (Only 4.8% of studies!)',
              '2. Recovery (96.9% of studies!)',
              '3. Post-Recovery (Only 7% of studies!)',
            ],
            rows: [
              [
                'Compensation (Tangible & psychological rewards)',
                '(Blank—unstudied!)',
                '• Apology (53.3%)\n• Immediate monetary (43.9%)\n• Delayed monetary (40.0%)\n• New/reperformed service (24.3%)\n• New/replacement goods (13.0%)',
                '(Blank—unstudied!)',
              ],
              [
                'Favorable Employee Behavior',
                '(Blank—unstudied!)',
                '• Justification (25.7%)\n• Courtesy (16.1%)\n• Empathy (12.2%)\n• Effort (11.3%)\n• Excuse (10.0%)\n• Willingness to listen (8.7%)\n• Credibility feedback (7.8%)\n• Referential account (3.5%)',
                '(Blank—unstudied!)',
              ],
              [
                'Organizational Procedures',
                '• Facilitation (14.3%)\n• Initiation (2.6%)',
                '• Recovery time (20.4%)\n• Customer participation (10.0%)\n• Employee empowerment (4.8%)\n• Flexibility (3.0%)',
                '• Follow-up (3.9%)\n• Process recovery communication (2.6%)',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Breaking Down Each Phase\'s Toolkit (Simply Explained!)',
        },
        {
          type: 'paragraph',
          text: '**1. Pre-Recovery Tools (Before You Even Talk!)**',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Facilitation (14.3%):',
              text: 'Making it effortless for unhappy customers to speak up using clear procedures, toll-free numbers, feedback forms, and care desks.',
            },
            {
              lead: 'Initiation (2.6%):',
              text: 'Reaching out proactively to start fixing a failure **before** the customer even complains!',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Instead of hiding its "Contact Us" link in tiny grey text (**bad facilitation**), an airline monitors flight delays and automatically texts passengers a meal voucher *before* they even reach the airport (**initiation**)!',
        },
        {
          type: 'paragraph',
          text: '**2. Recovery Tools (During the Fix)**',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Compensation:',
              text: 'Match the loss properly! Give **new/replacement goods** or **reperformed services** for broken items/bad service, and **immediate monetary compensation** (cash/discount now) or **delayed monetary compensation** (future voucher/store credit) for financial losses. Always include a sincere **apology** (public remorse) to heal the customer\'s "social loss."',
            },
            {
              lead: 'Employee Behavior (How You Explain & Act):',
              text: 'Distinct explanation and interpersonal behaviors shape perceptions:',
              subItems: [
                '**Excuse:** Denying full blame by pointing to an outside cause (*"Air traffic control closed the runway"*).',
                '**Justification:** Accepting blame, but explaining it served a higher shared goal (*"We delayed boarding to double-check a safety sensor"*).',
                '**Referential Account:** Comparing downward to make things look less bad (*"At least you got a seat—others got stranded overnight!"* — rarely effective alone!).',
                '**Credibility Feedback:** Telling customers what the firm will do to stop future errors (fixing processes or warning/disciplining staff).',
                '**Courtesy, Effort, Empathy, & Willingness to Listen:** Polite respect, visibly working hard, genuine caring, and letting the customer vent without interrupting!',
              ],
            },
            {
              lead: 'Procedures:',
              text: 'Operational levers that accelerate and personalize resolution:',
              subItems: [
                '**Customer Participation:** Letting customers help choose or customize their fix (gives a sense of control and reduces cash demands!).',
                '**Employee Empowerment & Flexibility:** Letting frontline staff bend rules on the spot without begging a boss (just explain clearly so other customers don\'t feel cheated!).',
                '**Recovery Time:** Speed matters (automated *"we got your email"* bot replies are as useless as silence!). Interestingly, customers have a **"recovery time zone of tolerance"** shaped like an **inverted U**: for a brief window they don\'t mind waiting, then their compensation demands climb sharply—before eventually dropping if dragged out forever.',
              ],
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'A customer receives a cold, wrong pizza. The manager immediately listens patiently (**willingness to listen**), says *"I am truly sorry we messed up your dinner"* (**apology**), bakes a fresh pizza right away (**new/reperformed service**), lets the customer choose a free garlic bread or soda (**customer participation**), and explains they are adding a second quality-check station (**credibility feedback**).',
        },
        {
          type: 'paragraph',
          text: '**3. Post-Recovery Tools (After the Fix)**',
        },
        {
          type: 'paragraph',
          text: 'Research uncovered a crucial **carryover effect** between Recovery and Post-Recovery:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Follow-up (3.9%):',
              text: 'Checking back to ask if the problem stayed solved. **Rule:** *Only use follow-up if the recovery actually worked well*—checking in on someone who is still mad just pokes the wound!',
            },
            {
              lead: 'Process Recovery Communication (2.6%):',
              text: 'Updating customers on concrete steps the company *has now taken* to prevent the failure from ever happening again. **Rule:** *This works best for customers who left the recovery phase dissatisfied* (and for huge crises like data breaches, it can even boost a company\'s stock price!).',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'If a bank refunded your duplicate fee smoothly, a friendly **follow-up** email asking *"Was everything resolved cleanly?"* boosts your loyalty. But if the bank made you fight for two weeks and you walked away mad, a generic *"Rate our service!"* survey makes you furious—instead, sending a clear **process recovery communication** saying *"We updated our billing software so double-charges are now impossible"* helps win back your trust!',
        },
      ],
    },
    {
      id: 'ch6-kc3',
      chapterId: 6,
      code: 'Key Concept 3',
      title: 'Knowledge Gaps, Future Research & Goal Theory',
      summary: 'Morgeson et al. (2018), Table 2 unanswered questions (6:1 phone vs Internet), 54%/20%/25%/1% stage split, and Exchange Theory vs. Goal Theory.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Look back at the big blank spaces in **Figure 1**! Almost **97%** of research crowds into the middle Recovery phase, while Pre-Recovery (**4.8%**) and Post-Recovery (**7%**) are practically empty! Worse, **Morgeson et al. (2018)** showed over 10 years that good complaint handling matters *more* for loyalty today than ever—yet managers still view recovery as an annoying **cost** rather than an **investment**.',
        },
        {
          type: 'subheading',
          text: '1. Unanswered Questions Across the 3 Phases (Table 2)',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Prerecovery:',
              text: 'Emerging technology and channel puzzles remain open:',
              subItems: [
                '*Proactive AI/Tech Alerts:* When credit card machine learning detects fraud and rejects your card at checkout, does telling you proactively build trust (*"My bank protects me!"*) or trigger fear (*"My bank isn\'t safe!"*)?',
                '*Channel Choices:* Why do consumers still prefer **complaining by telephone nearly 6 to 1 over the Internet** (**CCMC, 2017**)? How do customers climb a "complaint ladder" (self-service → live agent → social media revenge)?',
                '*Motivating Feedback:* Should companies pay customers (cash, loyalty points, badges) just for spotting failures—or will people abuse it? What about **nonaccountability claims** (like social platforms disclaiming blame before trouble starts) vs. **service guarantees**?',
              ],
            },
            {
              lead: 'Recovery:',
              text: 'How do we smoothly hand off customers between **AI chatbots/self-service** and **human employees**, and keep them updated with real-time tracking apps?',
            },
            {
              lead: 'Postrecovery:',
              text: 'Even after a great fix, customers often **do not fully regain trust!** Who should follow up (the manager or the exact employee who helped you)? Should firms offer a **second compensation** later or reward customers for improvement ideas? And how do you recover from a **double deviation** (when recovery itself fails)?',
            },
          ],
        },
        {
          type: 'subheading',
          text: '2. How the Regular Journey & SRJ Shape Each Other',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Impact of SRJ on Regular Journey:',
              text: 'A failure temporarily raises expectations and narrows a customer\'s **zone of tolerance**. Do recovered customers watch subsequent steps like a hawk, or demand VIP treatment for the rest of their trip?',
            },
            {
              lead: 'Impact of Regular Journey on SRJ:',
              text: 'In the studies reviewed, **54%** of failures happened in the **purchase stage**, **20%** in **postpurchase**, **25%** were **unidentified**, and only **1%** were in **prepurchase**! Prepurchase failures (like broken website filters) are invisible because shoppers just leave without complaining—meaning firms need **web analytics** to catch them.',
            },
          ],
        },
        {
          type: 'subheading',
          text: '3. The Big Theoretical Breakthrough: Goal Theory vs. Exchange Theory',
        },
        {
          type: 'paragraph',
          text: 'For decades, recovery research relied on **Exchange Theories** (equity/justice/resource exchange): *"If you lost $50, we give you $50 back."* The authors argue that isn\'t enough—we need **Goal Theory (Goal Systems Theory)**!',
        },
        {
          type: 'table',
          table: {
            id: 'ch6-tbl-goal-vs-exchange',
            chapterId: 6,
            sectionId: 'ch6-kc3',
            title: 'Exchange Theory vs. Goal Theory (Goal Systems Theory)',
            subtitle: 'Moving from matching lost resources to helping customers achieve blocked life goals',
            examPriority: true,
            headers: ['Perspective', 'Core Question Asked', 'Typical Recovery Action', 'Real-World Example (Canceled Flight)'],
            rows: [
              [
                'Exchange Theory (Traditional)',
                '"What resource did the customer lose, and what equal resource replaces it?"',
                'Replace the broken service or match money with money.',
                '"Your flight was canceled, so here is a seat on tomorrow\'s plane and a $100 voucher."',
              ],
              [
                'Goal Theory (New SRJ View)',
                '"What deeper life goal did this failure block, and how do we help them still achieve it?"',
                'Personalize recovery around the customer\'s goal hierarchy (goal heterogeneity).',
                'Vacation traveler (goal: make family happy): Extend hotel stay 1 extra day + airport lounge access.\n\nWedding guest (goal: arrive on time looking sharp): Fast-track next flight + lounge shower + pre-booked taxi straight to the venue!',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ch6-kc4',
      chapterId: 6,
      code: 'Key Concept 4',
      title: 'Six Considerations for More Impactful Research',
      summary: 'Complete table of 6 rules including industry split (23.5%/19.6%/18.3%/10.4%) and method stats (55.7% scenario, 38.7% surveys).',
      tags: ['Tables', 'Examples', 'Frameworks'],
      blocks: [
        {
          type: 'paragraph',
          text: 'To make future recovery studies genuinely useful in the real world, the authors lay out **six key rules** for researchers:',
        },
        {
          type: 'table',
          table: {
            id: 'ch6-tbl-6-research-rules',
            chapterId: 6,
            sectionId: 'ch6-kc4',
            title: '6 Considerations for More Impactful Research',
            subtitle: 'Guidelines from Van Vaerenbergh et al. (2019) to modernize service recovery studies',
            examPriority: true,
            headers: ['Research Rule', 'What Needs to Change?', 'Example'],
            rows: [
              [
                '1. Combine Responses Smartly',
                'Stop testing 1–3 variables in isolation. Study how bundles interact! (E.g., giving cash rudely without an apology makes people feel "bought off"; adding an apology + helpful behavior cuts cash demands!)',
                'Combining a sincere apology + short explanation + discount coupon beats throwing a cold refund check at an angry buyer.',
              ],
              [
                '2. Account for Heterogeneity',
                'Test differences across industries (financial services vs. retail; high vs. low competition) and cultures (global/multicultural customer expectations).',
                'A delay at a budget airline may need a smaller fix than the same delay at a luxury private bank.',
              ],
              [
                '3. Track Behavioral & Financial Metrics',
                'Move beyond survey intentions to real customer churn/retention, Customer Lifetime Value (CLV), stock returns, and Return on Recovery Investment.',
                'Proving to a CFO that spending $50 on recovery saves $1,200 in future customer lifetime spending!',
              ],
              [
                '4. Study Complex Multi-Actor Networks',
                'Current research focuses heavily on simple 1-on-1 settings (restaurants 23.5%, hotels 19.6%, retail 18.3%, airlines 10.4%). Modern service networks have many partners—who gets blamed?',
                'When your Uber Eats or Airbnb trip goes wrong, customers often blame all parties (the app, the driver/host, and the restaurant) at once!',
              ],
              [
                '5. Look Inside the Organization',
                'Study why firms fail! Many worship efficiency KPIs (cutting call times, replacing humans with cheap bots) instead of effective processes, or blindly copy "best practices" that don\'t fit.',
                'Studying why Amazon, Zappos, and Ritz-Carlton excel at recovery while rigid competitors fail.',
              ],
              [
                '6. Upgrade Research Methods',
                'Right now, 55.7% of studies use fake scenario experiments and 38.7% use retrospective surveys! Add laddering (to uncover blocked goals), text mining, neuroscience, IoT/ML, and mobile diaries.',
                'Having real customers log emotions in real time on a mobile diary app across a 3-day baggage recovery ordeal!',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ch6-kc5',
      chapterId: 6,
      code: 'Key Concept 5',
      title: 'Five Managerial Implications (The Business Playbook)',
      summary: 'Pages 12–13 playbook including CCMC 2017 (4.1 contacts per recovery), smart modem IoT sensor example, and pit-crew wrap-up.',
      tags: ['Frameworks', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'If you manage a company today, what should you *actually do* with the Service Recovery Journey? Here are the **five practical takeaways** from pages 12–13:',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Audit & Train with the 21-Response Menu:',
              text: 'Review which of the 21 tools your company currently uses across Pre-Recovery, Recovery, and Post-Recovery—and train employees thoroughly on every option.',
            },
            {
              lead: 'Co-Design the SRJ Alongside the Regular Journey:',
              text: 'Whenever your team designs a new customer experience, automatically design the backup SRJ as a core business activity (not an afterthought!).',
            },
            {
              lead: 'Eliminate Silos for Consistency & Connectivity:',
              text: 'According to **CCMC (2017)**, customers average **4.1 contacts per recovery**! Integrate channels (mobile app → FAQ → Level 1 agent → specialist → technician) so customers **never have to repeat their story**, and break departmental silos so an active complainant doesn\'t get automated marketing emails promoting the exact service that just broke! Use **dashboards** to track satisfaction at *every phase*.',
            },
            {
              lead: 'Make Recovery Context-Sensitive:',
              text: 'Because customers have different goals (**goal heterogeneity**), train staff to personalize responses—and use smart AI/chatbots fed with context (location, purchase history, emotional state) to help live agents tailor solutions.',
            },
            {
              lead: 'Continuously Adapt & Prevent Future Failures:',
              text: 'Complaints reveal customers\' hidden goals! Combine complaint data with observation, **customer advisory boards**, and **IoT sensor data** to predict and stop failures *before* customers even notice them.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine an Internet provider upgrading to an SRJ system. When a smart modem (**IoT sensor**) detects signal drops at a customer\'s house, the system alerts the customer automatically (**prerecovery initiation**), syncs the ticket across the app, phone center, and repair van (**connectivity—no repeating the story 4 times!**), pauses marketing upsell emails automatically (**eliminating silos**), lets the agent offer a free mobile hotspot for a customer working from home (**context-sensitive / Goal Theory**), and sends a follow-up update once line repairs finish (**postrecovery**)!',
        },
        {
          type: 'example',
          label: 'Final Wrap-Up Example',
          text: 'Think of **traditional recovery** like putting a single Band-Aid on a runner\'s knee without asking where they\'re running. Think of the **Service Recovery Journey (SRJ)** like a full **pit crew**: spotting the problem early (**prerecovery**), handing the runner water, fixing the shoe, and adjusting their route so they still finish their marathon (**Goal Theory + recovery**), and checking in next week to prove the track has been repaved (**postrecovery**)!',
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'ch6-fc1',
      chapterId: 6,
      topic: 'Customer Rage Stats',
      front: 'What did the 2017 National Customer Rage Survey reveal about U.S. households?',
      back: '56% of U.S. households ran into at least one product or service problem in the past year—yet only about 20% were completely satisfied with how the company fixed it!',
    },
    {
      id: 'ch6-fc2',
      chapterId: 6,
      topic: 'SRJ Phases',
      front: 'What are the 3 ways the SRJ affects the Regular Customer Journey?',
      back: '1. Temporary Halt (regular journey pauses)\n2. Complete Abandonment (customer quits entirely)\n3. Parallel Running (SRJ runs alongside and even beyond the regular journey).',
    },
    {
      id: 'ch6-fc3',
      chapterId: 6,
      topic: '230-Study Matrix',
      front: 'What share of the 230 studies in the SRJ Matrix examined Pre-Recovery, Recovery, and Post-Recovery?',
      back: 'Pre-Recovery: only 4.8% · Recovery: 96.9% · Post-Recovery: only 7%.',
    },
    {
      id: 'ch6-fc4',
      chapterId: 6,
      topic: 'Post-Recovery Rules',
      front: 'When should a firm use Follow-Up vs. Process Recovery Communication?',
      back: 'Follow-up (3.9%): ONLY if the initial recovery worked well.\nProcess recovery communication (2.6%): Best for customers who left the recovery phase dissatisfied (explaining concrete fixes made).',
    },
    {
      id: 'ch6-fc5',
      chapterId: 6,
      topic: 'Explanation Types',
      front: 'Distinguish Excuse, Justification, and Referential Account.',
      back: 'Excuse (10.0%): Denies full blame by pointing to an outside cause.\nJustification (25.7%): Accepts blame, says it served a higher shared goal.\nReferential Account (3.5%): Compares downward ("others had it worse").',
    },
    {
      id: 'ch6-fc6',
      chapterId: 6,
      topic: 'Goal vs. Exchange',
      front: 'How does Goal Theory differ from Exchange Theory in service recovery?',
      back: 'Exchange Theory matches resource-for-resource ("lost $50 → $50 back"). Goal Theory asks what deeper life goal the failure blocked and personalizes recovery to still achieve it.',
    },
    {
      id: 'ch6-fc7',
      chapterId: 6,
      topic: 'Contacts per Recovery',
      front: 'According to CCMC (2017), how many contacts do customers average per recovery, and how strongly do they prefer phone over Internet?',
      back: 'Customers average 4.1 contacts per recovery, and prefer complaining by telephone nearly 6 to 1 over the Internet.',
    },
  ],
  quiz: [
    {
      id: 'ch6-q1',
      chapterId: 6,
      question: 'Across the 230 academic articles in Van Vaerenbergh et al. (2019), which response was the single most frequently studied?',
      options: [
        'Immediate monetary compensation (43.9%)',
        'Apology (53.3%)',
        'Justification (25.7%)',
        'Recovery time (20.4%)',
      ],
      correctIndex: 1,
      explanation: 'Apology appeared in 53.3% of studies—the most studied of all 21 responses—followed by immediate monetary compensation (43.9%) and delayed monetary (40.0%).',
    },
    {
      id: 'ch6-q2',
      chapterId: 6,
      question: 'In the SRJ studies reviewed, what percentage of service failures occurred during the prepurchase stage?',
      options: ['1%', '10%', '20%', '54%'],
      correctIndex: 0,
      explanation: '54% occurred in purchase, 20% in postpurchase, 25% were unidentified, and only 1% were in prepurchase (often invisible because shoppers leave without complaining).',
    },
    {
      id: 'ch6-q3',
      chapterId: 6,
      question: 'Which research method currently accounts for 55.7% of service recovery studies?',
      options: ['Mobile diary apps', 'Retrospective surveys', 'Fake scenario experiments', 'Neuroscience scans'],
      correctIndex: 2,
      explanation: '55.7% use fake scenario experiments and 38.7% use retrospective surveys.',
    },
    {
      id: 'ch6-q4',
      chapterId: 6,
      question: 'What is the "carryover effect" rule for Post-Recovery Process Recovery Communication (2.6%)?',
      options: [
        'Use it only when customers were delighted in recovery',
        'Use it best for customers who left the recovery phase dissatisfied',
        'Replace apologies with automated emails',
        'Never tell customers about internal process changes',
      ],
      correctIndex: 1,
      explanation: 'Process recovery communication works best for customers who left recovery dissatisfied, proving concrete steps were taken so it won\'t happen again.',
    },
    {
      id: 'ch6-q5',
      chapterId: 6,
      question: 'Under Goal Theory, what personalized recovery best fits a wedding guest whose flight was canceled?',
      options: [
        'A $100 voucher and a seat next week',
        'Fast-track next flight + lounge shower + pre-booked taxi straight to the venue',
        'A referential account explaining others had it worse',
        'An automated apology bot message',
      ],
      correctIndex: 1,
      explanation: 'Goal Theory focuses on the blocked life goal (arriving on time looking sharp), not just matching the lost flight ticket with cash.',
    },
  ],
};
