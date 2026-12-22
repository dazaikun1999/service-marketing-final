import type { ChapterData } from '../types/study';

export const chapter1: ChapterData = {
  id: 1,
  numberLabel: 'Chapter 01',
  title: 'Electronic Retailing and Distribution of Services',
  subtitle: 'How Cyber Intermediaries Win (or Lose!) Customers',
  sourceCitation:
    'Based on the research paper: "Electronic retailing and distribution of services: cyber intermediaries that serve customers and service providers" by Khanh V. La and Jay Kandampully (Managing Service Quality, 2002).',
  tabLabel: 'E-Retailing',
  iconName: 'Globe',
  summary:
    'Why services perish unlike sneakers, promises and pitfalls of e-distribution, online convenience, core vs. peripheral value, Wotif.com vs. Priceline.com vs. Hotwire.com, and 6 golden rules.',
  palette: {
    card: '#F7C6C7',
    soft: '#FDECEC',
    dark: '#3A2327',
    darkSoft: '#2A191C',
    accent: '#C45B5E',
  },
  keyTakeaways: [
    'Services are perishable: Empty hotel rooms and airline seats lose all value once the date passes, making fast electronic intermediaries vital for capacity management.',
    'Technology is a tool, not a strategy: Low prices and flashy software can be copied overnight. Long-term survival depends on trust, fairness, and service quality (responsiveness, empathy, assurance, and reliability).',
    'Traditional marketing still rules: Even online, firms must pick a clear target market segment, blend "high-touch" human care with "high-tech" speed, and earn loyalty over years—not just chase one-time clicks.',
    'Buyer-centric beats seller-centric: Wotif.com thrived on transparency and fairness; Priceline.com crashed because its hidden-detail reverse auction protected sellers while frustrating buyers across both service delivery and service recovery.',
    'Design around the customer: Smart firms treat their customer-base as their #1 asset, learn from non-buyers, and blueprint every step of the website to make the experience effortless.',
  ],
  sections: [
    {
      id: 'ch1-intro',
      chapterId: 1,
      code: 'Intro',
      title: 'Introduction: What Is This All About?',
      summary: 'Cyber intermediaries, Berry (1995), and why old-school service values beat flashy tech.',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Imagine you want to book a hotel room or a plane ticket. Years ago, you had to walk into a travel agency or call an airline\'s office. Today, you hop onto a website, compare prices in seconds, and click "book." The websites that sit between you (the customer) and the hotel or airline (the service provider) are called **electronic intermediaries** or **cyber intermediaries**.',
        },
        {
          type: 'paragraph',
          text: 'This study guide explores a big question from the early boom of **electronic commerce (e-commerce)**: *Why do some online service retailers thrive while famous, rich pioneers crash and burn?*',
        },
        {
          type: 'paragraph',
          text: 'The authors (La & Kandampully) argue a super important point: **the Internet changes *how* we deliver services, but it does NOT change *what* customers care about.** Even in high-tech cyberspace, old-school values like **service quality, fairness, trust, and customer care** are still the real keys to survival. As researcher Berry (1995) put it, **technology should be the servant, not the master**—meaning tech exists to help people and improve service, not replace human care!',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Think of the Internet like a super-fast sports car. Having the car (technology) gets you to your destination faster, and anyone can buy one. However, if the driver (the company) ignores traffic rules and treats passengers terribly (poor service), the car will still crash. Success comes from driving well, not just owning a fast car.',
        },
      ],
    },
    {
      id: 'ch1-kc1',
      chapterId: 1,
      code: 'Key Concept 1',
      title: 'Why Selling Services Is Harder Than Selling Stuff',
      summary: 'Simultaneous production & consumption, perishability, capacity management, direct vs. indirect retailing, and tech triangle.',
      tags: ['Definitions', 'Tables', 'Examples', 'Frameworks'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Before understanding online service websites, we have to understand why **services** (like hotel stays, flights, or haircuts) are totally different from **tangible goods** (like shoes, books, or laptops).',
        },
        {
          type: 'subheading',
          text: 'Core Definitions',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Simultaneous Production and Consumption:',
              text: 'Physical goods are made in a factory, inspected for quality, stored in a warehouse, and sold later. Services, however, are usually produced and consumed at the exact same time (Carmen & Langeard, 1980).',
            },
            {
              lead: 'Perishability:',
              text: 'Because you cannot make a service ahead of time and put it on a shelf for next month, unused service capacity disappears forever (Lovelock, 1980).',
            },
            {
              lead: 'Capacity Management:',
              text: 'The constant challenge service managers face is keeping their business operating at full capacity by matching customer demand with available supply. To avoid wasting capacity, firms use strategies like **yield management** (adjusting prices based on demand), **differential pricing**, **overbooking**, and **queuing**.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Because services are perishable, **timely distribution** (getting customers to buy *before* the service expires) is make-or-break. Service providers can distribute in two ways:',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Direct Retailing:',
              text: 'Selling straight to customers through their own sales offices or their own company website.',
            },
            {
              lead: 'Indirect Retailing (Outsourcing):',
              text: 'Paying third-party retailers—like traditional travel agents or modern **e-business distributors**—to find customers for them.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'In modern **technology-based distribution channels**, technology sits right in the middle of a triangle connecting three players: the **Service Provider**, the **E-Distributor** (who partners with the provider via *outsourcing*), and the **Customer** (who buys via *retailing* from either one).',
        },
        {
          type: 'table',
          table: {
            id: 'ch1-tbl-goods-vs-services',
            chapterId: 1,
            sectionId: 'ch1-kc1',
            title: 'Tangible Goods vs. Services',
            subtitle: 'Core structural differences driving electronic service distribution',
            examPriority: true,
            headers: ['Feature', 'Tangible Goods (e.g., Sneakers)', 'Services (e.g., Airline Seat / Hotel Room)'],
            rows: [
              [
                'Can you inspect it before buying?',
                'Yes, you can see, touch, and try it on.',
                'No, it is intangible (mostly just a promise).',
              ],
              [
                'When is it made vs. used?',
                'Made first, stored, and used later.',
                'Produced and consumed at the same time.',
              ],
              [
                'What happens if it goes unsold today?',
                'It stays on the shelf to be sold tomorrow.',
                'Perishability! That seat or room night is lost forever.',
              ],
              [
                'Main distribution goal',
                'Move physical boxes efficiently.',
                'Capacity management: Fill empty slots before time runs out!',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: 'If a shoe store doesn\'t sell a pair of sneakers on Tuesday, it can just sell them on Wednesday. No big deal! But if a **200-room hotel only fills 140 rooms** tonight, those **60 empty rooms** represent money that is **gone forever**—you cannot sell "Tuesday night\'s sleep" on Wednesday. That is why hotels desperately partner with e-distributors to fill empty rooms at the last minute!',
        },
      ],
    },
    {
      id: 'ch1-kc2',
      chapterId: 1,
      code: 'Key Concept 2',
      title: 'The Promises & Challenges of Electronic Distribution',
      summary: 'Meuter et al. (2000), 5 promises, 5 challenges, Jupiters & Forrester stats, Wymbs (2000) 3 evaluation criteria, and data blind spots.',
      tags: ['Definitions', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'The Internet market is a **"virtual realm where products and services exist as digital information and can be delivered through information-based channels"** (Meuter et al., 2000). Moving from physical brick-and-mortar stores to onscreen computer transactions brings massive rewards—and huge traps.',
        },
        {
          type: 'subheading',
          text: 'The Promises (Advantages)',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Lower Overheads:',
              text: 'Virtual stores don\'t need expensive physical buildings or large front-desk staffs.',
            },
            {
              lead: 'Self-Service Power:',
              text: 'Customers do the work themselves (searching, comparing, booking), which boosts productivity and cuts costs (Dabholkar, 1996).',
            },
            {
              lead: 'Shorter & Cheaper Transactions:',
              text: 'Websites reduce phone calls, paperwork, printing, and mailing costs (Richter, 1999).',
            },
            {
              lead: 'Standardisation:',
              text: 'Human employees have good days and bad days, making traditional service uneven (called **heterogeneity**). Websites deliver the same consistent process every time.',
            },
            {
              lead: 'Better Pricing & Inventory Management:',
              text: 'Firms save money and can pass those savings to customers as lower prices.',
            },
          ],
        },
        {
          type: 'subheading',
          text: 'The Challenges (Pitfalls)',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Technology Is Just an Enabler, Not an Edge:',
              text: 'Anyone can buy the same software and build a website, and tech becomes outdated fast (Barton, 1999). Competing *only* on low prices damages a firm\'s brand image, quality, and long-term profits (Porter, 1985; Vandermerwe, 2000).',
            },
            {
              lead: 'Terrible Customer Communication:',
              text: 'Many companies use tech to *sell* things, not to *serve* customers. Studies cited in the paper revealed shocking neglect:',
              subItems: [
                '**Jupiters Communications (1999):** Nearly half of the top 125 websites had mediocre service; many took 5+ days to reply to emails, didn\'t reply at all, or didn\'t even list an email address.',
                '**Forrester Research (2001):** 6 out of 9 major airline websites failed to answer customer emails within five working days.',
              ],
            },
            {
              lead: 'Tech Discomfort & Perceived Risk:',
              text: 'Because Internet shoppers cannot touch or see what they are buying, they feel higher **perceived risk**—fear that something will go wrong (Ruyter et al., 2001).',
            },
            {
              lead: 'Information Asymmetry:',
              text: 'In services, sellers know the true quality and cost, while buyers are mostly guessing. To judge a service, customers rely on three criteria (Wymbs, 2000), shaped by **cognitive drivers** (knowledge/beliefs) and **affective drivers** (feelings/moods):',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch1-tbl-eval-criteria',
            chapterId: 1,
            sectionId: 'ch1-kc2',
            title: '3 Evaluation Criteria (Wymbs, 2000)',
            subtitle: 'How buyers judge services under information asymmetry',
            examPriority: true,
            headers: ['Evaluation Criterion (Wymbs, 2000)', 'When Can Customers Judge It?', 'What It Includes', 'Real-World Example'],
            rows: [
              [
                '1. Search Characteristics',
                'Before purchase',
                'Tangible facts you can check online right away.',
                'Comparing the exact price ($120 vs. $150) and check-in dates of two hotels on a website.',
              ],
              [
                '2. Experience of Quality',
                'During & after purchase',
                'How well the service actually performs.',
                'How fast the website loads, whether the booking confirmation works, and how comfortable the hotel bed is.',
              ],
              [
                '3. Credence Quality',
                'Hard to judge even long after purchase',
                'Trust in the provider\'s professionalism and expertise.',
                'Knowing whether a travel site genuinely found you the safest, fairest deal or secretly hid better options from you.',
              ],
            ],
          },
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Blind Spots in Customer Data:',
              text: 'Websites can track *what* buyers click on (**behavioural patterns**), but they rarely understand *why* visitors feel a certain way (**attitudinal traits**). Worse, websites cannot tell the difference between a window-shopper ("just browsing") and a frustrated customer who left without buying—hiding how many lost sales are occurring.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine emailing an airline website because your flight booking glitched, and nobody answers for a week. Because the Internet is fast, customers expect fast answers. Even if the website saved the airline money, that terrible communication destroys trust and drives the customer straight to a competitor with one click.',
        },
      ],
    },
    {
      id: 'ch1-kc3',
      chapterId: 1,
      code: 'Key Concept 3',
      title: 'Electronic Marketing — Going "Back to the Basics"',
      summary: 'Segmentation, 2–3 year retention rule, high-touch + high-tech contact centres, Liveperson.com, eBay, and 4 Dimensions of Online Convenience.',
      tags: ['Definitions', 'Tables', 'Examples', 'Case Studies'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Does the Internet require throwing away old marketing textbooks? **No!** La and Kandampully explain that three classic marketing rules are just as crucial online as they are in a physical mall:',
        },
        {
          type: 'subheading',
          text: '1. Market Segmentation in the Cybermart',
        },
        {
          type: 'paragraph',
          text: 'Even though a website *can* technically serve millions of different people worldwide, trying to please everyone is a trap.',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'The Trap:',
              text: 'Many e-commerce sites chase raw website traffic and quick sales, loading their sites with tons of complicated features for every type of user. That makes sites slow, confusing, and frustrating.',
            },
            {
              lead: 'The Retention Rule:',
              text: 'Most e-commerce websites must keep a customer for **at least two to three years** just to earn back the money they spent acquiring that customer (Reichheld & Schefter, 2000)!',
            },
            {
              lead: 'Self-Service Compatibility:',
              text: 'Because online shoppers help create their own service experience, the website\'s tasks must match the target group\'s tech skills, knowledge, and self-image.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'If a budget travel site targets college students looking for quick, cheap weekend trips, its website should be clean, fast, and simple. If it tries to cram luxury cruise planners, corporate expense tools, and complex auction rules onto the same homepage to attract "everyone," pages load slowly, students get confused, and nobody comes back.',
        },
        {
          type: 'subheading',
          text: '2. Customer Communication ("High-Touch" Meets "High-Tech")',
        },
        {
          type: 'paragraph',
          text: 'To fight the cold, robotic feel of cyberspace, winning firms build **contact centres** instead of old-style call centres. They blend **"high-touch"** (warm phone calls or live human chat) with **"high-tech"** (fast emails and online self-service).',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Multi-Channel Expectations:',
              text: 'Customers want choices—and if a customer contacts you by email or chat, they expect a fast, proactive reply in that *same* medium (Burress, 2000).',
            },
            {
              lead: 'Customer-to-Customer Communities:',
              text: 'Smart websites let users talk to *each other*, not just the company, which lowers perceived risk and builds social trust.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Examples',
          text: '**Liveperson.com:** Companies like **Sony Service, Cable & Wireless USA**, and **Cornell University** hired professional live-chat firms like *liveperson.com* to give customers 24-hour real-time human support online ("high-touch" + "high-tech").\n\n**eBay:** Instead of hiding users behind anonymous codes, **eBay** created member profiles showing past transaction feedback. Potential buyers and sellers can check each other\'s reputations and even message previous trading partners—turning strangers into a trusting community!',
        },
        {
          type: 'subheading',
          text: '3. Customer Satisfaction, Trust, and Loyalty',
        },
        {
          type: 'paragraph',
          text: 'In traditional shopping, **store loyalty** comes from how nice the store is, while **brand loyalty** comes from how good the product is. On the Internet, **the website IS both the store and the brand!**',
        },
        {
          type: 'bullets',
          items: [
            'Customers practically **pay in advance for a promise** when buying services online, so **trust** is the foundation of loyalty.',
            'To win repeat business, an e-retailer must deliver **convenience** across four key dimensions (Seiders, Berry & Gresham, 2000), plus **database marketing** (using customer info to remember buying habits and **cross-sell** relevant offers at the right time):',
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch1-tbl-online-convenience',
            chapterId: 1,
            sectionId: 'ch1-kc3',
            title: 'The 4 Dimensions of Online Convenience (Seiders, Berry & Gresham, 2000)',
            subtitle: 'Building trust and repeat business in e-retailing',
            examPriority: true,
            headers: ['The 4 Dimensions of Online Convenience', 'What It Means', 'Example'],
            rows: [
              [
                '1. Access',
                'How easy it is to reach and enter the retailer.',
                'A memorable web address that loads quickly without annoying pop-ups or crashes.',
              ],
              [
                '2. Search',
                'How easy it is to find and compare options.',
                'Clean filters allowing you to compare 10 hotels by price, location, and breakfast in seconds.',
              ],
              [
                '3. Possession',
                'How easy it is to actually buy the service.',
                'A smooth, simple checkout without filling out 10 pages of repetitive forms.',
              ],
              [
                '4. Transaction',
                'Service quality during and after paying.',
                'Instant confirmation email, clear cancellation rules, and helpful support if plans change.',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: '**Amazon.com** spent a massive **40% of its revenue on brand-building** so customers would trust its name (Mellahi & Johnson, 2000). It also uses **database marketing**: when you search for a book, it remembers your tastes, makes buying effortless, and recommends related items at just the right moment—filling a "value gap" that makes customers stick around.',
        },
      ],
    },
    {
      id: 'ch1-kc4',
      chapterId: 1,
      code: 'Key Concept 4',
      title: 'Electronic Intermediaries & Why Value Beats Price',
      summary: 'B2B/B2C bridge, 3 Superpowers (Vandermerwe 1999, Metcalfe\'s Law), Amazon 1995→US$2.76B, and Core vs. Peripheral services.',
      tags: ['Definitions', 'Frameworks', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Some experts predicted the Internet would kill middlemen (brokers and agents) because airlines and hotels could sell directly to consumers. Instead, **electronic intermediary service providers** exploded! They act as a bridge with two sides: **B2B** (Business-to-Business) distribution with suppliers, and **B2C** (Business-to-Consumer) retailing with buyers.',
        },
        {
          type: 'subheading',
          text: 'Three Superpowers of Virtual Intermediaries (Vandermerwe, 1999)',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Locking-On Customers:',
              text: 'Using databases to track preferences and build relationships so customers naturally stay loyal instead of shopping around.',
            },
            {
              lead: 'Inverting Costs per Transaction:',
              text: 'Once a website is built, serving 10,000 extra customers costs almost nothing extra per transaction.',
            },
            {
              lead: 'Networking Externalities (Metcalfe\'s Law):',
              text: 'As more users join and connect on a platform, the site\'s value grows *exponentially*—specifically, **by the square of the number of network users (`Value ∝ N²`)**. More buyers attract more hotels; more hotels attract even more buyers!',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Look at **Amazon.com**—starting virtually in **1995**, it grew to **US$2.76 billion** in annual net sales by **2000**. Because it didn\'t have to store every supplier\'s physical inventory on its own shelves, it could offer huge variety, attracting millions of buyers, which in turn forced even more suppliers to partner with it!',
        },
        {
          type: 'subheading',
          text: 'Core vs. Peripheral Services (and Why Cheap Isn\'t Enough)',
        },
        {
          type: 'paragraph',
          text: 'Every service firm offers two layers (Berry & Parasuraman, 1991):',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Core Service:',
              text: 'The main reason the business exists (e.g., getting a hotel bed for the night, or getting a flight from A to B).',
            },
            {
              lead: 'Peripheral Services:',
              text: 'All the extra supporting services around it (e.g., clear website info, helpful customer support, smooth check-in, fixing mistakes).',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'When competitors offer the exact same core service, customers choose based on **peripheral services**! Service quality is judged on **responsiveness, empathy, assurance, and reliability**—across both **service delivery** (getting it right the first time) and **service recovery** (fixing it when things go wrong).',
        },
        {
          type: 'paragraph',
          text: 'While e-distributors often target **price-sensitive customers** (people willing to trade some convenience for a lower price), it is dangerous to assume they will put up with *terrible* service. If the hassle outweighs the savings, they won\'t come back (Porter, 2001).',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Suppose two travel websites both sell the exact same airline seat (the **core service**). **Site A** charges **$10 less**, but takes 4 days to answer emails, refuses to help if a flight cancels, and hides departure times. **Site B** gives clear details and friendly 24/7 support (great **peripheral services**). Most travellers will quickly abandon Site A because the stress ruins the cheap price!',
        },
      ],
    },
    {
      id: 'ch1-kc5',
      chapterId: 1,
      code: 'Key Concept 5',
      title: 'Case Study Showdown — Wotif.com vs. Priceline.com',
      summary: 'Wotif.com vs. Priceline.com vs. Hotwire.com, eCompany Now experiment, stock crash US$162→US$5, and Pioneer\'s Trap.',
      tags: ['Case Studies', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'To prove that traditional service values matter more than flashy tech, the authors compare two real-world competitors selling perishable travel inventory (hotels and flights).',
        },
        {
          type: 'subheading',
          text: 'Case 1: Wotif.com (The Humble, Buyer-Centric Winner)',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Who they are:',
              text: 'Started in **early 2000** in **Australia** (expanding to **NZ** and the **UK**) with limited funding and a simple business model.',
            },
            {
              lead: 'How it works:',
              text: 'Hotels register for free and list unsold ("distressed") rooms available within the **next 10 days**. Wotif acts like an online **"garage-sale" facility**, clearly showing the normal (**"rack"**) rate, discounted rate, inclusions (like breakfast), exact dates, and rooms left.',
            },
            {
              lead: 'Why customers liked it:',
              text: 'High **information transparency**. You see the exact hotel, features, and prices before paying, creating a strong sense of **fairness**. Even though bookings have strict conditions (limited dates, full payment upfront, no cancellations), customers know exactly what they are getting.',
            },
          ],
        },
        {
          type: 'subheading',
          text: 'Case 2: Priceline.com (The Rich Pioneer That Crashed)',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Who they are:',
              text: 'Launched in **March 1998** in the US with huge funding, a famous brand, and a patented **reverse-auction ("Name Your Own Price")** model invented by **Walker Digital**.',
            },
            {
              lead: 'How it works:',
              text: 'Instead of sellers listing prices, buyers name the *maximum price* they are willing to pay for a hotel area or flight route, and guarantee the offer with a credit card. Priceline forwards the bid to sellers, who choose whether to accept it.',
            },
            {
              lead: 'Why it was seller-centric (and unfair to buyers):',
              text: 'Three structural biases shifted power away from customers:',
              subItems: [
                'Buyers **cannot choose** the specific airline, exact hotel, route, or flight times—they bid blind!',
                'Once submitted, the bid is **irrevocable** (you\'re locked in if accepted), shifting all bargaining power to the sellers.',
                'Sellers get a **"brand shield"** (hiding that a fancy brand is selling cheap) and a **"price shield"** (keeping regular customers paying full price).',
              ],
            },
            {
              lead: 'The Fallout:',
              text: 'Hundreds of complaints to watchdogs like the **US Better Business Bureau (BBB)**; poor after-sale support; massive layoffs; shutting down its Australian site (**myprice.com.au**); and a catastrophic stock crash from **US$162 in April 1999** to just **US$5 in November 2000**!',
            },
          ],
        },
        {
          type: 'subheading',
          text: 'The eCompany Now Experiment & Hotwire.com',
        },
        {
          type: 'paragraph',
          text: 'In **March 2000**, *eCompany Now* magazine ran a real-world test, sending two employees from San Francisco to Mt. Rushmore—one using **Microsoft\'s Expedia** (transparent, like a traditional travel agent) and one using **Priceline**:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Expedia traveller:',
              text: 'Spent **US$891**, travelled smoothly for **1 day and 4 hours**.',
            },
            {
              lead: 'Priceline traveller:',
              text: 'Spent **US$754.84** (saving ~US$136), but endured **3 days and 4 hours** of exhausting, frustrating transit!',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Seeing how tedious Priceline was, **Hotwire.com** launched in **October 2000** (backed by **6 major US airlines**). Customers simply entered their trip details (no guessing prices!), got the best offers back, and had **30 minutes** to say yes or no—fast, easy, and far less frustrating.',
        },
        {
          type: 'table',
          table: {
            id: 'ch1-tbl-wotif-priceline-hotwire',
            chapterId: 1,
            sectionId: 'ch1-kc5',
            title: 'Wotif.com vs. Priceline.com vs. Hotwire.com',
            subtitle: 'Comparing three cyber intermediary models selling distressed travel inventory',
            examPriority: true,
            headers: ['Feature', 'Wotif.com', 'Priceline.com', 'Hotwire.com'],
            rows: [
              [
                'Market Position',
                'Late entrant, small scale, limited funding',
                'Industry pioneer, huge resources',
                'Later entrant backed by 6 major US airlines',
              ],
              [
                'Business Model',
                'Discounted "garage-sale" listings (≤10 days ahead)',
                'Patented reverse-auction ("name your own price")',
                'Instant discounted quotes (30 mins to accept)',
              ],
              [
                'Who It Favours',
                'Buyer-centric (high transparency & fairness)',
                'Seller-centric (brand shield & price shield)',
                'Balanced / Convenient (fast & easy process)',
              ],
              [
                'Do You Know the Brand & Details Before Paying?',
                'Yes—hotel name, inclusions, exact dates shown',
                'No—airline/hotel/times hidden until bid accepted',
                'Streamlined—clear trip offers shown for 30 mins',
              ],
              [
                'Outcome in the Paper',
                'Financially healthy, growing market share',
                'Stock fell $162 → $5; watchdog complaints; layoffs',
                'Rapidly gained traction as a faster alternative',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'The Pioneer\'s Trap: Why Being First Can Hurt You',
        },
        {
          type: 'paragraph',
          text: 'Priceline\'s fall reveals why **first-mover advantage** isn\'t guaranteed online:',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Easy Copying:',
              text: 'Tech ideas are weakly protected by copyright—even Amazon copied Priceline\'s auction concept.',
            },
            {
              lead: 'Brand Lock-In:',
              text: 'A pioneer sets the industry standard, which becomes a **liability** if a smarter rival "restarts" what customers expect. Because Priceline poured millions into its "Name your own price" trademark, it could not switch to Wotif or Hotwire\'s transparent model without confusing customers and ruining its own brand!',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine opening the world\'s first self-serve restaurant where customers have to blindfold themselves and guess a price for mystery food. At first, people try it because it\'s new. Then a rival opens next door showing clear menus and fair discounts. Because your whole brand name is **"Mystery Blindfold Café,"** you are stuck—and customers leave!',
        },
      ],
    },
    {
      id: 'ch1-kc6',
      chapterId: 1,
      code: 'Key Concept 6',
      title: 'The Managerial Playbook & Future Questions',
      summary: '6 Golden Rules (Lovelock, 2001) incl. Amazon 1-Click, 4 future research questions, and digital bridge wrap-up.',
      tags: ['Tables', 'Frameworks', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Dot-com failures didn\'t happen because the Internet failed—they happened due to weak strategy, poor control, and misunderstanding consumer behaviour (Lovelock, 2001). Here are the **six golden rules** La and Kandampully give to e-retail managers:',
        },
        {
          type: 'table',
          table: {
            id: 'ch1-tbl-golden-rules',
            chapterId: 1,
            sectionId: 'ch1-kc6',
            title: '6 Golden Rules for E-Managers (Lovelock, 2001)',
            subtitle: 'The managerial playbook for sustainable online service retailing',
            examPriority: true,
            headers: ['Golden Rule for E-Managers', 'Why It Matters', 'Practical Example'],
            rows: [
              [
                '1. Value Customers Over Suppliers',
                'A large, loyal customer-base gives you bargaining power with hotels/airlines.',
                'Wotif.com focused on happy travellers, which made hotels eager to list rooms with them.',
              ],
              [
                '2. Focus on Retention, Not Just Ads',
                'Brand ads only pay off if customers stay long-term; keeping a customer is far cheaper than finding a new one.',
                'Proactively rewarding loyal members so competitors cannot poach them with a tiny discount.',
              ],
              [
                '3. Mix "High-Touch" & "High-Tech"',
                'Stops customers from feeling like your dot-com is a cold, replaceable machine.',
                'Combining fast automated emails with personalised messages and real phone/chat support.',
              ],
              [
                '4. Use Ongoing Feedback to Fix Flaws',
                'Two-way communication spots broken parts of your website design before customers quit.',
                'Following up after a trip to ask what went wrong and quickly fixing failure-prone steps.',
              ],
              [
                '5. Profile Buyers and Non-Buyers',
                'Knowing individual needs lets you measure a customer\'s value—and learn why others left empty-handed!',
                'Wotif.com offered a lucky draw for email sign-ups; sites can also prompt departing visitors: "What is it that you are looking for and did not find in our Web site?"',
              ],
              [
                '6. Blueprint Service & Use Helpful Tech',
                'Mapping every customer touch point reveals where tech can make life genuinely easier.',
                'Amazon.com\'s 1-Click technology saves shipping and payment details once, creating comfort and familiarity that keeps buyers from switching.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Four Questions for Future Researchers',
        },
        {
          type: 'numbered',
          items: [
            'What influences how customers judge service quality in tech-enabled settings?',
            'How does pervasive technology change the behaviour of service firms and customers?',
            'What strategies best build long-term e-retailer relationships and loyalty?',
            'Since online services feel risky, what are the pros and cons of offering a **service guarantee**?',
          ],
        },
        {
          type: 'example',
          label: 'Final Wrap-Up Example',
          text: 'Think of an online service retailer like a **digital bridge**. **Technology** is the steel that builds the bridge—essential, yet useless if the road is full of potholes. **Service quality, transparency, and human care** are the smooth pavement and helpful signs that make travellers feel safe enough to cross that bridge again and again!',
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'ch1-fc1',
      chapterId: 1,
      topic: 'Introduction',
      front: 'What did Berry (1995) say about technology in service businesses?',
      back: '"Technology should be the servant, not the master"—tech exists to help people and improve service, not replace human care.',
    },
    {
      id: 'ch1-fc2',
      chapterId: 1,
      topic: 'Core Definitions',
      front: 'Define Perishability (Lovelock, 1980) and give an example.',
      back: 'Unused service capacity disappears forever because you cannot store a service for later. Example: In a 200-room hotel that fills 140 rooms tonight, those 60 empty rooms represent revenue lost forever.',
    },
    {
      id: 'ch1-fc3',
      chapterId: 1,
      topic: 'Wymbs (2000)',
      front: 'What are the 3 evaluation criteria buyers use under information asymmetry?',
      back: '1. Search Characteristics (before purchase, e.g. $120 vs $150 price)\n2. Experience of Quality (during/after purchase, e.g. bed comfort)\n3. Credence Quality (hard to judge even long after purchase, e.g. trustworthiness of recommendations).',
    },
    {
      id: 'ch1-fc4',
      chapterId: 1,
      topic: 'Retention Rule',
      front: 'According to Reichheld & Schefter (2000), how long must e-commerce sites keep a customer to break even?',
      back: 'At least two to three years just to earn back the customer acquisition cost.',
    },
    {
      id: 'ch1-fc5',
      chapterId: 1,
      topic: 'Online Convenience',
      front: 'Name the 4 dimensions of online convenience (Seiders, Berry & Gresham, 2000).',
      back: '1. Access (easy to reach)\n2. Search (easy to find & compare)\n3. Possession (easy checkout/buy)\n4. Transaction (smooth quality during & after paying).',
    },
    {
      id: 'ch1-fc6',
      chapterId: 1,
      topic: 'Vandermerwe (1999)',
      front: 'What are the 3 superpowers of virtual intermediaries?',
      back: '1. Locking-On Customers (databases & relationships)\n2. Inverting Costs per Transaction (near-zero marginal cost)\n3. Networking Externalities / Metcalfe\'s Law (Value ∝ N²).',
    },
    {
      id: 'ch1-fc7',
      chapterId: 1,
      topic: 'Case Study',
      front: 'Why did Wotif.com beat Priceline.com?',
      back: 'Wotif.com was buyer-centric with transparent "garage-sale" listings (≤10 days ahead, rack rate shown), whereas Priceline\'s blind, irrevocable reverse-auction protected sellers ("brand shield" & "price shield") and frustrated buyers (stock fell US$162 → US$5).',
    },
    {
      id: 'ch1-fc8',
      chapterId: 1,
      topic: 'Pioneer\'s Trap',
      front: 'What are the two reasons first-mover advantage can fail online?',
      back: '1. Easy Copying (weak copyright protection; even Amazon copied auctions)\n2. Brand Lock-In (pouring millions into "Name Your Own Price" prevented Priceline from pivoting to transparency).',
    },
  ],
  quiz: [
    {
      id: 'ch1-q1',
      chapterId: 1,
      question: 'According to Forrester Research (2001) cited in Chapter 1, how many of 9 major airline websites failed to answer customer emails within five working days?',
      options: ['3 out of 9', '5 out of 9', '6 out of 9', '8 out of 9'],
      correctIndex: 2,
      explanation: 'Forrester Research (2001) found that 6 out of 9 major airline websites failed to answer customer emails within five working days.',
    },
    {
      id: 'ch1-q2',
      chapterId: 1,
      question: 'In the March 2000 eCompany Now test from San Francisco to Mt. Rushmore, how did Priceline compare to Expedia?',
      options: [
        'Priceline was $136 cheaper and 1 day faster',
        'Priceline cost $754.84 with 3 days 4 hours of transit vs. Expedia\'s $891 with 1 day 4 hours',
        'Expedia was cheaper but took longer',
        'Both cost the exact same price',
      ],
      correctIndex: 1,
      explanation: 'Expedia cost US$891 (1 day 4 hours smooth travel), while Priceline cost US$754.84 (saving ~$136) but took 3 days and 4 hours of exhausting transit.',
    },
    {
      id: 'ch1-q3',
      chapterId: 1,
      question: 'What percentage of its revenue did Amazon.com spend on brand-building according to Mellahi & Johnson (2000)?',
      options: ['10%', '20%', '40%', '60%'],
      correctIndex: 2,
      explanation: 'Amazon.com spent a massive 40% of its revenue on brand-building so customers would trust its name online.',
    },
    {
      id: 'ch1-q4',
      chapterId: 1,
      question: 'Which evaluation criterion (Wymbs, 2000) describes whether a travel site genuinely found you the safest, fairest deal?',
      options: ['Search Characteristics', 'Experience of Quality', 'Credence Quality', 'Tangible Attribute'],
      correctIndex: 2,
      explanation: 'Credence quality is hard to judge even long after purchase and relies on trust in the provider\'s professionalism and expertise.',
    },
    {
      id: 'ch1-q5',
      chapterId: 1,
      question: 'What happened to Priceline.com\'s stock price between April 1999 and November 2000?',
      options: [
        'Rose from US$50 to US$162',
        'Dropped from US$162 to US$5',
        'Dropped from US$100 to US$40',
        'Remained steady around US$90',
      ],
      correctIndex: 1,
      explanation: 'Priceline.com experienced a catastrophic stock crash from US$162 in April 1999 to just US$5 in November 2000.',
    },
  ],
};
