import type { ChapterData } from '../types/study';

export const chapter4: ChapterData = {
  id: 4,
  numberLabel: 'Chapter 04',
  title: 'Balancing Demand Against Productive Capacity',
  subtitle: 'Mastering Peaks, Valleys & Waiting Lines',
  sourceCitation:
    'Study Guide based on Chapter 9: Balancing Demand Against Productive Capacity (Pearson Education, 2013).',
  tabLabel: 'Capacity & Demand',
  iconName: 'Scale',
  summary:
    '4 capacity zones (Fig. 9.3), 5 forms of productive capacity, Stretch & Shrink + 7 capacity adjustments, predictable cycles vs. random shocks, 5 demand strategies, 6 queue configurations, 10 waiting psychology rules, reservations, yield, and overbooking.',
  palette: {
    card: '#C6F1DA',
    soft: '#E6FAEF',
    dark: '#1D352B',
    darkSoft: '#14261E',
    accent: '#2B9362',
  },
  keyTakeaways: [
    'Know your 4 capacity zones: Stay as close to Optimum Capacity as possible—avoid losing sales (Excess Demand), degrading service (Demand > Optimum), or wasting resources and looking unpopular (Excess Capacity).',
    'Capacity isn\'t just rooms: Remember all 5 forms (customer facilities, goods facilities, equipment, labor, infrastructure), and flex supply via stretch & shrink or 7 capacity adjustments (downtime scheduling, cross-training, part-timers, self-service, sharing, flexible space, renting).',
    'Track why demand fluctuates: Separate predictable cycles (paydays, holidays, seasons) from random shocks (weather, disasters), and disaggregate demand by customer segment and profit.',
    'Smooth peaks & fill valleys: Use the 5 demand strategies (do nothing, reduce peak demand, increase off-peak demand, queue, reserve) and adjust price, product, place/time, and promotion.',
    'Engineer smarter waits: Use the right queue configuration (like fair "snake" lines or virtual waits), prioritize by urgency/duration/price/importance, and apply the 10 Psychology Propositions so waits feel shorter.',
    'Focus reservations on yield: Presell smartly using yield analysis (protecting space for higher-rate segments), use booking data to schedule staff, and always compensate overbooking victims!',
  ],
  sections: [
    {
      id: 'ch4-intro',
      chapterId: 4,
      code: 'Intro',
      title: 'Introduction: Why Is Balancing Demand and Capacity So Important?',
      summary: '200-seat theater (25 Tue vs 350 Fri) and burger shop (12:30 PM vs 3:30 PM).',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Imagine you run a movie theater with **200 seats**. On a quiet Tuesday afternoon, only **25 people** show up—leaving **175 empty seats** that earn zero money. On Friday night, **350 people** show up wanting tickets—and you have to turn **150 angry fans** away!',
        },
        {
          type: 'paragraph',
          text: 'Unlike factories that make sneakers or smartphones and store extra inventory in a warehouse for busy holidays, **service businesses cannot store unused capacity**. If an airplane takes off with 20 empty seats, or a dentist sits idle for an hour, that potential revenue is lost forever. At the same time, squeezing too many customers into a service ruins quality and stresses out staff.',
        },
        {
          type: 'paragraph',
          text: 'This chapter teaches you the smart operations and marketing playbook for **matching customer demand with productive capacity**—whether that means flexing your staff and space, reshaping when people show up, designing smarter waiting lines, or using reservations and pricing to maximize profits!',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Think of a popular burger restaurant. At **12:30 PM** (lunch rush), lines stretch out the door and burgers get rushed. At **3:30 PM**, the cooks stand around staring at empty tables. Balancing demand and capacity means figuring out how to serve the 12:30 PM crowd smoothly *and* tempt hungry customers to come in at 3:30 PM!',
        },
      ],
    },
    {
      id: 'ch4-kc1',
      chapterId: 4,
      code: 'Key Concept 1 (9.1 & 9.2)',
      title: 'The Capacity Rollercoaster & What "Capacity" Means',
      summary: '4 capacity zones (Fig. 9.3), Optimum vs. Maximum definitions, and 5 forms of productive capacity.',
      tags: ['Definitions', 'Tables', 'Frameworks', 'Examples'],
      blocks: [
        {
          type: 'subheading',
          text: 'The Four Conditions of Fixed-Capacity Services (Fig. 9.3)',
        },
        {
          type: 'paragraph',
          text: 'When a service has a **fixed capacity** (like a set number of tables, seats, or hospital beds), customer demand waves up and down across time cycles—creating **four distinct situations**:',
        },
        {
          type: 'table',
          table: {
            id: 'ch4-tbl-capacity-zones',
            chapterId: 4,
            sectionId: 'ch4-kc1',
            title: '4 Capacity Zones (Fig. 9.3)',
            subtitle: 'Conditions of fixed-capacity services as demand fluctuates',
            examPriority: true,
            headers: ['Capacity Zone (Fig. 9.3)', 'What Is Happening?', 'Impact on Business & Quality', 'Real-World Example'],
            rows: [
              [
                '1. Excess Demand',
                'Demand shoots above Maximum Available Capacity (the absolute upper limit).',
                'Business is lost! Customers are turned away or walk off.',
                'A theme park hits its safety limit of 20,000 guests at noon and locks the gates, turning away 2,000 families.',
              ],
              [
                '2. Demand Exceeds Optimum Capacity',
                'Demand is between Optimum Capacity and Maximum Available Capacity.',
                'Service quality declines! Staff rush, rooms get noisy, and lines grow.',
                'A café has 40 seats (max), so everyone gets in, but the single barista is overwhelmed and takes 20 minutes to make a coffee.',
              ],
              [
                '3. Optimum Capacity',
                'Demand sits right at the sweet spot where Demand and Supply are Well Balanced.',
                'Peak performance! Profitable, smooth, and high quality.',
                'A hair salon\'s chairs are all comfortably booked with zero chaos and happy stylists.',
              ],
              [
                '4. Excess Capacity',
                'Too much capacity compared to demand (demand drops below optimum).',
                'Wasted resources! And low utilization may send bad signals to customers.',
                'An empty restaurant at dinner time makes passersby think, "Whoa, nobody eats here—the food must be bad!"',
              ],
            ],
            footnote: 'Note: Optimum capacity is defined as the exact point beyond which service quality starts declining as more customers are served, whereas Maximum Available Capacity is the firm\'s hard upper limit.',
          },
        },
        {
          type: 'subheading',
          text: 'What Is "Productive Capacity" in Services? (Section 9.2)',
        },
        {
          type: 'paragraph',
          text: 'When people hear "capacity," they usually picture chairs in a room. Actually, **productive capacity takes five different forms** in service businesses—and financial success depends on how well you use them:',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Physical facilities designed to contain customers:',
              text: 'Hotel rooms, airplane seats, classrooms, hospital beds.',
            },
            {
              lead: 'Physical facilities designed for storing or processing goods:',
              text: 'Warehouse bays, parking garages, dry-cleaning racks.',
            },
            {
              lead: 'Physical equipment used to process people, possessions, or information:',
              text: 'MRI scanners, ATM machines, car-wash tunnels, bank servers.',
            },
            {
              lead: 'Labor (People):',
              text: 'Doctors, chefs, hairstylists, call-center agents, repair technicians.',
            },
            {
              lead: 'Infrastructure:',
              text: 'Electrical grids, broadband internet bandwidth, airport runways, highway lanes.',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'A hospital\'s capacity isn\'t just **"100 beds"** (facility for customers). If it has 100 empty beds but only **1 MRI machine** (**equipment**) or only **2 surgeons on duty** (**labor**), or the neighborhood power grid fails (**infrastructure**), the hospital still hits a bottleneck!',
        },
      ],
    },
    {
      id: 'ch4-kc2',
      chapterId: 4,
      code: 'Key Concept 2 (9.3)',
      title: 'Managing Capacity (Adjusting Supply to Fit Demand)',
      summary: 'Method A "Stretch & Shrink" (3 ways) and Method B: 7 Ways to Adjust Capacity + university bookstore example.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Once you know what your capacity is, you have two ways to manage the supply side: **Stretch and Shrink** fixed capacity, or **Adjust Capacity** dynamically.',
        },
        {
          type: 'subheading',
          text: 'Method A: "Stretch and Shrink" (Fixed Capacity)',
        },
        {
          type: 'paragraph',
          text: 'Here, the physical size of the building or vehicle doesn\'t change, yet more people are served at the same level of capacity:',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Offer inferior extra capacity at peaks:',
              text: 'Letting extra people use a less comfortable version when crowded (e.g., *standees on buses or trains* during rush hour).',
            },
            {
              lead: 'Use facilities for longer or shorter periods:',
              text: 'Opening earlier or staying open late during busy seasons.',
            },
            {
              lead: 'Minimize slack time:',
              text: 'Speeding up turnaround so each customer spends less idle time in the process.',
            },
          ],
        },
        {
          type: 'subheading',
          text: 'Method B: 7 Ways to Adjust Capacity to Match Demand',
        },
        {
          type: 'table',
          table: {
            id: 'ch4-tbl-7-capacity-ways',
            chapterId: 4,
            sectionId: 'ch4-kc2',
            title: 'Method B — 7 Ways to Adjust Capacity to Match Demand',
            subtitle: 'Dynamic supply-side levers to flex capacity up during peaks and down in valleys',
            examPriority: true,
            headers: ['Capacity Strategy', 'How It Works', 'Real-World Example'],
            rows: [
              [
                '1. Schedule downtime during low demand',
                'Do maintenance, repairs, and staff vacations when customers aren\'t around.',
                'A ski resort repairs chairlifts in July; an office cleaning crew vacuums at midnight.',
              ],
              [
                '2. Cross-train employees',
                'Teach workers multiple jobs so they jump wherever a crowd forms.',
                'A bank teller switches over to help handle mortgage paperwork on quiet mornings—or jumps back to the counter on payday!',
              ],
              [
                '3. Use part-time employees',
                'Hire extra staff only for peak hours, weekends, or holiday rushes.',
                'Retailers hiring seasonal holiday cashiers every December; cafés hiring extra lunch-hour staff.',
              ],
              [
                '4. Invite customers to perform self-service',
                'Let customers do part of the work themselves to expand capacity instantly.',
                'Self-checkout kiosks at grocery stores or mobile check-in apps at airports.',
              ],
              [
                '5. Ask customers to share',
                'Group single users together to fill unused space.',
                'Ride-sharing/carpooling apps matching passengers heading the same way, or shared shuttle vans.',
              ],
              [
                '6. Create flexible capacity',
                'Design rooms or equipment that easily morph for different uses.',
                'A hotel ballroom with movable walls that splits into 4 small meeting rooms on weekdays and 1 giant wedding hall on weekends; or convertible airline cabins.',
              ],
              [
                '7. Rent or share extra facilities & equipment',
                'Borrow extra capacity temporarily instead of buying it year-round.',
                'A catering company renting extra delivery vans and ovens only for huge New Year\'s Eve events.',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Look at a busy **university bookstore** during the first week of classes. Instead of building a bigger store, it hires student **part-timers**, **cross-trains** warehouse staff to run cash registers, sets up **self-service** pickup lockers, and **extends store hours** until 9 PM (**stretch capacity**). Two weeks later, when the rush ends, it shrinks right back to normal!',
        },
      ],
    },
    {
      id: 'ch4-kc3',
      chapterId: 4,
      code: 'Key Concept 3 (9.4)',
      title: 'Understanding Patterns of Demand',
      summary: '3 demand analysis steps, Predictable Cycles vs. Random Shocks (Table 9.1), and 6 PM vs. 2 PM gym example.',
      tags: ['Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'You can\'t manage demand if you don\'t know *why* crowds appear! While customer arrivals sometimes look random, careful tracking reveals **predictable demand cycles** across different **market segments**.',
        },
        {
          type: 'subheading',
          text: 'How Smart Firms Analyze Demand',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Keep detailed transaction records:',
              text: 'Use sophisticated tracking software to spot customer consumption habits over time.',
            },
            {
              lead: 'Record outside factors:',
              text: 'Log **weather conditions** and special local events that push demand up or down.',
            },
            {
              lead: 'Disaggregate demand by market segment:',
              text: 'Break total numbers down by **who** is using the service, **why** they are using it, and **how profitable** each completed transaction is!',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch4-tbl-demand-patterns',
            chapterId: 4,
            sectionId: 'ch4-kc3',
            title: 'Predictable Cycles vs. Random Shocks (Table 9.1)',
            subtitle: 'Separating recurring calendar patterns from unpredictable disruptions',
            examPriority: true,
            headers: ['Demand Pattern Type', 'Time Frames / Drivers (Table 9.1)', 'Real-World Example'],
            rows: [
              [
                'Predictable Cycles (Day, Week, Month, Year, Other)',
                '• Employment schedules (9-to-5 rush)\n• Billing or tax payments/refunds\n• Pay days\n• School hours / holidays\n• Seasonal climate changes\n• Public / religious holidays\n• Natural cycles',
                '• Accountants swamped every April before tax deadlines.\n• Supermarkets packed on Friday evening after pay day.\n• Beach resorts booming in summer and school breaks.\n• Restaurants crowded during Eid or Christmas holidays.',
              ],
              [
                'Randomly Changing Demand (Unpredictable Shocks)',
                '• Weather (sudden storms/heatwaves)\n• Health problems\n• Accidents, fires, crime\n• Natural disasters',
                '• Emergency rooms flooded after a sudden icy road pileup.\n• Delivery apps getting 3x normal orders during an unexpected monsoon downpour.\n• Insurance claim centers swamped after a hurricane.',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Suppose a city **fitness gym** notices it is completely jammed at **6:00 PM** and half-empty at **2:00 PM**. When it **disaggregates demand by segment**, it discovers that **9-to-5 office workers** drive the 6:00 PM peak, while **university students and retirees** have flexible afternoons—and corporate membership contracts bring higher net profit per visit! Now the gym knows *who* to target to fill that 2:00 PM valley.',
        },
      ],
    },
    {
      id: 'ch4-kc4',
      chapterId: 4,
      code: 'Key Concept 4 (9.5)',
      title: 'Managing Demand Using Marketing Strategies',
      summary: '5 Alternative Demand Management Strategies (Table 9.2), 4 Marketing Mix levers, and downtown parking garage $5 Movie-Goer Pass.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Instead of changing your building or staff, **demand management** uses marketing tools to **smooth out the peaks and fill in the valleys!**',
        },
        {
          type: 'table',
          table: {
            id: 'ch4-tbl-5-demand-strategies',
            chapterId: 4,
            sectionId: 'ch4-kc4',
            title: '5 Alternative Demand Management Strategies (Table 9.2)',
            subtitle: 'Core strategic choices for shaping peak and valley demand',
            examPriority: true,
            headers: ['Strategy Option', 'What the Firm Does', 'Real-World Example'],
            rows: [
              [
                '1. Take no action',
                'Do nothing—let customers sort it out themselves (they wait or leave).',
                'A famous local street-food stall that refuses reservations, never changes prices, and lets a huge line form every evening.',
              ],
              [
                '2. Reduce demand (during peaks)',
                '• Charge higher prices\n• Use communication encouraging customers to use other time slots',
                'Utility companies charging higher electricity rates during peak afternoon hours; gyms posting charts showing "Least Crowded Hours: 1–4 PM."',
              ],
              [
                '3. Increase demand (during valleys)',
                '• Charge lower prices\n• Run promotional incentives\n• Vary product features to boost appeal\n• Offer more convenient times & places',
                'Movie theaters offering half-price "Matinee Tuesdays"; restaurants offering a special "Early-Bird Sunset Menu" between 4 and 6 PM.',
              ],
              [
                '4. Inventory demand by formalized queuing',
                'Keep excess customers waiting in an organized line until capacity opens up.',
                'A bustling brunch spot putting your name on an organized digital waitlist.',
              ],
              [
                '5. Inventory demand by reservation system',
                'Pre-sell or book future time slots in advance so crowds arrive smoothly.',
                'Booking a dentist appointment for Tuesday at 10:30 AM or reserving a flight seat online.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Reshaping Demand Using the Marketing Mix',
        },
        {
          type: 'paragraph',
          text: 'Firms can specifically tweak four marketing levers to shift when and where customers buy:',
        },
        {
          type: 'numbered',
          items: [
            {
              lead: 'Price and Nonmonetary Costs:',
              text: 'Raise prices during peaks, offer discounts during slow hours, or remind customers of non-money costs (like *"Skip the 45-minute weekend traffic and wait!"*).',
            },
            {
              lead: 'Change Product Elements:',
              text: 'Offer different versions of the service in off-peak seasons (e.g., a ski resort turning slopes into mountain-biking trails in summer!).',
            },
            {
              lead: 'Modify Place and Time of Delivery:',
              text: 'Adjust availability across channels and schedules:',
              subItems: [
                '*No change* (keep normal hours/places)',
                '*Vary times when service is available* (e.g., late-night shopping hours on Thursdays)',
                '*Offer service at a new location* (e.g., mobile tax-prep kiosks in malls or food trucks near office parks).',
              ],
            },
            {
              lead: 'Promotion and Education:',
              text: 'Run ads and signs teaching customers when the best deals and shortest waits happen (e.g., *"Shop before 11 AM for fresher produce and zero checkout lines!"*).',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Look at a **downtown parking garage**. On weekdays (9 AM–5 PM), business commuters fill it completely (**peak**). At night and on Sundays, it sits empty (**valley**). Using **price + product + promotion**, the garage raises weekday morning prices (**reduce demand**), partners with nearby theaters to offer a **"Flat $5 Evening Movie-Goer Pass"** (**increase demand + vary product**), and puts bright signs outside advertising safe, cheap night parking (**promotion**)!',
        },
      ],
    },
    {
      id: 'ch4-kc5',
      chapterId: 4,
      code: 'Key Concept 5 (9.6)',
      title: 'Inventorying Demand Through Waiting Lines & Queuing Systems',
      summary: '30 mins/day = 20 full months over 80-year lifetime, 5 ways to reduce wait, 6 queue configurations (Fig. 9.16), virtual waits, and 4 priority rules.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'When demand exceeds supply and you can\'t push people to another day, you **inventory demand**—meaning you hold onto customers in a **waiting line (queue)** (usually **first-come, first-served**) or via **reservations**.',
        },
        {
          type: 'callout',
          label: 'Slide Statistic',
          text: 'Almost nobody likes to wait, yet an average person may spend up to **30 minutes a day** waiting in line—that equals **20 full months** over an **80-year lifetime**!',
        },
        {
          type: 'subheading',
          text: 'Five Ways to Reduce Waiting Time',
        },
        {
          type: 'numbered',
          items: [
            '**Rethink the design of the queuing system** (change how the line flows).',
            '**Install a reservation system** (spread arrivals out).',
            '**Tailor the queuing system to different market segments** (separate fast errands from slow ones).',
            '**Manage customer behavior and perceptions of the wait** (make waiting feel shorter).',
            '**Redesign processes to shorten each transaction** (e.g., pre-filling forms online before arriving).',
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch4-tbl-queue-configs',
            chapterId: 4,
            sectionId: 'ch4-kc5',
            title: '6 Alternative Queuing Configurations (Fig. 9.16)',
            subtitle: 'Choosing the right physical or ticketed line geometry',
            examPriority: true,
            headers: ['Queue Configuration (Fig. 9.16)', 'How It Looks & Works', 'Real-World Example'],
            rows: [
              [
                '1. Single Line / Single Server / Single Stage',
                'One line leading to one worker who finishes the whole job.',
                'A single food truck or neighborhood ATM with one queue.',
              ],
              [
                '2. Single Line / Single Servers at Sequential Stages',
                'One line moving step-by-step through multiple stations in order.',
                'A university registration hall: Station 1 (ID check) → Station 2 (Course sign-up) → Station 3 (Fee payment).',
              ],
              [
                '3. Parallel Lines to Multiple Servers',
                'Separate lines in front of each server (risk: you pick a line and get stuck behind a slow customer!).',
                'Traditional supermarket checkout lanes where you try to guess which cashier will move fastest.',
              ],
              [
                '4. Designated Lines to Designated Servers',
                'Different customer types are routed to dedicated lines and specific servers.',
                'Airport check-in: one lane for Economy, one lane for Business Class, one lane for Bag Drop Only.',
              ],
              [
                '5. Single Line to Multiple Servers ("Snake")',
                'One winding "snake" line feeding whichever server becomes free next (super fair—no getting stuck in a slow lane!).',
                'Airport security or big bank branches with velvet ropes guiding one line to 5 open tellers.',
              ],
              [
                '6. "Take a Number" (Single or Multiple Servers)',
                'Customers grab a ticket (#20, #21, #22...) and sit comfortably until their number flashes on a screen.',
                'A busy pharmacy, deli counter, or government passport office.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Virtual Waits & 4 Rules for Allocating Queues',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Virtual Waits:',
              text: 'Waiting physically wastes customers\' time! **Virtual queues** let customers register their spot on a computer or kiosk, get an estimated wait time, go grab coffee or shop elsewhere, and come back right when it\'s their turn!',
            },
            {
              lead: 'How Should Queues Be Allocated (Prioritized)?',
              text: 'Not every line has to be purely first-come, first-served! Firms allocate priority queues based on four factors:',
              subItems: [
                '1. **Urgency of the job** (e.g., hospital Emergency Room triage treats heart attacks before sprained ankles).',
                '2. **Duration of service transaction** (e.g., "Express Lane: 10 Items or Less" at the grocery store).',
                '3. **Payment of a premium price** (e.g., theme-park "FastPass" or airline Business Class priority boarding).',
                '4. **Importance of the customer** (e.g., VIP loyalty members getting a dedicated concierge or phone line).',
              ],
            },
          ],
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Imagine an **amusement park** where families used to stand in hot, miserable **90-minute parallel lines** for roller coasters. By switching to a **Virtual Wait** system (scanning a wristband at a kiosk to get a return time of **2:15 PM**), families go enjoy lunch and gift shops instead of baking in line—and offering a paid **VIP Express Lane** (**payment of premium price**) lets time-pressed visitors skip ahead while earning the park extra profit!',
        },
      ],
    },
    {
      id: 'ch4-kc6',
      chapterId: 4,
      code: 'Key Concept 6 (9.7)',
      title: 'Customer Perceptions of Waiting Time (10 Psychology Rules)',
      summary: 'Maister; Davis & Heineke; Jones & Peppiatt 10 Waiting Psychology Rules + Disney vs. DMV example.',
      tags: ['Frameworks', 'Tables', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Sometimes you simply *cannot* make a physical line move any faster. When that happens, smart managers change **how the wait feels!** Researchers (Maister; Davis & Heineke; Jones & Peppiatt) identified **10 famous propositions** to make waiting more bearable:',
        },
        {
          type: 'table',
          table: {
            id: 'ch4-tbl-waiting-psychology',
            chapterId: 4,
            sectionId: 'ch4-kc6',
            title: '10 Waiting Psychology Rules',
            subtitle: 'Maister; Davis & Heineke; Jones & Peppiatt propositions for making waits feel shorter',
            examPriority: true,
            headers: ['Waiting Psychology Rule', 'Why It Happens & How to Fix It', 'Real-World Example'],
            rows: [
              [
                '1. Unoccupied time feels longer than occupied time',
                'Sitting idle staring at a wall drags on forever; give customers something to do!',
                'Restaurants handing out menus while you wait for a table; elevators putting mirrors or TV screens inside.',
              ],
              [
                '2. Solo waits feel longer than group waits',
                'Waiting alone is boring; chatting with others makes minutes fly.',
                'Designing cozy group seating clusters in waiting lounges instead of rigid solo rows.',
              ],
              [
                '3. Physically uncomfortable waits feel longer than comfortable ones',
                'Heat, cold, rain, or standing hurts! Make waiting comfy.',
                'Theme parks adding shaded mist fans and cushioned benches along outdoor lines.',
              ],
              [
                '4. Pre- and post-process waits feel longer than in-process waits',
                'Waiting before service starts (or after to pay) feels endless compared to waiting while being helped.',
                'A waiter greeting you and bringing water/bread immediately so the "service has begun," and dropping the check promptly.',
              ],
              [
                '5. Unexplained waits are longer than explained waits',
                'Not knowing why things stopped makes people furious. Tell the truth!',
                'A pilot announcing, "Folks, we\'re holding 15 minutes for air-traffic clearance," instead of leaving passengers in silence.',
              ],
              [
                '6. Unfamiliar waits seem longer than familiar ones',
                'First-time visitors feel lost and anxious about how long things take.',
                'Clinics posting clear step-by-step signs showing newcomers what happens at each stage.',
              ],
              [
                '7. Uncertain waits are longer than known, finite waits',
                '"Wait a few minutes" feels worse than "Your wait is exactly 12 minutes."',
                'Call centers saying, "Your estimated wait time is 6 minutes," or subway screens showing "Next train: 3 mins."',
              ],
              [
                '8. Unfair waits are longer than fair waits',
                'Watching someone cut the line sparks instant rage!',
                'Using a single "snake" line so everyone is served strictly in order of arrival.',
              ],
              [
                '9. Anxiety makes waits seem longer',
                'Worrying ("Did they forget me? Is my test bad?") stretches time.',
                'Doctors\' offices checking in on nervous patients every 10 minutes with a reassuring update.',
              ],
              [
                '10. People will wait longer for more valuable services',
                'Nobody waits 45 minutes for a cheap soda—but they will camp out for a star surgeon or hot concert.',
                'Customers gladly lining up an hour early for a world-famous chef\'s tasting menu.',
              ],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example',
          text: 'Why do great theme parks like **Disney** rarely seem as frustrating as standing at the **DMV**—even when Disney lines are *longer*? Because Disney uses almost all 10 rules: winding shaded queues (**comfortable**), interactive props and videos along the path (**occupied time**), accurate "35-minute wait from here" signs (**known, finite wait**), and a thrilling ride at the end (**valuable service**)!',
        },
      ],
    },
    {
      id: 'ch4-kc7',
      chapterId: 4,
      code: 'Key Concept 7 (9.8)',
      title: 'Inventorying Demand Through Reservation Systems & Yield',
      summary: '4 reservation benefits, Yield Analysis & Opportunity Cost, Overbooking Golden Rule, London flight example, and dental clinic wrap-up.',
      tags: ['Definitions', 'Examples'],
      blocks: [
        {
          type: 'paragraph',
          text: 'Taking **reservations** is one of the smartest tools in service management because it helps *both* the customer and the business.',
        },
        {
          type: 'subheading',
          text: 'Four Big Benefits of Reservation Systems',
        },
        {
          type: 'numbered',
          items: [
            '**Avoids customer dissatisfaction from excessive waits:** Guests show up at their booked time and get served right away.',
            '**Controls and smoothes demand:** When Tuesday 10 AM fills up, the system nudges customers to book Tuesday 2 PM.',
            '**Enables revenue management & preselling:** Allows selling capacity ahead of time at different prices to different customer segments.',
            '**Captures valuable planning data:** Reservation records help managers **prepare accurate financial projections** and **plan daily operations and staffing levels** (knowing exactly how many nurses, waiters, or pilots are needed next Thursday!).',
          ],
        },
        {
          type: 'subheading',
          text: 'Focusing Reservation Strategies on "Yield" (Revenue Management)',
        },
        {
          type: 'paragraph',
          text: 'Smart firms don\'t just fill seats—they maximize **yield** (revenue per unit of capacity).',
        },
        {
          type: 'bullets',
          items: [
            {
              lead: 'Yield Analysis & Opportunity Cost:',
              text: 'Managers must recognize the **opportunity cost** of selling a cheap seat or room *today* to a discount shopper when a high-paying business customer might want that exact same seat *tomorrow*!',
            },
            {
              lead: 'Information Needed for Smart Yield Decisions:',
              text: 'Three inputs anchor accurate yield management:',
              subItems: [
                'Detailed historical records of past usage.',
                'Current market intelligence and sharp marketing sense.',
                'A realistic estimate of the chances of getting higher-paying business later.',
              ],
            },
          ],
        },
        {
          type: 'subheading',
          text: 'Handling Overbooking Carefully',
        },
        {
          type: 'paragraph',
          text: 'Because some reserved customers cancel late or simply don\'t show up ("no-shows"), airlines and hotels often **overbook** (sell slightly more tickets/rooms than they actually have) to avoid flying or sleeping empty and increase yield.',
        },
        {
          type: 'callout',
          label: 'The Golden Rule of Overbooking',
          text: 'Whenever too many booked guests *do* show up, **victims of overbooking MUST be compensated** (e.g., cash vouchers, free upgrades, meals, or hotel stays) to preserve the long-term customer relationship!',
        },
        {
          type: 'example',
          label: 'Example',
          text: 'An airline has **10 seats** left on Monday morning\'s flight to **London**, 7 days before takeoff. A budget vacationer wants to buy all 10 seats for **$200 each** right now. Through **yield analysis**, the airline knows from past data that last-minute corporate travellers reliably pay **$900 each** two days before departure! So the airline holds back 5 seats for those $900 flyers—and if it **overbooks by 2 seats** assuming 2 people will miss the flight, anyone bumped at the gate receives a generous **$600 travel voucher**, meal pass, and next-flight upgrade so they don\'t swear off the airline forever.',
        },
        {
          type: 'example',
          label: 'Final Wrap-Up Example',
          text: 'Imagine running a busy city **dental clinic**. By checking past records, you see Monday mornings are chaotic (**cyclical demand**) while Wednesday afternoons are dead (**excess capacity**). You schedule equipment **maintenance** on Wednesday mornings (**downtime**), **cross-train** assistants, offer a *"15% Off Wednesday Afternoon Checkup"* (**increase off-peak demand**), keep a **reservation buffer** for high-paying urgent root canals (**yield management**), install comfortable seats, Wi-Fi, and clear wait-time screens (**waiting psychology**), and text patients when the doctor is ready (**virtual wait**). Suddenly, your staff isn\'t stressed, patients aren\'t grumpy, and every chair makes money!',
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'ch4-fc1',
      chapterId: 4,
      topic: 'Capacity Zones',
      front: 'Distinguish Optimum Capacity from Maximum Available Capacity (Fig. 9.3).',
      back: 'Optimum Capacity is the point beyond which service quality starts declining as more customers are served. Maximum Available Capacity is the firm\'s hard upper limit (safety/physical limit).',
    },
    {
      id: 'ch4-fc2',
      chapterId: 4,
      topic: '5 Forms of Capacity',
      front: 'List the 5 forms of productive capacity in services.',
      back: '1. Facilities containing customers\n2. Facilities storing/processing goods\n3. Equipment (MRI, ATM)\n4. Labor (doctors, chefs)\n5. Infrastructure (power grids, broadband, runways).',
    },
    {
      id: 'ch4-fc3',
      chapterId: 4,
      topic: 'Stretch & Shrink',
      front: 'What are the 3 ways to "Stretch & Shrink" fixed capacity?',
      back: '1. Offer inferior extra capacity at peaks (e.g., bus standees)\n2. Use facilities for longer or shorter periods\n3. Minimize slack time (speed up turnaround).',
    },
    {
      id: 'ch4-fc4',
      chapterId: 4,
      topic: 'Queue Allocation',
      front: 'Name the 4 rules firms use to prioritize queues beyond FCFS.',
      back: '1. Urgency of the job (ER triage)\n2. Duration of transaction (10 items or less)\n3. Payment of a premium price (FastPass)\n4. Importance of the customer (VIP tiers).',
    },
    {
      id: 'ch4-fc5',
      chapterId: 4,
      topic: 'Wait Stats',
      front: 'How much time does an average person spend waiting in line over an 80-year lifetime?',
      back: 'Up to 30 minutes a day — which equals 20 full months over an 80-year lifetime!',
    },
    {
      id: 'ch4-fc6',
      chapterId: 4,
      topic: 'Overbooking',
      front: 'What is the Golden Rule of Overbooking?',
      back: 'Whenever too many booked guests do show up, victims of overbooking MUST be compensated (cash vouchers, free upgrades, meals, or hotel stays) to preserve the long-term relationship.',
    },
  ],
  quiz: [
    {
      id: 'ch4-q1',
      chapterId: 4,
      question: 'When demand sits between Optimum Capacity and Maximum Available Capacity, what happens?',
      options: [
        'Excess capacity wastes resources',
        'Customers are locked out at the gate',
        'Everyone gets in, but service quality declines',
        'Peak balanced performance occurs',
      ],
      correctIndex: 2,
      explanation: 'Between Optimum and Maximum Available Capacity, everyone can enter, but staff rush, rooms get noisy, lines grow, and service quality declines.',
    },
    {
      id: 'ch4-q2',
      chapterId: 4,
      question: 'Which queue configuration prevents getting stuck in a slow lane by feeding whichever server opens next?',
      options: [
        'Parallel lines to multiple servers',
        'Single line to multiple servers ("Snake")',
        'Sequential stages',
        'Single line / single server',
      ],
      correctIndex: 1,
      explanation: 'A single winding "snake" line feeding multiple servers ensures fair strict order of arrival.',
    },
    {
      id: 'ch4-q3',
      chapterId: 4,
      question: 'Which Waiting Psychology Rule explains why a pilot announcing "15-minute air-traffic hold" calms passengers?',
      options: [
        'Unoccupied time feels longer',
        'Solo waits feel longer',
        'Unexplained waits are longer than explained waits',
        'Fair waits are shorter',
      ],
      correctIndex: 2,
      explanation: 'Explaining why a delay happened eliminates mystery and reduces perceived wait time.',
    },
    {
      id: 'ch4-q4',
      chapterId: 4,
      question: 'In the London flight yield example, what is the price difference between the early budget buyer and the late corporate flyer?',
      options: ['$200 vs. $600', '$200 vs. $900', '$300 vs. $750', '$250 vs. $800'],
      correctIndex: 1,
      explanation: 'Budget vacationers wanted seats at $200, while corporate travellers reliably pay $900 two days before departure.',
    },
    {
      id: 'ch4-q5',
      chapterId: 4,
      question: 'Which of the following is a Random Shock (Table 9.1) rather than a Predictable Cycle?',
      options: ['April tax deadlines', 'Friday evening pay day', 'Summer school breaks', 'Sudden icy road pileup'],
      correctIndex: 3,
      explanation: 'Accidents, storms, fires, crime, health problems, and natural disasters are unpredictable random shocks.',
    },
  ],
};
