import type { ChapterData } from '../types/study';

export const chapter8: ChapterData = {
  id: 8,
  numberLabel: 'Chapter 08',
  title: 'The Search for Customer Loyalty',
  subtitle: 'Managing Relationships & Building Customer Loyalty (Chapter 12)',
  sourceCitation:
    'Study Guide based on Chapter 12: Managing Relationships and Building Customer Loyalty (Pearson Education, 2013).',
  tabLabel: 'Customer Loyalty',
  iconName: 'HeartHandshake',
  summary:
    'Reichheld & Sasser (1990) profit growth, CLV & NPV, Wheel of Loyalty, Customer Pyramid (Platinum/Gold/Iron/Lead), Satisfaction vs. Loyalty zones (Jones & Sasser, 1995), 5 escalating bonds, churn reduction, and Payne & Frow 5-process CRM.',
  palette: {
    card: '#C3EFE7',
    soft: '#E8FAF7',
    dark: '#1B3431',
    darkSoft: '#132522',
    accent: '#238C7C',
  },
  keyTakeaways: [
    'Loyalty multiplies profit over time: Long-term customers buy more, cost less to serve, refer friends for free, and pay full price (Fig. 12.3)—measured accurately using Customer Lifetime Value (CLV) and NPV.',
    'Spin the Wheel of Loyalty: Build a Foundation (target value, tier via the Customer Pyramid), push customers from the Zone of Indifference into the Zone of Affection at 5/5 satisfaction, create Loyalty Bonds, and cut Churn Drivers.',
    'Climb the Bond Ladder: Financial rewards are easy to copy! Real competitive advantage comes from Bundling, Social Bonds, Customization Bonds (like Starbucks), and Structural Bonds (integrating workflows/apps).',
    'Stop Churn Without Creating Hostages: Fix Keaveney\'s switching triggers (failures, unfair prices, inconvenience), use ethical Save Teams, and remember that trapping unhappy customers with unfair penalties sparks toxic word-of-mouth.',
    'CRM Is a Strategy, Not Just Software: Align all 5 Payne & Frow processes—strategy, dual value creation, unified channels, performance metrics, and clean shared data—so frontline staff have the exact insights needed to wow customers every day.',
  ],
  sections: [
    {
      id: 'ch8-intro',
      chapterId: 8,
      code: 'Intro',
      title: 'Introduction: Why Is Customer Loyalty Worth Its Weight in Gold?',
      summary: 'Acquisition costs vs. retention value, plus the $50 oil change Year 1 → Years 3–4 example.',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Winning a brand-new customer is expensive—you have to spend money on ads, promotions, sign-up bonuses, and sales teams just to get them through the door. If that customer buys once and disappears forever, you might actually *lose* money on them!',
        },
        {
          type: 'paragraph',
          text: 'That is why smart service firms shift their mindset from chasing one-off transactions to **building long-term customer relationships**. In this chapter, you will learn **why loyal customers generate dramatically higher profits over time**, how to tell your best customers apart from costly ones using **The Wheel of Loyalty**, how to build deep **loyalty bonds** that competitors can\'t copy, how to stop customers from leaving (**churn**), and how **Customer Relationship Management (CRM)** systems power the whole engine!',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Think about a neighborhood auto-repair shop. In **Year 1**, a new customer comes in for one basic **$50 oil change** (barely enough profit to pay for the ad that brought them in!). By **Year 3 and Year 4**, that same trusting customer brings in *both* family cars for tires, brakes, and inspections, never haggles over fair prices, and sends three coworkers to the shop. One loyal relationship turns into thousands of dollars in profit!',
        },
      ],
    },
    {
      id: 'ch8-kc1',
      chapterId: 8,
      code: 'Key Concept 1 (12.1)',
      title: 'Why Customer Loyalty Drives Profits (and How to Measure It)',
      summary: 'Reichheld & Sasser (1990) 5-year index, 4 profit boosters, 4 CLV components table, and 3 relational value benefits (Service Insights 12.1).',
      tags: ['Definitions', 'Tables', 'Examples', 'Frameworks'],
      blocks: [
        {
          type: 'subheading',
          text: 'How Profits Grow Over Time (Figure 12.3)',
        },
        {
          type: 'paragraph',
          text: 'Famous researchers **Reichheld and Sasser (1990)** tracked customer profitability from **Year 1 (Index = 100)** to **Year 5** across four service industries:',
        },
        {
          type: 'bullets',
          items: [
            '**Industrial Laundry:** Climbs steadily from **100 to ~170**.',
            '**Credit Card:** Climbs steadily from **100 to ~175**.',
            '**Auto Servicing:** Shoots up dramatically from **100 to ~350!**',
            '**Industrial Distribution:** Skyrockets from **100 to ~370!**',
          ],
        },
        {
          type: 'paragraph',
          text: 'Why do profits multiply year after year? Because loyal customers generate **four profit boosters**:',
        },
        {
          type: 'numbered',
          items: [
            { lead: 'Increased Purchases & Account Balances:', text: 'As families or businesses grow, they buy larger quantities or keep bigger balances.' },
            { lead: 'Reduced Operating Costs:', text: 'Experienced customers know how the system works—they make fewer mistakes and need less hand-holding from staff.' },
            { lead: 'Free Referrals:', text: 'Happy long-term customers spread **positive word-of-mouth**, saving the firm huge ad and sales budgets.' },
            { lead: 'Price Premiums:', text: 'Loyal customers don\'t hunt for coupons every week—they willingly pay **regular prices** (and even higher **peak-period prices!**).' },
          ],
        },
        {
          type: 'subheading',
          text: 'Wait—Are Loyal Customers Always More Profitable?',
        },
        {
          type: 'paragraph',
          text: '**No!** Do not blindly assume every long-term buyer is a cash cow. Big, loyal corporate buyers sometimes demand **steep price discounts** in exchange for staying, and some segments never increase their spending over time. That is why firms must calculate **Customer Equity** by measuring each customer\'s **Customer Lifetime Value (CLV)**!',
        },
        {
          type: 'table',
          table: {
            id: 'ch8-tbl-clv-components',
            chapterId: 8,
            sectionId: 'ch8-kc1',
            title: '4 Components of Customer Lifetime Value (CLV)',
            subtitle: 'Quantifying true long-term profitability with Net Present Value',
            examPriority: true,
            headers: ['CLV Component', 'What Goes Into the Math?', 'Real-World Example (Credit Card Company)'],
            rows: [
              [
                '1. Acquisition Net',
                '(Application fee + initial purchase) MINUS (marketing + credit check + account setup costs)',
                'Spending $120 in ads and credit checks to sign up a cardholder who pays a $0 fee in Month 1 (starting at -$120).',
              ],
              [
                '2. Annual Net Cash Flow',
                '(Annual fee + sales + service fees + referral value) MINUS (account management + cost of sales + bad-debt write-offs)',
                'Over Years 2–5, the cardholder uses the card regularly, pays annual fees, never defaults, and creates $250/year in net profit.',
              ],
              [
                '3. Value of Referrals',
                '% of new customers won because existing customers recommended the firm.',
                'That cardholder convinces 2 friends to sign up—adding extra referral value to their lifetime score!',
              ],
              [
                '4. Net Present Value (NPV)',
                'Adding up future annual profits, discounted for each future year (since $100 today is worth more than $100 five years from now).',
                'Summing Years 1–5 discounted profits shows the customer\'s true lifetime worth is +$820!',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Why Do Customers Stay Loyal? (Service Insights 12.1)',
        },
        {
          type: 'paragraph',
          text: 'Customers stay loyal when a company creates **three types of relational value** for them:',
        },
        {
          type: 'bullets',
          items: [
            { lead: 'Confidence Benefits:', text: 'Trusting the provider, feeling **lower anxiety** when buying, and knowing exactly what quality you\'ll receive.' },
            { lead: 'Social Benefits:', text: 'Mutual recognition, warmth, and genuine **friendship** between the service provider and the customer.' },
            { lead: 'Special Treatment:', text: 'Getting better prices, exclusive discounts, extra services, or **higher priority** when there is a wait.' },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Why do you keep going back to the exact same **hairstylist**? You know they won\'t ruin your hair (**confidence benefit**), they remember your hobbies and chat like a friend (**social benefit**), and when you\'re running late before a wedding, they squeeze you in after hours (**special treatment**)!',
        },
      ],
    },
    {
      id: 'ch8-kc2',
      chapterId: 8,
      code: 'Key Concept 2 (12.2 & 12.3)',
      title: 'The Wheel of Loyalty & Building a Foundation',
      summary: 'Figure 12.6 Wheel of Loyalty, Customer Pyramid (Fig. 12.8 — Zeithaml, Rust & Lemon 2001), and Satisfaction vs. Loyalty Zones (Fig. 12.10 — Jones & Sasser 1995).',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'How does a company actually build loyalty systematically? **Figure 12.6: The Wheel of Loyalty** places **Customer Loyalty** at the hub, driven by **three big steps** (enabled by **Frontline staff, Account managers, Membership programs,** and **CRM systems**):',
        },
        {
          type: 'numbered',
          items: [
            '**Build a Foundation for Loyalty**',
            '**Create Loyalty Bonds**',
            '**Reduce Churn Drivers**',
          ],
        },
        {
          type: 'paragraph',
          text: 'Let\'s zoom into **Step 1: Building a Foundation for Loyalty (Section 12.3)!**',
        },
        {
          type: 'subheading',
          text: 'Target Value, Not Just Volume!',
        },
        {
          type: 'paragraph',
          text: 'Not every customer is the "right" customer! Smart firms match customer needs to what their operations and staff can actually deliver well—focusing on the **value** of each customer, not just raw headcount. Interestingly, "right customers" aren\'t always big spenders—they can be a large, underserved group that rivals ignore (like budget travellers or college students!).',
        },
        {
          type: 'subheading',
          text: 'Effective Tiering: The Customer Pyramid (Figure 12.8)',
        },
        {
          type: 'paragraph',
          text: 'As relationships improve from bottom (**Poor-Relationship Customers**) to top (**Good-Relationship Customers**), **Zeithaml, Rust, and Lemon (2001)** sort customers into **four tiers**:',
        },
        {
          type: 'table',
          table: {
            id: 'ch8-tbl-customer-pyramid',
            chapterId: 8,
            sectionId: 'ch8-kc2',
            title: 'The Customer Pyramid (Fig. 12.8 — Zeithaml, Rust & Lemon, 2001)',
            subtitle: 'Segmenting and managing customers across four profitability tiers',
            examPriority: true,
            headers: ['Pyramid Tier', 'Who Is in This Tier?', 'How Should the Firm Manage Them?', 'Real-World Example (Airline)'],
            rows: [
              [
                '1. Platinum (Top Red Peak)',
                'Sees high value in your offer, spends more over time, costs less to serve, and spreads positive word-of-mouth!',
                'Pamper, protect, and reward them deeply!',
                'Weekly business-class flyers who love the airline, rarely complain, and refer colleagues.',
              ],
              [
                '2. Gold',
                'Profitable, steady regulars—just slightly less committed or lower volume than Platinum.',
                'Nurture and cross-sell to lift them toward Platinum!',
                'Monthly flyers who usually fly economy+ and buy occasional upgrades.',
              ],
              [
                '3. Iron',
                'Essential volume customers—they pay the bills, though individual margins are modest.',
                'Serve efficiently via standardized/self-service channels.',
                'Families flying twice a year for holidays on regular fares.',
              ],
              [
                '4. Lead (Bottom Base)',
                'Costs time, effort, and money without giving fair returns; difficult to do business with!',
                'Raise prices, charge for extras, move to self-service, or politely "fire" them!',
                'Serial bargain-hunters who abuse support lines, demand refunds over nothing, and fly once on ultra-discount tickets.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Satisfaction vs. Loyalty: Why "Satisfied" Isn\'t Safe! (Figure 12.10)',
        },
        {
          type: 'paragraph',
          text: 'Look closely at **Figure 12.10 (Jones & Sasser, 1995)**, which plots **Satisfaction (1 to 5)** against **Loyalty/Retention (0% to 100%)**:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Zone of Defection (Satisfaction 1 to ~3.5):',
              text: 'At score 1 (*Very Dissatisfied*), angry customers become **"Terrorists"**—leaving immediately and warning everyone away! Even at 2 or 3, retention stays miserably low (**~30% or under**).',
            },
            {
              lead: 'Zone of Indifference (Satisfaction ~3.5 to 5, medium loyalty):',
              text: 'Here is the shock! Even customers who mark **"4 = Satisfied"** sit in the Zone of Indifference—they\'ll happily leave if a competitor offers a slightly cheaper deal or closer location!',
            },
            {
              lead: 'Zone of Affection (Satisfaction ~4.3 to 5, Loyalty ~75%–100%):',
              text: 'Only when customers hit **"5 = Very Satisfied"** does loyalty shoot steeply upward into **Near Apostles** and **Apostles** (super-loyal fans who preach your brand to the world!).',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Suppose you ask diners leaving a café how the food was and they say *"It was fine, **4 out of 5**"* (**Satisfied / Zone of Indifference**). Next week, a new café opens across the street with **20% off**—and half your "satisfied" diners switch immediately! You only lock in **Apostles** when you thrill them at **5 out of 5!**',
        },
      ],
    },
    {
      id: 'ch8-kc3',
      chapterId: 8,
      code: 'Key Concept 3 (12.4)',
      title: 'Creating Loyalty Bonds (Step 2 of the Wheel)',
      summary: 'Table of 5 escalating loyalty bonds (Bundling, Reward-Based, Social, Customization, Structural) + Starbucks bond-stacking example.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Once you have the right customers on a solid foundation, how do you tie them closer to your business? Chapter 12 describes **five escalating loyalty bonds**—moving from basic perks that rivals copy easily, up to deep structural ties that are almost impossible to break!',
        },
        {
          type: 'table',
          table: {
            id: 'ch8-tbl-5-bonds',
            chapterId: 8,
            sectionId: 'ch8-kc3',
            title: '5 Escalating Loyalty Bonds (Section 12.4)',
            subtitle: 'Moving from easily copied perks to durable structural ties',
            examPriority: true,
            headers: ['Type of Loyalty Bond', 'How It Works', 'Durability / Competitive Edge', 'Real-World Example'],
            rows: [
              [
                '1. Deepening via Bundling & Cross-Selling',
                'Selling multiple linked services so switching becomes a huge hassle (one-stop shopping, better tiers).',
                'Strong—leaving means moving 3–4 services at once!',
                'A telecom bundling home fiber internet, mobile phone plans, and streaming TV into one discounted monthly bill.',
              ],
              [
                '2. Reward-Based Bonds',
                '• Financial: discounts, cashback, frequent flier miles.\n• Non-financial: priority call queues, extra baggage, lounge access.\n• Intangible: special recognition & thank-yous.',
                'Weak alone! Easy for competitors to copy and rarely creates lasting advantage.',
                'An airline offering 5,000 bonus miles and airport lounge access—until a rival airline offers 6,000 miles next month!',
              ],
              [
                '3. Social Bonds',
                'Personal friendships and trust built between service staff and customers.',
                'Strong! Takes longer to build, but competitors cannot easily copy real human warmth.',
                'Your local pharmacist or personal banker who knows your kids\' names and always checks in on your health.',
              ],
              [
                '4. Customization Bonds',
                'Tailoring the product/service specifically to each loyal customer\'s tastes.',
                'Very Strong! Customers struggle to adjust to a rival who can\'t customize like you.',
                'Starbucks memorizing or saving your exact custom drink (oat milk, half-caf, extra-hot caramel macchiato) in the app!',
              ],
              [
                '5. Structural Bonds',
                'Linking the customer\'s daily workflows/tech directly to your system (mostly B2B, plus smart B2C).',
                'Strongest! Switching requires rebuilding daily habits or IT systems!',
                'B2B: Logistics software sharing live inventory between supplier and factory.\n\nB2C: Airlines offering SMS check-in & live flight text alerts straight to your phone!',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Notice how **Starbucks** stacks bonds! Its Rewards stars are a **Financial Bond** (easy for Dunkin\' to copy), its friendly baristas writing your name create a **Social Bond**, remembering your exact custom drink is a **Customization Bond**, and pre-ordering from your car with 1-tap mobile pay is a **Structural Bond**!',
        },
      ],
    },
    {
      id: 'ch8-kc4',
      chapterId: 8,
      code: 'Key Concept 4 (12.5)',
      title: 'Reducing Customer Defections (Step 3 of the Wheel)',
      summary: 'Keaveney (1995) 3 big groups (Fig. 12.14), industry-specific fixes, Save Teams caution, natural vs. contractual switching costs, and $20/mo Wi-Fi / $250 fee example.',
      tags: ['Frameworks', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Even great companies lose customers (**churn** or **defection**). To stop the leaks in your bucket, you first need to know *why* customers leave!',
        },
        {
          type: 'subheading',
          text: 'What Drives Customers to Switch? (Keaveney\'s Fig. 12.14)',
        },
        {
          type: 'paragraph',
          text: '**Susan Keaveney (1995)** sorted switching triggers into **three big groups**:',
        },
        {
          type: 'numbered',
          items: [
            { lead: 'Service Failure / Recovery:', text: '*Core failures* (mistakes, billing errors, catastrophes), *Service encounter failures* (uncaring, impolite, unresponsive, unknowledgeable staff), and *Bad response to failure* (negative, no, or reluctant response).' },
            { lead: 'Value Proposition:', text: '*Pricing* (high, rising, unfair, deceptive), *Inconvenience* (bad hours/location, waiting for appointments or service), and *Competition* (finding a better service).' },
            { lead: 'Others:', text: '*Ethical problems* (cheating, hard sell, unsafe practices, conflicts of interest) and *Involuntary switching* (customer moved away, or provider closed down).' },
          ],
        },
        {
          type: 'subheading',
          text: 'How Smart Firms Reduce Churn',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Fix Core & Industry-Specific Drivers:',
              text: 'Deliver consistent quality, cut waiting/hassle (non-monetary costs), and keep pricing fair and transparent. Also fix industry-specific triggers—for example, in the **cellphone industry**, people often cancel simply when they want a new handset, so smart carriers offer **handset replacement/upgrade programs!**',
            },
            {
              lead: 'Use "Save Teams" (Carefully!):',
              text: 'Specially trained call-center staff who step in when a customer calls to cancel—offering tailored fixes or deals. *(Caution: Watch how Save Teams are rewarded! If they only get bonuses for stopping cancellations, they may bully customers or hand out reckless discounts!)*',
            },
            {
              lead: 'Excellent Complaint Handling & Recovery:',
              text: 'Fix mistakes fast before anger turns into switching.',
            },
            {
              lead: 'Increase Switching Costs (Ethically!):',
              text: 'Use organic value rather than punitive traps:',
              subItems: [
                '*Natural switching costs* happen organically (e.g., changing your **primary bank account** means updating dozens of tied auto-pay bills and direct deposits).',
                '*Contractual penalties* (like early cancellation fees) can deter switching—**HOWEVER, never trap unhappy customers like hostages!** High switching barriers + poor service quality just creates venomous negative word-of-mouth!',
              ],
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine calling your home internet provider to cancel because the price jumped **$20/month** (**Pricing churn driver**). If they trap you with a **$250 cancellation fee** while your Wi-Fi stays slow (**hostage trap**), you\'ll scream about them all over social media. Instead, a trained **Save Team** listens kindly, matches a fair loyalty rate, upgrades your old router for free (**industry-specific fix**), and keeps you happily subscribed!',
        },
      ],
    },
    {
      id: 'ch8-kc5',
      chapterId: 8,
      code: 'Key Concept 5 (12.6 & 12.7)',
      title: 'CRM Systems & Comprehensive CRM Strategy',
      summary: 'Dual objectives, 5 core applications (Service Insights 12.6), Payne & Frow 5-process CRM table (Fig. 12.15), 6 failure reasons (Slide 36), Slide 37 diagnostic question, and wrap-up.',
      tags: ['Definitions', 'Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'You cannot remember the tastes, tiers, and churn risks of 500,000 customers in your head. That is why companies use **CRM (Customer Relationship Management) Systems!**',
        },
        {
          type: 'subheading',
          text: 'Dual Objectives & 5 Core Applications of CRM (Section 12.6)',
        },
        {
          type: 'bullets',
          items: [
            { lead: 'For Customers:', text: 'A unified, seamless interface that delivers customization, personalization, and way higher service value.' },
            { lead: 'For the Company:', text: 'Better market segmentation, tiering, targeted promos, and **churn alert systems** that flash a warning light *before* a customer defects!' },
          ],
        },
        {
          type: 'paragraph',
          text: 'How do firms actually use CRM software every day (**Service Insights 12.6**)?',
        },
        {
          type: 'numbered',
          items: [
            { lead: 'Data Collection:', text: 'Gathering contact details, demographics, purchase history, and service preferences.' },
            { lead: 'Data Analysis:', text: 'Sorting and scoring data to **tier** the customer base (Platinum vs. Lead) and tailor service.' },
            { lead: 'Sales Force Automation:', text: 'Spotting hot leads, **cross-sell and up-sell** chances, and tracking the whole sales cycle through after-sales support.' },
            { lead: 'Marketing Automation:', text: 'Mining data for **one-to-one marketing**, boosting marketing ROI, and measuring which loyalty campaigns actually worked.' },
            { lead: 'Call Center Automation:', text: 'Putting full customer profiles on the agent\'s screen instantly—and using Caller ID/account numbers to route tiers automatically (e.g., **Platinum callers jump to the front of waiting loops!**).' },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'When a **Platinum** bank customer calls customer support, **Call Center Automation** spots their phone number instantly, puts them at the front of the hold queue, pops up their account history and recent mortgage inquiry on the agent\'s screen (**Data Collection + Sales Force Automation**), and alerts the agent that the customer\'s balance recently dipped (**Churn Alert**)!',
        },
        {
          type: 'subheading',
          text: 'Payne & Frow\'s 5-Process Integrated CRM Framework (Figure 12.15)',
        },
        {
          type: 'paragraph',
          text: 'Great CRM isn\'t just software—**Figure 12.15 (Payne & Frow, 2005)** shows how **five connected processes** work together:',
        },
        {
          type: 'table',
          table: {
            id: 'ch8-tbl-payne-frow',
            chapterId: 8,
            sectionId: 'ch8-kc5',
            title: 'Payne & Frow\'s 5-Process Integrated CRM Framework (Fig. 12.15, 2005)',
            subtitle: 'Aligning strategy, dual value creation, channels, metrics, and data',
            examPriority: true,
            headers: ['CRM Process (Fig. 12.15)', 'What Happens Here?', 'Example (Global Hotel Chain)'],
            rows: [
              [
                '1. Strategy Development',
                'Business Strategy (vision & industry analysis) guides Customer Strategy (target segments, tiering, loyalty bonds, churn management).',
                'Hotel decides to focus on frequent corporate travelers using a 4-tier loyalty pyramid.',
              ],
              [
                '2. Value Creation',
                'Balances Value Customer Receives (rewards, tiers, customization) with Value Organization Receives (acquisition/retention economics, share-of-wallet)—powered by Dual Creation of Value (customers must actively join in!).',
                'Members fill out pillow/floor preferences in the app (participation) to get custom rooms, while the hotel captures 80% of their annual travel budget (share-of-wallet).',
              ],
              [
                '3. Multichannel Integration',
                'Connects Sales force, Outlets, Telephony, Direct marketing, E-commerce, and Mobile commerce into one unified experience.',
                'Whether a guest books on mobile, calls the desk, or checks in at the lobby, their room preferences and points sync seamlessly!',
              ],
              [
                '4. Performance Assessment',
                'Tracks Stakeholder Results (customer, employee, shareholder value; cost reduction), delivery standards, and CRM monitoring.',
                'Tracking whether Platinum retention rose, call-center costs fell, and shareholder profits grew.',
              ],
              [
                '5. Information Management (Foundation)',
                'Data Repository, IT systems, analytics, and front/back-office apps collecting and feeding live insights straight to the frontline.',
                'Housekeeping tablets and front-desk screens instantly pull live data from one central database.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Why Most CRM Projects Fail (and 6 Questions to Get It Right!)',
        },
        {
          type: 'paragraph',
          text: '**Slide 36** warns that CRM implementations have a shockingly high failure rate for **six classic reasons**:',
        },
        {
          type: 'numbered',
          items: [
            '**Viewing CRM as just a technology initiative** (buying expensive software without changing culture!).',
            '**Lack of true customer focus.**',
            '**Not understanding Customer Lifetime Value (CLV).**',
            '**Inadequate support from top management.**',
            '**Failure to reengineer old business processes.**',
            '**Underestimating data integration headaches** (messy disconnected databases!).',
          ],
        },
        {
          type: 'quote',
          label: 'Slide 37 — Key Diagnostic Question',
          text: '"What can we do **TODAY** to develop customer relationships **WITHOUT** spending on technology?"',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'A hospital spends **$5 million** on shiny new CRM software, yet fails because billing and pharmacy databases don\'t connect (**data integration failure**), executives never use it (**no top management support**), and staff aren\'t trained to care (**viewing CRM as just tech**). Meanwhile, a smaller clinic improves relationships *today* for **$0** just by training nurses to remember patient names and make friendly post-visit check-in calls!',
        },
        {
          type: 'example',
          label: 'Final Wrap-Up Example',
          text: 'Picture a **modern bank** putting Chapter 12 into action. Using **CLV analysis**, it segments clients into the **Customer Pyramid** (Iron to Platinum). Rather than relying only on easily copied cash-back points (**Financial Bond**), it builds **Social Bonds** with dedicated personal advisors, **Customization Bonds** via tailored savings alerts, and **Structural Bonds** via instant bill-pay auto-syncing. Its **CRM system** connects mobile, web, and branch staff cleanly, triggers **churn alerts** when an account slows down, and empowers a fair **Save Team**—turning everyday banking into a lifelong, high-profit **Zone of Affection** partnership!',
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'ch8-fc1',
      chapterId: 8,
      topic: 'Profit Growth (Fig. 12.3)',
      front: 'In Reichheld & Sasser (1990), how much did customer profitability grow from Year 1 (Index = 100) to Year 5 across the 4 industries?',
      back: 'Industrial Laundry: 100 → ~170 · Credit Card: 100 → ~175 · Auto Servicing: 100 → ~350 · Industrial Distribution: 100 → ~370.',
    },
    {
      id: 'ch8-fc2',
      chapterId: 8,
      topic: 'Relational Value',
      front: 'Name the 3 types of relational value customers receive (Service Insights 12.1).',
      back: '1. Confidence Benefits (trust, lower anxiety)\n2. Social Benefits (recognition, warmth, friendship)\n3. Special Treatment (better prices, priority, extras).',
    },
    {
      id: 'ch8-fc3',
      chapterId: 8,
      topic: 'Customer Pyramid',
      front: 'What are the 4 tiers of Zeithaml, Rust & Lemon\'s (2001) Customer Pyramid?',
      back: '1. Platinum (pamper & reward)\n2. Gold (nurture & cross-sell)\n3. Iron (serve efficiently via self-service)\n4. Lead (raise prices, charge for extras, or politely "fire").',
    },
    {
      id: 'ch8-fc4',
      chapterId: 8,
      topic: 'Satisfaction vs. Loyalty',
      front: 'Why isn\'t "4 = Satisfied" safe in Jones & Sasser\'s (1995) model (Fig. 12.10)?',
      back: 'Because "4 = Satisfied" sits in the Zone of Indifference—customers happily leave for a cheaper or closer rival. Only "5 = Very Satisfied" unlocks the Zone of Affection (75%–100% loyalty / Apostles).',
    },
    {
      id: 'ch8-fc5',
      chapterId: 8,
      topic: '5 Loyalty Bonds',
      front: 'Rank the 5 loyalty bonds and state which is weakest alone vs. strongest.',
      back: '1. Bundling & Cross-Selling (Strong) · 2. Reward-Based (Weakest alone—easily copied) · 3. Social (Strong) · 4. Customization (Very Strong) · 5. Structural (Strongest—links daily workflows/IT).',
    },
    {
      id: 'ch8-fc6',
      chapterId: 8,
      topic: 'Payne & Frow CRM',
      front: 'List Payne & Frow\'s (2005) 5 integrated CRM processes (Fig. 12.15).',
      back: '1. Strategy Development\n2. Value Creation (Dual creation)\n3. Multichannel Integration\n4. Performance Assessment\n5. Information Management (Foundation).',
    },
    {
      id: 'ch8-fc7',
      chapterId: 8,
      topic: 'CRM Diagnostic',
      front: 'What is the brilliant final diagnostic question on Slide 37 for CRM leaders?',
      back: '"What can we do TODAY to develop customer relationships WITHOUT spending on technology?"',
    },
  ],
  quiz: [
    {
      id: 'ch8-q1',
      chapterId: 8,
      question: 'According to Reichheld & Sasser (1990) in Fig. 12.3, which industry saw profitability climb from 100 in Year 1 to ~370 by Year 5?',
      options: ['Industrial Laundry', 'Credit Card', 'Auto Servicing', 'Industrial Distribution'],
      correctIndex: 3,
      explanation: 'Industrial Distribution climbed from 100 to ~370 (Auto Servicing ~350, Credit Card ~175, Industrial Laundry ~170).',
    },
    {
      id: 'ch8-q2',
      chapterId: 8,
      question: 'In the Credit Card CLV example, what is the customer\'s final Net Present Value (NPV) after summing Years 1–5 discounted profits?',
      options: ['-$120', '+$250', '+$520', '+$820'],
      correctIndex: 3,
      explanation: 'Starting at -$120 Acquisition Net and earning $250/yr + 2 referrals, the discounted NPV is +$820.',
    },
    {
      id: 'ch8-q3',
      chapterId: 8,
      question: 'In Jones & Sasser (1995), which zone holds customers who rate satisfaction as "4 out of 5"?',
      options: ['Zone of Defection', 'Zone of Indifference', 'Zone of Affection', 'Apostle Zone'],
      correctIndex: 1,
      explanation: 'Even "4 = Satisfied" sits in the Zone of Indifference, where customers easily defect to a slightly cheaper or closer competitor.',
    },
    {
      id: 'ch8-q4',
      chapterId: 8,
      question: 'Which loyalty bond is weakest when used alone because competitors can copy it immediately?',
      options: ['Bundling & Cross-Selling', 'Reward-Based Bonds', 'Customization Bonds', 'Structural Bonds'],
      correctIndex: 1,
      explanation: 'Financial reward-based bonds (like miles or cashback) are easy for rivals to match and rarely build lasting competitive advantage alone.',
    },
    {
      id: 'ch8-q5',
      chapterId: 8,
      question: 'Which of the following is NOT one of Slide 36\'s six classic reasons CRM projects fail?',
      options: [
        'Viewing CRM as just a technology initiative',
        'Not understanding Customer Lifetime Value (CLV)',
        'Training nurses to remember patient names',
        'Underestimating data integration headaches',
      ],
      correctIndex: 2,
      explanation: 'Remembering patient names is the $0 relationship-building success example from Slide 37—not a failure cause!',
    },
  ],
};
