import type { ChapterData } from '../types/study';

export const chapter3: ChapterData = {
  id: 3,
  numberLabel: 'Chapter 03',
  title: 'Ginger: Smart Basics™',
  subtitle: 'How Tata Reinvented Budget Hotels in India',
  sourceCitation:
    'Study Guide based on Case 4: Ginger: Smart Basics™ by Dr. Mukta Kamplikar (Tata Management Training Center, 2009).',
  tabLabel: 'Ginger Case',
  iconName: 'Building2',
  summary:
    'RCL / Tata / IHCL lineage, 3-star market data, Own/Lease vs. Joint Development expansion, Flower of Service (Core/Facilitating/Enhancing), lean outsourced HR, 5 distribution channels, Expectation–Perception Gap, and guerrilla marketing.',
  palette: {
    card: '#DDD4FC',
    soft: '#F0ECFE',
    dark: '#28233D',
    darkSoft: '#1D192D',
    accent: '#765DD1',
  },
  keyTakeaways: [
    'The Blue Ocean Idea: Backed by Tata / IHCL and co-created with Dr. C. K. Prahalad, Ginger filled a massive empty space in India by offering clean, safe, tech-friendly 3-star budget rooms (launched as indiOne in 2004) mostly in underserved non-metro cities.',
    'Smart Basics™ Flower of Service: Ginger invests heavily in what matters most (SMART Sleep, hygiene, CCTV security, Wi-Fi, Café Coffee Day, eco-efficiency) while deliberately eliminating costly extras (room service, valet, concierge).',
    'Lean Outsourcing & Unconventional HR: Only ~10 managers per hotel sit on Ginger\'s payroll; housekeeping and F&B are outsourced. Ginger cuts costs using Careers@Ginger (48% of hires), referrals, campus internships, e-learning, mystery audits, and IHCL centralized procurement.',
    'The Expectation–Perception Gap: Almost all guest complaints weren\'t about bad service—they were about missing services Ginger never promised (like bellboys and room boys), worsened by hesitant check-in communication and non-metro unfamiliarity with self-service.',
    'Smart Fixes: Use creative guerrilla stunts (like the living 3D billboard), BPCL petrol pump travel desks, pre-check-in lobby videos, and confident frontline scripts to educate guests and align outsourced teams!',
  ],
  sections: [
    {
      id: 'ch3-intro',
      chapterId: 3,
      code: 'Intro',
      title: 'Introduction: What Is This Case About and Why Does It Matter?',
      summary: 'RCL, Tata Group, IHCL/Taj Hotels, and the IndiGo / Southwest budget airline analogy.',
      tags: ['Case Studies', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Imagine you are travelling for work to a smaller city. You don\'t want to spend a fortune on a fancy 5-star palace with chandeliers and a butler—you just want a **clean, safe, modern, comfortable bed, fast Wi-Fi, and a hot shower** at an affordable price. Sounds simple, right? Yet for decades in India, your only choices were either super-expensive luxury hotels or unreliable, unbranded local guesthouses.',
        },
        {
          type: 'paragraph',
          text: 'That is the gap **Roots Corporation Limited (RCL)** spotted when it created **Ginger** and its **"Smart Basics™"** philosophy! Backed by the famous **Tata Group** (through **The Indian Hotels Company Limited [IHCL]**, owner of Taj Hotels), Ginger became **India\'s first and only branded economy hotel chain**.',
        },
        {
          type: 'paragraph',
          text: 'Why is this case study so important for business and services marketing students? Because it shows how a company can build a brilliant "no-frills" self-service model—and reveals the real-world headaches of **outsourcing staff**, operating in **smaller cities**, and **teaching traditional customers to accept self-service!**',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Think of **Ginger** like a smart budget airline (such as **IndiGo** or **Southwest**). A luxury airline gives you free gourmet meals, fancy lounges, and warm towels—for a high ticket price. A smart budget airline strips away the expensive extras so you get a spotless, safe, on-time flight for half the cost. Ginger did the exact same thing for Indian hotels!',
        },
      ],
    },
    {
      id: 'ch3-kc1',
      chapterId: 3,
      code: 'Key Concept 1',
      title: 'Company Background, Market Opportunity & Growth Model',
      summary: 'Parent lineage (77 hotels, 7 palaces, 6 islands, 12 resorts), Dec 24 2003 timeline, 2007–2010 supply boom, guest mix, 2 expansion models, and rivals.',
      tags: ['Case Studies', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'subheading',
          text: 'Who Is Behind Ginger?',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Parent Lineage:',
              text: '**Roots Corporation Limited (RCL)** is a 100% owned subsidiary of **IHCL** (part of the **Tata Group**), famous globally for **Taj Hotels Resorts and Palaces** (which operated **77 hotels, 7 palaces, 6 private islands, and 12 resorts in 40 Indian locations plus 18 international properties**).',
            },
            {
              lead: 'Timeline:',
              text: 'RCL was incorporated on **24 December 2003** and launched its first Smart Basics™ hotel in **Bangalore in June 2004** under the name **indiOne**. After test-marketing and tweaking the facilities, IHCL rolled it out nationwide under the fresh, warm, youthful brand name **Ginger**.',
            },
            {
              lead: 'Scale (as of 31 May 2008):',
              text: 'Ginger operated **12 hotels** across India with **20 more under development**, giving it a powerful **early-mover advantage** and strong credibility with property owners.',
            },
          ],
        },
        {
          type: 'subheading',
          text: 'Why Target the Economy (3-Star) Segment?',
        },
        {
          type: 'paragraph',
          text: 'Historically, Indian hotel builders chased international tourists and rich corporate guests with **luxury and upscale hotels** (as seen in **Exhibits 1–3**). Even between **2007 and 2010**, while major cities like **Hyderabad (+513.7% total supply)** and **Bangalore (+408.9%)** saw huge hotel construction booms, **budget hotels made up a tiny fraction** of new rooms in major metros (just **10.0% in Delhi NCR, 9.7% in Kolkata, and 13.6% in Mumbai**) largely because of **high real estate prices**.',
        },
        {
          type: 'paragraph',
          text: 'Meanwhile, India\'s **large, growing middle class** had rising disposable incomes and wanted clean, hygienic, value-for-money stays. According to Ginger\'s own guest study, economy hotel guests consist of:',
        },
        {
          type: 'bullets',
          items: [
            '**37%** individual business travellers',
            '**23%** contract corporate customers',
            '**20%** individual leisure travellers',
            '**20%** *other travellers, including international visitors in smaller towns looking for safe, hygienic rooms*',
          ],
        },
        {
          type: 'paragraph',
          text: 'Best of all, the **3-star economy segment is far more resilient** (better protected against economic ups and downs) than luxury hotels!',
        },
        {
          type: 'subheading',
          text: 'Ginger\'s Two Expansion Models & Competitive Landscape',
        },
        {
          type: 'paragraph',
          text: 'Ginger expands organically into new cities (especially **non-metro cities** with uncontested opportunities, shown in **Exhibit 7**) and adds extra hotels in existing markets using two real-estate models:',
        },
        {
          type: 'table',
          table: {
            id: 'ch3-tbl-expansion-models',
            chapterId: 3,
            sectionId: 'ch3-kc1',
            title: 'Ginger\'s 2 Expansion Models',
            subtitle: 'Real-estate strategies enabling rapid, capital-efficient scale across India',
            examPriority: true,
            headers: ['Expansion Model', 'How It Works', 'Why Ginger Uses Both'],
            rows: [
              [
                '1. Own / Lease Land Model',
                'RCL buys or leases the land itself, then builds and operates the Ginger hotel from scratch.',
                'Gives full control in prime strategic locations.',
              ],
              [
                '2. Joint Development Model',
                'A local property owner brings the land and "bare shell" (basic building structure) and leases it to RCL to fit out and run.',
                'Saves massive upfront land cash and helps Ginger expand rapidly to achieve dominance in every market.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Who Are Ginger\'s Competitors?',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Current Rivals:',
              text: 'Mostly **unorganized, standalone 3-star full-service hotels** (no brand network or standardized quality).',
            },
            {
              lead: 'Incoming Rivals (Exhibit 4):',
              text: 'Big mid-market chains (**Lemon Tree, Accor\'s Ibis, Sarovar\'s Hometel, Taj Gateway**) and a wave of international/domestic budget brands announcing entry into India—including **Formule 1** (Accor + Emaar MGF, planning **100 hotels**), **Easy Hotels** (Dubai pod hotels), **Tune Hotels** (Air Asia), **Red Fox** (Lemon Tree), **Peppermint** (Royal Orchid), **Kamfotel** (Kamat), **Days Inn / Super 8**, and **Premier Travel Inn** (**80 hotels**). Still, visible action on the ground remained limited due to pricey land.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Suppose a wealthy landowner in a fast-growing non-metro town like **Nashik** or **Durgapur** owns an empty plot and a concrete building frame. Instead of trying to invent a hotel brand from scratch, they partner with Ginger under the **Joint Development model**—they hand over the **"bare shell"** on a lease, and Ginger turns it into a trusted Tata-backed Smart Basics™ hotel that corporate guests immediately recognize!',
        },
      ],
    },
    {
      id: 'ch3-kc2',
      chapterId: 3,
      code: 'Key Concept 2',
      title: '"Smart Basics™" & The Flower of Service',
      summary: 'Dr. C. K. Prahalad + IHCL, 7 values, Lovelock\'s Flower of Service (Study Q1), and Core/Facilitating/Enhancing provided vs. cut.',
      tags: ['Frameworks', 'Tables', 'Case Studies', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Ginger\'s service concept was co-developed with world-famous corporate strategy guru **Dr. C. K. Prahalad** and designed indigenously by **IHCL**.',
        },
        {
          type: 'subheading',
          text: 'What Is "Smart Basics™"?',
        },
        {
          type: 'paragraph',
          text: 'It is a philosophy of offering **intelligent, thoughtfully designed facilities and services at "value" pricing**, matching how modern people actually live and work (using emails, mobile phones, and video calls to get things done fast without fuss). It stands for **simplicity, convenience, informality, style, warmth, modernity, and affordability**.',
        },
        {
          type: 'paragraph',
          text: 'In services marketing, we can analyze Ginger\'s offering using **Christopher Lovelock\'s Flower of Service** framework (highlighted in **Study Question 1** of the case!):',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'The Core Product:',
              text: 'A clean, secure, comfortable 3-star room for a great night\'s sleep and bath (since Ginger believes **sleep and bath** are a traveller\'s two biggest needs!).',
            },
            {
              lead: 'The Petals (Supplementary Services):',
              text: 'Ginger carefully keeps useful, tech-enabled, self-service petals while deliberately chopping off expensive, labor-heavy petals!',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch3-tbl-flower-of-service',
            chapterId: 3,
            sectionId: 'ch3-kc2',
            title: 'Ginger\'s Flower of Service (Study Q1)',
            subtitle: 'What Ginger deliberately provides vs. deliberately cuts across all three layers',
            examPriority: true,
            headers: ['Flower of Service Layer', 'What Ginger Provides (Smart Basics™ Design)', 'What Ginger Deliberately Cuts'],
            rows: [
              [
                'Core Product (Rooms)',
                'Single, twin, double (queen), & physically challenged rooms; SMART Sleep (posture-pedic mattress, tropical duvet, anti-allergy pillow); developing SMART Shower; 17" flat-screen TV, mini fridge, tea/coffee maker, ergonomic desk, self-controlled AC, Wi-Fi, 24-hr hot/cold water, branded toiletries.',
                'Oversized luxury suites, chandeliers, or unnecessary decorative luxury furnishings.',
              ],
              [
                'Facilitating Services (Essential to use the hotel)',
                'Easy online booking & payment gateways; 24-hr security & CCTV; swipe-card electronic locks; digital safes at lobby Give \'n\' Take™ counter; same-day laundry; on-site ATM; secure parking; self-operated currency vending machines.',
                'Valet parking, concierge, and bellboys / room boys carrying bags or bringing water to rooms.',
              ],
              [
                'Enhancing Services (Add extra value)',
                'The Square Meal™ (multi-cuisine restaurant); Café Coffee Day outlets (outsourced); SMART Wellness (low-cost Ayurvedic wellness with Arya Vaidya Pharmacy); 10-seater meeting room; cyber café; gym; Doctor-on-call; eco-friendly CFL lights, natural light, AC timers, hydro-pneumatic water systems.',
                '24-hour room service (guests go down to The Square Meal™ or use vending machines—"Please help yourselves!").',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Picture checking into a Ginger hotel after a long **train ride**. Instead of waiting for a bellboy to haul your suitcase and awkwardly hovering for a tip, you swipe your keycard into your room, stash your laptop in a **Give \'n\' Take™** digital safe, grab a snack from a **rupee-accepting vending machine**, sleep deeply on a **SMART Sleep** posture-pedic mattress, and grab an espresso at **Café Coffee Day** downstairs before your morning meeting. Everything you *actually* need is smart and seamless—and you didn\'t pay extra for services you didn\'t want!',
        },
      ],
    },
    {
      id: 'ch3-kc3',
      chapterId: 3,
      code: 'Key Concept 3',
      title: 'People, Outsourcing & Centralized Quality Control',
      summary: '~10 managers/hotel, ~175 permanent total, outsourced staff, IHCL procurement, Careers@Ginger (48%), training, and 3 People Challenges.',
      tags: ['Case Studies', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Hotels are a people business—even "self-service" ones! So how does Ginger keep room rates super low while keeping service quality consistently high across India?',
        },
        {
          type: 'subheading',
          text: 'A Lean, Outsourced HR Model',
        },
        {
          type: 'bullets',
          items: [
            'Ginger keeps **only about 10 managers per hotel** on its own payroll (roughly **175 permanent employees** total across the chain!).',
            'Almost all hands-on operations—**housekeeping, kitchen, restaurant** (like **Café Coffee Day**), and **backend maintenance**—are **outsourced** to specialized vendor partners whose staff are on the *vendors\'* payrolls.',
            '**Centralized Procurement & Management:** Ginger\'s corporate office handles strategy, budgeting, marketing, training, and **centralized purchasing** (leveraging **IHCL\'s** massive buying power) to buy top-quality supplies cheaply. Each hotel must also set aside a **fixed percentage of revenue** for regular renovations so rooms never look shabby.',
          ],
        },
        {
          type: 'subheading',
          text: 'Cost-Conscious Recruiting & Training (Insights from Training Head Bhanot)',
        },
        {
          type: 'paragraph',
          text: 'Traditional hiring agencies cost too much for a budget hotel. Instead, Ginger uses smart, low-cost methods:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Unconventional Hiring:',
              text: '**48% of hires** come directly through Ginger\'s online portal (**Careers@Ginger**), and the rest come through **employee referral programmes** (with referral rewards).',
            },
            {
              lead: 'Year-Round Campus Ties:',
              text: 'Rather than visiting colleges once a year, Ginger staff partner with hotel management and business schools year-round—linking with syllabi, hosting get-togethers, and hiring **summer interns** early.',
            },
            {
              lead: 'Intensive Training & Testing:',
              text: 'New unit managers complete a **two-month training programme** covering operations and company culture. All staff take **in-house e-learning modules** (built from real customer feedback) and periodic **web-based tests / e-certifications**.',
            },
            {
              lead: 'Quality Policing:',
              text: 'Corporate HR and trainers run **procedural manuals, scheduled and unannounced inspections, mystery audits**, and **guest comment cards** to catch slipping standards.',
            },
          ],
        },
        {
          type: 'subheading',
          text: 'Ginger\'s Three Big "People Challenges"',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Aligning Outsourced Partners:',
              text: 'Since housekeepers and cooks work for outside vendors, Ginger must make them feel like *part of the same Ginger team* and follow Ginger\'s strict manuals so guests don\'t notice a difference.',
            },
            {
              lead: 'The Non-Metro Skill Gap:',
              text: 'In smaller cities, local recruits often have less exposure to modern technology and hospitality habits. Ginger has to customize training inputs locally while guaranteeing *identical service quality* nationwide.',
            },
            {
              lead: 'Retaining Young Talent in Remote Towns:',
              text: 'Young employees get tempting job offers elsewhere. If someone quits at a small remote hotel, retraining a tiny replacement batch is tough. Ginger fights attrition with **performance-linked pay, career growth**, and **non-monetary rewards** like visible **skill certifications**.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Suppose a young housekeeper in a remote city like **Agartala** works for an outside cleaning vendor hired by Ginger, and has never used a swipe-card lock or modern room-cleaning chemical system before. Through Ginger\'s **in-house e-learning**, hands-on procedural manuals, **e-certification badges**, and surprise **mystery audits**, that housekeeper learns the exact same clean-room standard as someone in Mumbai—and feels proud earning a skill certificate that boosts their career!',
        },
      ],
    },
    {
      id: 'ch3-kc4',
      chapterId: 3,
      code: 'Key Concept 4',
      title: 'Marketing, Distribution & The "Expectation–Perception Gap"',
      summary: 'RevPAR pricing, 5 distribution channels (incl. BPCL Travel Desks), Expectation–Perception Gap table, silent check-in reasons (a)(b), and 3D Living Billboard.',
      tags: ['Case Studies', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Even with a great product and smart pricing (reviewed **twice a year** and adjusted **annually** per city, plus dynamic **RevPAR** pricing tied to room occupancy), Ginger ran into a huge cultural roadblock.',
        },
        {
          type: 'subheading',
          text: 'Five Distribution Channels',
        },
        {
          type: 'paragraph',
          text: 'To keep rooms full every single night, Ginger sells through five channels (protected by **IHCL-owned trademarks, trade secrets, copyrights, and confidentiality contracts**):',
        },
        {
          type: 'numbered',
          items: [
            '**Ginger Website (www.gingerhotels.com):** Main Internet Booking Engine.',
            '**Travel Agencies:** Both large national agencies and small local agents.',
            '**Toll-Free Call Center:** Easy phone bookings.',
            '**Online Travel Portals:** Third-party travel websites.',
            '**Innovative Offline Partners:** Like **BPCL (Bharat Petroleum)** rolling out Ginger **Travel Desks inside BPCL petrol pumps** across India!',
          ],
        },
        {
          type: 'subheading',
          text: 'The Biggest Headache: The Expectation–Perception Gap!',
        },
        {
          type: 'paragraph',
          text: 'Here is the heart of the case study\'s marketing crisis. In Indian culture, staying at a decent hotel traditionally meant **being pampered**—bellboys carrying bags, staff bringing water, and 24-hour room service.',
        },
        {
          type: 'paragraph',
          text: 'Ginger\'s ads cheerfully said **"Please help yourselves"** (pointing out that guests save money on *tips!*). Yet many Indian business travellers—especially in smaller non-metro cities like **Agartala, Nashik, Bhubaneswar, and Durgapur**—walked in **without knowing how Smart Basics™ worked**.',
        },
        {
          type: 'table',
          table: {
            id: 'ch3-tbl-expectation-gap',
            chapterId: 3,
            sectionId: 'ch3-kc4',
            title: 'The Expectation–Perception Gap at Ginger',
            subtitle: 'Why uninformed guests complained about services Ginger deliberately never promised',
            examPriority: true,
            headers: ['What Ginger Designed (Reality)', 'What Uninformed Guests Expected', 'Result: Angry Complaints!'],
            rows: [
              [
                'Self-check-in & carry your own bag',
                'Bellboy waiting at the door',
                '"There was nobody to receive me!"',
              ],
              [
                'Self-service coffee maker / vending machine',
                'Staff delivering drinking water',
                '"Nobody gave me water in the room!"',
              ],
              [
                'Eat at The Square Meal™ (no room service)',
                'Pressing 0 for a room boy',
                '"I called 7 times and the room boy did not turn up!"',
              ],
            ],
          },
        },
        {
          type: 'paragraph',
          text: 'Notice what happened: **Guests weren\'t complaining that Ginger failed at its services—they were complaining about services Ginger deliberately chose NOT to offer!** Worse, at the check-in desk, staff often stayed quiet and didn\'t explain the self-service rules because either **(a)** the guest looked impatient, or **(b)** the clerk was **afraid explaining "no room service" would make the guest walk out!**',
        },
        {
          type: 'subheading',
          text: 'How Ginger Fought Back (Guerrilla Marketing & Education)',
        },
        {
          type: 'paragraph',
          text: 'Because a budget hotel cannot afford massive TV ad budgets, Ginger got super creative:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'The Viral 3D Living Billboard (Exhibit 6):',
              text: 'Ginger built a **life-size 3-dimensional billboard** showing real parts of a Ginger hotel room—and **actually had a person live inside it** across major metros! That quirky stunt generated massive *free* news coverage on TV and electronic media.',
            },
            {
              lead: 'Educating Guests Before & At Check-In:',
              text: 'Ginger began playing **in-hotel commercials** explaining Smart Basics™ *before* guests even reach their rooms, updated its ads, and **trained frontline managers** to clearly and warmly explain what Ginger *does* and *does not* deliver right at check-in.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine walking into an **IKEA** furniture store for the first time expecting a salesperson to follow you around, assemble your bookshelf, and load it into your trunk—and getting furious when nobody does! That was the exact **expectation–perception gap** at Ginger. By putting a **real person living inside a 3D hotel-room billboard** on city streets and playing quick explainers in the lobby, Ginger taught guests *beforehand* how the "smart self-service" deal works—turning surprise into satisfaction!',
        },
      ],
    },
    {
      id: 'ch3-kc5',
      chapterId: 3,
      code: 'Key Concept 5',
      title: 'Strategic Takeaways — Sustaining the Advantage',
      summary: '6 Study Questions synthesis, Ginger\'s Strategic Scorecard table, Tune Hotels / Formule 1 rivalry, and smartphone wrap-up.',
      tags: ['Case Studies', 'Tables', 'Frameworks', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'As global and local rivals (**Formule 1, Tune Hotels, Red Fox, Premier Travel Inn**) gear up to enter India\'s budget market, how can Ginger protect its crown? Pulling together the case\'s **6 Study Questions**, here is Ginger\'s strategic scorecard:',
        },
        {
          type: 'table',
          table: {
            id: 'ch3-tbl-strategic-scorecard',
            chapterId: 3,
            sectionId: 'ch3-kc5',
            title: 'Ginger\'s Strategic Scorecard',
            subtitle: 'Synthesizing the case\'s 6 Study Questions across strengths, challenges, and smart fixes',
            examPriority: true,
            headers: ['Area', 'Ginger\'s Key Strengths', 'Challenges Ahead & Smart Fixes'],
            rows: [
              [
                'Brand & Positioning',
                'Tata/IHCL trust & IP protection; first-mover advantage in branded budget hotels; resilient 3-star focus.',
                'Challenge: New budget chains entering India.\nFix: Keep locking in prime non-metro leases early, highlight SMART Sleep/Shower/Wellness uniqueness, and protect Tata-grade hygiene/safety.',
              ],
              [
                'Customer Value',
                'High quality at affordable rates; eco-friendly design; value-adding partners (Café Coffee Day, Arya Vaidya Pharmacy).',
                'Challenge: Guests feeling "deprived" of traditional pampering.\nFix: Emphasize total value gained (save money, zero tipping hassle, faster tech convenience, own branded merchandise).',
              ],
              [
                'Customer Expectations',
                'Clear "Please help yourselves" concept in ads.',
                'Challenge: Receptionists scared to explain limits; non-metro guests unfamiliar with self-service.\nFix: Mandatory friendly check-in script ("Welcome to Smart Basics! Here\'s how our coffee bar and dining work..."), lobby videos, and clear booking-page checklists.',
              ],
              [
                'People & Service Excellence',
                'Ultra-lean 10-manager model; low-cost Careers@Ginger & referrals (48%+); e-learning; mystery audits.',
                'Challenge: Outsourced staff disconnect & remote town attrition.\nFix: Treat vendor staff like true teammates (shared recognition/awards), localize training for non-metro tech comfort, and expand skill certifications.',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: 'If Malaysia\'s **Tune Hotels** or Accor\'s **Formule 1** opens across the street from Ginger in **Hyderabad** or **Pune**, Ginger can win by playing to two strengths rivals can\'t copy overnight: **(1) Tata\'s trusted Indian hospitality warmth** combined with smart local partners like **Café Coffee Day** and **Arya Vaidya Pharmacy**, and **(2) fixing the check-in communication gap** so every guest walks in knowing *why* Smart Basics™ is a smarter, fairer deal!',
        },
        {
          type: 'example',
          label: 'Final Wrap-Up Example',
          text: 'Think of **Ginger** as the **smartphone of Indian budget hotels**: it removes bulky old buttons you don\'t need (concierge, valet, room boys), packs in smart essentials you actually use (Wi-Fi, vending machines, posture-pedic beds, 24/7 security), runs lean behind the scenes—and succeeds as long as the user reads the quick **"Welcome Guide"** at check-in so they know how to enjoy it!',
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'ch3-fc1',
      chapterId: 3,
      topic: 'Origin',
      front: 'Who owns Ginger Hotels, when was RCL incorporated, and what was its original launch name?',
      back: 'Roots Corporation Limited (RCL), 100% subsidiary of IHCL (Tata Group, owner of Taj Hotels). Incorporated 24 Dec 2003; first hotel opened in Bangalore in June 2004 as "indiOne", later rebranded to Ginger.',
    },
    {
      id: 'ch3-fc2',
      chapterId: 3,
      topic: 'Expansion Models',
      front: 'Compare Ginger\'s two real-estate expansion models.',
      back: '1. Own/Lease Land Model: RCL buys/leases land and builds/operates (full control in prime sites).\n2. Joint Development Model: Local owner provides land & "bare shell" structure and leases to RCL (saves upfront cash, faster expansion).',
    },
    {
      id: 'ch3-fc3',
      chapterId: 3,
      topic: 'Smart Basics™',
      front: 'Who co-developed Smart Basics™ and what are its 7 core values?',
      back: 'Co-developed with Dr. C. K. Prahalad and designed by IHCL. 7 values: simplicity, convenience, informality, style, warmth, modernity, and affordability.',
    },
    {
      id: 'ch3-fc4',
      chapterId: 3,
      topic: 'HR & Outsourcing',
      front: 'How lean is Ginger\'s payroll and how does it recruit cheaply?',
      back: 'Only ~10 managers per hotel (~175 permanent total). Housekeeping, F&B, and maintenance are outsourced. 48% of hires come via Careers@Ginger portal + employee referral rewards + year-round campus ties.',
    },
    {
      id: 'ch3-fc5',
      chapterId: 3,
      topic: 'Expectation Gap',
      front: 'Why did check-in staff stay silent about Ginger\'s self-service rules?',
      back: 'Either (a) the guest looked impatient, or (b) the clerk was afraid explaining "no room service" would make the guest walk out!',
    },
    {
      id: 'ch3-fc6',
      chapterId: 3,
      topic: 'Distribution',
      front: 'What were Ginger\'s 5 distribution channels?',
      back: '1. gingerhotels.com 2. Travel agencies 3. Toll-free call center 4. Online travel portals 5. BPCL (Bharat Petroleum) petrol pump Travel Desks.',
    },
  ],
  quiz: [
    {
      id: 'ch3-q1',
      chapterId: 3,
      question: 'According to Ginger\'s guest study, what share of economy hotel guests are individual business travellers?',
      options: ['20%', '23%', '37%', '48%'],
      correctIndex: 2,
      explanation: 'Ginger\'s guest mix is 37% individual business travellers, 23% contract corporate, 20% leisure, and 20% other.',
    },
    {
      id: 'ch3-q2',
      chapterId: 3,
      question: 'Which city saw +513.7% total hotel supply growth between 2007 and 2010?',
      options: ['Mumbai', 'Kolkata', 'Hyderabad', 'Bangalore'],
      correctIndex: 2,
      explanation: 'Hyderabad grew +513.7% and Bangalore grew +408.9% in total hotel supply from 2007–2010.',
    },
    {
      id: 'ch3-q3',
      chapterId: 3,
      question: 'In Ginger\'s Joint Development model, what does the local property owner provide?',
      options: [
        'Full housekeeping staff',
        'Land and "bare shell" basic building structure',
        'Centralized purchasing contracts',
        'Marketing and RevPAR software',
      ],
      correctIndex: 1,
      explanation: 'The local owner brings the land and "bare shell" and leases it to RCL to fit out and run.',
    },
    {
      id: 'ch3-q4',
      chapterId: 3,
      question: 'Which partner powers Ginger\'s SMART Wellness low-cost Ayurvedic offering?',
      options: ['Café Coffee Day', 'BPCL', 'Arya Vaidya Pharmacy', 'Taj Gateway'],
      correctIndex: 2,
      explanation: 'SMART Wellness is offered in partnership with Arya Vaidya Pharmacy.',
    },
    {
      id: 'ch3-q5',
      chapterId: 3,
      question: 'What percentage of Ginger\'s hires come directly from its Careers@Ginger online portal?',
      options: ['20%', '37%', '48%', '65%'],
      correctIndex: 2,
      explanation: '48% of hires come directly through Careers@Ginger, and the rest come via employee referral programmes.',
    },
  ],
};
