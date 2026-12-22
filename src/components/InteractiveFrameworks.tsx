import { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  RefreshCw,
} from 'lucide-react';

type LabTab = 'gaps' | 'capacity' | 'srj' | 'loyalty' | 'ginger-hr';

const GAPS_DATA = [
  {
    id: 1,
    name: 'Gap 1: The Knowledge Gap',
    breakdown: 'Management doesn\'t accurately know what customers actually expect.',
    fix: 'Educate management: Increase manager–customer interaction; encourage frontline-to-boss feedback; use feedback systems & sharper market research.',
    example: 'Hotel bosses spend millions adding marble lobby statues, not realizing tired guests just wanted faster Wi-Fi and power outlets by the bed!',
    layer: 'Listening & Understanding',
  },
  {
    id: 2,
    name: 'Gap 2: The Policy Gap',
    breakdown: 'Management knows what customers want, but fails to set the right processes and service standards.',
    fix: 'Set clear standards & design processes: Redesign customer-centric processes; standardize repetitive tasks (use tech wisely); create tiered service levels (economy/standard/premium); set measurable goals employees accept.',
    example: 'An airline knows fliers hate long check-in waits, yet sets no target standard (like "under 5 minutes") and uses clunky, slow software.',
    layer: 'Service Design & Standards',
  },
  {
    id: 3,
    name: 'Gap 3: The Delivery Gap',
    breakdown: 'Standards exist on paper, but frontline performance doesn\'t meet them.',
    fix: 'Enable & motivate teams: Hire for job fit; train technical & soft skills; clarify roles; build cross-functional teams; empower staff; fix internal support & capacity; educate customers on their role.',
    example: 'A restaurant has a "greet guests in 30 seconds" rule, but hires too few hosts on Friday nights and never trains them how to handle rushes.',
    layer: 'HR & Operations Execution',
  },
  {
    id: 4,
    name: 'Gap 4: The Communications Gap',
    breakdown: 'Ads, salespeople, or websites promise more than operations can actually deliver.',
    fix: 'Align promises with reality: Involve operations/frontline in creating ads; align sales incentives with delivery teams (stop overpromising!); pre-test scripts; explain uncontrollable delays honestly; match contracts to bills.',
    example: 'A glossy gym brochure promises "personal trainer check-ins anytime,"—yet trainers are booked weeks out because Marketing never talked to Gym Operations!',
    layer: 'External Communications',
  },
  {
    id: 5,
    name: 'Gap 5: The Perceptions Gap',
    breakdown: 'The firm actually delivered good service, but the customer didn\'t notice or realize it!',
    fix: 'Tangibilize quality: Match physical environment cues to service quality; give ongoing updates and debriefings for complex/credence services; show physical proof (e.g., removed broken parts after repairs!).',
    example: 'A car mechanic spends two hours carefully replacing a hidden worn belt, but hands back the car silently—so the driver thinks "Why did that cost $300?!" Showing the frayed old belt closes Gap 5!',
    layer: 'Tangible Proof & Updates',
  },
  {
    id: 6,
    name: 'Gap 6: The Service Gap',
    breakdown: 'Overall mismatch between Expected Service and Perceived Service.',
    fix: 'Close Gaps 1 through 5 consistently! Gap 6 is the accumulated score of all five gaps below it.',
    example: 'When a hotel knows guests want fast Wi-Fi (Gap 1), sets clear IT standards (Gap 2), trains staff well (Gap 3), advertises honestly (Gap 4), and leaves a neat welcome note showing room sanitization (Gap 5), Gap 6 disappears!',
    layer: 'Cumulative Customer Verdict',
  },
];

const WAITING_RULES = [
  { num: 1, rule: 'Unoccupied time feels longer than occupied time', tip: 'Hand out menus while guests wait; put mirrors or TV screens in elevators.' },
  { num: 2, rule: 'Solo waits feel longer than group waits', tip: 'Use cozy group seating clusters instead of rigid solo rows.' },
  { num: 3, rule: 'Physically uncomfortable waits feel longer than comfortable ones', tip: 'Add shaded mist fans and cushioned benches along outdoor lines.' },
  { num: 4, rule: 'Pre- and post-process waits feel longer than in-process waits', tip: 'Greet guests and bring water/bread immediately so service feels started; drop checks promptly.' },
  { num: 5, rule: 'Unexplained waits are longer than explained waits', tip: 'Announce the truth ("15 minutes for air-traffic clearance") rather than silence.' },
  { num: 6, rule: 'Unfamiliar waits seem longer than familiar ones', tip: 'Post clear step-by-step signs showing first-timers what happens next.' },
  { num: 7, rule: 'Uncertain waits are longer than known, finite waits', tip: 'Display "Estimated wait: 6 minutes" or "Next train: 3 mins."' },
  { num: 8, rule: 'Unfair waits are longer than fair waits', tip: 'Switch to a single winding "snake" line so arrival order is strictly respected.' },
  { num: 9, rule: 'Anxiety makes waits seem longer', tip: 'Check in on nervous patients every 10 minutes with a reassuring update.' },
  { num: 10, rule: 'People will wait longer for more valuable services', tip: 'Customers camp out for a star surgeon or hot concert, not a cheap soda.' },
];

const QUEUE_CONFIGS = [
  { name: '1. Single Line / Single Server', desc: 'One queue leading to one worker who finishes the whole job.', ex: 'Food truck or neighborhood ATM.' },
  { name: '2. Sequential Stages', desc: 'One line moving step-by-step through multiple stations in order.', ex: 'University registration: ID → Sign-up → Payment.' },
  { name: '3. Parallel Lines', desc: 'Separate line per server (risk of getting stuck in a slow lane!).', ex: 'Traditional supermarket checkout lanes.' },
  { name: '4. Designated Lines', desc: 'Different customer types routed to dedicated servers.', ex: 'Airport check-in: Economy / Business / Bag Drop.' },
  { name: '5. Single Line to Multiple Servers ("Snake")', desc: 'One fair winding line feeding whichever server opens next.', ex: 'Airport security or modern bank teller lobby.' },
  { name: '6. "Take a Number"', desc: 'Grab ticket (#20, #21...) and sit until number flashes on screen.', ex: 'Pharmacy, deli counter, or passport office.' },
];

const CAPACITY_ZONES = [
  { id: 'excess-demand', range: [86, 100], label: '1. Excess Demand', status: 'Lost Business', desc: 'Demand shoots above Maximum Available Capacity (hard upper limit). Customers are turned away (e.g., theme park hits 20,000 limit and turns away 2,000 families).' },
  { id: 'above-opt', range: [66, 85], label: '2. Demand > Optimum', status: 'Quality Declines', desc: 'Between Optimum and Maximum Available Capacity. Everyone gets in, but staff rush, rooms get noisy, and coffee takes 20 minutes.' },
  { id: 'optimum', range: [40, 65], label: '3. Optimum Capacity', status: 'Peak Performance', desc: 'Sweet spot where demand and supply are balanced. Profitable, smooth, and high quality.' },
  { id: 'excess-cap', range: [0, 39], label: '4. Excess Capacity', status: 'Wasted Resources', desc: 'Demand falls below optimum. Empty seats/rooms perish forever and may signal poor quality to passersby.' },
];

const SRJ_MATRIX = {
  Compensation: {
    pre: ['(Blank — unstudied!)'],
    rec: [
      'Apology (53.3%)',
      'Immediate monetary (43.9%)',
      'Delayed monetary (40.0%)',
      'New/reperformed service (24.3%)',
      'New/replacement goods (13.0%)',
    ],
    post: ['(Blank — unstudied!)'],
  },
  'Favorable Employee Behavior': {
    pre: ['(Blank — unstudied!)'],
    rec: [
      'Justification (25.7%)',
      'Courtesy (16.1%)',
      'Empathy (12.2%)',
      'Effort (11.3%)',
      'Excuse (10.0%)',
      'Willingness to listen (8.7%)',
      'Credibility feedback (7.8%)',
      'Referential account (3.5%)',
    ],
    post: ['(Blank — unstudied!)'],
  },
  'Organizational Procedures': {
    pre: ['Facilitation (14.3%)', 'Initiation (2.6%)'],
    rec: [
      'Recovery time (20.4%)',
      'Customer participation (10.0%)',
      'Employee empowerment (4.8%)',
      'Flexibility (3.0%)',
    ],
    post: ['Follow-up (3.9%)', 'Process recovery communication (2.6%)'],
  },
};

const COMPLAINER_TYPES = [
  { name: '1. Passives', trait: 'Say nothing, rarely WOM or third-party.', why: 'Doubt complaining helps; quietly switch later.' },
  { name: '2. Voicers', trait: 'Actively complain to provider; rarely WOM or third-party.', why: 'Believe complaining leads to fixes — the provider\'s best friends!' },
  { name: '3. Irates', trait: 'Heavy negative WOM + high switching; average direct complaint.', why: 'Furious and unlikely to give a second chance.' },
  { name: '4. Activists', trait: 'Above-average complaining at ALL levels (provider, WOM, watchdogs/courts).', why: 'Deeply alienated; extreme cases become "terrorists."' },
];

const TARP_REPURCHASE = [
  { group: 'No problem', pct: 51 },
  { group: 'Satisfied complainants', pct: 43 },
  { group: 'Noncomplainants (silent)', pct: 21 },
  { group: 'Mollified (half-fixed)', pct: 19 },
  { group: 'Dissatisfied complainants', pct: 8 },
];

const PYRAMID_TIERS = [
  { tier: 'Platinum', color: '#E88B8E', desc: 'High value, spends more over time, costs less to serve, refers others.', action: 'Pamper, protect, and reward deeply.' },
  { tier: 'Gold', color: '#F0B96C', desc: 'Profitable, steady regulars—slightly lower volume/commitment than Platinum.', action: 'Nurture and cross-sell to lift to Platinum.' },
  { tier: 'Iron', color: '#B7B2AA', desc: 'Essential volume customers—modest individual margins.', action: 'Serve efficiently via standardized / self-service channels.' },
  { tier: 'Lead', color: '#6E6B66', desc: 'Costs time, effort & money without fair returns; difficult to deal with.', action: 'Raise prices, charge for extras, move to self-service, or politely "fire."' },
];

const LOYALTY_BONDS = [
  { level: 1, name: 'Bundling & Cross-Selling', edge: 'Strong', desc: 'Multiple linked services raise switching hassle (telecom internet + mobile + TV).' },
  { level: 2, name: 'Reward-Based Bonds', edge: 'Weak alone', desc: 'Financial (miles/cashback), non-financial (priority queues/lounges), intangible (thank-yous). Easily copied!' },
  { level: 3, name: 'Social Bonds', edge: 'Strong', desc: 'Personal friendships and warmth between staff and customer (hard to copy).' },
  { level: 4, name: 'Customization Bonds', edge: 'Very Strong', desc: 'Tailoring service to exact tastes (Starbucks saving your custom order in the app).' },
  { level: 5, name: 'Structural Bonds', edge: 'Strongest', desc: 'Integrating daily workflows/IT directly (B2B live inventory or B2C SMS check-in alerts).' },
];

const PAYNE_FROW = [
  { num: 1, name: 'Strategy Development', desc: 'Business strategy guides customer strategy (target segments, tiering, bonds, churn).' },
  { num: 2, name: 'Value Creation', desc: 'Dual creation balancing value customer receives with share-of-wallet firm receives.' },
  { num: 3, name: 'Multichannel Integration', desc: 'Sales force, outlets, telephony, direct marketing, e-commerce & mobile unified.' },
  { num: 4, name: 'Performance Assessment', desc: 'Stakeholder results (customer, employee, shareholder value; cost reduction).' },
  { num: 5, name: 'Information Management', desc: 'Foundation: data repository, IT, analytics feeding live insights straight to the frontline.' },
];

const HR_CYCLES = [
  {
    id: 'failure',
    title: 'Cycle of Failure (Fig. 11.6)',
    where: 'Low-cost, short-sighted firms',
    job: 'Narrow, low-skill, rule-bound',
    pay: 'Low wages; high turnover',
    measure: 'Following rules & speed',
    customer: 'Leave fast due to awful service (5 hidden costs!)',
  },
  {
    id: 'mediocrity',
    title: 'Cycle of Mediocrity (Fig. 11.9)',
    where: 'Large, bureaucratic monopolies',
    job: 'Narrow, repetitive, rule-bound',
    pay: 'Good pay/benefits; high security',
    measure: 'Absence of mistakes & longevity',
    customer: 'Stay frustrated due to lack of choice',
  },
  {
    id: 'success',
    title: 'Cycle of Success (Fig. 11.11)',
    where: 'Long-term, customer-focused leaders',
    job: 'Broadened, flexible, empowered',
    pay: 'Above-average wages; low turnover',
    measure: 'Customer satisfaction & service quality',
    customer: 'Stay happily out of genuine loyalty',
  },
];

const GINGER_FLOWER = [
  {
    layer: 'Core Product (Rooms)',
    keep: 'Single/twin/double/accessible rooms; SMART Sleep (posture-pedic mattress, tropical duvet, anti-allergy pillow); SMART Shower; 17" flat-screen TV; mini fridge; tea/coffee maker; ergonomic desk; self-controlled AC; Wi-Fi; 24-hr hot/cold water; branded toiletries.',
    cut: 'Oversized luxury suites, chandeliers, decorative luxury furnishings.',
  },
  {
    layer: 'Facilitating Services',
    keep: 'Online booking & payments; 24-hr security & CCTV; swipe-card locks; Give \'n\' Take™ digital safes; same-day laundry; on-site ATM; secure parking; self-operated currency vending machines.',
    cut: 'Valet parking, concierge, bellboys / room boys carrying bags or bringing water.',
  },
  {
    layer: 'Enhancing Services',
    keep: 'The Square Meal™; Café Coffee Day (outsourced); SMART Wellness (Arya Vaidya Pharmacy); 10-seater meeting room; cyber café; gym; Doctor-on-call; eco-friendly CFL lights, AC timers, hydro-pneumatic water systems.',
    cut: '24-hour room service ("Please help yourselves!").',
  },
];

export function InteractiveFrameworks() {
  const [activeTab, setActiveTab] = useState<LabTab>('gaps');
  const [selectedGap, setSelectedGap] = useState(1);
  const [demandLevel, setDemandLevel] = useState(55);
  const [selectedCycle, setSelectedCycle] = useState('success');
  const [satisfactionScore, setSatisfactionScore] = useState(4.2);

  const tabs: { id: LabTab; label: string; chHint: string }[] = [
    { id: 'gaps', label: '6-Gap Diagnostic', chHint: 'Ch 7' },
    { id: 'capacity', label: 'Capacity & Wait Lab', chHint: 'Ch 4' },
    { id: 'srj', label: 'SRJ 3×3 & Recovery', chHint: 'Ch 5 & 6' },
    { id: 'loyalty', label: 'Loyalty & Pyramid', chHint: 'Ch 8' },
    { id: 'ginger-hr', label: 'Flower & 3 HR Cycles', chHint: 'Ch 2 & 3' },
  ];

  const currentGap = GAPS_DATA.find((g) => g.id === selectedGap) ?? GAPS_DATA[0];
  const currentZone =
    CAPACITY_ZONES.find((z) => demandLevel >= z.range[0] && demandLevel <= z.range[1]) ??
    CAPACITY_ZONES[2];

  const getLoyaltyZone = (score: number) => {
    if (score < 3.5) {
      return { name: 'Zone of Defection', pct: '~10–30%', note: 'At score 1 (Very Dissatisfied), angry customers become "Terrorists" warning everyone away!' };
    }
    if (score < 4.3) {
      return { name: 'Zone of Indifference', pct: '~45–65%', note: 'Even "4 = Satisfied" sits here! Half will gladly leave for a slightly cheaper or closer rival.' };
    }
    return { name: 'Zone of Affection', pct: '~75–100%', note: 'Only "5 = Very Satisfied" shoots steeply upward into Near Apostles and Apostles!' };
  };

  const satZone = getLoyaltyZone(satisfactionScore);
  const activeCycle = HR_CYCLES.find((c) => c.id === selectedCycle) ?? HR_CYCLES[2];

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-[#5C5852] dark:text-[#B0AAA2] mb-1.5">
          Interactive Studio · 5 Services Marketing Labs
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#141413] dark:text-[#F3EFE9]">
          Interactive Frameworks Studio
        </h1>
      </div>

      {/* Tab Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-subtle">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={[
                'inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold cursor-pointer whitespace-nowrap shrink-0',
                'transition-all duration-150 active:scale-95',
                active
                  ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                  : 'bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#E7E0D6] dark:hover:bg-[#252A35]',
              ].join(' ')}
            >
              {tab.label}
              <span
                className={[
                  'text-[11px] font-medium',
                  active ? 'text-white/75 dark:text-[#141413]/70' : 'text-[#5C5852] dark:text-[#B0AAA2]',
                ].join(' ')}
              >
                {tab.chHint}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: 6-Gap Service Quality Diagnostic */}
      {activeTab === 'gaps' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {GAPS_DATA.map((g) => {
              const selected = g.id === selectedGap;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGap(g.id)}
                  className={[
                    'text-left p-4 rounded-2xl border transition-all duration-150 cursor-pointer',
                    selected
                      ? 'bg-[#F0CFE8] dark:bg-[#362133] border-[#A44E91]/40 shadow-sm'
                      : 'bg-white dark:bg-[#181B22] border-black/[0.07] dark:border-white/[0.08] hover:bg-[#FAF8F5] dark:hover:bg-[#20242E]',
                  ].join(' ')}
                >
                  <div className="text-[11px] font-semibold text-[#5C5852] dark:text-[#C5BEB5] mb-0.5">
                    {g.layer}
                  </div>
                  <div className="font-display font-bold text-sm text-[#141413] dark:text-[#F3EFE9]">
                    {g.name}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div>
                <div className="text-xs font-semibold text-[#A44E91] dark:text-[#E9A9DA] mb-1">
                  Chapter 7 · Fig. 14.3 & Table 14.2 Solutions
                </div>
                <h2 className="font-display font-bold text-2xl text-[#141413] dark:text-[#F3EFE9]">
                  {currentGap.name}
                </h2>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FCEEF8] dark:bg-[#362133] text-[#141413] dark:text-[#F3EFE9]">
                {currentGap.layer}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold text-[#5C5852] dark:text-[#B0AAA2] mb-1.5">
                  Where the Breakdown Happens
                </h3>
                <p className="text-[15px] leading-relaxed text-[#141413] dark:text-[#F3EFE9]">
                  {currentGap.breakdown}
                </p>
              </div>

              <div className="rounded-2xl p-4 bg-[#FCEEF8] dark:bg-[#2A1927] border border-black/[0.05] dark:border-white/[0.08]">
                <h3 className="text-xs font-bold text-[#141413] dark:text-[#F3EFE9] mb-1.5">
                  How to Close It (Table 14.2 Solutions)
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#2C2A27] dark:text-[#EAE5DC]">
                  {currentGap.fix}
                </p>
              </div>

              <div className="rounded-2xl p-4 bg-[#FAF8F5] dark:bg-[#222731] border border-black/[0.06] dark:border-white/[0.08]">
                <h3 className="text-xs font-bold text-[#5C5852] dark:text-[#B0AAA2] mb-1.5">
                  Real-World Example
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#2C2A27] dark:text-[#E5E0D8]">
                  {currentGap.example}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Capacity & Waiting Psychology Lab */}
      {activeTab === 'capacity' && (
        <div className="space-y-5">
          {/* Interactive Demand Slider */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <div className="text-xs font-semibold text-[#2B9362] dark:text-[#7CE0B0] mb-1">
                  Interactive Simulator · Fig. 9.3 Capacity Zones
                </div>
                <h2 className="font-display font-bold text-xl text-[#141413] dark:text-[#F3EFE9]">
                  Drag Demand Load Relative to Fixed Capacity
                </h2>
              </div>
              <span className="font-mono text-sm font-semibold tabular-nums px-3 py-1.5 rounded-full bg-[#E6FAEF] dark:bg-[#1D352B] text-[#141413] dark:text-[#F3EFE9]">
                Demand: {demandLevel}% of Max Capacity
              </span>
            </div>

            <input
              type="range"
              min={10}
              max={100}
              value={demandLevel}
              onChange={(e) => setDemandLevel(Number(e.target.value))}
              aria-label="Demand load percentage"
              className="w-full accent-[#2B9362] cursor-pointer mb-4"
            />

            {/* 4 Zone Indicator Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5">
              {CAPACITY_ZONES.map((z) => {
                const active = z.id === currentZone.id;
                return (
                  <div
                    key={z.id}
                    className={[
                      'rounded-2xl p-3.5 border transition-all',
                      active
                        ? 'bg-[#C6F1DA] dark:bg-[#1D352B] border-[#2B9362]/50 shadow-xs'
                        : 'bg-[#FAF8F5] dark:bg-[#222731] border-black/[0.06] dark:border-white/[0.08] opacity-70',
                    ].join(' ')}
                  >
                    <div className="font-display font-bold text-xs text-[#141413] dark:text-[#F3EFE9] flex items-center gap-1.5">
                      {z.id === 'optimum' && <CheckCircle2 className="w-3.5 h-3.5 text-[#2B9362] dark:text-[#7CE0B0]" />}
                      {z.id === 'above-opt' && <AlertTriangle className="w-3.5 h-3.5 text-[#C98537]" />}
                      {z.id === 'excess-demand' && <XCircle className="w-3.5 h-3.5 text-[#C45B5E]" />}
                      {z.id === 'excess-cap' && <RefreshCw className="w-3.5 h-3.5 text-[#5C5852] dark:text-[#B0AAA2]" />}
                      {z.label}
                    </div>
                    <div className="text-[11px] text-[#5C5852] dark:text-[#C5BEB5] mt-1">
                      {z.status}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl p-4 bg-[#E6FAEF] dark:bg-[#14261E] border border-black/[0.05] dark:border-white/[0.08]">
              <strong className="font-display text-sm text-[#141413] dark:text-[#F3EFE9]">
                {currentZone.label} ({currentZone.status}):{' '}
              </strong>
              <span className="text-sm text-[#2C2A27] dark:text-[#E5E0D8]">
                {currentZone.desc}
              </span>
            </div>
          </div>

          {/* 6 Queue Configurations */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6">
            <h3 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] mb-4">
              6 Queue Configurations (Fig. 9.16)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {QUEUE_CONFIGS.map((q) => (
                <div
                  key={q.name}
                  className="rounded-2xl p-4 bg-[#FAF8F5] dark:bg-[#222731] border border-black/[0.06] dark:border-white/[0.08]"
                >
                  <div className="font-display font-bold text-sm text-[#141413] dark:text-[#F3EFE9] mb-1">
                    {q.name}
                  </div>
                  <p className="text-xs leading-relaxed text-[#3A3733] dark:text-[#D5CFC6] mb-2">
                    {q.desc}
                  </p>
                  <p className="text-xs text-[#5C5852] dark:text-[#B0AAA2]">
                    <strong>Ex:</strong> {q.ex}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 10 Waiting Psychology Rules */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6">
            <h3 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] mb-4">
              10 Waiting Psychology Rules (Section 9.7)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {WAITING_RULES.map((r) => (
                <div
                  key={r.num}
                  className="rounded-2xl p-3.5 bg-[#FAF8F5] dark:bg-[#222731] border border-black/[0.06] dark:border-white/[0.08]"
                >
                  <div className="font-display font-bold text-[13.5px] text-[#141413] dark:text-[#F3EFE9] tabular-nums">
                    {r.num}. {r.rule}
                  </div>
                  <div className="text-xs text-[#5C5852] dark:text-[#C5BEB5] mt-1">
                    {r.tip}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SRJ 21-Response 3x3 Matrix & Recovery Lab */}
      {activeTab === 'srj' && (
        <div className="space-y-5">
          {/* 3x3 SRJ Matrix */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6 overflow-hidden">
            <div className="mb-4">
              <div className="text-xs font-semibold text-[#B58A16] dark:text-[#F5CC7B] mb-1">
                Chapter 6 · Van Vaerenbergh et al. (2019) · 230 Studies
              </div>
              <h2 className="font-display font-bold text-xl text-[#141413] dark:text-[#F3EFE9]">
                The 21-Response 3×3 Service Recovery Journey Matrix
              </h2>
            </div>

            <div className="overflow-x-auto scrollbar-subtle">
              <table className="w-full border-collapse text-[13px] tabular-nums">
                <thead>
                  <tr className="bg-[#FAF8F5] dark:bg-[#222731] border-b border-black/[0.08] dark:border-white/[0.10]">
                    <th className="p-3.5 text-left font-display font-bold">Response Type</th>
                    <th className="p-3.5 text-left font-display font-bold">1. Pre-Recovery (4.8%)</th>
                    <th className="p-3.5 text-left font-display font-bold">2. Recovery (96.9%)</th>
                    <th className="p-3.5 text-left font-display font-bold">3. Post-Recovery (7%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                  {Object.entries(SRJ_MATRIX).map(([rowName, cols]) => (
                    <tr key={rowName}>
                      <td className="p-3.5 font-display font-bold align-top text-[#141413] dark:text-[#F3EFE9] min-w-[160px]">
                        {rowName}
                      </td>
                      <td className="p-3.5 align-top bg-[#FEF8E4]/50 dark:bg-[#282213]/40">
                        <ul className="space-y-1">
                          {cols.pre.map((item) => (
                            <li key={item} className="text-[#3A3733] dark:text-[#DCD7CE]">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-3.5 align-top bg-[#EDF6FE]/70 dark:bg-[#15202D]/60">
                        <ul className="space-y-1">
                          {cols.rec.map((item) => (
                            <li key={item} className="font-medium text-[#141413] dark:text-[#F3EFE9]">
                              • {item}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-3.5 align-top bg-[#FEF8E4]/50 dark:bg-[#282213]/40">
                        <ul className="space-y-1">
                          {cols.post.map((item) => (
                            <li key={item} className="text-[#3A3733] dark:text-[#DCD7CE]">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Goal vs Exchange Theory + TARP Iceberg */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9]">
                Goal Theory vs. Exchange Theory
              </h3>
              <div className="rounded-2xl p-4 bg-[#FAF8F5] dark:bg-[#222731]">
                <div className="text-xs font-bold text-[#5C5852] dark:text-[#B0AAA2] mb-1">Exchange Theory (Traditional)</div>
                <p className="text-sm text-[#141413] dark:text-[#F3EFE9]">
                  "What resource did the customer lose, and what equal resource replaces it?" → Tomorrow's flight + $100 voucher.
                </p>
              </div>
              <div className="rounded-2xl p-4 bg-[#FEF8E4] dark:bg-[#282213]">
                <div className="text-xs font-bold text-[#B58A16] dark:text-[#F5CC7B] mb-1">Goal Theory (New SRJ View)</div>
                <p className="text-sm text-[#141413] dark:text-[#F3EFE9]">
                  "What deeper life goal did this block?" → Vacationer gets extra hotel day; wedding guest gets fast-track flight + lounge shower + taxi straight to venue!
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6 space-y-3">
              <h3 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9]">
                TARP (2007) Repurchase Rates (Fig. 7.2)
              </h3>
              <p className="text-xs text-[#5C5852] dark:text-[#B0AAA2]">
                Tip of the Iceberg: <strong>50%</strong> never complain · <strong>45%</strong> complain to frontline · <strong>1–5%</strong> complain to HQ.
              </p>
              <div className="space-y-2.5 pt-1 tabular-nums">
                {TARP_REPURCHASE.map((row) => (
                  <div key={row.group}>
                    <div className="flex justify-between text-xs font-semibold mb-1 text-[#141413] dark:text-[#F3EFE9]">
                      <span>{row.group}</span>
                      <span>{row.pct}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#252A35] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2B79B8] dark:bg-[#77B9EE]"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Complainers */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6">
            <h3 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] mb-4">
              4 Types of Complainers (Chapter 5 · Fig. 7.3)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {COMPLAINER_TYPES.map((c) => (
                <div
                  key={c.name}
                  className="rounded-2xl p-4 bg-[#EDF6FE] dark:bg-[#1D2C3D] border border-black/[0.05] dark:border-white/[0.08]"
                >
                  <div className="font-display font-bold text-sm text-[#141413] dark:text-[#F3EFE9] mb-1">
                    {c.name}
                  </div>
                  <p className="text-xs text-[#2C2A27] dark:text-[#DCD7CE] mb-2">{c.trait}</p>
                  <p className="text-xs font-medium text-[#5C5852] dark:text-[#B8CBE0]">{c.why}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Wheel of Loyalty, Customer Pyramid & 5 Bonds */}
      {activeTab === 'loyalty' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Customer Pyramid */}
            <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6">
              <div className="text-xs font-semibold text-[#238C7C] dark:text-[#7CDFD0] mb-1">
                Chapter 8 · Fig. 12.8
              </div>
              <h2 className="font-display font-bold text-xl text-[#141413] dark:text-[#F3EFE9] mb-4">
                The Customer Pyramid
              </h2>
              <div className="space-y-2.5 flex flex-col items-center">
                {PYRAMID_TIERS.map((t, idx) => (
                  <div
                    key={t.tier}
                    className="rounded-2xl p-3.5 border border-black/[0.08] dark:border-white/[0.12] transition-all"
                    style={{
                      width: `${68 + idx * 10.5}%`,
                      backgroundColor: t.color,
                    }}
                  >
                    <div className="font-display font-bold text-sm text-[#141413]">
                      {t.tier} Tier
                    </div>
                    <p className="text-xs text-[#1F1D1B] mt-0.5">{t.desc}</p>
                    <p className="text-xs font-semibold text-[#141413] mt-1">
                      Action: {t.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Satisfaction vs. Loyalty Interactive Slider */}
            <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-[#238C7C] dark:text-[#7CDFD0] mb-1">
                  Interactive Simulator · Fig. 12.10 (Jones & Sasser, 1995)
                </div>
                <h2 className="font-display font-bold text-xl text-[#141413] dark:text-[#F3EFE9] mb-3">
                  Satisfaction vs. Loyalty Zones
                </h2>

                <div className="flex items-center justify-between text-xs font-semibold mb-2 tabular-nums">
                  <span className="text-[#5C5852] dark:text-[#B0AAA2]">1.0 (Very Dissatisfied)</span>
                  <span className="text-[#141413] dark:text-[#F3EFE9] bg-[#E8FAF7] dark:bg-[#1B3431] px-3 py-1 rounded-full">
                    Score: {satisfactionScore.toFixed(1)} / 5.0
                  </span>
                  <span className="text-[#5C5852] dark:text-[#B0AAA2]">5.0 (Very Satisfied)</span>
                </div>

                <input
                  type="range"
                  min={1}
                  max={5}
                  step={0.1}
                  value={satisfactionScore}
                  onChange={(e) => setSatisfactionScore(Number(e.target.value))}
                  aria-label="Customer satisfaction score"
                  className="w-full accent-[#238C7C] cursor-pointer mb-5"
                />

                <div className="rounded-2xl p-5 bg-[#E8FAF7] dark:bg-[#1B3431] border border-black/[0.06] dark:border-white/[0.10]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#238C7C] dark:text-[#7CDFD0]" />
                      {satZone.name}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#141413] dark:text-[#F3EFE9]">
                      Retention {satZone.pct}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#2C2A27] dark:text-[#EAE5DC]">
                    {satZone.note}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] text-xs text-[#5C5852] dark:text-[#B0AAA2]">
                Reichheld & Sasser (1990) 5-Yr Profit Index (Yr 1 = 100): Laundry ~170 · Credit Card ~175 · Auto Servicing ~350 · Industrial Distribution ~370.
              </div>
            </div>
          </div>

          {/* 5 Escalating Bonds */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6">
            <h3 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] mb-4">
              5 Escalating Loyalty Bonds (Section 12.4)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {LOYALTY_BONDS.map((b) => (
                <div
                  key={b.level}
                  className="rounded-2xl p-4 bg-[#FAF8F5] dark:bg-[#222731] border border-black/[0.06] dark:border-white/[0.08]"
                >
                  <div className="text-[11px] font-semibold text-[#238C7C] dark:text-[#7CDFD0] mb-1">
                    Bond {b.level} · {b.edge}
                  </div>
                  <div className="font-display font-bold text-sm text-[#141413] dark:text-[#F3EFE9] mb-1.5">
                    {b.name}
                  </div>
                  <p className="text-xs leading-relaxed text-[#3A3733] dark:text-[#D5CFC6]">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Payne & Frow 5-Process CRM */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6">
            <h3 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] mb-4">
              Payne & Frow 5-Process Integrated CRM Framework (Fig. 12.15)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {PAYNE_FROW.map((p) => (
                <div
                  key={p.num}
                  className="rounded-2xl p-4 bg-[#E8FAF7]/70 dark:bg-[#1B3431]/70 border border-black/[0.05] dark:border-white/[0.08]"
                >
                  <div className="text-xs font-bold text-[#238C7C] dark:text-[#7CDFD0] mb-1 tabular-nums">
                    Process {p.num}
                  </div>
                  <div className="font-display font-bold text-sm text-[#141413] dark:text-[#F3EFE9] mb-1">
                    {p.name}
                  </div>
                  <p className="text-xs text-[#2C2A27] dark:text-[#DCD7CE]">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Ginger Flower of Service & 3 HR Cycles */}
      {activeTab === 'ginger-hr' && (
        <div className="space-y-5">
          {/* Flower of Service */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6">
            <div className="text-xs font-semibold text-[#765DD1] dark:text-[#BFB0FA] mb-1">
              Chapter 3 · Study Question 1 · Lovelock's Framework
            </div>
            <h2 className="font-display font-bold text-xl text-[#141413] dark:text-[#F3EFE9] mb-4">
              Ginger: Smart Basics™ Flower of Service
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {GINGER_FLOWER.map((item) => (
                <div
                  key={item.layer}
                  className="rounded-2xl p-5 bg-[#F0ECFE] dark:bg-[#28233D] border border-black/[0.05] dark:border-white/[0.08] flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="font-display font-bold text-base text-[#141413] dark:text-[#F3EFE9] mb-2">
                      {item.layer}
                    </h3>
                    <div className="text-xs font-bold text-[#2B9362] dark:text-[#7CE0B0] mb-1">
                      What Ginger Provides
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#2C2A27] dark:text-[#E5E0D8]">
                      {item.keep}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-black/[0.08] dark:border-white/[0.12]">
                    <div className="text-xs font-bold text-[#C45B5E] dark:text-[#F2A2A4] mb-1">
                      Deliberately Cut
                    </div>
                    <p className="text-[13px] text-[#2C2A27] dark:text-[#E5E0D8]">{item.cut}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3 HR Cycles Comparator */}
          <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <div className="text-xs font-semibold text-[#C98537] dark:text-[#F5CC97] mb-1">
                  Chapter 2 · Section 11.3
                </div>
                <h2 className="font-display font-bold text-xl text-[#141413] dark:text-[#F3EFE9]">
                  HR Cycles Comparator
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {HR_CYCLES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCycle(c.id)}
                    className={[
                      'px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all capitalize',
                      selectedCycle === c.id
                        ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                        : 'bg-[#F2EDE6] dark:bg-[#232833] text-[#141413] dark:text-[#F3EFE9]',
                    ].join(' ')}
                  >
                    {c.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-5 bg-[#FEF2E2] dark:bg-[#382B1E] border border-black/[0.06] dark:border-white/[0.10] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <div className="text-[11px] font-semibold text-[#5C5852] dark:text-[#D5C2AA] mb-1">Selected Cycle</div>
                <div className="font-display font-bold text-sm text-[#141413] dark:text-[#F3EFE9]">{activeCycle.title}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#5C5852] dark:text-[#D5C2AA] mb-1">Where Common</div>
                <div className="text-sm text-[#2C2A27] dark:text-[#F0E9DF]">{activeCycle.where}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#5C5852] dark:text-[#D5C2AA] mb-1">Job Design</div>
                <div className="text-sm text-[#2C2A27] dark:text-[#F0E9DF]">{activeCycle.job}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#5C5852] dark:text-[#D5C2AA] mb-1">Pay & Turnover</div>
                <div className="text-sm text-[#2C2A27] dark:text-[#F0E9DF]">{activeCycle.pay}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#5C5852] dark:text-[#D5C2AA] mb-1">Customer Outcome</div>
                <div className="text-sm text-[#2C2A27] dark:text-[#F0E9DF]">{activeCycle.customer}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
