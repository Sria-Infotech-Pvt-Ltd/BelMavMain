export type InsightArticle = {
  slug: string;
  title: string;
  category: "SAP Finance" | "Controlling" | "RAR" | "BRIM" | "Transformation" | "S/4HANA";
  excerpt: string;
  author: string;
  readTime: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const insights: InsightArticle[] = [
  {
    slug: "ecc-to-s4hana-where-a-predictable-journey-actually-starts",
    title: "ECC to S/4HANA: Where a Predictable Journey Actually Starts",
    category: "Transformation",
    excerpt:
      "The most important transformation decisions happen before any system is touched. Here is how to create clarity first.",
    author: "BelMav Editorial Team",
    readTime: "10 min read",
    sections: [
      {
        heading: "Before the system, the decisions",
        paragraphs: [
          "The most important decisions in an ECC to S/4HANA journey are made before any system is touched: what the target operating model looks like, which transformation pathway fits your landscape, and what 'done' actually means for finance.",
          "Getting this sequence right — clarity before configuration — is what separates a predictable journey from one that discovers its real scope midway through.",
        ],
      },
      {
        heading: "What a predictable start looks like",
        paragraphs: [
          "A structured assessment of your current landscape, an honest view of your data and process complexity, and a deliberate choice of pathway — greenfield, brownfield, or selective data transition — give the project team something real to plan against.",
          "None of this requires exotic tooling. It requires discipline: a documented current-state view, an honest gap analysis against what the business actually needs, and a pathway decision that traces back to evidence rather than a preferred vendor narrative or a go-live date set before anyone understood the scope.",
        ],
      },
      {
        heading: "What the landscape actually holds",
        paragraphs: [
          "Before choosing anything, someone has to establish what is actually in the current system: how many custom developments touch finance-relevant tables, how much of the chart of accounts reflects deliberate design versus accumulated exceptions, how many manual workarounds exist to compensate for gaps in standard functionality. This inventory is unglamorous work, and it is routinely skipped because it doesn't feel like progress. It is, in fact, the single most useful input to everything that follows.",
          "A landscape assessment also has to look outward, not just inward: which interfaces, reports, and downstream processes depend on the current data model in ways nobody has documented recently. Losing track of these dependencies is one of the more common ways timelines slip mid-project, because a dependency surfaces only when something breaks.",
          "This is also the stage at which it is worth being explicit about what the current system costs to run today — not in a formal cost-accounting sense, but in the number of people whose time goes toward manual reconciliation, exception handling, and workaround maintenance rather than analysis. That figure rarely appears in a system inventory, but it is often the clearest evidence of where complexity has outrun its original justification.",
        ],
      },
      {
        heading: "What tends to go wrong when this stage is rushed",
        paragraphs: [
          "The most visible failure pattern is a pathway decision made in a single steering committee meeting, on the strength of a vendor presentation or a peer organization's experience, without any organization-specific evidence behind it. This tends to surface real problems roughly six to nine months in, once configuration is well underway and the assumptions behind the decision turn out not to hold for this particular landscape.",
          "A quieter failure pattern is a landscape assessment that gets done, but gets done by people without the standing to make its findings stick. An assessment that concludes the chart of accounts needs significant rework, but is delivered to a project team that has already committed to a timeline that doesn't accommodate that rework, produces a document that is technically correct and practically ignored — which is arguably worse than not doing the assessment at all, because it creates a paper trail of a warning nobody acted on.",
        ],
      },
      {
        heading: "The three pathways, briefly",
        paragraphs: [
          "Greenfield, brownfield, and selective data transition sit on a spectrum between rebuilding from scratch and converting what exists. Each is a legitimate choice under the right conditions, and each carries a distinct risk profile; a full comparison deserves its own treatment, but no landscape assessment is complete until it produces a reasoned recommendation among the three, with the reasoning documented well enough that it can survive being challenged later.",
          "What matters at this early stage is resisting the temptation to decide the pathway before the assessment is done. Timeline pressure has a way of making one option look inevitable before the evidence has actually been gathered.",
        ],
      },
      {
        heading: "Who needs to be in the room",
        paragraphs: [
          "A transformation that is scoped primarily by IT, with finance consulted after major decisions are already made, tends to produce a technically valid system that finance finds awkward to operate. Chart of accounts structure, cost object design, and closing process changes are finance decisions with technical implications, not technical decisions finance signs off on afterward.",
          "Getting the right people in the room early also means naming an executive sponsor who can resolve disputes between finance, controlling, and IT when they disagree about a design choice — because they will disagree, and unresolved disagreements have a way of getting quietly deferred until they become expensive.",
          "It is worth being deliberate about which finance voices are in the room, not just that finance is represented in some general sense. A controller who runs the close day to day will notice different problems in a proposed design than a CFO focused on external reporting, or a business partner focused on how a cost center manager will react to a new allocation rule. A design conversation that includes only the most senior finance voice in the room, without the people closer to the operational detail, tends to miss the practical issues that surface later during testing.",
        ],
      },
      {
        heading: "What the assessment actually costs, and why it pays for itself",
        paragraphs: [
          "Leadership often hesitates over a structured pre-project assessment because it looks like time spent before the 'real' project starts, with a cost that is easy to see and a benefit that is harder to point to in advance. That hesitation is understandable, but it misreads what the assessment actually buys: a materially lower chance that the project discovers its true scope, its true cost, and its true timeline only after budget has already been committed and communicated to the board.",
          "In practice, a focused assessment — landscape inventory, pathway evidence, chart of accounts and controlling design direction, governance model — can usually be completed in a matter of weeks with a small, senior team, not months with a large one. The output is not a lengthy report meant to be filed away; it is a small number of decisions, documented with their reasoning, that the configuration phase can execute against without relitigating them.",
          "The return on that investment shows up asymmetrically. A week spent resolving a chart of accounts disagreement in a workshop, before any configuration exists, costs a week. The same disagreement, surfacing during integration testing because it was never actually resolved, costs the workshop plus the rework plus the schedule slip plus the credibility the project loses when a delay has to be explained to stakeholders who were told the design was settled.",
        ],
      },
      {
        heading: "Common mistakes in the assessment phase",
        paragraphs: [
          "The most common mistake is treating the assessment as a technical inventory exercise alone — cataloguing custom code and interfaces — without also capturing how finance and controlling actually use the current system day to day. A landscape assessment that never talks to the people running the close is missing the half of the picture that explains why the technical complexity exists in the first place.",
          "A second common mistake is compressing the assessment into a single workshop rather than a short, structured process with real analysis in between sessions. Genuine evidence-gathering — reviewing an actual chart of accounts line by line, tracing an actual close activity from start to finish — takes more than a single afternoon of discussion, even when the discussion itself feels productive.",
          "A third is allowing the assessment's conclusions to be quietly overridden by a timeline that was set before the assessment began. If the assessment recommends a pathway or a scope that doesn't fit the pre-existing deadline, that tension needs to be resolved explicitly — by adjusting the deadline, adjusting the scope, or accepting a documented risk — rather than resolved by simply ignoring what the assessment found.",
        ],
      },
      {
        heading: "What a landscape assessment should produce, concretely",
        paragraphs: [
          "It helps to be specific about the deliverables rather than leaving 'assessment' as an abstract phase on a project plan. A useful assessment produces a written inventory of active custom code with a usage judgment attached to each item, a chart of accounts review that flags accounts worth questioning, a summary of process variation across business units with a note on whether each variation is justified, and a short list of the interfaces and downstream reports that depend on the current data model.",
          "Each of these artifacts should have an owner who is accountable for its accuracy, not just a contributor who filled in a template. Assessments that are treated as a shared, ownerless document tend to be thorough in the areas someone happened to care about and thin everywhere else — which defeats the purpose of doing the exercise at all.",
        ],
      },
      {
        heading: "Building a business case that survives contact with reality",
        paragraphs: [
          "A business case built to justify a decision that has already been made is a different document from one built to test whether that decision is right, even when they look similar on the page. The first kind tends to fall apart under scrutiny once the project is underway and the promised benefits don't show up on schedule.",
          "The more durable version starts from the organization's own baseline — actual close duration, actual reconciliation effort, actual reporting gaps — and ties every claimed benefit back to a specific design decision. If a benefit can't be traced to something the project is actually going to build, it doesn't belong in the case.",
        ],
      },
      {
        heading: "Sequencing: what has to happen before configuration",
        paragraphs: [
          "Configuration should be the execution of decisions already made, not the venue where they get made for the first time. That means the chart of accounts design, the controlling structure, the pathway decision, and the target closing process should all exist in documented form — reviewed and approved by finance leadership — before a single configuration screen is touched.",
          "Skipping this sequencing doesn't eliminate the work; it just moves it later, into the middle of a project where it is harder to change course without disrupting testing, training material, and timeline commitments already made to the business.",
        ],
      },
      {
        heading: "What good readiness looks like on day one",
        paragraphs: [
          "A project entering configuration with a documented target chart of accounts, a controlling design that has been walked through with the people who will use it, a pathway decision grounded in an actual landscape assessment, and success measures the business itself defined, is starting from a fundamentally different position than one that is still debating these questions once the timeline has already been set.",
          "That difference doesn't show up immediately. It shows up months later, in whether the project is negotiating scope changes under pressure or executing a plan it built with its eyes open.",
        ],
      },
      {
        heading: "Carrying this discipline into the project itself",
        paragraphs: [
          "Getting the start right does not mean the rest of the project runs itself. It means the project enters configuration, testing, and cutover with a shared, documented understanding of what it is actually building and why, which turns most disagreements that arise later into a question of execution against an agreed plan rather than a reopening of a decision everyone thought was settled.",
          "It also gives the project a natural point of reference when new requirements inevitably surface mid-stream, as they always do. A change can be evaluated against the original assessment and the original success measures — does this genuinely serve the outcomes we defined, or is it scope drifting back in under a different name — rather than being accepted or rejected on the strength of whoever is asking most forcefully in the moment.",
        ],
      },
    ],
  },
  {
    slug: "greenfield-brownfield-or-selective-choosing-with-evidence",
    title: "Greenfield, Brownfield, or Selective: Choosing With Evidence",
    category: "Transformation",
    excerpt:
      "Three pathways to S/4HANA, three different balances of continuity and change. How to choose based on evidence, not fashion.",
    author: "BelMav Editorial Team",
    readTime: "9 min read",
    sections: [
      {
        heading: "The question underneath the question",
        paragraphs: [
          "The pathway decision is really a question about your current system: how much of what exists today is genuinely valuable, and how much is complexity that accumulated by accident rather than by design.",
          "That framing matters because it shifts the conversation away from which pathway sounds most modern or most cautious, and toward a much more answerable question: what, specifically, in the current landscape is worth carrying forward, and what is worth leaving behind. Every organization's answer is different, which is exactly why this decision resists a generic rule of thumb.",
          "It is worth saying at the outset that this decision is not primarily a technology decision, even though it gets discussed in technology terms — conversion tools, data migration, custom code compatibility. Underneath those mechanics, it is an organizational self-assessment: how disciplined has this organization actually been about maintaining its own finance systems over the years, and how much appetite does it currently have to be more disciplined going forward. Answering that honestly is harder than running any technical inventory, and more important.",
        ],
      },
      {
        heading: "Choosing with evidence",
        paragraphs: [
          "A short, structured assessment of your chart of accounts, custom code, and process variation gives a far more reliable basis for choosing greenfield, brownfield, or selective data transition than timeline pressure or vendor preference.",
          "Evidence, in this context, doesn't mean a lengthy academic study. It means a handful of concrete artifacts: an inventory of custom code and how much of it is still actively used, a chart of accounts reviewed line by line for what reflects real business structure versus historical accident, and a sample of close and reporting processes walked through with the people who run them.",
        ],
      },
      {
        heading: "Who should actually run this assessment",
        paragraphs: [
          "The people best positioned to gather this evidence are rarely the people who will later be responsible for delivering whichever pathway gets chosen. A team that already has a preference — because it's the pathway they've delivered before, or the one that fits the timeline they've already informally committed to — will tend to interpret ambiguous evidence in the direction of that preference, often without realizing they're doing it.",
          "Involving finance leadership, controllership, and a genuinely independent voice in the assessment — someone with no stake in which pathway wins — is a simple structural safeguard against this bias. It doesn't guarantee a perfect decision, but it meaningfully reduces the chance that the evidence-gathering exercise quietly becomes a justification exercise for a conclusion someone had already reached.",
        ],
      },
      {
        heading: "Building an evidence base, not a gut feeling",
        paragraphs: [
          "The custom code inventory is usually the most revealing artifact, because it answers a question nobody can answer from memory: how much of what IT maintains is actually load-bearing. Code that hasn't been touched in years, that duplicates standard functionality now available natively, or that exists to patch a gap the business no longer has, is complexity with no offsetting value — and it is common to find that a meaningful share of a custom code base falls into this category.",
          "The chart of accounts review works the same way. A chart of accounts that has grown account by account over a decade, driven by individual requests rather than a coherent design, usually contains structure that made sense once and no longer does. Distinguishing the accounts that encode a real business distinction from the ones that encode a since-resolved dispute is tedious, but it is exactly the kind of evidence that should drive the pathway decision.",
          "A third input worth gathering deliberately: how much process variation exists across business units performing what should be the same activity, and whether that variation reflects genuine local requirements or simply the fact that nobody ever aligned them. Variation with a real business reason is worth preserving. Variation without one is a candidate for standardization regardless of which pathway is chosen.",
        ],
      },
      {
        heading: "What good evidence looks like versus what merely looks like evidence",
        paragraphs: [
          "Not everything that looks like a data-driven assessment actually functions as one. A slide that states 'forty percent of custom code is unused' without showing how that figure was derived, or a chart of accounts review that consists of a single workshop's impressions rather than a line-by-line pass, has the form of evidence without the substance. The test worth applying to any input into this decision is whether someone who disagrees with the conclusion could go back and check the underlying analysis themselves.",
          "This matters because the pathway decision is expensive to reverse once significant work has started. A decision resting on evidence that can't actually be traced back to its source is more fragile than it looks, and that fragility tends to surface at the worst possible time — midway through execution, when a stakeholder who was never fully convinced finds a reason to reopen the question.",
        ],
      },
      {
        heading: "Weighing the criteria that actually matter",
        paragraphs: [
          "Once the evidence is gathered, the decision comes down to weighing a small number of factors against each other: how much of the current landscape is worth preserving, how much time and disruption the organization can genuinely absorb, how much appetite exists for redesigning processes rather than simply moving them, and how urgent regulatory, technical, or support-lifecycle pressures actually are.",
          "These factors pull in different directions more often than not. A landscape with heavy legitimate customization but a hard deadline argues for a pathway that preserves value quickly rather than one that maximizes redesign. A landscape with modest legitimate customization and executive appetite for change argues the other way. There is rarely a pathway that is best on every dimension at once, which is why this is a weighing exercise rather than a lookup table.",
          "It also helps to weigh these criteria with a specific time horizon in mind, not just the immediate project. A pathway that is faster now but leaves known complexity in place may be the right call if the organization has a credible plan to address that complexity in a subsequent phase — and the wrong call if 'we'll fix it later' is really shorthand for 'we are choosing not to decide.' The difference between those two is whether the later phase has an owner, a rough timeline, and a place on someone's roadmap, rather than existing only as a verbal reassurance made during the pathway debate.",
        ],
      },
      {
        heading: "Where fashion and pressure distort the decision",
        paragraphs: [
          "Left unexamined, this decision is vulnerable to two forces that have nothing to do with what the organization actually needs. One is fashion: greenfield can be presented as the modern, ambitious choice and brownfield as the cautious, legacy-preserving one, as though the labels themselves carried a verdict. The other is timeline pressure, which tends to push toward whichever pathway looks fastest on a slide, regardless of whether it fits the underlying complexity.",
          "Both forces are real, and both are worth naming explicitly in the decision process, precisely because naming them is usually enough to weaken their grip. A decision that can articulate why it resisted the fashionable option, or why it accepted a longer timeline than initially hoped, is a decision that has actually been made rather than defaulted into.",
        ],
      },
      {
        heading: "A framework for making the call",
        paragraphs: [
          "A useful way to structure the decision is to score the landscape against a short set of dimensions — value of existing configuration, condition of custom code, degree of unwanted process variation, urgency of external deadlines, and organizational appetite for change — and to do that scoring with the people who will live with the outcome, not just the people running the assessment.",
          "Selective data transition earns serious consideration whenever the honest answer to 'how much of this is worth keeping' is neither 'most of it' nor 'very little of it,' but 'some of it, and we know which parts.' It is a more demanding pathway to plan well, because it requires drawing a clear line between what gets redesigned and what gets carried over, but for landscapes that genuinely mix real value with real complexity, it is often the pathway that matches reality most closely.",
        ],
      },
      {
        heading: "How the decision plays out differently by function",
        paragraphs: [
          "The same landscape can point toward different answers depending on which part of finance is asking. A controlling structure that has drifted badly from how the business actually manages performance might argue strongly for redesign, even while the underlying general ledger and chart of accounts are in reasonably good shape and would carry forward well. This is precisely the situation selective data transition is built for, but it only becomes visible if the assessment looks at controlling and financial accounting as separable questions rather than a single undifferentiated 'the system.'",
          "It is worth running the evidence-gathering exercise separately for financial accounting, controlling, and any adjacent capability in scope — such as revenue recognition or billing — rather than assuming a single pathway verdict has to apply uniformly across all of them. Organizations that skip this differentiation sometimes end up applying a greenfield rebuild to a chart of accounts that didn't need it, purely because a different part of the landscape did.",
        ],
      },
      {
        heading: "A note on hybrid outcomes",
        paragraphs: [
          "In practice, a good number of organizations end up somewhere between a pure pathway and a formal selective data transition — running a brownfield conversion for the bulk of the landscape while explicitly greenfield-redesigning one specific area, such as a controlling structure everyone agrees has drifted too far to convert cleanly. This isn't a failure to commit to a single pathway; it is often exactly what the evidence supports, provided the boundary between the converted part and the redesigned part is drawn deliberately rather than discovered by accident partway through.",
        ],
      },
      {
        heading: "Documenting the decision so it survives",
        paragraphs: [
          "Whatever the decision, it should be written down with its reasoning, not just its conclusion — what evidence was reviewed, what alternatives were considered, and why they were set aside. This document becomes useful again the moment someone questions the decision midway through the project, which happens on almost every transformation at least once.",
          "A documented rationale also protects against the quiet scope creep that affects every pathway: a brownfield project that slowly accumulates redesign work because nobody re-anchored decisions to the original assessment, or a greenfield project that slowly reabsorbs old complexity one exception at a time. Referring back to the original evidence is the simplest defense against both.",
        ],
      },
      {
        heading: "Revisiting the decision when circumstances change",
        paragraphs: [
          "An evidence-based decision is not meant to be permanent regardless of what happens next. If later work surfaces information that materially changes the picture — custom code turns out to be more extensively used than assumed, or a regulatory deadline shifts — revisiting the pathway decision with the new evidence is not a failure of process. Treating the original decision as untouchable regardless of new information is the actual failure.",
          "There is a meaningful difference, though, between revisiting a decision because genuinely new evidence emerged and relitigating it because someone simply changed their mind or grew impatient with the pathway's demands. The documented rationale from the original decision is what makes that distinction possible to draw — without it, every objection looks equally legitimate, and the project loses the ability to tell a real course correction from a loss of nerve.",
        ],
      },
    ],
  },
  {
    slug: "what-real-time-finance-actually-means-for-your-closing",
    title: 'What "Real-Time Finance" Actually Means for Your Closing',
    category: "S/4HANA",
    excerpt:
      "Beyond the slogan: what changes in your actual closing calendar when finance and controlling share one data model.",
    author: "BelMav Editorial Team",
    readTime: "9 min read",
    sections: [
      {
        heading: "Not just faster—different",
        paragraphs: [
          "'Real-time finance' is often used as a slogan. In practice, it means specific close activities — reconciliation between FI and CO chief among them — simply stop being necessary once both report from the Universal Journal.",
          "This is worth being precise about, because the phrase gets used loosely enough that it can create expectations a project was never actually going to meet. Real-time finance does not mean the close disappears, and it does not mean every report is instantaneous the day after go-live. It means a specific set of reconciliation and consolidation steps, built to compensate for two disconnected data models, no longer need to exist — and the calendar should be redesigned around their absence, not just relieved of them as a bonus.",
        ],
      },
      {
        heading: "What this means for your calendar",
        paragraphs: [
          "The benefit only shows up in your actual closing calendar if the underlying chart of accounts and controlling structures are redesigned for it — carrying over old structures largely forfeits the gain.",
        ],
      },
      {
        heading: "Why the slogan spread faster than the understanding of it",
        paragraphs: [
          "Part of why 'real-time finance' became such a widely repeated phrase is that it is genuinely true at the architectural level — the data model really does support real-time, unified reporting in a way the old one didn't. The gap between that architectural truth and an organization's lived experience of its own close is where expectations tend to get set incorrectly, usually by whoever is presenting the vision rather than whoever will be doing the redesign work required to realize it.",
          "A finance leader hearing the phrase for the first time, without the caveats, reasonably assumes the close will simply get dramatically shorter as a natural consequence of the migration. Setting that expectation accurately from the start — this removes a specific category of work, if and only if we redesign around it — avoids a credibility problem for the project later, when the calendar hasn't moved as much as the slogan implied it would.",
        ],
      },
      {
        heading: "Walking the old close, step by step",
        paragraphs: [
          "In a classic FI/CO architecture, financial accounting posts to its own tables and controlling maintains a parallel set, updated by allocation and settlement runs that periodically push cost and revenue data from one world into the other. A typical month-end sequence includes running these allocations, checking that CO totals tie back to FI, investigating and correcting the differences that inevitably appear, and only then producing management reports that both sides trust.",
          "Each of those reconciliation steps exists to solve a problem created by the architecture itself, not by the business. The differences aren't errors in the ordinary sense — they are the natural consequence of two systems of record describing the same events on slightly different timelines and through slightly different postings, and someone has to close that gap by hand or through custom reconciliation logic every period.",
        ],
      },
      {
        heading: "Walking the new close, step by step",
        paragraphs: [
          "With the Universal Journal, financial and controlling postings land in the same table, at the same time, carrying both sets of dimensions on a single line item. There is no separate CO ledger to reconcile back to FI, because there is no longer a separate CO ledger. The reconciliation step doesn't get faster — it gets removed from the calendar entirely.",
          "What replaces it is validation of a different kind: confirming that the postings themselves are correctly designed to carry the dimensions the business needs — cost center, profit center, functional area, and the profitability characteristics relevant to how margins are managed — because now those dimensions have to be right at the point of posting, not patched up afterward in an allocation run.",
        ],
      },
      {
        heading: "A closer look at where the old reconciliation actually lived",
        paragraphs: [
          "It helps to name the specific mechanics being replaced. In the classic model, controlling frequently ran its own allocation and settlement cycles — cost center assessments, internal order settlements, results analysis — that moved values between cost objects and eventually into a cost-of-sales or profitability view, on a schedule set by controlling rather than by financial accounting. Financial accounting closed on its own schedule, often earlier, which meant the two views of the same period could genuinely disagree until controlling's cycle caught up.",
          "The reconciliation task, in practice, was usually a report comparing a CO-side total to an FI-side total and a person investigating every line where they didn't match — sometimes a timing difference that would resolve itself next period, sometimes a genuine posting error that needed correction. Neither outcome was avoidable in the old architecture; both were a permanent, recurring line item on the close calendar.",
        ],
      },
      {
        heading: "What doesn't change, and shouldn't",
        paragraphs: [
          "It is worth being equally clear about what real-time finance does not eliminate. Period-end activities that exist for genuine accounting reasons — accruals, depreciation runs, foreign currency valuation, intercompany elimination — still need to happen on their own schedule, because they depend on information or events that genuinely aren't known until period-end, not because of an architectural limitation. Real-time finance removes reconciliation created by the system, not accounting judgment required by the business.",
          "Confusing the two is a common source of disappointment after go-live. A close that still takes meaningful time to complete accruals and reviews properly hasn't failed to deliver on real-time finance; it has correctly kept the parts of the close that were never the problem in the first place.",
          "It is worth naming a specific example to make this concrete. Intercompany elimination still requires both sides of a transaction to be properly matched and any timing differences investigated, because that work depends on two separate legal entities' records agreeing with each other — a genuine business reconciliation, not an artifact of the old FI/CO split. A project that expects the Universal Journal to shrink intercompany elimination effort will be disappointed for reasons that have nothing to do with whether the migration succeeded.",
        ],
      },
      {
        heading: "A concrete before-and-after for one close activity",
        paragraphs: [
          "Take profitability reporting by product line as a specific example. In the old architecture, a controller waiting to publish product margin would typically wait for CO settlement runs to finish pushing cost information into the profitability analysis structure, then reconcile that structure's totals back to the general ledger before publishing anything finance would sign off on — a sequence that could easily take several days on its own within the broader close.",
          "In a properly redesigned Universal Journal model, the profitability characteristics live on the same line items as the financial postings from the moment they're created. There is no settlement run to wait for and no separate structure to reconcile, because the margin view and the ledger were never actually separate records to begin with. The controller can, in principle, publish a margin view the moment the underlying postings are complete, rather than the moment a batch job several steps removed from them finishes running.",
        ],
      },
      {
        heading: "The redesign work the slogan skips over",
        paragraphs: [
          "The benefit only materializes if the chart of accounts and controlling structures are actually redesigned to take advantage of the unified model. A migration that carries forward account structures and cost object designs built for a two-table world — with parallel accounts serving purposes the Universal Journal now makes redundant — will technically run on the new architecture without gaining much from it.",
          "This is the part of a real-time finance initiative that most resembles ordinary transformation work: chart of accounts redesign, a review of which cost objects and profitability characteristics the business actually needs to see at the point of posting, and a hard look at which existing allocation logic is still necessary versus which existed only to bridge the old FI/CO gap.",
        ],
      },
      {
        heading: "What a realistic transition looks like",
        paragraphs: [
          "Organizations that see the calendar shorten tend to run the redesign work as its own workstream, distinct from the technical migration, with finance and controlling jointly deciding what the new posting logic needs to capture. They also tend to pilot the new close process in parallel with the old one for at least one cycle, so that the team building trust in the new numbers isn't doing so for the first time under live reporting pressure.",
          "Organizations that are disappointed tend to have treated the migration as purely technical — trusting that the new architecture would produce the benefit on its own — and discovered only after go-live that the old reconciliation habits had simply moved, rather than disappeared, because the underlying design hadn't actually changed.",
        ],
      },
      {
        heading: "Redesigning the close calendar itself, not just the postings",
        paragraphs: [
          "Removing a reconciliation step changes the dependencies between the activities still on the calendar, and the calendar deserves to be redrawn deliberately rather than left with a gap where the old step used to sit. Activities that used to wait for CO/FI reconciliation to finish before they could run — certain management reports, certain intercompany checks — may now be able to run earlier or in parallel, and capturing that shift explicitly is part of realizing the benefit rather than an automatic side effect.",
          "This redesign is also the right moment to question activities that were only ever scheduled where they were because of the old reconciliation dependency, not because of any accounting logic of their own. Left unexamined, they tend to stay parked in their old slot on the calendar indefinitely, quietly limiting how much the close can actually compress.",
        ],
      },
      {
        heading: "What this looks like for the people doing the close",
        paragraphs: [
          "For the accountants and controllers actually running the close, the change is less about working faster on the same tasks and more about a category of task disappearing from their checklist entirely, replaced by a different kind of attention — checking that postings carried the right dimensions at the point of entry, rather than fixing them after the fact. That is a genuine change in the nature of the work, not simply a speed increase on the old work.",
          "Getting the organization comfortable with that shift takes deliberate change management, not just system training. People who have spent years building expertise in reconciling FI and CO need a clear, credible explanation of why that expertise is no longer the bottleneck it used to be, and a new set of checks to apply their judgment to instead.",
        ],
      },
      {
        heading: "Measuring whether it actually worked",
        paragraphs: [
          "The honest way to know whether real-time finance has delivered anything is to compare the close calendar activity by activity, before and after, and ask specifically which steps were removed versus merely renamed. A shorter close that still contains a disguised reconciliation step under a new name hasn't captured the benefit; a close that has genuinely eliminated a category of work has.",
          "It is worth running this comparison with the same people who ran the old close, because they are the ones who will most quickly recognize a renamed step for what it is. A close calendar reviewed only by the project team that built the new process is more likely to accept a cosmetic change at face value than one reviewed by the accountants who will actually be living with it every month going forward.",
        ],
      },
    ],
  },
  {
    slug: "controlling-that-drives-decisions-not-administration",
    title: "Controlling That Drives Decisions, Not Administration",
    category: "Controlling",
    excerpt:
      "A controlling function that produces trusted insight, not just reports nobody quite trusts without manual adjustment.",
    author: "BelMav Editorial Team",
    readTime: "10 min read",
    sections: [
      {
        heading: "What administration looks like from the outside",
        paragraphs: [
          "From outside the finance function, a controlling team that has drifted into administration is easy to mistake for a controlling team that is simply thorough. The reports still go out on time, the variances are still explained, the numbers still tie together on the page. What's missing is harder to spot from a distance: whether anyone receiving those reports actually changes a decision because of what's in them, or whether the reports have quietly become a compliance ritual that runs alongside the decisions the business was going to make anyway.",
          "This is part of why the drift can persist for years without triggering an obvious crisis. Nothing about it looks broken in the way a missed deadline or a failed audit looks broken — it looks, instead, like a well-oiled machine that has simply stopped being asked to do anything that matters.",
        ],
      },
      {
        heading: "From reports to decisions",
        paragraphs: [
          "Controlling exists to inform decisions — what did this cost, what did it earn, where should attention go next. When allocations don't reconcile to the ledger and margin reports need manual adjustment, controlling drifts into producing reports instead of insight.",
          "That drift rarely happens all at once. It accumulates through small compromises — a cost center added to accommodate an org chart change without asking whether it still reflects how costs are actually managed, an allocation rule patched to force a total to match rather than to correctly represent how a cost was incurred — until the structure meant to explain the business has quietly stopped doing so.",
        ],
      },
      {
        heading: "Designing for decisions",
        paragraphs: [
          "Cost center, profit center, and profitability structures that reflect how the business actually manages performance — reconciled cleanly to the general ledger — turn controlling back into a decision engine rather than an administrative burden.",
          "Getting there requires treating the controlling structure as a design object with an owner, not a byproduct of the org chart or a historical accumulation of individual requests. The organizations that manage this well tend to revisit their cost center, profit center, and profitability structures on a deliberate cycle, rather than only when a system migration forces the question.",
        ],
      },
      {
        heading: "How controlling drifts into administration",
        paragraphs: [
          "The first symptom is usually a growing gap between what a report says and what the people receiving it actually believe. When a margin report requires a manual adjustment before anyone will act on it, controlling has stopped being a source of decision-ready information and started being a source of raw material that someone else has to finish interpreting.",
          "The second symptom is when producing the standard reporting package becomes the primary measure of the controlling function's output, rather than a byproduct of it. A team that is judged on whether the close package went out on time, rather than on whether the business made better decisions because of what was in it, will naturally optimize for the former — and the function slides further toward administration without anyone deciding that it should.",
        ],
      },
      {
        heading: "What a decision-oriented cost center structure looks like",
        paragraphs: [
          "A cost center structure earns its keep when it maps cleanly onto how the organization actually manages accountability — a manager responsible for a cost center should recognize every cost that lands there as something within their genuine influence, not as an allocation they've learned to ignore because it doesn't reflect anything they control.",
          "This has a practical test: ask a cost center owner to explain a variance on their report without referring to a finance business partner. If they can, the structure is doing its job. If every explanation requires someone from finance to translate what the numbers actually mean, the structure is administratively correct but decision-poor.",
        ],
      },
      {
        heading: "A scenario: two versions of the same variance conversation",
        paragraphs: [
          "Picture a plant manager looking at a cost center report showing a variance against budget. In a poorly designed structure, the variance is driven partly by an allocation from a shared services cost pool that the manager has no visibility into and no ability to influence, mixed in with genuine controllable spend. The conversation that follows is mostly about disentangling the two — a finance business partner explaining, again, which part of the number the manager should actually worry about.",
          "In a well-designed structure, the shared services allocation either doesn't land on that cost center at all, or lands there through a driver the manager understands and can act on — headcount, transaction volume, floor space — so the reported variance is, by construction, something the manager can actually investigate and respond to. The conversation moves straight to the substance: what changed operationally, and what should be done about it. The structural difference between these two conversations is the entire difference between administration and decision support.",
        ],
      },
      {
        heading: "What a decision-oriented profitability view looks like",
        paragraphs: [
          "Profitability analysis structures face a similar test at a different altitude. A profitability view designed around the characteristics that actually drive commercial decisions — product line, customer segment, channel, region, whatever combination genuinely matters to how the business is managed — lets a sales or product leader see margin the way they think about their own business.",
          "A profitability view inherited from a legacy system, or built primarily to satisfy a reporting requirement rather than a decision one, tends to require the same manual reshaping every period: exporting to a spreadsheet, remapping categories, adjusting for known allocation distortions. That manual step is a reliable signal that the underlying structure and the actual decision need have drifted apart.",
        ],
      },
      {
        heading: "The difference between activity and insight",
        paragraphs: [
          "A controlling team can be extremely busy and still be producing very little decision value, because a great deal of controlling effort goes into activities that feel rigorous — running allocations, chasing variances, preparing the standard package — without ever stopping to ask whether the structure underneath those activities is the right one. Busyness is not evidence that the function is doing its job well; it is sometimes evidence that the function is compensating for a structure that makes the job harder than it should be.",
          "A useful discipline is to periodically ask, of each recurring controlling deliverable, who uses this and what decision does it inform. A report that nobody can name a decision for is either serving a purpose nobody has articulated recently, or it has become a habit that has outlived its usefulness — and either way, it is worth revisiting rather than perpetuating by default.",
        ],
      },
      {
        heading: "The reconciliation problem, and why it recurs",
        paragraphs: [
          "A recurring reason controlling reports need manual adjustment is that allocations don't reconcile cleanly to the general ledger — costs get pushed from one cost object to another through logic that doesn't fully preserve the total, or that posts to accounts the ledger doesn't recognize the same way controlling does. Each unreconciled difference has to be explained or absorbed somewhere, and that explanation work is exactly the administrative burden that crowds out analysis.",
          "This is one of the areas where the Universal Journal changes the underlying mechanics meaningfully: because financial and controlling postings share the same line items, allocation logic that is properly designed reconciles by construction rather than by manual correction. That only helps, though, if the allocation and cost object design was rebuilt to take advantage of it rather than carried forward unchanged.",
        ],
      },
      {
        heading: "Why this drift is easier to prevent than to fix",
        paragraphs: [
          "A controlling structure that has drifted for years is genuinely difficult to unwind, because by the time the drift is obvious, the business has built reporting habits, manual adjustment routines, and informal workarounds around the structure as it actually behaves rather than as it was originally designed to behave. Fixing the structure means disrupting all of that accumulated adaptation, which is precisely why it tends to get deferred even after the underlying problem is well understood.",
          "This is one of the strongest arguments for treating controlling design as an ongoing responsibility rather than a one-time exercise tied to a system implementation. A structure reviewed and adjusted incrementally, on a regular cycle, rarely drifts far enough to require the kind of disruptive rebuild that a decade of neglect eventually forces.",
        ],
      },
      {
        heading: "Giving controlling back its original purpose",
        paragraphs: [
          "Restoring controlling to a decision-driving function is less about new tools and more about deliberately redesigning the structures — cost centers, profit centers, profitability characteristics, allocation logic — around the questions the business actually needs answered, and then holding that design accountable to the same standard as any other piece of the finance architecture: does it still reflect how the business works, or has it drifted.",
          "It also means being willing to simplify. A controlling structure with more granularity than anyone actually uses in a decision is not more rigorous — it's more expensive to maintain and more likely to develop the kind of unreconciled complexity that eventually requires manual patching.",
        ],
      },
      {
        heading: "A note on technology as an enabler, not the fix itself",
        paragraphs: [
          "It is worth being clear that no system change, on its own, fixes a controlling function that has drifted into administration. The Universal Journal removes a specific technical obstacle to reconciliation, and modern reporting tools can present data more flexibly than before, but neither addresses the underlying design question of whether the cost center, profit center, and profitability structures actually reflect how the business manages itself. A migration undertaken with the hope that new technology will fix a structural problem on its own tends to arrive at go-live with the same structural problem, just running on newer infrastructure.",
        ],
      },
      {
        heading: "The role of the business partner in a well-designed structure",
        paragraphs: [
          "A finance business partner adds the most value when they are interpreting genuinely ambiguous business judgment — why a customer's margin softened this quarter, what a cost trend implies for next year's plan — not when they are functioning as a permanent translation layer between a controlling structure and the people who have to act on it. If a business partner's most common task is explaining why the numbers don't mean what they appear to mean, that is a structural problem being covered by a skilled person, not a properly functioning system.",
          "This distinction matters for how organizations staff and value the business partnering role itself. A structure that requires constant translation makes the business partner indispensable in the wrong way — as a human patch over a design gap — rather than valuable in the right way, as someone applying judgment the system was never going to provide on its own.",
        ],
      },
      {
        heading: "Signs it's working",
        paragraphs: [
          "A controlling function that has made this shift looks different in fairly concrete ways: variance explanations that don't require a translator, margin reports that go straight into a decision without a manual adjustment step first, and a close calendar where the controlling activities are producing insight rather than just producing the numbers insight will eventually be extracted from.",
          "It also looks different in how disputes get resolved. When a cost center owner questions a number, the conversation is about the underlying business activity — was this cost genuinely incurred here, does this driver still make sense — rather than about which spreadsheet correction to apply this time. That shift, from arguing about the mechanics of the report to arguing about the business itself, is one of the clearest signs that controlling has actually gotten its original purpose back.",
        ],
      },
    ],
  },
  {
    slug: "why-finance-transformation-fails-before-first-line-of-config",
    title: "Why Finance Transformation Fails Before the First Line of Configuration",
    category: "Transformation",
    excerpt:
      "Most SAP Finance transformation risk is created — or avoided — before any system work begins. Here's where it actually gets decided.",
    author: "BelMav Editorial Team",
    readTime: "9 min read",
    sections: [
      {
        heading: "Why this argument needs to be made explicitly",
        paragraphs: [
          "None of this is a controversial claim once stated plainly, and yet it needs to be restated on nearly every transformation, because the pressures pushing toward skipping ahead to configuration are structural rather than a matter of any one team's judgment. A project team is measured on visible technical progress, a vendor is measured on delivering against a statement of work that was scoped before the design work happened, and an executive sponsor is measured on hitting a date that was communicated upward before anyone fully understood the scope. None of these incentives naturally reward the slower, less visible work of getting the early decisions right.",
          "Making the case explicitly — writing down, in the project charter itself, that a defined set of design decisions must be finalized and approved before configuration begins — is a small governance step that counteracts these pressures directly, rather than relying on everyone involved to independently resist them.",
        ],
      },
      {
        heading: "Configuration is not where transformation starts",
        paragraphs: [
          "It is tempting to think of SAP Finance transformation as a technical exercise that begins when the project team opens the configuration guide. In practice, the outcome of most transformations is substantially determined earlier — in how scope is framed, who is in the room for design decisions, and whether the organization has agreed on what 'done' actually means.",
          "Projects that struggle later frequently share an early symptom: the business case was written to justify a decision already made, rather than to test whether that decision was right.",
        ],
      },
      {
        heading: "Three decisions that carry outsized weight",
        paragraphs: [
          "First, the choice of transformation pathway — greenfield, brownfield, or selective data transition — is often made based on timeline pressure rather than a clear-eyed look at how much value the current landscape actually holds versus how much complexity it carries.",
          "Second, who owns the chart of accounts and process design decisions. When these are left primarily to IT, the resulting system tends to be technically sound but operationally awkward for finance. When finance leadership is engaged from the start, the design reflects how the business actually needs to close, report, and analyze performance.",
          "Third, how 'success' is defined. Vague ambitions like 'modernize finance' are hard to design against and harder to measure. Specific, business-owned outcomes — a shorter close, fewer manual reconciliations, real-time margin visibility — give the project team something concrete to design toward.",
        ],
      },
      {
        heading: "How the business case becomes the problem",
        paragraphs: [
          "A business case written to justify a decision already made tends to share a particular flaw: its benefits are stated in terms that sound compelling but were never tested against how the target system would actually work. 'Reduce close time by X' sounds like a target; it is only a target if someone can point to the specific design change expected to produce it.",
          "When the underlying design work happens later, and it turns out the promised benefit depends on decisions nobody has actually made yet, the business case doesn't get corrected — it gets defended, because by that point it has already been used to secure budget and executive sponsorship. Defending an untested business case is a slower, quieter way of failing than a missed deadline, but it is no less real.",
        ],
      },
      {
        heading: "A closer look at the pathway decision as an early failure point",
        paragraphs: [
          "Because the pathway decision — greenfield, brownfield, or selective data transition — happens so early, it often gets made with the least available evidence and the most available pressure, which is exactly the wrong combination. A steering committee asked to approve a timeline before the assessment work is complete will frequently approve one anyway, on the assumption that the assessment will simply confirm what everyone already suspects.",
          "When the assessment instead surfaces something inconvenient — more legitimate customization than assumed, a controlling structure too far removed from how the business actually operates to convert cleanly — the project faces an uncomfortable choice: revisit a timeline that has already been communicated upward, or proceed with a pathway the evidence no longer supports. Too often, the second option wins by default, simply because it requires no difficult conversation.",
        ],
      },
      {
        heading: "The governance vacuum that lets bad decisions stand",
        paragraphs: [
          "Many of the design decisions that later prove costly were never actually escalated to anyone with the authority to weigh finance's needs against IT's constraints or the vendor's timeline. They were made by whoever was in the room at the time, often under the reasonable but mistaken assumption that someone more senior would review it before it became final.",
          "A governance structure that names, in advance, who decides the chart of accounts design, who decides the pathway, and who resolves disagreements between finance and IT closes this gap. Without it, the project accumulates a set of decisions nobody quite owns, which makes them very difficult to revisit once problems surface.",
        ],
      },
      {
        heading: "A brief word on vendor incentives",
        paragraphs: [
          "It is not unreasonable for an implementation partner to want the project to reach configuration quickly — that is often where their statement of work and their revenue recognition are anchored. This is not an accusation of bad faith; it is simply a structural reality worth naming, because it means the organization commissioning the transformation cannot assume its implementation partner will independently insist on more design time than the contract calls for. That insistence has to come from the client side, informed by an understanding of what pre-configuration work is actually worth.",
        ],
      },
      {
        heading: "Where scope quietly narrows to system",
        paragraphs: [
          "Transformation scope, as originally framed, usually includes process change, organizational change, and data quality alongside the system implementation. Under timeline and budget pressure, it is common for that broader scope to quietly narrow until 'transformation' effectively means 'system go-live,' with process and organizational change deferred to some unspecified later phase that rarely receives dedicated funding once the system is live.",
          "This narrowing is rarely announced. It happens through a series of individually reasonable-sounding trade-offs — deferring a process redesign workshop to protect the go-live date, postponing a data cleansing effort because the technical migration is running behind — each of which seems minor until the cumulative effect is a system that works but a transformation that didn't happen.",
        ],
      },
      {
        heading: "How this looks from inside a struggling project",
        paragraphs: [
          "From the inside, a project heading toward this outcome rarely feels like it is failing at the time. Milestones are being hit, the configuration is progressing, status reports are green. What's actually happening is that a set of decisions nobody quite made — a chart of accounts gap, an under-scoped controlling redesign, a success measure nobody can trace to a design change — are accumulating quietly in the background, waiting to surface during integration testing or, worse, after go-live.",
          "The people closest to the day-to-day configuration work are often the first to sense that something is off, precisely because they are the ones running into ambiguity that should have been resolved earlier. Whether that signal reaches anyone with the authority to act on it is itself a governance question — one more reason a clear escalation path matters as much as the original design decisions.",
        ],
      },
      {
        heading: "What a realistic pre-configuration phase includes",
        paragraphs: [
          "A pre-configuration phase that actually reduces risk covers a specific, finite set of deliverables: a documented current-state landscape assessment, an evidence-based pathway decision, a target chart of accounts and controlling design reviewed and approved by finance leadership, a governance model naming decision owners, and success measures grounded in the organization's own baseline rather than borrowed benchmarks.",
          "None of this needs to take an unreasonable amount of calendar time relative to the overall project, but it does need to happen in a defined sequence, with real sign-off at each stage — not as a formality that gets rubber-stamped so the project can move on to what everyone considers the 'real' work.",
        ],
      },
      {
        heading: "What a sponsor should actually be checking for",
        paragraphs: [
          "An executive sponsor who wants to catch this failure pattern early does not need to review configuration detail. They need to ask a small number of pointed questions at the right moments: has finance leadership actually approved the target chart of accounts and controlling design, or merely been informed of it; can every claimed benefit in the business case be traced to a specific design decision; and is there a named owner for each of the decisions that matters most.",
          "These are not technical questions, and they do not require deep SAP expertise to ask. They require a willingness to probe past a status report that says everything is green, and to treat a lack of a clear answer as a signal worth pursuing rather than as an acceptable ambiguity to let pass.",
        ],
      },
      {
        heading: "The cost of discovering scope midway",
        paragraphs: [
          "Every one of the decisions skipped in the rush to configuration gets made eventually — just later, under worse conditions. A chart of accounts gap discovered during integration testing is far more expensive to fix than one caught during design, because by then training material, interfaces, and test scripts have already been built around the flawed structure.",
          "This is the practical argument for investing real time upfront, separate from any argument about best practice: it is simply cheaper. Rework discovered in design costs a conversation. The same rework discovered in testing costs a re-test. Discovered after go-live, it costs a change request, a period of degraded trust in the numbers, and often a second project to fix what the first one should have caught.",
        ],
      },
      {
        heading: "Why this pattern repeats across otherwise well-run organizations",
        paragraphs: [
          "It is tempting to explain this pattern as a failure of discipline or competence, but it shows up in organizations that are otherwise well run, with capable people at every level. The more accurate explanation is structural: the incentives during the early phase of a transformation — hit the sanctioned timeline, protect the approved budget, avoid reopening decisions that were already presented to the steering committee as settled — actively discourage the kind of slow, deliberate, sometimes uncomfortable design work that would catch these issues early.",
          "Recognizing that the pressure is structural, not personal, is useful because it points to the actual fix: building the pre-configuration phase into the project's governance and timeline from the start, with its own milestones and sign-offs, rather than hoping individual diligence will compensate for a schedule that was never built to accommodate it.",
        ],
      },
      {
        heading: "What this means in practice",
        paragraphs: [
          "Before any configuration begins, it is worth investing real time in a structured assessment: what does the current landscape actually cost the business in manual effort and risk, what does the organization actually need from the target state, and which transformation pathway genuinely fits that need. This is advisory work, not a formality — and it is far cheaper to get wrong on paper than in a live system.",
          "The organizations that get this right treat the pre-configuration phase as a deliverable in its own right, with its own budget line, its own timeline, and its own sign-off from finance leadership — not as a courtesy step squeezed in before the schedule that actually matters begins.",
        ],
      },
    ],
  },
  {
    slug: "universal-journal-explained",
    title: "The Universal Journal, Explained: What Actually Changes in S/4HANA Finance",
    category: "S/4HANA",
    excerpt:
      "Beyond the slogan: how S/4HANA Finance changes the rhythm of closing, reporting, and decision-making.",
    author: "BelMav Editorial Team",
    readTime: "9 min read",
    sections: [
      {
        heading: "Why 'explained' is the right word for this piece",
        paragraphs: [
          "The Universal Journal is one of the most frequently cited but least frequently explained pieces of S/4HANA Finance, largely because most explanations stop at 'FI and CO are now unified,' which is true but not actionable. A finance leader hearing only that sentence has no way to judge what it means for their own close, their own reporting, or their own migration project — the sentence is correct and almost useless on its own.",
          "What follows is meant to close that gap: not just what the Universal Journal is, but what it structurally changes, what it leaves unchanged, and what has to be true about the surrounding design for its benefits to actually show up in day-to-day finance work rather than remaining a slide in a vendor deck.",
        ],
      },
      {
        heading: "One table, not many",
        paragraphs: [
          "In classic ECC, financial accounting and controlling data lived in separate tables, updated by separate processes, and reconciled — often manually — to keep them aligned. The Universal Journal (technically, the ACDOCA table) merges these into a single line-item table that both FI and CO post to and read from.",
          "This is not a cosmetic change. It removes an entire category of reconciliation work that exists purely to compensate for having two data models trying to describe the same business events.",
        ],
      },
      {
        heading: "What this enables",
        paragraphs: [
          "Because every posting carries both financial and controlling dimensions simultaneously, reporting can pull real-time views that combine general ledger and management accounting perspectives without waiting for period-end reconciliation jobs to run.",
          "It also means margin and profitability data live closer to the ledger, rather than in a parallel structure that needs to be independently trusted.",
        ],
      },
      {
        heading: "Inside ACDOCA: what actually sits on a line item",
        paragraphs: [
          "A single line item in the Universal Journal carries the account, amount, and document data any general ledger posting would, alongside the controlling dimensions that used to live only in separate CO tables — cost center, profit center, internal order, and where relevant, the characteristics used for profitability analysis. That combination is what makes it possible to report from a financial and a management accounting perspective off the same record.",
          "This also means the line item is doing more work than its ECC-era equivalent, which has consequences for how it should be designed. A posting that fails to carry the right cost center or profitability characteristic at the point of entry doesn't get a second chance to pick it up later through an allocation run the way it might have in the old model — the data model expects it to be right the first time.",
        ],
      },
      {
        heading: "Why this matters more for finance than for IT",
        paragraphs: [
          "It is tempting to treat the Universal Journal as an IT architecture topic, since the change is, at bottom, a database and data model decision. But the party best positioned to judge whether the resulting design is actually useful is finance itself — IT can build whatever data model finance specifies, but only finance knows whether the cost centers, profit centers, and profitability characteristics being carried on every line item are the ones the business actually needs to see. Treating this as primarily a technical migration, with finance signing off at the end, tends to produce a technically correct table that undersells what the architecture was capable of delivering.",
        ],
      },
      {
        heading: "A brief history, and why it matters now",
        paragraphs: [
          "The Universal Journal was introduced with the launch of S/4HANA Finance, building on an in-memory database architecture that made it practical, for the first time, to store financial and controlling detail together at line-item granularity without relying on periodically refreshed aggregate tables to keep reporting fast. Earlier attempts to unify FI and CO reporting were largely built on top of the two-table architecture rather than replacing it, which meant they inherited its reconciliation burden even while presenting a more unified view on the surface.",
          "Understanding that history is useful because it explains why the Universal Journal is a genuine architectural shift rather than an incremental reporting improvement layered on the same foundation. Earlier 'unified' reporting tools solved the presentation problem; the Universal Journal solves the underlying data model problem those tools were working around.",
        ],
      },
      {
        heading: "What happened to the old tables",
        paragraphs: [
          "The classic FI tables and the CO totals tables still exist in S/4HANA for compatibility, but they are populated as compatibility views derived from the Universal Journal rather than as independent records a process writes to directly. Existing reports and custom code built against the old table structure generally continue to function, which is precisely why a technical migration can succeed without the organization capturing much of the actual benefit.",
          "That compatibility layer is a deliberate design choice to protect existing investments during a transition, not an invitation to leave everything built on the old structure untouched indefinitely. Reports and custom developments that keep querying the compatibility views rather than the Universal Journal directly will keep working, but they won't take advantage of the real-time, reconciled nature of the new model — they are, in effect, still looking at the old picture through a new window.",
        ],
      },
      {
        heading: "Reporting on top of the Universal Journal",
        paragraphs: [
          "S/4HANA's standard reporting for finance and controlling is built on views layered directly over ACDOCA, which is a meaningful shift from the aggregate-and-summarize reporting approach common in ECC. Reports can be built to read line-item detail on demand rather than relying on periodically refreshed summary tables, because the underlying data volume and database performance make that practical in a way it wasn't before.",
          "This changes what 'real-time reporting' concretely means for a finance team: not simply that data updates faster, but that the report and the ledger are drawing from the identical record, with no intermediate extraction or summarization step where discrepancies could quietly creep in.",
        ],
      },
      {
        heading: "A note on parallel accounting and multiple valuations",
        paragraphs: [
          "Many organizations need to report the same transactions under more than one accounting principle at once — statutory local GAAP alongside group IFRS, for instance, or different depreciation approaches for tax versus book purposes. The Universal Journal handles this through parallel ledgers within the same table structure, so each accounting principle's view is represented by its own set of values on related line items rather than by an entirely separate shadow system that has to be kept in sync manually.",
          "This is a meaningful improvement over approaches that relied on separate sets of books or extensive reconciliation between parallel systems, but it still requires deliberate design: deciding which ledgers are needed, which valuations apply to which ledger, and how depreciation, provisions, and other principle-specific postings are meant to differ across them. Getting this design wrong doesn't break the system, but it can produce parallel views that are technically populated yet don't actually reflect the accounting distinctions the organization needs.",
        ],
      },
      {
        heading: "Margin analysis without a parallel structure",
        paragraphs: [
          "Profitability data — the characteristics used to analyze margin by product, customer, or channel — can be carried on the same Universal Journal line item rather than existing purely in a separate profitability analysis structure that has to be reconciled back to the ledger independently. That doesn't eliminate the need to design profitability characteristics thoughtfully; it changes where the resulting data lives and how directly it ties back to the general ledger.",
          "The practical upshot for a margin report is that it can be trusted to tie to the ledger without a separate reconciliation exercise, provided the underlying postings were designed to carry the right characteristics in the first place — which returns, again, to the point that the benefit depends on deliberate design work, not merely on the new table structure existing.",
        ],
      },
      {
        heading: "Where new fields and extensibility fit in",
        paragraphs: [
          "Because the Universal Journal is a single, wide table, extending it with organization-specific fields is a more consequential decision than adding a custom field used to be in a smaller CO table — it affects every posting going forward and needs to be planned with the same rigor as any other core data model decision, not treated as a low-risk technical add-on.",
          "Organizations planning a migration should treat the question of what additional fields the Universal Journal needs to carry — beyond the standard financial and controlling dimensions — as part of the same design conversation as the chart of accounts and controlling structure, rather than as a later technical afterthought.",
        ],
      },
      {
        heading: "What extensibility governance should actually look like",
        paragraphs: [
          "Given how consequential a change to the Universal Journal's structure can be, organizations are well served by a lightweight but real governance process for any proposed addition — a business justification for the field, a check for whether an existing standard field already covers the need, and sign-off from whoever owns the overall data model design, not just the team requesting the change.",
          "The absence of this governance is how organizations end up, years later, with a Universal Journal carrying several custom fields nobody can confidently explain the original purpose of, each one adding a small amount of ongoing complexity to every single posting, indefinitely, because removing a field that might still be in use somewhere is far riskier than adding one was in the first place.",
        ],
      },
      {
        heading: "What this means for the people closing the books",
        paragraphs: [
          "For a controller reviewing the close, the practical implication of a well-designed Universal Journal is that a single line-item drill-down can answer a question that used to require pulling from two different reports and reconciling them by hand — why does this cost center's spend look high this month, and how does that flow into the margin on the product it supports. Both answers come from the same record.",
          "That convenience depends entirely on the underlying design decisions discussed above having been made deliberately. A Universal Journal populated by postings that weren't designed to carry meaningful cost center and profitability detail will answer the financial half of that question cleanly and leave the management accounting half just as opaque as it was before — the table is unified, but the information inside it isn't.",
        ],
      },
      {
        heading: "Why this doesn't happen automatically",
        paragraphs: [
          "None of this benefit is automatic simply by moving to S/4HANA. A migration that carries forward a chart of accounts and controlling structure designed for the old two-table model will not naturally produce a clean Universal Journal. Realizing the benefit requires deliberately designing the target data model — which is precisely why the process design work around a migration matters as much as the technical conversion itself.",
          "In practice, this means the most important work in a Universal Journal migration is rarely the technical conversion itself, which is largely governed by the migration tooling. It's the design conversation that decides what the resulting single table is actually going to represent — and that conversation has to happen before conversion, not be inferred from whatever happened to convert cleanly.",
        ],
      },
    ],
  },
  {
    slug: "greenfield-vs-brownfield-honest-comparison",
    title: "Greenfield vs. Brownfield: An Honest Comparison, Not a Sales Pitch",
    category: "Transformation",
    excerpt:
      "Three pathways to S/4HANA, three different balances of continuity and change. How to choose with facts instead of fashion.",
    author: "BelMav Editorial Team",
    readTime: "9 min read",
    sections: [
      {
        heading: "The question underneath the question",
        paragraphs: [
          "The greenfield-versus-brownfield decision is often framed as a technology choice, but it is really a question about your current system: how much of what exists today is genuinely valuable, and how much is complexity that accumulated by accident rather than by design.",
          "If your chart of accounts, processes, and customizations reflect deliberate, still-relevant business decisions, a brownfield conversion lets you carry that value forward efficiently. If they reflect years of unexamined workarounds, a greenfield rebuild may be the faster route to a system that's actually easier to run.",
        ],
      },
      {
        heading: "Why 'honest' needs to be the operating word here",
        paragraphs: [
          "Both pathways are sold, at times, in ways that flatter their own strengths and understate their own costs — greenfield presented as unambiguously more modern, brownfield presented as unambiguously lower-risk. Neither framing survives close contact with an actual project. Being genuinely useful to an organization making this decision means describing what each path actually costs, in the specific currencies that matter to that organization: finance stakeholder time, technical remediation effort, disruption to the people who close the books every month, and the risk of carrying forward — or failing to carry forward — real business value.",
        ],
      },
      {
        heading: "Greenfield's real cost",
        paragraphs: [
          "Greenfield is not simply 'more thorough' — it is a different kind of project, with a different kind of risk. The redesign work requires significant time from finance stakeholders, and without disciplined scope governance, a clean-slate project can slowly reabsorb the same complexity it was meant to eliminate, one 'special case' at a time.",
          "This cost shows up concretely in how long the design phase takes relative to the technical build. A greenfield project that treats design as a formality to move through quickly, so the 'real' technical work can start, tends to discover the missing decisions during testing instead — at which point they are considerably more expensive to make.",
        ],
      },
      {
        heading: "Brownfield's real cost",
        paragraphs: [
          "Brownfield is faster and less disruptive, but it is honest to say it does not fix what was already broken. Custom code that barely fit the old data model, processes that nobody loved but everybody tolerated — these come along for the ride unless explicitly addressed as part of the conversion.",
          "It is also worth being specific about what a brownfield conversion technically involves: a system conversion tool maps the existing chart of accounts, master data, and configuration into the new data model, including a mandatory step that migrates existing FI and CO data into Universal Journal line items. That migration step works cleanly when the source data is consistent; it inherits and sometimes amplifies inconsistencies when it isn't, which is why data quality remediation before conversion matters more in a brownfield project than it might seem to at first.",
        ],
      },
      {
        heading: "A third option worth considering",
        paragraphs: [
          "Selective Data Transition exists precisely because most organizations' answer to 'how much of our current system is worth keeping' is 'some of it, not all of it.' It allows a more surgical approach — redesigning where it matters, preserving where it doesn't.",
          "Technically, selective data transition is enabled by tooling that allows a more granular selection of what gets migrated and what gets rebuilt — company codes, historical data ranges, and specific configuration areas can be treated differently from each other, rather than the all-or-nothing choice a pure conversion or a pure rebuild implies. That flexibility is also its cost: it requires a more detailed transition plan than either of the other two pathways, because nothing about it is a single standard tool run.",
        ],
      },
      {
        heading: "The organizational change dimension, compared directly",
        paragraphs: [
          "Brownfield conversion is often described as low-disruption because the technical footprint of change is smaller, but that description understates the change management still required. Users are working in a system whose screens and processes look largely familiar, which can create a false sense that nothing has changed — right up until they encounter a process that behaves differently because the underlying data model does, and there was no formal training moment that flagged it.",
          "Greenfield forces the organizational change conversation to happen deliberately, because the new processes are visibly new and training has to be built for them from scratch. That upfront cost is real, but it comes with a corresponding benefit: nobody is surprised later by a quietly changed process they were told was unchanged.",
        ],
      },
      {
        heading: "How the technical path actually differs",
        paragraphs: [
          "A brownfield project runs a system conversion against the live production system's data and configuration — the existing chart of accounts, master data, and historical transactions all carry forward, checked and adjusted by pre-conversion analysis tools, then converted in a technical event that transforms the underlying data model while preserving business content.",
          "A greenfield project instead builds a new system from a blank configuration, into which master data and, selectively, historical balances are loaded fresh — closer in shape to a new implementation than to an upgrade, even though the source and target are technically the same SAP product line. The chart of accounts, organizational structure, and process configuration are designed from intent rather than inherited from history.",
        ],
      },
      {
        heading: "A concrete case where the two paths reach different destinations",
        paragraphs: [
          "Consider a manufacturer whose chart of accounts has accumulated dozens of near-duplicate cost accounts across different plants, each created years ago by a local finance lead solving a local problem, with no consistent naming or logic tying them together. A brownfield conversion carries every one of those accounts forward intact, technically valid but no easier to consolidate or analyze centrally than before. Group reporting still requires the same manual mapping exercise it always did, just running on newer infrastructure.",
          "A greenfield rebuild gives this same manufacturer the opportunity to design a single, coherent account structure that every plant maps into consistently, eliminating the duplication at its source. The cost is that every plant's local finance team has to be brought through why their historical account no longer exists and how their reporting maps to the new structure — a real change management effort, but one that directly addresses the problem the brownfield path would have simply carried forward.",
        ],
      },
      {
        heading: "Data migration: two different problems",
        paragraphs: [
          "In brownfield, the central data challenge is remediation: identifying and fixing master data and configuration issues in the existing system before conversion, because the conversion tooling will carry forward whatever is there, problems included. Pre-conversion readiness checks exist specifically to surface these issues, and the discipline of actually resolving them before the conversion event — rather than deferring them — is what determines how clean the resulting Universal Journal data is.",
          "In greenfield, the central data challenge is selection and mapping: deciding how much historical transactional detail to bring across at all, versus starting with clean opening balances and archiving history in a reporting-only system, and building the mapping logic from old master data structures to new ones. It is a different kind of effort — less about fixing what exists, more about deciding what's worth carrying forward in the first place.",
        ],
      },
      {
        heading: "Custom code: rebuild versus remediate",
        paragraphs: [
          "Brownfield conversion requires running existing custom code through compatibility checks against the new data model — code that reads directly from tables the Universal Journal has restructured typically needs adjustment, and the volume of that adjustment work is a direct function of how much custom code exists and how tightly it was written against old table structures.",
          "Greenfield sidesteps that specific remediation exercise by rebuilding custom functionality against the new data model from the start, but that is not automatically less work — it means every piece of custom functionality still genuinely needed has to be identified, justified, and rebuilt, rather than carried forward and merely checked for compatibility. The greenfield path trades a compatibility problem for a justification problem.",
        ],
      },
      {
        heading: "Skills and staffing: a difference worth planning for",
        paragraphs: [
          "The two pathways also draw on different mixes of skill from the project team. A brownfield conversion leans heavily on technical expertise in the conversion tooling, custom code remediation, and data quality analysis — deep familiarity with the existing system's quirks is a genuine asset. A greenfield implementation leans more heavily on process design expertise and change management capability, since there is comparatively less legacy-specific technical work and comparatively more work defining how the business should operate going forward.",
          "Organizations sometimes staff a project with the wrong mix for the pathway they chose — bringing in a large technical conversion team for a greenfield rebuild that actually needed more design and change facilitation capacity, or the reverse. Matching the staffing plan to the pathway, rather than to whatever team happens to be available, is a small decision that has an outsized effect on how smoothly the project runs.",
        ],
      },
      {
        heading: "Downtime and testing trade-offs",
        paragraphs: [
          "A brownfield conversion is typically a single, carefully rehearsed technical event with a defined downtime window, preceded by multiple test conversions to validate timing and data outcomes — the disruption is concentrated and schedulable, which is one of its more attractive features to a business worried about business continuity.",
          "A greenfield implementation spreads its disruption differently: less concentrated technical downtime, but a longer period of parallel operation, user acceptance testing against genuinely new processes, and organizational change management, because people are learning a redesigned way of working rather than a familiar process on a new technical foundation.",
        ],
      },
      {
        heading: "Cost profiles worth understanding, without inventing numbers",
        paragraphs: [
          "It is fair to say the two pathways tend to distribute their cost differently across a project's phases, even without attaching a fabricated percentage to either. Brownfield concentrates cost in the technical remediation and conversion activity — data quality fixes, custom code adjustment, conversion rehearsals — with comparatively lighter design and training cost. Greenfield concentrates cost earlier, in design and organizational change, and lighter in the technical conversion itself, since there is no legacy data structure being transformed in place.",
          "Neither distribution is inherently cheaper; they are simply different shapes, and the shape that fits a given organization depends on where it has more capacity to absorb effort — a technically strong IT function with limited finance bandwidth for redesign workshops will experience these two pathways very differently than the reverse.",
        ],
      },
      {
        heading: "Matching the pathway to the technical reality",
        paragraphs: [
          "None of this changes the evidence-based decision framework that should drive the initial choice — it simply means that once the pathway conversation moves from strategy into planning, the technical mechanics diverge sharply enough that the project plan, the testing strategy, and the risk register need to be built around the specific pathway chosen, not adapted from a generic template that assumes one path looks like the others.",
          "A team that has genuinely internalized these differences will plan a brownfield project around conversion rehearsals and data remediation sprints, and a greenfield project around design workshops and parallel-run testing, rather than running either one against a project plan borrowed from the other and hoping the differences work themselves out along the way.",
        ],
      },
    ],
  },
  {
    slug: "sap-rar-when-do-you-actually-need-it",
    title: "SAP RAR: When Do You Actually Need It?",
    category: "RAR",
    excerpt:
      "SAP RAR projects succeed when they deliver recognition logic that finance can explain—not just numbers the system produces.",
    author: "BelMav Editorial Team",
    readTime: "9 min read",
    sections: [
      {
        heading: "A question finance leaders ask too late",
        paragraphs: [
          "The question 'do we need SAP RAR' is often asked for the first time only after an auditor raises a concern about how a specific contract was recognized, or after a restated figure embarrasses the finance team in front of the board. Asking it proactively, as part of a periodic review of how the business is actually contracting with customers, is far less costly than asking it reactively in the middle of an audit finding.",
          "That proactive review doesn't need to be elaborate. It can be as simple as finance periodically sitting down with sales and product leadership to walk through how the last quarter's new contracts were structured, and asking whether the recognition treatment applied to them still fits comfortably within the current process, or whether it required more manual judgment than it used to.",
        ],
      },
      {
        heading: "The compliance requirement is universal; the tooling isn't",
        paragraphs: [
          "IFRS 15 and ASC 606 apply broadly, regardless of company size or system landscape. But the complexity of applying them varies enormously — and so does the case for implementing a dedicated revenue accounting engine like SAP RAR versus managing recognition through simpler means.",
          "The standards themselves — IFRS 15 and its US counterpart, ASC 606 — describe the same underlying model: identify the contract, identify the distinct performance obligations within it, determine the transaction price, allocate that price across the obligations based on standalone selling price, and recognize revenue as each obligation is satisfied. Every company subject to these standards has to apply this logic somewhere. The question RAR answers is not whether to apply it, but where — inside a dedicated engine designed for it, or through manual analysis and spreadsheet-based allocation.",
        ],
      },
      {
        heading: "Signals that point toward SAP RAR",
        paragraphs: [
          "Contracts that bundle multiple performance obligations with different recognition patterns. Revenue that needs to be recognized on a different timeline than it is billed — subscriptions, milestone-based services, multi-year licenses. A volume of contracts that has outgrown what a spreadsheet-based recognition model can handle without significant manual risk.",
          "Each of these signals shares a common thread: they describe situations where the timing and amount of revenue recognized in a period diverges materially and repeatedly from what gets billed or invoiced in that same period. The bigger that divergence, and the more contracts it applies to, the more a manual process is trying to do at scale what it was never designed to do.",
        ],
      },
      {
        heading: "Signals that suggest you may not need it yet",
        paragraphs: [
          "If your revenue is recognized essentially at the point of billing, with few or no multi-element arrangements, the operational complexity of RAR may outweigh its benefit. This is a legitimate answer, and one we're comfortable giving — not every organization needs every SAP capability, and the right advice sometimes points away from a bigger project, not toward one.",
          "It's also worth distinguishing 'not needed yet' from 'never needed.' A business model can shift — a services company that starts bundling implementation with a subscription, a product company that starts offering outcome-based contracts — in ways that quietly move an organization from the first category into the second. The right posture is not a one-time decision but a periodic sanity check against how the business is actually contracting with customers now, not how it did when the assessment was last done.",
        ],
      },
      {
        heading: "What the five-step model actually demands operationally",
        paragraphs: [
          "Applying the five-step model manually is genuinely feasible when contracts are simple and few. It becomes operationally difficult, not conceptually difficult, as volume and contract complexity grow — identifying distinct performance obligations within a bundled contract, determining standalone selling price for obligations that aren't sold separately, and tracking recognition against delivery for each obligation independently are all tasks that scale poorly in a spreadsheet, because each new contract type or amendment multiplies the manual analysis required.",
          "A dedicated recognition engine doesn't change what the standard requires; it changes how consistently and auditably the organization can apply it across a large and varied contract population, and how quickly it can respond when a contract is amended mid-stream — a scenario that often requires reallocating recognized and unrecognized amounts across obligations, a calculation that is genuinely hard to get right by hand at any scale beyond a handful of contracts.",
        ],
      },
      {
        heading: "Contract modifications: the case that breaks manual processes first",
        paragraphs: [
          "If there is a single scenario that most reliably exposes the limits of a manual recognition process, it is the mid-contract modification: a customer adds a module, extends a term, or renegotiates pricing partway through an existing arrangement. Under the five-step model, a modification can require treating the change as a separate contract, or as a modification of the existing one with a reallocation of remaining consideration across obligations — and which treatment applies depends on specific facts about the change that have to be assessed each time.",
          "Handling that assessment correctly, and then recalculating recognized and unrecognized revenue across every affected obligation, is exactly the kind of calculation that a dedicated engine is built to automate consistently. Doing it by hand is possible for a handful of contracts; it becomes a source of real error risk once modifications are happening regularly across a large contract book, because each one is easy to get subtly wrong in a way that only compounds over time.",
        ],
      },
      {
        heading: "Where RAR sits in the system landscape",
        paragraphs: [
          "SAP RAR typically sits downstream of the systems that capture the actual customer commitment — sales order processing, a subscription order management platform, or a billing engine like SAP BRIM — receiving contract and fulfillment information and applying recognition logic against it, then posting the resulting revenue to the general ledger.",
          "This means an RAR implementation is rarely a standalone finance project in practice; it requires clean, timely data from whatever system originates the contract and fulfillment events, and the quality of that upstream data has a direct bearing on how much manual intervention RAR ends up requiring downstream. An RAR project that treats itself as purely a finance configuration exercise, without addressing upstream data quality, tends to underdeliver.",
        ],
      },
      {
        heading: "Standalone selling price: the judgment call at the center of it all",
        paragraphs: [
          "Much of the five-step model's real difficulty concentrates in a single determination: standalone selling price for obligations that are never actually sold on their own. A software company bundling a license with implementation services and a year of support has to estimate what each piece would sell for independently, even if it never quotes them that way to a customer, because that estimate is what drives how the total contract price gets allocated across obligations with different recognition timing.",
          "This determination requires a defensible methodology — observable prices for similar standalone sales where they exist, cost-plus-margin or adjusted market estimates where they don't — applied consistently across the contract population rather than reconstructed differently for each deal. A dedicated engine doesn't make this judgment call for the organization, but it does enforce that whatever methodology is chosen gets applied the same way every time, which is precisely the consistency a manual, deal-by-deal process struggles to guarantee at scale.",
        ],
      },
      {
        heading: "What an implementation actually involves",
        paragraphs: [
          "Beyond configuring recognition rules, a realistic RAR implementation involves mapping the organization's actual contract types and performance obligations into the system's data model, determining standalone selling price methodologies for obligations that aren't independently priced, and building the interfaces that feed contract and fulfillment data in from source systems reliably.",
          "It also involves deciding how to handle the transition itself — existing contracts that were under a different recognition approach need to be brought into the new model, typically through a cutover exercise that reconstructs their recognition status as of a transition date, which is its own significant piece of work separate from configuring recognition logic going forward.",
        ],
      },
      {
        heading: "The cutover exercise, in more detail",
        paragraphs: [
          "Bringing existing contracts into a new recognition model at a defined transition date means reconstructing, for every open contract, how much has already been recognized, how much remains, and how that remainder should flow under the new methodology going forward. For an organization with a large book of long-term or multi-element contracts, this reconstruction is a substantial data and judgment exercise in its own right, often requiring decisions about practical expedients the standards allow for exactly this kind of transition.",
          "Underestimating this piece of the work is a common source of RAR project delay. Teams that plan for the ongoing configuration but treat the cutover as a footnote often find it consumes as much effort as the configuration itself, particularly when the existing contract population wasn't well documented under the prior approach.",
        ],
      },
      {
        heading: "The middle ground: not every RAR project needs full scope",
        paragraphs: [
          "Between 'manage recognition in a spreadsheet' and 'implement the full RAR data model across every contract type' sits a reasonable middle ground for some organizations: applying RAR to the subset of contracts that actually carry complexity — the bundled, milestone-based, or subscription arrangements — while continuing to handle simpler, point-in-time recognition through standard billing-to-revenue postings.",
          "This kind of phased or scoped approach is not a compromise to be embarrassed about. It matches the tool to where the complexity actually lives, rather than applying the same heavy machinery to contracts that never needed it.",
        ],
      },
      {
        heading: "A note on industry variation",
        paragraphs: [
          "The signals pointing toward or away from RAR play out differently across industries, even though the underlying standard is the same. A technology company selling term licenses with support and services will almost always find itself deep in multi-element recognition territory. A distributor selling physical goods with straightforward point-of-delivery transfer of control may reasonably conclude, industry-wide, that RAR's full data model is more than the business needs. Neither generalization should substitute for looking at the organization's own actual contracts, but they are a reasonable starting expectation for where the conversation is likely to land.",
        ],
      },
      {
        heading: "What auditors and finance leadership tend to ask first",
        paragraphs: [
          "Whichever way the decision goes, it should be able to withstand a fairly predictable set of questions from an auditor or from finance leadership: how is standalone selling price determined and how consistently is that methodology applied across similar obligations; how are contract modifications identified and handled; and how would the organization demonstrate, for any given contract, that recognized revenue matches what the standard actually requires rather than what was administratively convenient to post.",
          "An organization that can answer these questions confidently through a well-controlled manual process has a legitimate case for not implementing RAR yet. An organization that can only answer them by describing a process nobody fully trusts, or that depends on one or two people's institutional knowledge, has already identified its own answer — whether or not it has said so out loud yet.",
        ],
      },
      {
        heading: "Making the call without a sales agenda",
        paragraphs: [
          "The honest version of this advice cuts both ways: an organization with genuinely complex, high-volume multi-element contracts that is still managing recognition manually is carrying real audit and restatement risk, and probably needs RAR sooner rather than later. An organization without that complexity gains little from implementing it beyond what its current process already delivers, and the right recommendation there is to say so plainly, even when a bigger project would be the easier thing to sell.",
        ],
      },
    ],
  },
  {
    slug: "what-is-sap-brim-beyond-telecom",
    title: "What SAP BRIM Is — and Why It's No Longer Just for Telecom",
    category: "BRIM",
    excerpt:
      "New commercial models succeed or fail in the billing engine. Why SAP BRIM belongs in the business model conversation.",
    author: "BelMav Editorial Team",
    readTime: "9 min read",
    sections: [
      {
        heading: "The problem BRIM was built to solve",
        paragraphs: [
          "Traditional order-to-cash processes assume a relatively simple relationship: an order, a delivery, an invoice. Subscription and usage-based business models break that assumption — pricing can be tiered, usage-dependent, bundled, or renegotiated mid-contract, and billing volume can be enormous.",
          "SAP BRIM — combining Subscription Order Management, Convergent Charging, and Convergent Invoicing — was originally built for telecom operators facing exactly this problem at scale.",
          "It is worth appreciating just how poorly a standard order-to-cash process fits this world before looking at what replaces it. A single telecom customer might generate thousands of rateable usage events in a billing period, across voice, data, and value-added services, under a plan that can change mid-cycle — none of which maps naturally onto a process built around discrete sales orders and correspondingly discrete invoices. BRIM exists because that mismatch is not a minor inconvenience to work around with custom code; it is a fundamentally different processing problem that needed purpose-built components.",
        ],
      },
      {
        heading: "Why the same problem now shows up everywhere",
        paragraphs: [
          "Subscription and consumption-based pricing has spread well beyond telecom: software, industrial equipment sold as a service, energy and utilities, media, and increasingly manufacturing businesses moving toward outcome-based commercial models all face variations of the same billing complexity telecom solved for first.",
          "What ties these industries together isn't the product itself but the shape of the commercial relationship: a single customer contract that can generate many small, variable billing events over time, rather than one large event at the point of sale. Any business making that shift — from selling a thing once to charging for its use or its outcome repeatedly — runs into the same structural mismatch with an order-to-cash process designed around a single order and a single invoice.",
        ],
      },
      {
        heading: "A note on how quickly this can move for a growing business",
        paragraphs: [
          "A company doesn't need to look like a telecom operator to hit this wall — it can arrive there simply by succeeding at a new pricing model faster than its finance systems anticipated. A software company that launches a modest usage-based add-on to its core subscription can find, eighteen months later, that the add-on now drives a meaningful share of revenue and generates a volume of billing events the original order-to-cash process was never designed to absorb. The lesson is less about any specific threshold and more about the fact that this kind of complexity tends to arrive gradually and then suddenly, which is exactly when a billing architecture built for a simpler era starts to show real strain.",
        ],
      },
      {
        heading: "The finance angle, not just the billing angle",
        paragraphs: [
          "BRIM implementations are sometimes scoped as pure billing projects, which underestimates the work. Getting revenue recognition right — typically through integration with SAP RAR — is what turns a billing platform into a compliant, auditable finance capability, and it deserves the same design attention as the charging and invoicing logic itself.",
          "That underestimation tends to show up in a specific way: a BRIM project scoped and staffed almost entirely with billing and IT expertise, with finance involved only to receive whatever output the billing system produces. By the time finance discovers that the output doesn't cleanly support required revenue recognition, the charging and invoicing logic is often already built around assumptions that don't fit — a rework that could have been avoided by including finance in the design from the start.",
        ],
      },
      {
        heading: "The three components, and what each actually does",
        paragraphs: [
          "Subscription Order Management manages the commercial relationship itself — the subscription contract, its terms, upgrades, downgrades, and renewals — as a structured, changeable object rather than a one-time order. This is what allows a customer's plan to change mid-contract without requiring an entirely new order process each time.",
          "Convergent Charging is the rating engine: it takes usage and consumption data, often at high volume and in near real time, and applies pricing logic — tiered rates, bundled allowances, overage charges — to turn raw usage into priced charges. This is the component that has to handle scale gracefully, because usage-based models can generate enormous volumes of rateable events.",
          "Convergent Invoicing aggregates those priced charges, along with any one-time or recurring fees, into a single periodic invoice per customer, regardless of how many different charging events or product lines fed into it — the customer sees one bill, even though the pricing logic behind it may have run across many separate rating events.",
        ],
      },
      {
        heading: "Where FI-CA fits into the picture",
        paragraphs: [
          "Contract Accounts Receivable and Payable — FI-CA — is the sub-ledger that typically sits behind Convergent Invoicing, designed to handle high-volume, high-frequency postings in a way the standard accounts receivable ledger, built around a lower volume of larger invoices, isn't optimized for. It manages the customer account, payments, dunning, and collections at a volume and granularity that fits usage-based billing.",
          "This matters for a finance team evaluating a BRIM project because it means adopting BRIM typically means adopting a different receivables sub-ledger architecture as well, not just a new billing front end — with its own reconciliation and reporting considerations relative to the general ledger.",
        ],
      },
      {
        heading: "A scenario worth walking through",
        paragraphs: [
          "Consider an industrial equipment manufacturer moving from selling machines outright to charging customers based on units produced. Subscription Order Management captures the contract terms — the base fee, the per-unit rate, any minimum commitment. Sensors on the equipment feed usage data into Convergent Charging, which rates that usage against the contract terms in near real time. Convergent Invoicing consolidates the resulting charges, along with any maintenance fees on the same contract, into a single monthly bill, and FI-CA manages the resulting receivable.",
          "Every part of that chain has a finance dependency that has to be designed, not assumed. Revenue recognition needs to determine whether the per-unit charges are recognized as usage occurs or on some other pattern tied to the underlying performance obligation, which is a question RAR is typically brought in to answer. Getting this wrong doesn't just create a reporting inconvenience — it can misstate revenue in a way that misrepresents the business's actual performance under the new model.",
        ],
      },
      {
        heading: "What convergent charging has to get right the first time",
        paragraphs: [
          "Because Convergent Charging processes usage in high volume and often close to real time, errors in its pricing logic propagate quickly and at scale before anyone notices through a normal review cycle. A tiering rule that is off by one usage unit, or a bundled allowance configured against the wrong plan, doesn't produce one bad invoice — it can produce thousands of slightly wrong ones before the pattern is caught, which is a fundamentally different risk profile than a manual pricing error on a single large invoice.",
          "This is why testing a charging configuration thoroughly, against a wide range of realistic usage scenarios, deserves as much rigor as testing the financial postings themselves. Treating the rating engine as 'just billing logic' rather than as a component with direct, compounding financial consequences is one of the more common ways a BRIM project underestimates its own risk.",
        ],
      },
      {
        heading: "What changes for finance operationally",
        paragraphs: [
          "For finance, the operational shift is away from processing a comparatively small number of large invoices toward overseeing a comparatively enormous number of small, usage-driven ones, where the controls that matter shift from invoice-by-invoice review toward statistical and exception-based monitoring — watching for rating errors, unusual usage spikes, or systematic pricing misconfigurations rather than reviewing individual transactions.",
          "It also means revenue recognition has to keep pace with a much more dynamic contract population, where terms change mid-cycle more often than in a traditional order-based model — which is precisely why the integration with a recognition engine like SAP RAR, rather than a simplified billing-to-revenue posting, tends to be necessary once volume and contract complexity cross a certain threshold.",
        ],
      },
      {
        heading: "Why usage-based pricing is harder to govern than it looks",
        paragraphs: [
          "A fixed-price contract has one obvious control point: does the invoiced amount match the contract. A usage-based contract multiplies that control problem by however many rateable events the contract generates, and adds a layer most fixed-price contracts never face — is the underlying usage data itself accurate, before pricing logic is even applied to it. A sensor reporting incorrect consumption, or a rating rule misconfigured for one customer segment, can silently misstate revenue for months before anyone notices, because there is no single large invoice moment where someone naturally double-checks the number.",
          "This is why finance's control design for a BRIM implementation needs to include monitoring of the usage and rating layer itself, not just the resulting invoice and posting. Reconciling total rated usage against expected volume trends, and flagging statistical anomalies in charging output, becomes a genuine finance control activity in a usage-based model, in a way it simply wasn't in a traditional order-to-cash process.",
        ],
      },
      {
        heading: "Scoping a BRIM project honestly",
        paragraphs: [
          "A realistic BRIM scope includes finance requirements — recognition treatment, receivables architecture, reconciliation to the general ledger, reporting — as first-class design inputs alongside the charging and invoicing logic, reviewed by finance stakeholders at the same milestones as the commercial and technical design, not as a downstream consumer of decisions already made.",
          "It also means being honest about organizational readiness: a BRIM implementation is as much an operating model change for finance — new controls, new reconciliation patterns, new reporting cadence — as it is a technical implementation, and treating it purely as an IT project tends to produce a system that bills correctly but that finance struggles to operate confidently.",
        ],
      },
      {
        heading: "Signs a BRIM project is drifting toward billing-only scope",
        paragraphs: [
          "A few warning signs tend to show up early when finance has been treated as an afterthought: workshops on charging and rating logic that finance isn't invited to, a project plan where FI-CA and general ledger integration appear as a late-stage technical task rather than an early design decision, and a revenue recognition approach that is described as 'to be determined once the billing model is finalized' well past the point where that determination should have already shaped the billing model itself.",
          "None of these signs, individually, means a project is doomed — but together they describe a pattern where finance is positioned to inherit whatever the billing design produces, rather than to help shape it, and that pattern is exactly what tends to produce the rework described above.",
        ],
      },
      {
        heading: "Getting the sequencing right",
        paragraphs: [
          "The projects that go well tend to sequence the finance design work — recognition approach, receivables reconciliation, reporting requirements — in parallel with the charging and invoicing design, rather than after it, precisely because retrofitting finance requirements onto an already-built billing configuration is considerably more disruptive than designing for them from the outset.",
          "Practically, this means finance should have a seat at the same design milestones as the commercial and billing teams from the very first workshop, with revenue recognition treatment, receivables architecture, and reporting requirements treated as inputs to the charging and invoicing design rather than constraints discovered after it is already built.",
        ],
      },
    ],
  },
  {
    slug: "measuring-finance-transformation-without-vanity-metrics",
    title: "Measuring Finance Transformation Without Vanity Metrics",
    category: "SAP Finance",
    excerpt:
      "Generic industry benchmarks make for good slide decks and bad decisions. Here's how to define success measures that actually mean something for your organization.",
    author: "BelMav Editorial Team",
    readTime: "9 min read",
    sections: [
      {
        heading: "The problem with borrowed benchmarks",
        paragraphs: [
          "It is common to see finance transformation business cases built around industry-average statistics — a generic close-cycle benchmark, a generic percentage cost reduction. These numbers are rarely sourced from a comparable organization, and they tend to quietly become the target, even though nobody can fully explain where they came from.",
          "It is worth being specific about why this particular failure mode is so common: a generic statistic is easy to cite, sounds authoritative, and requires no internal measurement work to produce, whereas an organization-specific baseline requires someone to actually go measure how things work today. Under time pressure to produce a business case, the easy number tends to win, even though it answers a question — 'what does a typical organization experience' — that was never the question that mattered.",
        ],
      },
      {
        heading: "A note on why this discipline is uncomfortable at first",
        paragraphs: [
          "Measuring an organization's own baseline honestly requires a degree of candor that can feel uncomfortable, because it means documenting, in writing, exactly how much manual effort and workaround currently props up the close — information that some people involved may have preferred stayed informal. That discomfort is worth pushing through, because the alternative is a business case built on a foundation nobody can actually verify, which tends to become obvious, and costly, once the project is underway and the promised numbers don't reconcile with lived experience.",
        ],
      },
      {
        heading: "A better starting point: your own baseline",
        paragraphs: [
          "Before defining what 'better' looks like, it's worth precisely measuring what 'now' looks like: how long does the close actually take, broken down by activity; how many manual reconciliations exist and why; how much reporting is produced outside the core system because nobody fully trusts what's inside it.",
          "This baseline, specific to your organization, is a far more useful foundation for a business case than an externally sourced statistic — and it gives the project team something real to design against.",
          "Building this baseline honestly also means resisting the temptation to round it in a flattering direction. If the close takes eleven business days and involves three specific manual reconciliations run by two people who understand them, that specific, slightly uncomfortable picture is far more useful than a vaguer 'about two weeks, give or take,' because only the specific version tells the project exactly what has to change and what success will concretely look like.",
        ],
      },
      {
        heading: "The particular danger of a borrowed target in a board presentation",
        paragraphs: [
          "A borrowed benchmark does the most damage when it makes its way into a board or executive presentation before anyone has stress-tested whether it applies to this organization. Once a number like that has been presented upward as the expected outcome, walking it back later is a far more visible and uncomfortable conversation than simply never having cited it in the first place — which creates a quiet incentive to keep managing toward it even after internal analysis suggests it was never realistic.",
          "The discipline of building and presenting an organization-specific baseline instead protects against this exact trap. A target derived from the organization's own measured starting point is defensible on its own terms, and doesn't require anyone to later explain why an externally sourced number didn't pan out.",
        ],
      },
      {
        heading: "Qualitative outcomes are legitimate outcomes",
        paragraphs: [
          "Not every meaningful outcome reduces neatly to a percentage. 'Finance trusts the numbers without manual adjustment' or 'the close no longer depends on two specific people' are real, valuable outcomes — and honest ones, since they can be verified rather than merely asserted.",
          "The discipline that makes qualitative outcomes legitimate rather than a way of dodging accountability is specificity: 'finance trusts the numbers' is vague enough to mean nothing, but 'the margin report goes to the executive team without a manual adjustment step first' is a concrete, checkable claim. The difference between a legitimate qualitative outcome and a vague one is whether someone could actually verify, after the fact, whether it happened.",
        ],
      },
      {
        heading: "Why borrowed benchmarks feel so persuasive",
        paragraphs: [
          "Industry benchmarks carry an appealing kind of authority — they imply that someone, somewhere, has already validated what's achievable, which feels like it de-risks the business case. But a benchmark's average conceals an enormous range of underlying circumstances: company size, industry structure, system landscape, and process maturity all vary widely across whatever population produced the number, and there is rarely a way to know how comparable that population actually is to the organization citing it.",
          "There's also a subtler problem: once a borrowed benchmark appears in a business case, it tends to become the de facto target regardless of whether it was ever realistic for this organization's specific starting point. A team then finds itself managing toward a number nobody can defend the origin of, rather than toward an outcome it actually understands and owns.",
        ],
      },
      {
        heading: "Who should own the baseline measurement",
        paragraphs: [
          "The baseline is most credible when it is gathered by people close enough to the work to know where the real friction is, but independent enough from the eventual project team that they have no incentive to shade the numbers in a direction that makes a future business case look more compelling. In practice this often means finance leadership and controllership jointly own the measurement, with the project team as a consumer of the results rather than the author of them.",
          "This separation matters more than it might seem, because whoever gathers the baseline has some latitude in how they characterize what they find, and a baseline gathered by people with a stake in a particular outcome — wanting the case for a big project to look strong, or wanting to avoid revealing how much manual effort currently props up their own function — is vulnerable to quiet distortion in either direction.",
        ],
      },
      {
        heading: "Building a baseline that holds up",
        paragraphs: [
          "A credible baseline starts with time-based measurement of the actual close, activity by activity — not an estimate from memory, but a walkthrough with the people who do the work, capturing where time actually goes and which steps are sequential versus parallel, which are necessary and which exist to compensate for a data or system gap.",
          "It extends to counting things that are usually undercounted: the number of manual reconciliations that exist, who performs them, how long each takes, and — critically — why each one exists, because 'why' is what determines whether a given reconciliation is a target for elimination or a genuine accounting necessity that will remain regardless of the transformation.",
          "It should also capture the shadow reporting problem directly: how much analysis and reporting happens outside the core system, in spreadsheets built because nobody trusts what the system produces, and what specifically drives that distrust. This is often one of the most persuasive pieces of a business case, because it points at a concrete, fixable cause rather than a vague sense that things could be better.",
        ],
      },
      {
        heading: "A worked example: turning a vague ambition into a measurable one",
        paragraphs: [
          "Take a common starting ambition: 'we want a faster close.' On its own, that phrase cannot be designed against, because it doesn't say which activities should get faster or why they're currently slow. Turning it into something usable starts with the baseline walkthrough described above, which might reveal that three days of the current close are spent on FI/CO reconciliation, two days on manual intercompany matching, and the rest on activities that are already reasonably efficient.",
          "From there, the ambition becomes concrete: eliminate the FI/CO reconciliation days by redesigning the posting logic around the Universal Journal, and reduce the intercompany matching days by standardizing intercompany posting rules across entities. Each of those is a specific design decision the project can commit to, with a specific, checkable effect on the calendar — which is a fundamentally different kind of target than the vague ambition it replaced.",
        ],
      },
      {
        heading: "Choosing outcomes that can actually be designed for",
        paragraphs: [
          "An outcome is worth adopting as a success measure only if it can be traced back to a specific design decision the project is actually going to make. 'Shorter close' is not, by itself, designed for — 'eliminating the FI/CO reconciliation step by redesigning the chart of accounts around the Universal Journal' is a design decision with a traceable, testable effect on close duration.",
          "This discipline also protects against a common failure mode where a project achieves its literal target — the close did get shorter — through means nobody actually wanted, such as skipping a control that should have stayed in place. Tying the measure to the specific mechanism that's supposed to produce it makes that kind of hollow success much harder to mistake for the real thing.",
        ],
      },
      {
        heading: "Measuring qualitative outcomes without inventing numbers",
        paragraphs: [
          "A qualitative outcome can still be measured honestly without dressing it up as a fabricated statistic. 'The close no longer depends on two specific people' can be verified by checking whether the close ran successfully during those people's absence. 'Finance trusts the numbers' can be tracked by counting how often a report is challenged or manually re-derived before it's accepted, and watching that count fall over time.",
          "The point isn't to avoid all measurement of soft outcomes — it's to measure them through verifiable, specific proxies rather than through an invented percentage that implies more precision than actually exists.",
        ],
      },
      {
        heading: "Reporting progress honestly, including when it disappoints",
        paragraphs: [
          "A measurement approach built on an organization's own baseline has one more advantage that a borrowed benchmark doesn't: it can absorb bad news without discrediting the whole framework. If a specific reconciliation didn't get eliminated as planned, that's a concrete, explainable gap against a concrete target — not a vague miss against an average that was never really applicable in the first place, and not a reason to quietly stop measuring.",
          "It also means the people reporting progress can be specific about why a target was missed — a design decision that didn't get made in time, an interface that turned out to need more rework than planned — rather than reaching for a general explanation that doesn't actually help the project course-correct. Specific baselines invite specific accountability, in both directions.",
        ],
      },
      {
        heading: "Keeping the measurement framework alive after go-live",
        paragraphs: [
          "The final risk worth naming is that measurement often stops the moment the system goes live, as if the transformation were now complete by definition. The baseline comparison is actually most valuable in the months after go-live, when it is still possible to tell whether the redesigned close, the redesigned controlling structure, and the redesigned recognition process are delivering what they were designed to deliver — or whether old habits, and old workarounds, have quietly crept back in under new labels.",
          "Organizations that keep measuring against their own baseline for several cycles after go-live are the ones that can say, with confidence and specifics, what the transformation actually changed. Organizations that stop measuring at go-live are left, a year later, only able to say that a system was implemented — which was never actually the goal.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string) {
  return insights.find((i) => i.slug === slug);
}
