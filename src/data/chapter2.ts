import type { ChapterData } from '../types/study';

export const chapter2: ChapterData = {
  id: 2,
  numberLabel: 'Chapter 02',
  title: 'Service Employees Are Extremely Important',
  subtitle: 'Managing People for Service Advantage: Building a Winning Frontline Team',
  sourceCitation:
    'Study Guide based on Chapter 11: Managing People for Service Advantage (Pearson Education, 2013).',
  tabLabel: 'Service People',
  iconName: 'Users',
  summary:
    'Why frontline staff ARE the service, Moments of Truth, boundary spanning & role stress, emotional labor, Cycles of Failure/Mediocrity/Success, Service Talent Cycle, and the Inverted Service Pyramid.',
  palette: {
    card: '#F6D7B0',
    soft: '#FEF2E2',
    dark: '#382B1E',
    darkSoft: '#271E15',
    accent: '#C98537',
  },
  keyTakeaways: [
    'Frontline staff ARE the brand: Even with ATMs, apps, and websites (low-contact services), human interactions during Moments of Truth shape how customers judge the entire firm.',
    'Frontline work is stressful: Boundary spanners juggle Organization vs. Client, Person vs. Role, and Client vs. Client conflicts while performing exhausting emotional labor.',
    'Break out of Failure & Mediocrity: Cutting wages/training triggers the Cycle of Failure; hiding behind rigid rules triggers the Cycle of Mediocrity. Investing in people launches the Cycle of Success.',
    'Follow the Service Talent Cycle: 1) Hire the right people (preferred employer; structured interviews, past behavior, personality tests, realistic job previews). 2) Enable your people (train culture, interpersonal/technical skills, product knowledge; empower thoughtfully; build cross-functional teams). 3) Motivate and energize them (pay, bonuses, job comfort, meaningful job content, recognition, clear goals).',
    'Flip the Pyramid: Build a strong service culture with transformational leaders where top management supports the frontline—and the frontline delights the customer!',
  ],
  sections: [
    {
      id: 'ch2-intro',
      chapterId: 2,
      code: 'Intro',
      title: 'Introduction: Why Are Service People Such a Big Deal?',
      summary: 'Why frontline employees make or break the entire company (Shop A vs. Shop B coffee).',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Think about the last time you had an amazing experience at a coffee shop, restaurant, or hotel—and the last time you had a terrible one. Chances are, your memory has almost nothing to do with the building\'s walls or the software they used, and **everything to do with how the staff treated you**.',
        },
        {
          type: 'paragraph',
          text: 'In businesses that sell services (rather than physical products sitting on a shelf), **frontline employees**—the people who talk to customers face-to-face, on the phone, or online—can make or break the entire company. This chapter explains why frontline service work is uniquely tough, how bad management traps companies in downward spirals, and exactly what smart leaders do to **hire, train, empower, motivate, and lead** top-notch service teams.',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine two identical coffee shops sitting right next to each other, selling the exact same coffee beans at the exact same price. In **Shop A**, the barista greets you by name, smiles, and fixes your order happily if a mistake happens. In **Shop B**, the cashier stares at their phone and sighs when you ask a question. Even though the physical coffee is identical, Shop A wins your loyalty because **the people ARE the service**.',
        },
      ],
    },
    {
      id: 'ch2-kc1',
      chapterId: 2,
      code: 'Key Concept 1 (11.1)',
      title: 'Why Service Employees Are Extremely Important',
      summary: '5 things frontline staff are, 3 ways they build loyalty, and low-contact services + Moments of Truth.',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Even in an era packed with self-service technology, human employees remain the heartbeat of any service business.',
        },
        {
          type: 'subheading',
          text: 'Why Frontline Staff Matter So Much',
        },
        {
          type: 'paragraph',
          text: 'Frontline employees actively protect and shape the firm\'s **positioning** in the market. In the customer\'s eyes, service personnel actually *are*:',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'A core part of the product:',
              text: 'You can\'t separate a haircut from the barber, or a doctor\'s visit from the doctor.',
            },
            {
              lead: 'The service firm:',
              text: 'To a customer, the receptionist or waiter *represents* the whole company.',
            },
            {
              lead: 'The brand:',
              text: 'Friendly, sharp staff build a classy brand; rude staff ruin a luxury brand instantly.',
            },
            {
              lead: 'A driver of sales:',
              text: 'Helpful staff encourage customers to buy more and return again.',
            },
            {
              lead: 'A key to productivity:',
              text: 'Skilled, motivated workers serve customers faster and with fewer mistakes.',
            },
          ],
        },
        {
          type: 'subheading',
          text: 'How the Frontline Builds Customer Loyalty',
        },
        {
          type: 'bullets',
          items: [
            '**Anticipate customer needs** before the customer even asks.',
            '**Customize service delivery** to fit each person\'s unique situation.',
            '**Build personalized relationships** that make customers feel valued and remembered.',
          ],
        },
        {
          type: 'subheading',
          text: 'What About Low-Contact Services?',
        },
        {
          type: 'paragraph',
          text: 'Today, many routine transactions happen without any human staff at all (**low-contact services**), such as:',
        },
        {
          type: 'bullets',
          items: [
            '**ATMs (Automated Teller Machines)** for withdrawing cash.',
            '**IVR (Interactive Voice Response)** automated phone menus.',
            '**Websites** for making reservations, ordering items, or paying bills.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Even when technology handles 90% of routine tasks, **frontline employees remain crucially important**. Why? Because when something goes wrong, or when a customer finally speaks to a human, those rare interactions become **"Moments of Truth"**—make-or-break encounters that heavily shape how the customer views the entire company!',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'You might check your bank balance **50 times a year** on a banking app without ever talking to a human (**low-contact service**). Everything seems fine—until one day your card gets swallowed by an ATM right before a trip! When you call customer support in a panic, that 5-minute phone call is a **Moment of Truth**. If the bank employee is calm, kind, and rushes a replacement card to you, you stay loyal for life. If they are rude and unhelpful, you close your account—even though the app worked great 50 times!',
        },
      ],
    },
    {
      id: 'ch2-kc2',
      chapterId: 2,
      code: 'Key Concept 2 (11.2)',
      title: 'Why Frontline Work Is Difficult and Stressful',
      summary: 'Boundary spanners, 3 causes of role stress, and Emotional Labor (Arlie Hochschild, The Managed Heart).',
      tags: ['Definitions', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'If you\'ve ever worked in retail, a restaurant, or customer support, you already know: being on the frontline is emotionally exhausting! Academic researchers explain this through two big concepts: **Boundary Spanning** and **Emotional Labor**.',
        },
        {
          type: 'subheading',
          text: 'Boundary Spanners and Role Stress',
        },
        {
          type: 'paragraph',
          text: 'Frontline staff are called **boundary spanners** because they stand right on the border between the *inside* of the organization (management, rules, back-office staff) and the *outside* world (customers). Because they have to juggle demands from both sides at once, they suffer from **role stress**.',
        },
        {
          type: 'table',
          table: {
            id: 'ch2-tbl-role-stress',
            chapterId: 2,
            sectionId: 'ch2-kc2',
            title: '3 Causes of Boundary-Spanner Role Stress',
            subtitle: 'Why frontline staff experience conflict from inside and outside the firm',
            examPriority: true,
            headers: ['Cause of Role Stress', 'What It Means Simply', 'Real-World Example'],
            rows: [
              [
                '1. Organization vs. Client',
                'Being stuck between following strict company rules and keeping a customer happy. (Worst in companies that are NOT customer-oriented!)',
                'A café policy says "no refunds without a receipt," while an angry regular customer demands a refund for a spilled coffee bought 10 minutes ago. The cashier gets yelled at either way!',
              ],
              [
                '2. Person vs. Role',
                'A clash between what the job forces you to do and your own personality, values, or beliefs.',
                'A naturally shy, quiet person is hired for a job that requires aggressively upselling credit cards to every shopper—making them feel fake and uncomfortable all day.',
              ],
              [
                '3. Client vs. Client',
                'Customers arguing or clashing with each other, forcing the employee to jump in as a referee.',
                'Two moviegoers get into a loud argument over kicking seats or talking during a film, and the usher has to step in and calm both sides down safely.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Emotional Labor',
        },
        {
          type: 'quote',
          label: 'Arlie Hochschild — The Managed Heart',
          text: 'Coined by sociologist Arlie Hochschild in *The Managed Heart*, **emotional labor** is "the act of expressing socially desired emotions during service transactions."',
        },
        {
          type: 'bullets',
          items: [
            'It happens whenever there is a **gap** between what an employee genuinely feels inside (e.g., tired, frustrated, sad, annoyed) and the positive emotions management forces them to display on the outside (e.g., smiling, cheerful, sympathetic).',
            'Following society\'s or management\'s **"display rules"** (like "service with a smile" no matter what) takes real mental energy and causes burnout.',
            '**How good HR helps:** Smart companies reduce this stress through **selective recruitment** (hiring people naturally suited to the role), **training**, **counseling**, and **stress-reduction strategies**.',
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine a flight attendant who just heard some sad personal news, and then has to deal with a passenger screaming because the flight is delayed due to bad weather. Inside, the flight attendant feels hurt and angry. Outside, the airline\'s display rules require them to stay calm, smile politely, and say, *"I completely understand your frustration, sir."* Holding back real feelings while acting cheerful for hours is **emotional labor**—and without training, counseling, and supportive managers, that employee will quickly burn out and quit.',
        },
      ],
    },
    {
      id: 'ch2-kc3',
      chapterId: 2,
      code: 'Key Concept 3 (11.3)',
      title: 'Cycles of Failure, Mediocrity, and Success',
      summary: 'Fig. 11.6 Cycle of Failure (5 hidden costs), Fig. 11.9 Cycle of Mediocrity, Fig. 11.11 Cycle of Success, and side-by-side comparison.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Why do some service companies feel miserable to work for and shop at, while others feel amazing? It all comes down to which self-reinforcing loop the company falls into!',
        },
        {
          type: 'subheading',
          text: '1. The Cycle of Failure (Fig. 11.6)',
        },
        {
          type: 'paragraph',
          text: 'This happens when short-sighted managers try to cut costs by treating frontline staff as cheap, disposable parts. It creates two linked downward spirals:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'The Employee Cycle of Failure:',
              text: 'Management creates **narrow, simple jobs** for low-skilled workers → enforces **strict rules** instead of good service → uses **technology to police/control staff** → pays **low wages** → puts almost zero effort into **hiring or training**. Result: **bored employees** who **cannot solve customer problems**, develop a **poor attitude**, deliver **low service quality**, and **quit constantly** (high employee turnover).',
            },
            {
              lead: 'The Customer Cycle of Failure:',
              text: 'Because service is awful, customers get **dissatisfied**, never see the same employee twice (**no continuity**), fail to become loyal, and **leave (high customer turnover)**. Management panics and spends heavily on ads and discounts just to attract *new* customers—who then meet the same miserable staff and leave too!',
            },
            {
              lead: 'The 5 Hidden Costs Managers Ignore:',
              text: 'Managers often overlook the massive real costs hidden by low wage budgets:',
              subItems: [
                '1. Constant money spent recruiting, hiring, and training replacements.',
                '2. Low productivity from brand-new, inexperienced staff.',
                '3. Huge advertising and discount costs just to replace lost customers.',
                '4. Lost future income from customers who walked away.',
                '5. Lost potential customers scared off by **negative word-of-mouth**.',
              ],
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Think of a poorly run fast-food outlet that pays minimum wage, gives new hires just 30 minutes of training, and forces them to read a robotic script monitored by a timer. Workers hate the boring job and quit every few weeks. Customers constantly face grumpy teenagers who mess up orders and don\'t know how to fix them—so customers stop coming back, forcing the store to mail out endless discount coupons just to survive.',
        },
        {
          type: 'subheading',
          text: '2. The Cycle of Mediocrity (Fig. 11.9)',
        },
        {
          type: 'paragraph',
          text: 'Most common in **large, bureaucratic organizations** (like big monopolies or government agencies). Unlike the Cycle of Failure, employees here actually get **good pay, good benefits, and high job security**—so they don\'t quit. Yet service is still terrible!',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Inside the Employee Cycle:',
              text: 'Jobs are **narrow, boring, and repetitive**. Training only teaches **rules**. Success is defined as **"not making mistakes"** rather than pleasing customers. Promotions and raises are based on **how many years you\'ve been there (longevity)** and avoiding errors, so **taking initiative is discouraged**. Workers spend their whole careers in mediocrity, meeting complaints with indifference or hostility because they\'re unhappy—yet can\'t easily quit due to the great benefits.',
            },
            {
              lead: 'Inside the Customer Cycle:',
              text: 'Service ignores customer needs. Customers resent the inflexibility and complain to already grumpy workers. Because **other suppliers (if any exist) seem just as bad**, customers feel trapped—they stay only due to **lack of choice**, and trade horror stories with friends!',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Picture an old-school cable TV monopoly or a bureaucratic government permit office. The clerks have safe jobs, pensions, and good pay, so nobody leaves. But if you walk in with a slightly unusual request, the clerk snaps, *"Fill out Form B-12 and wait in line—that\'s the rule."* They aren\'t trying to be helpful; they just don\'t want to break a rule and get blamed for a mistake. You hate dealing with them, complain to your friends, and only stay because there\'s literally no other provider in town!',
        },
        {
          type: 'subheading',
          text: '3. The Cycle of Success (Fig. 11.11)',
        },
        {
          type: 'paragraph',
          text: 'This happens when leaders take a **long-term view** and choose to prosper by **investing in people**.',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Inside the Employee Cycle:',
              text: 'Management creates **broadened job designs** → offers **above-average wages and benefits** → runs an **intensified selection process** to hire great talent → provides **extensive training** → **empowers** frontline staff to control quality and solve problems on the spot. Result: employees are **happier**, stay longer (**lowered turnover**), and deliver **high service quality**.',
            },
            {
              lead: 'Inside the Customer Cycle:',
              text: 'Customers enjoy dealing with familiar, friendly faces (**continuity in relationships**), experience **high satisfaction**, stay **loyal**, and rarely leave (**low customer turnover**). Because keeping loyal customers is super profitable, the firm earns **higher profit margins**, which it reinvests right back into better pay, training, and jobs!',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Think of a beloved neighborhood café or a top-rated hotel like **Ritz-Carlton**. They pay well, carefully screen applicants for warmth, train staff deeply, and give workers the freedom to fix a guest\'s ruined evening immediately without asking a boss. Guests recognize the same smiling staff year after year, rave about the service to friends, and happily pay premium prices—making the company rich enough to treat its staff even better!',
        },
        {
          type: 'table',
          table: {
            id: 'ch2-tbl-three-cycles',
            chapterId: 2,
            sectionId: 'ch2-kc3',
            title: 'Side-by-Side Comparison of the 3 Cycles',
            subtitle: 'Failure (Fig. 11.6) vs. Mediocrity (Fig. 11.9) vs. Success (Fig. 11.11)',
            examPriority: true,
            headers: ['Feature', 'Cycle of Failure', 'Cycle of Mediocrity', 'Cycle of Success'],
            rows: [
              [
                'Where It\'s Common',
                'Low-cost, short-sighted service firms',
                'Large, bureaucratic monopolies',
                'Long-term, customer-focused leaders',
              ],
              [
                'Job Design',
                'Narrow, low-skill, rule-bound',
                'Narrow, repetitive, rule-bound',
                'Broadened, flexible, empowered',
              ],
              [
                'Pay & Job Security',
                'Low wages; high turnover',
                'Good pay/benefits; high security',
                'Above-average wages; low turnover',
              ],
              [
                'How Success Is Measured',
                'Following rules & speed',
                'Absence of mistakes & longevity',
                'Customer satisfaction & service quality',
              ],
              [
                'Why Customers Leave or Stay',
                'Leave fast due to awful service',
                'Stay frustrated due to lack of choice',
                'Stay happily out of genuine loyalty',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ch2-kc4',
      chapterId: 2,
      code: 'Key Concept 4 (11.4)',
      title: 'Human Resources Management — How To Get It Right',
      summary: 'Service Talent Cycle (Fig. 11.12), Jim Collins quote, 4 Selection Tools, 3 Training Areas, 6 Empowerment Conditions, 3 Involvement Levels, Teams, and Rewards.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'How does a firm build a Cycle of Success? Through **The Service Talent Cycle (Fig. 11.12)**! At the center sits **Service Excellence and Productivity**, powered by leadership and three continuous steps: **1. Hire the Right People, 2. Enable Your People,** and **3. Motivate and Energize Your People**.',
        },
        {
          type: 'quote',
          label: 'Jim Collins',
          text: '"The old saying \'People are your most important asset\' is wrong. The **RIGHT** people are your most important asset."',
        },
        {
          type: 'subheading',
          text: 'Step 1: Hire the Right People',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Be the Preferred Employer ("Compete for Talent Market Share"):',
              text: 'To hire stars, you first need a huge pool of great applicants. People want to work for firms that have:',
              subItems: [
                '1. A **positive image** in the community as a great workplace.',
                '2. High **quality of services** (people feel proud to work there).',
                '3. Strong **perceived status** in the industry.',
              ],
            },
            {
              lead: 'Select the Right Fit (There Is No "Perfect Employee"):',
              text: 'Different jobs fit different personalities. Smart firms hire people who match the company\'s **core values and culture**, and look specifically for **naturally warm personalities** for customer-contact roles.',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch2-tbl-selection-tools',
            chapterId: 2,
            sectionId: 'ch2-kc4',
            title: 'Four Tools to Identify the Best Candidates',
            subtitle: 'Selective recruitment practices in Step 1 of the Service Talent Cycle',
            examPriority: true,
            headers: ['Selection Tool', 'How It Works', 'Example'],
            rows: [
              [
                '1. Multiple, Structured Interviews',
                'Every candidate is asked job-related questions by more than one interviewer to reduce "similar to me" biases (hiring someone just because they remind you of yourself).',
                'Instead of one manager chatting casually for 10 minutes, three team members score applicants using a set list of customer-problem scenarios.',
              ],
              [
                '2. Observe Candidate Behavior',
                'Judge candidates by observed behavior, not just sweet words—because the best predictor of future behavior is past behavior. Look for past service awards or customer compliment letters.',
                'Watching how an applicant treats the receptionist before the interview, or checking if they won "Employee of the Month" at their old job.',
              ],
              [
                '3. Personality Tests',
                'Measure three traits: (a) courtesy, consideration, and tact toward coworkers/customers; (b) perceptiveness to customer needs; and (c) accurate, pleasant communication.',
                'Giving a test that spots whether a candidate stays patient under pressure and naturally notices when someone needs help.',
              ],
              [
                '4. Realistic Job Previews',
                'Give applicants a chance to "try on the job" before hiring so managers see how they react to real stress—and unfit candidates can self-select out!',
                'Having a hotel applicant shadow a busy front-desk clerk during check-in rush hour so they see the real pace before accepting the job.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Step 2: Enable Your People (Train, Empower, & Build Teams)',
        },
        {
          type: 'paragraph',
          text: 'Hiring great people is wasted if you don\'t **enable** them with skills, authority, and teamwork.',
        },
        {
          type: 'paragraph',
          text: '**A. Train Service Employees Actively** — Every service employee needs active training in three critical areas:',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Organizational Culture, Purpose, and Strategy:',
              text: 'Managers must teach the "why," "what," and "how" of the job to spark genuine emotional commitment to the company\'s core values.',
            },
            {
              lead: 'Interpersonal and Technical Skills:',
              text: 'Knowing the computer system (**technical**) isn\'t enough if you\'re rude; being super friendly (**interpersonal**) isn\'t enough if you can\'t operate the register. **Both are necessary—neither alone is enough!**',
            },
            {
              lead: 'Product/Service Knowledge:',
              text: 'Staff must deeply understand product features so they can explain options clearly and guide customers to the right choice.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'At an **electronics store**, a salesperson who knows every laptop\'s processor speed (**technical/product knowledge**) but talks down to customers (**poor interpersonal skills**) loses sales. Meanwhile, a super friendly salesperson who says *"Uhh, I think they\'re all pretty good?"* (**poor product knowledge**) also loses sales. Active training builds all three together!',
        },
        {
          type: 'paragraph',
          text: '**B. Empower the Frontline (When Is It Appropriate?)** — **Empowerment** means giving frontline employees the authority and freedom to make decisions and solve customer problems on the spot—especially for **service recovery** (fixing mistakes fast). However, empowerment isn\'t right for every business! It works best when **6 conditions** apply:',
        },
        {
          type: 'numbered',
          items: [
            'Strategy is built on **personalized, customized service** and standing out from rivals.',
            'Focus is on **long-term relationships**, not quick one-off transactions.',
            'The work uses **complex, non-routine technologies**.',
            'Service failures are **unpredictable** and cannot simply be engineered out of the system.',
            'The business environment is **full of surprises**.',
            '**Managers are comfortable** trusting employees to work independently.',
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'An **assembly-line car wash** shouldn\'t empower staff to invent new wash cycles—standardization works best there. By contrast, a **luxury wedding planner** or **hospital nurse** faces unpredictable human surprises every hour, so **empowerment** is essential!',
        },
        {
          type: 'table',
          table: {
            id: 'ch2-tbl-involvement-levels',
            chapterId: 2,
            sectionId: 'ch2-kc4',
            title: '3 Levels of Employee Involvement',
            subtitle: 'Progressive levels of frontline empowerment',
            examPriority: true,
            headers: ['Level of Involvement', 'What Happens in Practice', 'Example'],
            rows: [
              [
                '1. Suggestion Involvement',
                'Employees stay in their normal roles, but submit improvement ideas through formal programs.',
                'A hospital puts up an official digital idea box where nurses suggest faster ways to organize supply carts.',
              ],
              [
                '2. Job Involvement',
                'Jobs are redesigned to give workers more control; staff are retrained and supervisors shift from "bosses" to coaches.',
                'A hotel lets front-desk clerks approve up to $100 in free room upgrades or meals without asking a manager first.',
              ],
              [
                '3. High Involvement',
                'Deep partnership: company information is shared openly, staff master teamwork/problem-solving, participate in management decisions, and share profits or stock ownership.',
                'An airline shares financial data with mechanics and flight crews, lets teams co-design schedules, and gives every employee company shares and profit bonuses.',
              ],
            ],
          },
        },
        {
          type: 'paragraph',
          text: '**C. Build High-Performance Service Delivery Teams** — Many services require **cross-functional coordination** (different departments working seamlessly together). Teams, training, and empowerment go hand-in-hand! Successful service teams:',
        },
        {
          type: 'bullets',
          items: [
            'Emphasize **cooperation, listening, coaching, and encouraging** one another.',
            'Know how to **air differences, tell hard truths, and ask tough questions** respectfully.',
            'Have a clear **management structure** steering the team toward shared goals.',
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'In a hospital surgery or a busy restaurant, one person cannot succeed alone. The chef, waitstaff, and dishwasher (or surgeon, nurses, and receptionists) form a **cross-functional team**. If a waiter notices a **food allergy**, they must feel safe speaking up (**airing hard truths**) to the chef immediately so the whole team protects the customer!',
        },
        {
          type: 'subheading',
          text: 'Step 3: Motivate and Energize Your People',
        },
        {
          type: 'paragraph',
          text: 'Once you\'ve hired and enabled great staff, how do you keep their energy high every day? By using the **full range of rewards (Fig. 11.12 & Slide 29)**:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Financial & Comfort Rewards:',
              text: 'Fair **Pay**, performance **Bonuses**, and **Job Comfort** (safe, pleasant working conditions).',
            },
            {
              lead: 'Job Content:',
              text: 'Designing meaningful work so employees feel genuine pride knowing they are doing a good job.',
            },
            {
              lead: 'Feedback and Recognition:',
              text: 'Regular praise and constructive feedback give staff a strong sense of **identity and belonging** in the organization.',
            },
            {
              lead: 'Goal Achievement:',
              text: 'Setting **specific, difficult-but-attainable, and accepted goals** strongly motivates people to stretch and excel.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'A **call-center team** doesn\'t just get a monthly paycheck (**pay**). Managers also celebrate employees who solve tricky customer cases at Friday huddles (**feedback & recognition**), set a clear target to resolve 90% of calls on the first try (**goal achievement**), and give them ergonomic chairs and quiet break rooms (**job comfort**).',
        },
      ],
    },
    {
      id: 'ch2-kc5',
      chapterId: 2,
      code: 'Key Concept 5 (11.5)',
      title: 'Service Leadership, Culture, and the Inverted Pyramid',
      summary: 'Transformational leadership, 2 parts of Service Culture, Traditional vs. Inverted Service Pyramid (Fig. 11.25), Southwest Airlines, and dental clinic wrap-up.',
      tags: ['Definitions', 'Tables', 'Frameworks', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'You cannot build a world-class frontline team if top bosses act like distant kings who don\'t care about service. Everything starts at the top with **Service Leadership** and **Service Culture**.',
        },
        {
          type: 'subheading',
          text: 'Service Leadership & Service Culture',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Charismatic / Transformational Leadership:',
              text: 'Great service leaders inspire frontline workers to align their personal values and goals with the company\'s mission, motivating them to perform at their very best.',
            },
            {
              lead: 'Service Culture:',
              text: 'Defined as **(1) shared perceptions of what is important** and **(2) shared values and beliefs of why they are important**. In a strong service culture, the *entire* organization focuses on supporting the frontline, and top management stays informed and actively involved!',
            },
          ],
        },
        {
          type: 'subheading',
          text: 'The Inverted Organizational Pyramid (Fig. 11.25)',
        },
        {
          type: 'paragraph',
          text: 'To visualize how a great service company works, Lovelock flips the traditional company chart completely upside down!',
        },
        {
          type: 'table',
          table: {
            id: 'ch2-tbl-inverted-pyramid',
            chapterId: 2,
            sectionId: 'ch2-kc5',
            title: 'Traditional vs. Inverted Service Pyramid (Fig. 11.25)',
            subtitle: 'Flipping leadership from commanding downward to supporting the frontline',
            examPriority: true,
            headers: ['Feature', 'Traditional Organizational Pyramid', 'Inverted Service Pyramid'],
            rows: [
              [
                'Who Is at the Top?',
                'Top Management sits at the peak giving orders downward.',
                'Middle & Top Management sit at the wide top—acting as a support base pouring help down to the frontline!',
              ],
              [
                'Where Is the Frontline?',
                'At the very bottom of the ladder, least respected.',
                'Right above/beside the Customer as the star performers.',
              ],
              [
                'Main Focus',
                'Pleasing the bosses above you.',
                'Supporting Service Encounters ("Moments of Truth") between Frontline Staff ↔ Customer.',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: 'At a traditional airline, the CEO sits in a fancy headquarters writing memos, middle managers enforce rules, and gate agents at the bottom get yelled at by both bosses and passengers. In an **Inverted Pyramid** airline (like **Southwest Airlines\'** famous model), the CEO and managers walk the terminals asking gate agents, *"What tools or support do you need from us today so you can take amazing care of our passengers?"*',
        },
        {
          type: 'example',
          label: 'Final Wrap-Up Example',
          text: 'Imagine opening a **modern dental clinic**. Instead of hiring the cheapest receptionist (**Cycle of Failure**) or forcing patients through robotic paperwork (**Cycle of Mediocrity**), you carefully hire warm people who pass a realistic job preview, train them on both dental software and calming nervous patients, empower them to offer free rescheduling during emergencies, praise their wins weekly, and step in as a leader whenever they need backup (**Inverted Pyramid**). Patients feel cared for, tell all their friends, and keep coming back for decades—proving that **the right people truly are your greatest competitive advantage!**',
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'ch2-fc1',
      chapterId: 2,
      topic: 'Moments of Truth',
      front: 'Why do frontline employees still matter in low-contact services (ATMs, IVR, banking apps)?',
      back: 'Even if an app works 50 times without human contact, the rare moment something goes wrong (e.g., swallowed ATM card) becomes a make-or-break "Moment of Truth" that determines loyalty.',
    },
    {
      id: 'ch2-fc2',
      chapterId: 2,
      topic: 'Role Stress',
      front: 'What are the 3 causes of role stress for boundary spanners?',
      back: '1. Organization vs. Client (strict rules vs. customer wishes)\n2. Person vs. Role (job clashes with personality/values)\n3. Client vs. Client (customers arguing with each other).',
    },
    {
      id: 'ch2-fc3',
      chapterId: 2,
      topic: 'Emotional Labor',
      front: 'Who coined "emotional labor" and what does it mean?',
      back: 'Sociologist Arlie Hochschild in The Managed Heart: "the act of expressing socially desired emotions during service transactions."',
    },
    {
      id: 'ch2-fc4',
      chapterId: 2,
      topic: 'Cycles',
      front: 'How does the Cycle of Mediocrity differ from the Cycle of Failure?',
      back: 'In Mediocrity (monopolies/government), pay, benefits, and job security are GOOD so staff don\'t quit—but rigid rules and rewarding "absence of mistakes" breed indifferent service and frustrated trapped customers.',
    },
    {
      id: 'ch2-fc5',
      chapterId: 2,
      topic: 'Hiring',
      front: 'What are the 3 traits measured by Personality Tests in service hiring?',
      back: '(a) Courtesy, consideration, and tact toward coworkers/customers\n(b) Perceptiveness to customer needs\n(c) Accurate, pleasant communication.',
    },
    {
      id: 'ch2-fc6',
      chapterId: 2,
      topic: 'Empowerment',
      front: 'What are the 3 progressive levels of employee involvement?',
      back: '1. Suggestion Involvement (formal idea programs)\n2. Job Involvement (redesigned jobs, coaches, spot authority like $100 upgrades)\n3. High Involvement (open info sharing, management participation, profit/stock ownership).',
    },
    {
      id: 'ch2-fc7',
      chapterId: 2,
      topic: 'Service Culture',
      front: 'How is Service Culture defined in two parts?',
      back: '(1) Shared perceptions of what is important, and (2) shared values and beliefs of why they are important.',
    },
  ],
  quiz: [
    {
      id: 'ch2-q1',
      chapterId: 2,
      question: 'Which sociologist coined the term "emotional labor" in The Managed Heart?',
      options: ['Jim Collins', 'Arlie Hochschild', 'Christopher Lovelock', 'Michael Porter'],
      correctIndex: 1,
      explanation: 'Arlie Hochschild coined "emotional labor" in The Managed Heart to describe expressing socially desired emotions during service transactions.',
    },
    {
      id: 'ch2-q2',
      chapterId: 2,
      question: 'In the Cycle of Mediocrity (Fig. 11.9), how is employee success typically defined?',
      options: [
        'Exceeding customer delight scores',
        'Absence of mistakes and longevity',
        'Upselling high-margin upgrades',
        'Fast problem-solving initiative',
      ],
      correctIndex: 1,
      explanation: 'In the Cycle of Mediocrity, success is defined as "not making mistakes" and promotions/raises are based on longevity (years of service).',
    },
    {
      id: 'ch2-q3',
      chapterId: 2,
      question: 'A shy cashier asked to aggressively upsell credit cards to every shopper is experiencing which type of role stress?',
      options: ['Organization vs. Client', 'Person vs. Role', 'Client vs. Client', 'Role Ambiguity'],
      correctIndex: 1,
      explanation: 'Person vs. Role stress happens when job demands clash with an employee\'s own personality, values, or beliefs.',
    },
    {
      id: 'ch2-q4',
      chapterId: 2,
      question: 'Which selection tool lets applicants "try on the job" so unfit candidates can self-select out?',
      options: ['Multiple structured interviews', 'Personality tests', 'Realistic job previews', 'Past award review'],
      correctIndex: 2,
      explanation: 'Realistic Job Previews let applicants shadow real rush-hour conditions so both managers and applicants see true fit.',
    },
    {
      id: 'ch2-q5',
      chapterId: 2,
      question: 'In the Inverted Service Pyramid (Fig. 11.25), who sits at the wide base/top supporting the frontline?',
      options: ['Customers', 'Middle & Top Management', 'Outside Regulators', 'Vendors'],
      correctIndex: 1,
      explanation: 'In the Inverted Service Pyramid (like Southwest Airlines), middle and top management act as a support base serving the frontline.',
    },
  ],
};
