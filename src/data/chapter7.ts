import type { ChapterData } from '../types/study';

export const chapter7: ChapterData = {
  id: 7,
  numberLabel: 'Chapter 07',
  title: 'Improving Service Quality and Productivity',
  subtitle: 'Delivering Excellence Without Breaking the Bank (Chapter 14)',
  sourceCitation:
    'Study Guide based on Chapter 14: Improving Service Quality and Productivity (Pearson Education, 2013).',
  tabLabel: 'Quality & Productivity',
  iconName: 'Award',
  summary:
    '5 SERVQUAL dimensions, the 6-Gap Service Quality Model (Fig. 14.3 & Table 14.2), Soft vs. Hard measures, 8 feedback tools (Wirtz & Tomlin, 2000), Fishbone/Pareto/Blueprinting, Return on Quality (ROQ), Efficiency vs. Productivity vs. Effectiveness, and TQM/ISO 9000/Baldrige/Six Sigma.',
  palette: {
    card: '#F0CFE8',
    soft: '#FCEEF8',
    dark: '#362133',
    darkSoft: '#261724',
    accent: '#A44E91',
  },
  keyTakeaways: [
    'Quality + Productivity = Twin Paths: Quality creates customer value; productivity lowers firm costs. Never chase speed (efficiency) if it destroys customer satisfaction (effectiveness).',
    'Master the 5 Dimensions: Customers judge you on Tangibles, Reliability, Responsiveness, Assurance, and Empathy.',
    'Close All 6 Gaps: Fix what you don\'t know (Gap 1), set real standards (Gap 2), empower & train delivery (Gap 3), stop overpromising (Gap 4), and tangibilize hidden quality (Gap 5) to close the final Service Quality Gap (Gap 6).',
    'Measure & Diagnose Smartly: Blend Soft Measures (SERVQUAL, mystery shopping, feedback cards) with Hard Measures (audits, timers), share monthly/quarterly/annual reports across teams, and fix root causes using Fishbone Diagrams, Pareto Charts (80/20), and Blueprinting.',
    'Invest with ROQ & Standardize: Treat quality as an investment (Return on Quality—avoiding wasteful over-spending), deploy expert systems and self-service, prepare customers for front-stage/backstage shifts, and leverage TQM, ISO 9000, Baldrige, and Six Sigma.',
  ],
  sections: [
    {
      id: 'ch7-intro',
      chapterId: 7,
      code: 'Intro',
      title: 'Introduction: The Twin Engines of Service Success',
      summary: 'Quality vs. Productivity twin paths, Marketing/Operations/HR teamwork, and the 10-min vs. 20-min oil change example.',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Every service business faces a tricky balancing act: **Customers want amazing quality, while the company needs to keep costs under control.**',
        },
        {
          type: 'paragraph',
          text: 'In Chapter 14, **Service Quality** and **Productivity** are called "twin paths" to creating value for *both* customers and the firm:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Quality',
              text: 'focuses on the **benefits created for customers** (how good, accurate, and caring the experience feels).',
            },
            {
              lead: 'Productivity',
              text: 'addresses the **financial costs incurred by the firm** (how efficiently the company uses time, staff, and money).',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Here is the catch: simply making employees work faster to boost productivity can backfire! Sometimes speed makes customers happy (like a 30-second coffee pickup), and other times it makes them feel **rushed and unwanted** (like a doctor shoving you out the door in 3 minutes). That is why **Marketing, Operations, and Human Resource (HR) managers** must work together as one team!',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine an auto-repair shop that forces mechanics to finish oil changes in **10 minutes instead of 20 minutes** to double daily output (**productivity**). If mechanics forget to tighten drain plugs or refuse to answer customer questions, **quality** crashes—and customers never return. True service mastery improves *both* speed and quality together!',
        },
      ],
    },
    {
      id: 'ch7-kc1',
      chapterId: 7,
      code: 'Key Concept 1 (14.2)',
      title: 'What Is Service Quality? The 5 Dimensions',
      summary: 'Tangibles, Reliability, Responsiveness, Assurance, and Empathy with dental clinic examples.',
      tags: ['Definitions', 'Tables', 'Examples', 'Frameworks'],
      blocks: [
        {
          type: 'paragraph',
          text: 'When customers say *"That bank has great service!"* or *"That hotel was awful,"* what are they actually judging? Customers evaluate service quality across **five core dimensions**:',
        },
        {
          type: 'table',
          table: {
            id: 'ch7-tbl-5-dimensions',
            chapterId: 7,
            sectionId: 'ch7-kc1',
            title: 'The 5 Dimensions of Service Quality',
            subtitle: 'Core SERVQUAL evaluation dimensions with dental clinic examples',
            examPriority: true,
            headers: ['Dimension', 'What It Means Simply', 'Real-World Example (At a Dental Clinic)'],
            rows: [
              [
                '1. Tangibles',
                'The appearance of physical facilities, equipment, staff, and communication materials.',
                'Spotless waiting room, modern dental chairs, crisp uniforms, and clean brochures.',
              ],
              [
                '2. Reliability',
                'Dependable and accurate performance—doing what you promised, right the first time.',
                'Your appointment starts at 2:00 PM as booked, and your bill has zero errors.',
              ],
              [
                '3. Responsiveness',
                'Promptness and helpfulness—willingness to help customers fast.',
                'The receptionist answers the phone on the second ring and squeezes you in during a toothache emergency.',
              ],
              [
                '4. Assurance',
                'Competence, courtesy, credibility, and security—inspiring trust and safety.',
                'The dentist explains procedures politely with visible credentials, making you feel completely safe.',
              ],
              [
                '5. Empathy',
                'Easy access, good communication, and understanding the customer as an individual.',
                'Staff remember you get nervous about needles and offer extra numbing gel and calm reassurance.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ch7-kc2',
      chapterId: 7,
      code: 'Key Concept 2 (14.3)',
      title: 'The 6-Gap Model — Finding & Fixing Quality Problems',
      summary: 'Figure 14.3 & Table 14.2: all 6 service quality gaps (Parasuraman, Zeithaml & Berry + Lovelock) with fixes and examples.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Why does service quality fall short? **Figure 14.3: The Gaps Model** (adapted from **Parasuraman, Zeithaml, & Berry** and expanded by **Lovelock**) maps out **six exact "gaps"** where things break down between the **Service Firm** (bottom) and the **Consumer** (top).',
        },
        {
          type: 'paragraph',
          text: 'The ultimate goal is closing **Gap 6 (The Service Quality Gap)**—the difference between what customers **Expected** (shaped by word-of-mouth, personal needs, and past experience) and what they **Perceived** they received. Gap 6 only closes when you fix **Gaps 1 through 5!**',
        },
        {
          type: 'table',
          table: {
            id: 'ch7-tbl-6-gaps',
            chapterId: 7,
            sectionId: 'ch7-kc2',
            title: 'The 6 Service Quality Gaps & How to Close Them (Fig. 14.3 & Table 14.2)',
            subtitle: 'Diagnosing where breakdowns occur and closing Gaps 1–5 to eliminate Gap 6',
            examPriority: true,
            headers: ['Gap Name', 'Where the Breakdown Happens', 'How to Close It (Table 14.2 Solutions)', 'Real-World Example'],
            rows: [
              [
                'Gap 1: The Knowledge Gap',
                'Management doesn\'t accurately know what customers actually expect.',
                'Educate management: Increase manager–customer interaction; encourage frontline-to-boss feedback; use feedback systems & sharper market research.',
                'Hotel bosses spend millions adding marble lobby statues, not realizing tired guests just wanted faster Wi-Fi and power outlets by the bed!',
              ],
              [
                'Gap 2: The Policy Gap',
                'Management knows what customers want, but fails to set the right processes and service standards.',
                'Set clear standards & design processes: Redesign customer-centric processes; standardize repetitive tasks (use tech wisely); create tiered service levels (economy/standard/premium); set measurable goals employees accept.',
                'An airline knows fliers hate long check-in waits, yet sets no target standard (like "under 5 minutes") and uses clunky, slow software.',
              ],
              [
                'Gap 3: The Delivery Gap',
                'Standards exist on paper, but frontline performance doesn\'t meet them.',
                'Enable & motivate teams: Hire for job fit; train technical & soft skills; clarify roles; build cross-functional teams; empower staff; fix internal support & capacity; educate customers on their role.',
                'A restaurant has a "greet guests in 30 seconds" rule, but hires too few hosts on Friday nights and never trains them how to handle rushes.',
              ],
              [
                'Gap 4: The Communications Gap',
                'Ads, salespeople, or websites promise more than operations can actually deliver.',
                'Align promises with reality: Involve operations/frontline in creating ads; align sales incentives with delivery teams (stop overpromising!); pre-test scripts; explain uncontrollable delays honestly; match contracts to bills.',
                'A glossy gym brochure promises "personal trainer check-ins anytime,"—yet trainers are booked weeks out because Marketing never talked to Gym Operations!',
              ],
              [
                'Gap 5: The Perceptions Gap',
                'The firm actually delivered good service, but the customer didn\'t notice or realize it!',
                'Tangibilize quality: Match physical environment cues to service quality; give ongoing updates and debriefings for complex/credence services; show physical proof (e.g., removed broken parts after repairs!).',
                'A car mechanic spends two hours carefully replacing a hidden worn belt, but hands back the car silently—so the driver thinks "Why did that cost $300?!" Showing the frayed old belt closes Gap 5!',
              ],
              [
                'Gap 6: The Service Gap',
                'Overall mismatch between Expected Service and Perceived Service.',
                'Close Gaps 1 through 5 consistently! Gap 6 is the accumulated score of all five gaps below it.',
                'When a hotel knows guests want fast Wi-Fi (Gap 1), sets clear IT standards (Gap 2), trains staff well (Gap 3), advertises honestly (Gap 4), and leaves a neat welcome note showing room sanitization (Gap 5), Gap 6 disappears!',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ch7-kc3',
      chapterId: 7,
      code: 'Key Concept 3 (14.4 & 14.5)',
      title: 'Measuring Quality & Learning from Feedback',
      summary: 'Soft vs. Hard measures, 3 feedback objectives, Table 14.3 (all 8 feedback tools, Wirtz & Tomlin 2000), and Monthly/Quarterly/Annual reporting.',
      tags: ['Definitions', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'You can\'t improve what you don\'t measure! Service firms track quality using two kinds of scorecards:',
        },
        {
          type: 'subheading',
          text: 'Soft Measures vs. Hard Measures (Section 14.4)',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Soft Measures:',
              text: 'Things you *cannot* easily observe with a stopwatch—collected by talking to customers and employees to measure **perceptions and beliefs** (e.g., **SERVQUAL** questionnaires, satisfaction surveys, customer advisory panels). They guide staff on how to make customers happy.',
            },
            {
              lead: 'Hard Measures:',
              text: 'Objective numbers that can be **counted, timed, or audited**—usually tracking operational processes or outcomes, often set as a target percentage (e.g., *"95% of packages delivered on time"* or *"calls answered within 20 seconds"*).',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'At a pizza chain, a **Hard Measure** is *"Average delivery time: **26 minutes**; **98%** of orders accurate."* A **Soft Measure** is asking customers on a survey: *"On a **1–7 scale**, how friendly and polite was the delivery driver?"* You need both!',
        },
        {
          type: 'subheading',
          text: 'Objectives & Tools of Customer Feedback Systems (Section 14.5)',
        },
        {
          type: 'paragraph',
          text: 'Effective feedback systems serve **three objectives**: **(1)** assessing and benchmarking quality/performance, **(2)** driving **customer-based learning and improvements**, and **(3)** building a **customer-oriented service culture**.',
        },
        {
          type: 'paragraph',
          text: 'Different feedback tools have very different superpowers (**Table 14.3**, adapted from **Wirtz & Tomlin, 2000**):',
        },
        {
          type: 'table',
          table: {
            id: 'ch7-tbl-feedback-tools',
            chapterId: 7,
            sectionId: 'ch7-kc3',
            title: '8 Customer Feedback Collection Tools (Table 14.3 — Wirtz & Tomlin, 2000)',
            subtitle: 'Strengths, weaknesses, and examples across firm-level and transaction-level listening tools',
            examPriority: true,
            headers: ['Feedback Collection Tool', 'Best Strengths (Meets Fully)', 'Weaknesses (Hardly At All)', 'Example'],
            rows: [
              [
                '1. Total Market Surveys (incl. competitors)',
                'Firm-level score, Representative & Reliable',
                'Not process- or transaction-specific; poor for recovery or cost-efficiency',
                'Annual industry survey comparing your bank\'s reputation against 5 rival banks.',
              ],
              [
                '2. Annual Surveys (overall satisfaction)',
                'Firm-level score, Representative & Reliable',
                'Too slow/broad for specific transactions or instant recovery',
                'Sending a yearly questionnaire asking members to rate their overall gym experience.',
              ],
              [
                '3. Transactional Surveys',
                'Firm & Process-level, Representative & Reliable',
                'Low immediate service recovery or firsthand learning',
                'An automated email asking you to rate yesterday\'s flight right after landing.',
              ],
              [
                '4. Service Feedback Cards',
                'Process & Transaction-specific, Service Recovery, Cost-effective',
                'Only moderately representative (mostly super happy/mad people fill them!)',
                'A QR code or paper card on a hotel desk letting guests flag a broken AC immediately.',
              ],
              [
                '5. Mystery Shopping',
                'Transaction-specific & Actionable',
                'Not representative, no direct recovery, expensive',
                'A hired secret shopper posing as a guest to test whether bank tellers follow greeting rules.',
              ],
              [
                '6. Unsolicited Feedback (e.g., complaints)',
                'Transaction-specific, Actionable, Recovery, Firsthand Learning, Cost-effective',
                'Not representative of silent customers; doesn\'t show whole-firm score',
                'An angry customer emailing the café manager directly about a cold latte.',
              ],
              [
                '7. Focus Group Discussions',
                'Transaction-specific, Actionable, Firsthand Learning',
                'Not statistically representative; expensive',
                'Hosting 8 frequent flyers in a room for 90 minutes to discuss airport lounge pain points.',
              ],
              [
                '8. Service Reviews',
                'Transaction-specific, Actionable, Recovery, Firsthand Learning',
                'Not representative across the whole market',
                'Structured in-depth check-in meetings between a B2B software firm and a client.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Reporting & Dissemination: Don\'t Let Data Collect Dust!',
        },
        {
          type: 'paragraph',
          text: 'Collecting feedback is completely useless unless it reaches the people who can fix things: **frontline staff, process owners, branch/department managers, and top management!** Firms use three regular reports:',
        },
        {
          type: 'numbered',
          items: [
            '**Monthly Service Performance Update** (fast operational check-ins)',
            '**Quarterly Service Performance Review** (deeper trend analysis)',
            '**Annual Service Performance Report** (big-picture strategic planning)',
          ],
        },
      ],
    },
    {
      id: 'ch7-kc4',
      chapterId: 7,
      code: 'Key Concept 4 (14.7)',
      title: 'Three Power Tools to Analyze Quality Problems',
      summary: 'Fishbone Diagram (Fig. 14.9 — all 8 Delayed Flight categories), Pareto Chart (80/20 rule), Service Blueprinting (fail points), and burger drive-thru example.',
      tags: ['Frameworks', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Once feedback flags a problem, how do managers diagnose *why* it happened and fix it? Chapter 14 highlights **three classic problem-solving tools**:',
        },
        {
          type: 'subheading',
          text: '1. Fishbone Diagram (Cause-and-Effect Chart)',
        },
        {
          type: 'paragraph',
          text: 'Looks like a fish skeleton! The "head" is the big problem (e.g., **Delayed Flight Departures** in **Figure 14.9**), and the "bones" organize all root causes into clear categories so teams don\'t miss hidden culprits:',
        },
        {
          type: 'bullets',
          items: [
            { lead: 'Facilities / Equipment:', text: 'Aircraft late to gate, gate occupied, mechanical failures, late push-back tug.' },
            { lead: 'Front-Stage Personnel:', text: 'Gate agents too few/undertrained/undermotivated/late; late cockpit or cabin crews.' },
            { lead: 'Procedures:', text: 'Confused seat check-in, boarding-pass glitches, accepting late passengers too close to takeoff.' },
            { lead: 'Customers:', text: 'Arriving late, bypassing ticket counter, oversize bags.' },
            { lead: 'Material Supplies:', text: 'Late food, baggage, or fuel trucks.' },
            { lead: 'Backstage Personnel:', text: 'Late cabin cleaners.' },
            { lead: 'Information:', text: 'Poor departure announcements, late weight-and-balance sheet.' },
            { lead: 'Other Causes:', text: 'Weather and air traffic.' },
          ],
        },
        {
          type: 'subheading',
          text: '2. Pareto Chart (The 80/20 Rule)',
        },
        {
          type: 'paragraph',
          text: 'Separates the **vital few** causes from the **trivial many**—based on the principle that roughly **80% of problems come from just 20% of causes**. Instead of wasting money fixing tiny rare issues, fix the biggest bars first!',
        },
        {
          type: 'subheading',
          text: '3. Service Blueprinting',
        },
        {
          type: 'paragraph',
          text: 'A visual flowchart mapping every step of service delivery (front-stage, backstage, and support processes) to pinpoint **fail points**—the exact moments where mistakes are most likely to happen.',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Suppose a burger drive-thru gets **200 complaints a month**. First, they draw a **Fishbone Diagram** listing possible causes (grill speed, speaker static, fry station, cashier typos). Next, a **Pareto Chart** reveals **82% of all errors come from just two causes**: fuzzy drive-thru microphones and missing sauce packets! Finally, they check the **Service Blueprint**, spot the fail point right at the bagging counter, and add a brighter order screen + sauce checklist!',
        },
      ],
    },
    {
      id: 'ch7-kc5',
      chapterId: 7,
      code: 'Key Concept 5 (14.8 & 14.9)',
      title: 'Return on Quality (ROQ) & Measuring Productivity',
      summary: '4 ROQ assumptions, $50,000 backup buses (99%→99.99%), Outputs ÷ Inputs, and Efficiency vs. Productivity vs. Effectiveness table (Slide 27).',
      tags: ['Definitions', 'Tables', 'Examples', 'Frameworks'],
      blocks: [
        {
          type: 'subheading',
          text: 'Return on Quality (ROQ) — Spending Smart on Perfection',
        },
        {
          type: 'paragraph',
          text: 'Can a company spend *too much* chasing 100% perfection? **Yes!** **Return on Quality (ROQ)** measures the costs versus financial benefits of quality projects based on **four core assumptions**:',
        },
        {
          type: 'numbered',
          items: [
            '**Quality is an investment** (not just a free moral slogan).',
            '**Quality efforts must be financially accountable** (they need to pay off in sales, retention, or lower costs).',
            '**It is possible to spend too much on quality** (**diminishing returns** set in—going from **98% to 99.99%** reliability might cost ten times more than customers are willing to pay!).',
            '**Not all quality expenditures are equally valid** (fixing what customers *actually* care about beats polishing invisible details).',
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'A budget bus company could buy **$50,000 backup buses** to sit idle at every highway exit just in case a bus breaks down—pushing reliability from **99% to 99.99%**. Under **ROQ**, that improvement is **uneconomical** because ticket prices would skyrocket and customers wouldn\'t pay double for that tiny extra **0.99%** gain!',
        },
        {
          type: 'subheading',
          text: 'Defining & Measuring Productivity: Efficiency vs. Productivity vs. Effectiveness',
        },
        {
          type: 'paragraph',
          text: 'In general, **Productivity = Outputs ÷ Inputs**. Improving productivity means getting *more* output per unit of input. Measuring this is fairly easy in **possession-processing services** (e.g., how many cars a car wash cleans per hour), but much harder in intangible **people-processing** and **information-based services** (how do you count the "output" of a psychiatrist or a university professor?).',
        },
        {
          type: 'paragraph',
          text: 'Crucially, **Slide 27** warns managers never to confuse three distinct ideas:',
        },
        {
          type: 'table',
          table: {
            id: 'ch7-tbl-eff-prod-effect',
            chapterId: 7,
            sectionId: 'ch7-kc5',
            title: 'Efficiency vs. Productivity vs. Effectiveness (Slide 27)',
            subtitle: 'Why chasing clock speed without outcomes ruins service quality',
            examPriority: true,
            headers: ['Concept', 'What It Measures', 'Watch Out For...', 'Real-World Example (Hospital Doctor)'],
            rows: [
              [
                '1. Efficiency',
                'Speed/inputs compared to a time standard (e.g., minutes per task).',
                'Focuses on inputs, not outcomes—can ruin quality/value!',
                'Seeing 8 patients an hour (7.5 mins each). Super efficient on the clock, yet patients feel ignored!',
              ],
              [
                '2. Productivity',
                'Financial value of outputs relative to inputs.',
                'Consistent quality outcomes let firms charge higher prices!',
                'Delivering accurate diagnoses that cure patients fast so the clinic earns strong revenue per hour worked.',
              ],
              [
                '3. Effectiveness',
                'Degree to which the firm meets its goals (including quality & satisfaction!).',
                'Cannot separate productivity from quality and satisfaction!',
                'Patients recover safely, trust the doctor, leave glowing reviews, and return for care.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ch7-kc6',
      chapterId: 7,
      code: 'Key Concept 6 (14.10 & Appendix 14.3)',
      title: 'Improving Productivity & Global Quality Standards',
      summary: 'Generic operational (Slide 29), customer-driven (Slide 30), front-stage/backstage (Slide 31), 4 frameworks (TQM, ISO 9000, Baldrige, Six Sigma), and bank branch wrap-up.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'subheading',
          text: 'Ways to Boost Service Productivity',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Generic Operational Strategies (Slide 29):',
              text: 'Operational levers to raise output per unit of input:',
              subItems: [
                'Control costs carefully at every step and cut wasted materials/labor.',
                'Train employees to work smarter and equip them with fast **databases/equipment**.',
                '**Broaden employee tasks** (cross-training) and install **expert systems** (software guiding **paraprofessionals**—like nurse practitioners or paralegals—to handle routine work previously done by pricey doctors or lawyers!).',
                '**Redesign entire processes** for huge breakthroughs rather than tiny tweaks.',
              ],
            },
            {
              lead: 'Customer-Driven Strategies (Slide 30):',
              text: 'Shifting timing, channel, and supplementary work:',
              subItems: [
                'Shift demand timing away from busy peaks so facilities work steadily.',
                'Move customers to **lower-cost channels** (self-service kiosks, mobile apps, company websites).',
                'Delegate supplementary tasks to third parties (e.g., selling tickets through partner travel sites).',
              ],
            },
            {
              lead: 'Watch Front-Stage vs. Backstage Impacts (Slide 31):',
              text: 'Keep customer adaptation in mind:',
              subItems: [
                '*Front-stage changes* (very visible in high-contact services) may just need passive acceptance—or require customers to **change behavior** (like using self-checkout!), which means managing **customer resistance**.',
                '*Backstage changes* can still affect customers! Always warn and prepare customers (for example, **new printing machines changing how monthly bank statements look**).',
              ],
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'A clinic installs an **expert system** software checklist so trained nurse practitioners (**paraprofessionals**) can safely handle routine flu shots and sore throats, freeing doctors for complex surgeries (**generic strategy**), while encouraging patients to book online (**lower-cost self-service channel**)—and puts friendly staff beside check-in tablets to overcome **customer resistance**!',
        },
        {
          type: 'table',
          table: {
            id: 'ch7-tbl-4-frameworks',
            chapterId: 7,
            sectionId: 'ch7-kc6',
            title: 'Four Famous Quality & Productivity Frameworks (Appendix 14.3)',
            subtitle: 'Global standards and improvement systems',
            examPriority: true,
            headers: ['Framework', 'What It Is Simply', 'Example'],
            rows: [
              [
                '1. Total Quality Management (TQM)',
                'Organization-wide culture where every employee continuously improves quality in every process.',
                'A hotel chain holding weekly team huddles from housekeeping to accounting to eliminate guest friction.',
              ],
              [
                '2. ISO 9000',
                'International standards & guidelines providing independent certification that a firm\'s quality management system is consistent and documented.',
                'A logistics courier earning ISO 9000 certification so corporate clients trust its package-tracking reliability worldwide.',
              ],
              [
                '3. Malcolm Baldrige Model',
                'U.S. framework promoting quality management best practices and publicly recognizing top-performing service companies.',
                'A hospital network using Baldrige scoring criteria to benchmark its patient safety and leadership against top U.S. winners.',
              ],
              [
                '4. Six Sigma',
                'Data-driven improvement aiming for near-perfection: statistically only 3.4 defects per million opportunities (1 in 294,000)—evolving into a total business-improvement system.',
                'An online bank using Six Sigma analytics to cut wire-transfer errors down to fewer than 3.4 mistakes per million transfers!',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Final Wrap-Up Example',
          text: 'Imagine transforming a struggling **city bank branch**. First, you survey customers (**Soft Measure / Gap 1**) and discover they hate waiting **20 minutes** to deposit checks. A **Pareto Chart** shows 80% of lines come from routine deposits, and **Blueprinting** spots slow manual entry (**Gap 2 & 3**). You add mobile check-deposit (**self-service productivity**) with a friendly lobby coach to ease **customer resistance**, set a hard standard of ***"under 4-minute teller wait"*** (**Hard Measure**), ensure ads don\'t overpromise instant loans (**Gap 4**), and display clean receipt confirmations (**Gap 5**)—checking **ROQ** to prove higher customer retention more than pays for the app upgrade!',
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'ch7-fc1',
      chapterId: 7,
      topic: 'SERVQUAL',
      front: 'Name the 5 dimensions of service quality (Section 14.2).',
      back: '1. Tangibles 2. Reliability 3. Responsiveness 4. Assurance 5. Empathy.',
    },
    {
      id: 'ch7-fc2',
      chapterId: 7,
      topic: '6-Gap Model',
      front: 'What is Gap 5 (Perceptions Gap) and how does a mechanic close it?',
      back: 'Gap 5 happens when good service was delivered, but the customer didn\'t notice it. A mechanic closes it by showing physical proof (the frayed removed belt) and giving clear debriefings.',
    },
    {
      id: 'ch7-fc3',
      chapterId: 7,
      topic: 'Soft vs. Hard Measures',
      front: 'Distinguish Soft Measures from Hard Measures (Section 14.4).',
      back: 'Soft measures capture perceptions/beliefs (SERVQUAL, surveys, advisory panels). Hard measures are objective counts/times/audits (e.g., 95% on time, calls answered in 20 seconds).',
    },
    {
      id: 'ch7-fc4',
      chapterId: 7,
      topic: 'Fishbone Diagram',
      front: 'List the 8 cause categories on the Delayed Flight Departures Fishbone Diagram (Fig. 14.9).',
      back: '1. Facilities/Equipment 2. Front-Stage Personnel 3. Procedures 4. Customers 5. Material Supplies 6. Backstage Personnel 7. Information 8. Other Causes (weather/air traffic).',
    },
    {
      id: 'ch7-fc5',
      chapterId: 7,
      topic: 'Return on Quality',
      front: 'State the 4 core assumptions of Return on Quality (ROQ).',
      back: '1. Quality is an investment\n2. Quality efforts must be financially accountable\n3. It is possible to spend too much (diminishing returns, e.g. 98%→99.99%)\n4. Not all quality expenditures are equally valid.',
    },
    {
      id: 'ch7-fc6',
      chapterId: 7,
      topic: 'Slide 27',
      front: 'Compare Efficiency, Productivity, and Effectiveness.',
      back: 'Efficiency: speed/inputs vs. time standard (can ruin quality).\nProductivity: financial value of outputs relative to inputs.\nEffectiveness: meeting goals including quality & satisfaction.',
    },
    {
      id: 'ch7-fc7',
      chapterId: 7,
      topic: 'Six Sigma',
      front: 'What defect rate does Six Sigma statistically target?',
      back: 'Only 3.4 defects per million opportunities (1 in 294,000).',
    },
  ],
  quiz: [
    {
      id: 'ch7-q1',
      chapterId: 7,
      question: 'A glossy gym brochure promises "personal trainer check-ins anytime," yet trainers are booked weeks out because Marketing never spoke with Operations. Which gap is this?',
      options: ['Gap 1: Knowledge Gap', 'Gap 2: Policy Gap', 'Gap 3: Delivery Gap', 'Gap 4: Communications Gap'],
      correctIndex: 3,
      explanation: 'Gap 4 (Communications Gap) occurs when ads, salespeople, or websites promise more than operations can actually deliver.',
    },
    {
      id: 'ch7-q2',
      chapterId: 7,
      question: 'In the burger drive-thru example (200 complaints/month), what percentage of errors did the Pareto Chart attribute to just two causes?',
      options: ['50%', '68%', '82%', '95%'],
      correctIndex: 2,
      explanation: 'The Pareto Chart revealed 82% of all errors came from fuzzy drive-thru microphones and missing sauce packets.',
    },
    {
      id: 'ch7-q3',
      chapterId: 7,
      question: 'Under Six Sigma (Appendix 14.3), what is the statistical target for defects per million opportunities?',
      options: ['0.34', '3.4', '34', '340'],
      correctIndex: 1,
      explanation: 'Six Sigma targets only 3.4 defects per million opportunities (1 in 294,000).',
    },
    {
      id: 'ch7-q4',
      chapterId: 7,
      question: 'A doctor sees 8 patients an hour (7.5 mins each), so she is super fast on the clock, yet patients feel ignored. Which concept is this measuring?',
      options: ['Efficiency', 'Effectiveness', 'Reliability', 'Empathy'],
      correctIndex: 0,
      explanation: 'Efficiency measures speed/inputs compared to a time standard and ignores outcomes—potentially ruining quality and satisfaction.',
    },
    {
      id: 'ch7-q5',
      chapterId: 7,
      question: 'According to Table 14.3 (Wirtz & Tomlin, 2000), which tool is Transaction-specific, Actionable, supports Recovery, Firsthand Learning, AND is Cost-effective, yet is NOT representative of silent customers?',
      options: ['Total Market Surveys', 'Annual Surveys', 'Mystery Shopping', 'Unsolicited Feedback (e.g., complaints)'],
      correctIndex: 3,
      explanation: 'Unsolicited feedback hits all five strengths but is not representative of silent customers or whole-firm scores.',
    },
  ],
};
