import type { ChapterData } from '../types/study';

export const chapter5: ChapterData = {
  id: 5,
  numberLabel: 'Chapter 05',
  title: 'Service Recovery',
  subtitle: 'Turning Mistakes into Second Chances (Chapter 7)',
  sourceCitation:
    'Study Guide based on Chapter 7: Service Recovery from Services Marketing (6th Ed.) by Zeithaml, Bitner, & Gremler (2013).',
  tabLabel: 'Service Recovery',
  iconName: 'LifeBuoy',
  summary:
    'Tip of the Iceberg (TARP 2007), Service Recovery Paradox (Hart et al. 1990), 4 complainer types, Outcome/Procedural/Interactional fairness, fail-safing (poka-yoke), service guarantees, and Keaveney\'s 8 switching drivers.',
  palette: {
    card: '#CDE6FA',
    soft: '#EDF6FE',
    dark: '#1D2C3D',
    darkSoft: '#15202D',
    accent: '#2B79B8',
  },
  keyTakeaways: [
    'Most unhappy customers stay silent: 50% never complain (Tip of the Iceberg), and silent noncomplainants have only a 21% repurchase rate—so actively invite feedback!',
    'Never fail on purpose: Doing it right the first time yields 51% repurchase vs. 43% for satisfied recovery. The Service Recovery Paradox is rare, expensive, and only happens under very specific conditions.',
    'Love your "Voicers": Unlike Passives (who vanish), Irates (who trash you to friends), and Activists (who go to third parties), Voicers tell you directly so you can save the relationship.',
    'Fix the Customer first: Respond quickly (same day/24 hours beats waiting a week!), communicate honestly, and deliver Outcome, Procedural, and Interactional fairness.',
    'Fix the Problem second: Track complaints, learn from lost customers, and fail-safe the process so the error stops happening.',
    'Use Service Guarantees wisely: Make them unconditional, meaningful, easy to understand, and easy to invoke—but skip them if quality is poor or uncontrollable.',
    'Watch out for the 8 Switching Triggers: Often it isn\'t the original mistake that loses a customer—it\'s a negative, reluctant, or absent response to the failure!',
  ],
  sections: [
    {
      id: 'ch5-intro',
      chapterId: 5,
      code: 'Intro',
      title: 'Introduction: Why Does Service Recovery Matter?',
      summary: 'Service Failure and Service Recovery definitions plus the misspelled birthday cake example.',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Even the best, most reliable companies in the world make mistakes. Flights get delayed, waiters drop plates, Wi-Fi crashes during a big exam, and banks accidentally double-charge accounts. In fact, because services involve human beings and happen in real time, **service failure is inevitable**.',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Service Failure:',
              text: 'Occurs when a service\'s performance falls below a customer\'s expectations in a way that causes **customer dissatisfaction**.',
            },
            {
              lead: 'Service Recovery:',
              text: 'Refers to all the **actions a firm takes in response** to a service failure.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Why is this chapter so important? Because **how a company reacts *after* messing up** often decides whether a customer stays loyal for years, walks away quietly to a competitor, or blasts the brand online for millions of people to see!',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine ordering a birthday cake from a bakery. On the morning of the party, you open the box and see they misspelled your friend\'s name (**service failure**). If the baker shrugs and says *"Sorry, we\'re busy,"* you will never go back. But if the baker immediately apologizes, fixes the frosting in 15 minutes, and gives you a free box of cupcakes for the stress (**service recovery**), you might walk out feeling impressed instead of furious!',
        },
      ],
    },
    {
      id: 'ch5-kc1',
      chapterId: 5,
      code: 'Key Concept 1',
      title: 'The Impact of Service Failure & The Service Recovery Paradox',
      summary: 'Tip of the Iceberg (Fig. 7.1, TARP 2007), repurchase rates (Fig. 7.2), DoubleTree viral risk (Exhibit 7.1), and Service Recovery Paradox (Hart et al., 1990).',
      tags: ['Definitions', 'Tables', 'Examples', 'Case Studies'],
      blocks: [
        {
          type: 'subheading',
          text: 'The Tip of the Iceberg (Figure 7.1)',
        },
        {
          type: 'paragraph',
          text: 'Most managers think, *"We barely get any complaints at headquarters, so our customers must be super happy!"* That is a dangerous trap. According to research by **TARP Worldwide Inc. (2007)**, formal complaints are just the tiny tip of an iceberg:',
        },
        {
          type: 'bullets',
          items: [
            '**1%–5%** of unhappy customers actually complain to **management or company headquarters**.',
            '**45%** complain to a **frontline employee** (who might never report it up the ladder!).',
            '**50%** encounter a problem **but do NOT complain at all**—the massive hidden chunk underwater!',
          ],
        },
        {
          type: 'subheading',
          text: 'How Recovery Affects Future Buying (Figure 7.2)',
        },
        {
          type: 'paragraph',
          text: 'Does fixing a complaint actually save the customer? Look at the percentage of customers who say they **"definitely will repurchase"** (TARP, 2007):',
        },
        {
          type: 'table',
          table: {
            id: 'ch5-tbl-tarp-repurchase',
            chapterId: 5,
            sectionId: 'ch5-kc1',
            title: 'How Recovery Affects Future Buying (Fig. 7.2, TARP 2007)',
            subtitle: 'Percentage of customers who say they "definitely will repurchase"',
            examPriority: true,
            headers: ['Customer Group After Service Experience', '% Who Definitely Will Repurchase', 'What This Tells Us'],
            rows: [
              [
                'Customers with NO problem',
                '51%',
                'Doing it right the first time is always the best strategy!',
              ],
              [
                'Satisfied complainants (problem fixed well)',
                '43%',
                'Great recovery saves almost as many customers as smooth service!',
              ],
              [
                'Noncomplainants (stayed silent)',
                '21%',
                'Silent unhappy customers quietly drift away.',
              ],
              [
                'Mollified complainants (half-fixed/soothed)',
                '19%',
                'Weak apologies aren\'t enough—you still lose most of them.',
              ],
              [
                'Dissatisfied complainants (handled badly)',
                '8%',
                'Terrible recovery destroys loyalty almost completely!',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Viral Risk: The Internet Never Forgets (Exhibit 7.1)',
        },
        {
          type: 'paragraph',
          text: 'When recovery fails badly today, angry customers don\'t just tell three friends—they tell the whole Internet! **Exhibit 7.1** shows the famous real-life example of a frustrated guest who created an entire humorous slide deck titled ***"Yours is a Very Bad Hotel"*** addressed to the managers of the **DoubleTree Club Hotel**, which spread rapidly across the web and damaged the hotel\'s reputation worldwide.',
        },
        {
          type: 'subheading',
          text: 'The Service Recovery Paradox: Should Firms Screw Up on Purpose?',
        },
        {
          type: 'quote',
          label: 'Hart et al. (1990) — The Service Recovery Paradox',
          text: '"A good recovery can turn angry, frustrated customers into loyal ones... [and] can, in fact, create more goodwill than if things had gone smoothly in the first place."',
        },
        {
          type: 'paragraph',
          text: 'Wait—does that mean a business should **screw up a little bit on purpose** just to look like a hero when fixing it? **NO! Never!** Here is why:',
        },
        {
          type: 'numbered',
          items: [
            '**Most people never complain** (50% stay silent!), so you lose them before getting a chance to recover.',
            'Recovery must be **SUPERLATIVE**—requiring *both* fast empathy/courtesy *and* tangible rewards.',
            'Even great recovery **has not been proven to boost repurchase intentions or brand perceptions above error-free service** (remember Fig. 7.2: **51%** no problem vs. **43%** satisfied complainants!).',
            'Service recovery is **expensive** (refunds, freebies, staff time).',
          ],
        },
        {
          type: 'paragraph',
          text: 'In fact, the **Service Recovery Paradox** only tends to happen when **four strict conditions** are met:',
        },
        {
          type: 'bullets',
          items: [
            'The failure is **not considered severe** by the customer.',
            'The customer has **no prior history of failures** with the firm.',
            'The customer views the cause as **unstable** (a one-time fluke, unlikely to repeat).',
            'The customer believes the company had **little control** over what caused the failure.',
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'If a restaurant accidentally serves your soup lukewarm once because a new kitchen burner tripped (**not severe, first time, unstable, low control**) and the manager immediately brings a piping-hot bowl plus free dessert, you might rave about how amazing the service is (**Service Recovery Paradox!**). However, if the restaurant serves you raw chicken three visits in a row, no amount of free dessert will make you happy!',
        },
      ],
    },
    {
      id: 'ch5-kc2',
      chapterId: 5,
      code: 'Key Concept 2',
      title: 'How Customers Respond to Failures (The 4 Types of Complainers)',
      summary: 'Figure 7.3 complaint actions and the 4 complainer personalities: Passives, Voicers, Irates, and Activists (Sam, Maya, Devon, Jordan).',
      tags: ['Definitions', 'Tables', 'Examples', 'Frameworks'],
      blocks: [
        {
          type: 'paragraph',
          text: 'When a service failure triggers dissatisfaction and negative emotions (**Figure 7.3**), a customer first chooses between **No complaint action** (then either staying or switching) OR **Complaint action**. If they decide to act, they can:',
        },
        {
          type: 'numbered',
          items: [
            '**Complain directly to the provider**',
            '**Spread negative word of mouth (WOM)**',
            '**Take third-party action** (e.g., government regulators, consumer agencies, lawyers, review boards)',
          ],
        },
        {
          type: 'paragraph',
          text: 'Researchers group customers into **four distinct "Complainer Personalities"**:',
        },
        {
          type: 'table',
          table: {
            id: 'ch5-tbl-complainers',
            chapterId: 5,
            sectionId: 'ch5-kc2',
            title: '4 Types of Complainers (Figure 7.3)',
            subtitle: 'How distinct customer personalities react after a service failure',
            examPriority: true,
            headers: ['Complainer Type', 'How They React', 'Why They Act That Way', 'Real-World Example'],
            rows: [
              [
                '1. Passives',
                'Say nothing to the company, rarely spread negative WOM, rarely go to third parties.',
                'Doubt complaining will do any good (often just quit quietly!).',
                'Sam gets a cold haircut and sloppy shave, pays without saying a word, leaves a fake smile, and simply switches to another barber next month.',
              ],
              [
                '2. Voicers',
                'Actively complain to the provider, but rarely spread negative WOM or go to third parties.',
                'Believe complaining leads to positive fixes. They are the service provider\'s best friends!',
                'Maya tells her hotel receptionist right away that her AC is rattling so they can move her room—she gives them a chance to fix it instead of trashing them online.',
              ],
              [
                '3. Irates',
                'Angry! Heavy negative WOM to friends/family and high switching; average complaints to provider; unlikely to use third parties.',
                'Furious and unlikely to give the provider a second chance.',
                'Devon gets overcharged by his phone carrier, pays angrily, switches carriers the next day, and warns every friend at lunch to stay away from them.',
              ],
              [
                '4. Activists',
                'Above-average complaining at all levels (provider, WOM, and third parties like watchdogs/courts).',
                'Feel deeply alienated from the marketplace; in extreme cases can become "terrorists."',
                'Jordan files complaints with the store manager, posts viral TikToks, writes to the Better Business Bureau, and pushes a class-action lawsuit!',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ch5-kc3',
      chapterId: 5,
      code: 'Key Concept 3',
      title: 'Service Recovery Strategy Part 1 — "Fixing the Customer"',
      summary: 'Figure 7.4 left pillar: 3 expectations, response-time satisfaction (Fig. 7.5 TARP 2007), honest communication, 3 Dimensions of Justice, and cultivating relationships.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'According to **Figure 7.4**, excellent service recovery stands on two equal pillars: **Fixing the Customer** (left side) and **Fixing the Problem** (right side), supported by a **Service Guarantee**.',
        },
        {
          type: 'paragraph',
          text: 'When customers take time to complain, they expect three things:',
        },
        {
          type: 'numbered',
          items: [
            '**Fast response and accountability**',
            '**Fair compensation** for their grief and hassle',
            '**To be treated nicely** throughout the process!',
          ],
        },
        {
          type: 'paragraph',
          text: 'Here are the **four steps to Fix the Customer**:',
        },
        {
          type: 'subheading',
          text: 'Step 1: Respond Quickly (Figure 7.5)',
        },
        {
          type: 'paragraph',
          text: 'Speed matters hugely! Look at **TARP (2007)** data on customer satisfaction by response time:',
        },
        {
          type: 'bullets',
          items: [
            '**Immediately** (44% of sample) → **51%** completely satisfied',
            '**Within 24 hours** (13% of sample) → **55%** completely satisfied',
            '**Within 1 week** (21% of sample) → **43%** completely satisfied',
            '**More than 1 week** (22% of sample) → **22%** completely satisfied!',
          ],
        },
        {
          type: 'paragraph',
          text: 'Wait longer than a week, and customer satisfaction crashes by more than half!',
        },
        {
          type: 'subheading',
          text: 'Step 2: Provide Appropriate Communication',
        },
        {
          type: 'paragraph',
          text: 'Customers who suffer a failure want an **honest, clear explanation** of what went wrong—not robotic excuses or silence.',
        },
        {
          type: 'subheading',
          text: 'Step 3: Treat Customers Fairly (The 3 Dimensions of Justice)',
        },
        {
          type: 'paragraph',
          text: 'Customers judge recovery on **three types of fairness**:',
        },
        {
          type: 'table',
          table: {
            id: 'ch5-tbl-justice',
            chapterId: 5,
            sectionId: 'ch5-kc3',
            title: '3 Dimensions of Justice (Fairness)',
            subtitle: 'Outcome, Procedural, and Interactional fairness during recovery',
            examPriority: true,
            headers: ['Type of Fairness', 'What It Means Simply', 'Real-World Example'],
            rows: [
              [
                '1. Outcome Fairness',
                'Does the compensation match the customer\'s pain? Is it equal to what others get, and do they get choices?',
                'If an airline loses your suitcase for 3 days, offering a $10 snack coupon feels insulting (unfair outcome); paying for emergency clothes + a flight voucher matches the hassle.',
              ],
              [
                '2. Procedural Fairness',
                'Are the rules and complaint process fast, clear, and hassle-free—and do you ask "What can we do to compensate you?"',
                'Letting an online shopper click one button for an instant return label, instead of forcing them to mail 3 paper receipts and wait 6 weeks.',
              ],
              [
                '3. Interactional Fairness',
                'Did employees show genuine politeness, care, and honesty? (Rude staff often reflect poor training or lack of empowerment!)',
                'A barista saying sincerely, "I\'m so sorry we messed up your drink—let me remake it fresh right now," instead of rolling their eyes and sighing.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Step 4: Cultivate Relationships with Customers',
        },
        {
          type: 'paragraph',
          text: 'Great recovery doesn\'t stop once the refund is handed over—firms follow up to rebuild trust and keep the relationship warm for the future.',
        },
      ],
    },
    {
      id: 'ch5-kc4',
      chapterId: 5,
      code: 'Key Concept 4',
      title: 'Service Recovery Strategy Part 2 — "Fixing the Problem"',
      summary: 'Figure 7.4 right pillar: 4 steps including poka-yoke fail-safing and the pizza shop extra-cheese example.',
      tags: ['Frameworks', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Handing out apologies and gift cards fixes *today\'s* angry customer—but if you don\'t fix the broken system behind it, you\'ll keep upsetting *tomorrow\'s* customers too! **Fixing the Problem** has **four steps (Figure 7.4)**:',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Encourage and Track Complaints:',
              text: 'Make it effortless for **Voicers** to speak up (QR codes, toll-free lines, friendly check-ins) and log every complaint in a central database so patterns jump out.',
            },
            {
              lead: 'Learn from Recovery Experiences:',
              text: 'Study past recoveries to pinpoint *where* in the service process mistakes keep happening.',
            },
            {
              lead: 'Learn from Lost Customers:',
              text: 'Remember the 50% who never complain? Conduct exit surveys or follow-up calls with customers who quit to find out *why* they left!',
            },
            {
              lead: 'Make the Service Fail-Safe:',
              text: 'Redesign steps, checklists, or technology (called ***poka-yoke*** or fail-safing) so the mistake physically *cannot* happen again.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Suppose a popular pizza shop gets 15 complaints a month that "extra cheese" was forgotten on delivery orders. **Fixing the customer** means sending out a free hot pizza every time (**outcome fairness**). **Fixing the problem** means checking the complaint log, realizing ticket printers cut off the last line of toppings, and upgrading the kitchen screen so "EXTRA" flashes in bright red before the driver leaves (**making the service fail-safe**)!',
        },
      ],
    },
    {
      id: 'ch5-kc5',
      chapterId: 5,
      code: 'Key Concept 5',
      title: 'Service Guarantees',
      summary: 'Webster\'s definition, 4 characteristics, 6 benefits vs. 6 reasons NOT to offer a guarantee, dry cleaner vs. neurosurgeon & chewing-gum stand.',
      tags: ['Definitions', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'quote',
          label: 'Webster\'s Definition',
          text: 'A **guarantee** is *"an assurance of the fulfillment of a condition"*—a formal pledge that if a product doesn\'t perform as promised, the company will make reparations.',
        },
        {
          type: 'paragraph',
          text: 'For physical goods (like laptops or blenders), companies give a **warranty**. Why are services often *not* guaranteed?',
        },
        {
          type: 'numbered',
          items: [
            '**You cannot "return" a service:** You can\'t hand back a bad haircut or a boring movie!',
            '**Services are intangible:** Because experiences are felt rather than held, companies struggle to define *what* exactly they are guaranteeing.',
          ],
        },
        {
          type: 'subheading',
          text: '4 Characteristics of an Effective Service Guarantee',
        },
        {
          type: 'paragraph',
          text: 'To actually work, a service guarantee must be:',
        },
        {
          type: 'numbered',
          items: [
            '**Unconditional:** No strings attached—no annoying fine print or unpleasant hoops expecting something back from the customer.',
            '**Meaningful:** Guarantees things the customer *actually cares about*, and the payout fully covers their dissatisfaction.',
            '**Easy to Understand:** Customers immediately grasp what is promised, and employees know *exactly* what to do.',
            '**Easy to Invoke:** Zero red tape—no 5-page forms or waiting for three managers to sign off!',
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch5-tbl-guarantees',
            chapterId: 5,
            sectionId: 'ch5-kc5',
            title: 'When to Use (or NOT Use) a Service Guarantee',
            subtitle: '6 big benefits vs. 6 reasons not to offer a guarantee',
            examPriority: true,
            headers: ['6 Big Benefits of Offering a Guarantee', '6 Reasons NOT to Offer a Guarantee'],
            rows: [
              [
                '1. Forces the company to focus on customers.',
                '1. Existing service quality is poor (you\'ll go broke paying out!).',
              ],
              [
                '2. Sets clear internal standards for staff.',
                '2. A guarantee does not fit the company\'s image (e.g., high prestige/artistic firms).',
              ],
              [
                '3. Generates immediate, relevant feedback.',
                '3. Service quality is truly uncontrollable (e.g., weather).',
              ],
              [
                '4. Creates an instant opportunity to recover when invoked.',
                '4. High potential for customer abuse (cheating).',
              ],
              [
                '5. Feeds tracked data into continuous improvement.',
                '5. Costs outweigh the benefits.',
              ],
              [
                '6. Reduces customers\' perceived risk and builds confidence.',
                '6. Customers already perceive very little risk in buying the service.',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Examples',
          text: '**Great Service Guarantee:** A dry cleaner promises: *"Ready by 5 PM or your cleaning is 100% free—no questions asked!"* It is **unconditional, meaningful, easy to understand,** and **easy to invoke**.\n\n**Bad Fit for a Guarantee:** A neurosurgeon cannot offer *"100% cured or your money back"* because human biology involves **uncontrollable** factors—and a $2 chewing-gum stand doesn\'t need a guarantee because customers perceive **zero risk!**',
        },
      ],
    },
    {
      id: 'ch5-kc6',
      chapterId: 5,
      code: 'Key Concept 6',
      title: 'Switching vs. Staying — Why Customers Leave (Figure 7.7)',
      summary: 'Keaveney (1995) 8 main causes of service switching behavior + double-booked dental clinic wrap-up.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Even after a failure, why do some customers switch to a rival? Researcher **Susan Keaveney (1995)** discovered **eight main causes of service switching behavior**:',
        },
        {
          type: 'table',
          table: {
            id: 'ch5-tbl-switching',
            chapterId: 5,
            sectionId: 'ch5-kc6',
            title: '8 Main Causes of Service Switching (Keaveney, 1995)',
            subtitle: 'Why customers abandon a service provider (Figure 7.7)',
            examPriority: true,
            headers: ['Switching Driver (Keaveney, 1995)', 'Specific Triggers', 'Real-World Example'],
            rows: [
              [
                '1. Pricing',
                'High price, price increases, unfair pricing, deceptive pricing',
                'A gym secretly doubles your monthly fee after a 3-month promo without warning.',
              ],
              [
                '2. Inconvenience',
                'Bad location/hours, wait for appointment, wait for service',
                'Having to wait 4 weeks just to get a 10-minute dentist checkup.',
              ],
              [
                '3. Core Service Failure',
                'Service mistakes, billing errors, service catastrophe',
                'A mechanic forgets to tighten your brake bolts—or charges you twice for an oil change.',
              ],
              [
                '4. Service Encounter Failures',
                'Staff acting uncaring, impolite, unresponsive, or unknowledgeable',
                'A hotel clerk ignoring you while texting, or having no clue how the Wi-Fi works.',
              ],
              [
                '5. Response to Service Failure',
                'Negative response, no response, or reluctant response',
                'Asking a bank to fix an ATM error and getting rude pushback or silence! (Notice: the failed recovery drives the switch!)',
              ],
              [
                '6. Competition',
                'Simply found a better service elsewhere',
                'Switching from an average streaming service to one with better shows and faster downloads.',
              ],
              [
                '7. Ethical Problems',
                'Cheating, hard sell, unsafe practices, conflict of interest',
                'An auto repair shop lying that your car needs an expensive part you don\'t actually need.',
              ],
              [
                '8. Involuntary Switching',
                'Customer moved away, or provider closed down',
                'You move to a new city and have to pick a new local hair salon.',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Final Wrap-Up Example',
          text: 'Picture a **dental clinic** that accidentally double-books a patient\'s cleaning, causing a 40-minute wait (**core/inconvenience failure**). Because the receptionist spots the mistake immediately (**respond quickly**), apologizes warmly (**interactional fairness**), explains the calendar glitch (**appropriate communication**), gives a **$25 credit** toward their next visit (**outcome fairness**) with zero paperwork (**procedural fairness**), and updates the booking software to block overlapping slots (**fixing the problem / fail-safe**), a potential **Irate switcher** becomes a loyal lifelong patient!',
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'ch5-fc1',
      chapterId: 5,
      topic: 'Tip of the Iceberg',
      front: 'According to TARP (2007), what happens when customers encounter a service problem?',
      back: '1%–5% complain to management/HQ, 45% complain to a frontline employee, and 50% do NOT complain at all (hidden underwater).',
    },
    {
      id: 'ch5-fc2',
      chapterId: 5,
      topic: 'Repurchase Rates',
      front: 'Compare TARP (2007) "definitely will repurchase" rates for No Problem vs. Satisfied Complainants vs. Dissatisfied Complainants.',
      back: 'No problem: 51% · Satisfied complainants: 43% · Noncomplainants: 21% · Mollified complainants: 19% · Dissatisfied complainants: 8%.',
    },
    {
      id: 'ch5-fc3',
      chapterId: 5,
      topic: 'Service Recovery Paradox',
      front: 'What 4 strict conditions must hold for the Service Recovery Paradox (Hart et al., 1990) to occur?',
      back: '1. Failure is not considered severe\n2. No prior history of failures\n3. Cause viewed as unstable (one-time fluke)\n4. Firm had little control over the cause.',
    },
    {
      id: 'ch5-fc4',
      chapterId: 5,
      topic: 'Complainer Types',
      front: 'Which complainer type is considered the service provider\'s "best friend" and why?',
      back: 'Voicers — they actively complain directly to the provider (giving you a chance to fix it) and rarely spread negative WOM or go to third parties.',
    },
    {
      id: 'ch5-fc5',
      chapterId: 5,
      topic: '3 Dimensions of Justice',
      front: 'Define Outcome, Procedural, and Interactional Fairness.',
      back: 'Outcome: Compensation matches pain.\nProcedural: Rules & complaint process are fast, clear, hassle-free.\nInteractional: Genuine politeness, care, and honesty from staff.',
    },
    {
      id: 'ch5-fc6',
      chapterId: 5,
      topic: 'Fail-Safing',
      front: 'What is poka-yoke in "Fixing the Problem" (Fig. 7.4)?',
      back: 'Fail-safing — redesigning steps, checklists, or technology so the mistake physically cannot happen again.',
    },
    {
      id: 'ch5-fc7',
      chapterId: 5,
      topic: 'Service Guarantees',
      front: 'What are the 4 characteristics of an effective service guarantee?',
      back: '1. Unconditional\n2. Meaningful\n3. Easy to Understand\n4. Easy to Invoke.',
    },
    {
      id: 'ch5-fc8',
      chapterId: 5,
      topic: 'Keaveney (1995)',
      front: 'List Keaveney\'s 8 main causes of service switching.',
      back: '1. Pricing 2. Inconvenience 3. Core Service Failure 4. Service Encounter Failures 5. Response to Service Failure 6. Competition 7. Ethical Problems 8. Involuntary Switching.',
    },
  ],
  quiz: [
    {
      id: 'ch5-q1',
      chapterId: 5,
      question: 'According to TARP (2007) data in Figure 7.2, what percentage of customers with NO problem say they "definitely will repurchase" vs. satisfied complainants?',
      options: ['65% vs. 70%', '51% vs. 43%', '45% vs. 50%', '51% vs. 19%'],
      correctIndex: 1,
      explanation: 'Doing it right the first time yields 51% definite repurchase vs. 43% for satisfied complainants—which is why firms should never fail on purpose.',
    },
    {
      id: 'ch5-q2',
      chapterId: 5,
      question: 'Which viral slide deck example appears in Exhibit 7.1 showing the reputational risk of failed recovery?',
      options: [
        '"United Breaks Guitars"',
        '"Yours is a Very Bad Hotel" (DoubleTree Club Hotel)',
        '"Mystery Blindfold Café"',
        '"Worst Flight Ever"',
      ],
      correctIndex: 1,
      explanation: 'Exhibit 7.1 highlights the humorous viral slide deck "Yours is a Very Bad Hotel" addressed to managers of the DoubleTree Club Hotel.',
    },
    {
      id: 'ch5-q3',
      chapterId: 5,
      question: 'In TARP (2007) response-time data (Fig. 7.5), how satisfied are customers who wait more than 1 week for a response?',
      options: ['55% completely satisfied', '51% completely satisfied', '43% completely satisfied', '22% completely satisfied'],
      correctIndex: 3,
      explanation: 'Waiting more than 1 week drops complete satisfaction to 22% (down from 51% immediately and 55% within 24 hours).',
    },
    {
      id: 'ch5-q4',
      chapterId: 5,
      question: 'Devon gets overcharged, pays angrily, switches carriers the next day, and warns every friend at lunch. Which complainer type is he?',
      options: ['Passive', 'Voicer', 'Irate', 'Activist'],
      correctIndex: 2,
      explanation: 'Irates engage in heavy negative WOM and high switching, with average complaints to the provider and low third-party action.',
    },
    {
      id: 'ch5-q5',
      chapterId: 5,
      question: 'Which of the following is NOT one of the 4 characteristics of an effective service guarantee?',
      options: ['Unconditional', 'Meaningful', 'Profit-maximizing for the firm', 'Easy to Invoke'],
      correctIndex: 2,
      explanation: 'The 4 characteristics are Unconditional, Meaningful, Easy to Understand, and Easy to Invoke.',
    },
  ],
};
