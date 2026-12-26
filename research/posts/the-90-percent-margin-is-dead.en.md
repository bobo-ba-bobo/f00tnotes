# The 90% Margin Is Dead: Why AI Doesn't Kill SaaS, It Rewrites Its Economics

Every SaaS company was built on a quiet miracle: serving one more customer cost almost nothing. That miracle produced 90% gross margins, free tiers, seat pricing, and a valuation language the whole industry learned to speak. AI ends the miracle. Every request now burns inference, every heavy user costs real money, and every agent that does a person's work deletes a seat. SaaS is not dying. Its economics are being rewritten underneath it, and most people are still reading the old numbers.

> AI / Business
> Reading Time: ~12 min
> Published: 2026-12-10

---

## Rundown

- The Original Form
- Every Request Now Has a Cost
- The Seat Inverts
- TAM Moves to the Payroll Budget
- The Moat Moves Outside the Product
- Fact vs. Narrative
- What Would Prove This Wrong

---

## The Original Form

SaaS, software sold as a subscription instead of a product you install and own, sounds like a distribution detail. It is not. The subscription created a financial structure, and that structure is what investors actually fell in love with.

It rested on three pillars. First, spend now and recover later: a company pays to acquire a customer today, then collects the money back over the next two or three years. A growing SaaS company therefore runs out of cash on purpose, and that loss is not a bad loss. Second, high marginal margin: once the software exists, serving one more customer costs almost nothing, so gross margin could reach 80 or 90 percent and profit exploded with scale. Third, revenue recurrence: this year's revenue became next year's floor. Predictability itself earned a valuation premium.

AI is shaking the second pillar. Not the subscription. Not the recurrence. The near-zero cost of serving one more customer. Almost everything confusing about AI software right now follows from that one crack.

The history can be told quickly. In the 1990s, companies tried hosting existing software for customers, but each customer needed a separate copy, so costs never fell. SaaS only worked once multi-tenancy arrived: one shared codebase and one shared infrastructure serving everyone at once. Salesforce turned that into a category in 1999. Amazon Web Services then collapsed the cost of starting a software company, product-led growth and usage-based pricing spread through the 2010s, and the 2022 correction punished growth-at-all-costs. Then AI arrived in three stages: a feature bolted on in 2023, a copilot assisting human work in 2024, and an agent doing the work itself from 2025.

Each stage looked like a product change. The third one is an economics change.

---

## Every Request Now Has a Cost

Traditional SaaS gross margin ran 75 to 85 percent, with the best companies approaching 90. That was possible because the marginal cost of one more customer was close to zero: a little storage, a little bandwidth, and the same code everyone else was already running.

An AI product does not work like that. Every request a user sends triggers inference, and inference is metered compute. When usage rises, cost rises with it. Observed gross margins for AI-native products are far lower and far more variable, roughly 40 to 70 percent depending on the category and how well the system is engineered. Benchmarks through 2026 kept landing in the same place: AI products averaging around the low 50s, improving, but structurally below classic software.

Three inversions follow.

Heavy users flip sides. Under a flat seat fee, your most active customer was your most profitable one. Under AI, that same customer may be your most expensive. The person who loves the product most can quietly become the person you lose money on.

Free tiers flip sides. Freemium used to be a distribution expense: free users cost almost nothing and some converted. Now free users generate real inference bills. A free tier is no longer marketing. It is cash outflow with a signup form attached.

Scale stops guaranteeing margin. Traditional SaaS got more profitable as it grew because fixed costs were spread over more revenue. AI products carry a variable cost on every unit of value delivered, so growth alone does not fix the margin. Engineering does, or model prices do.

That distinction is the diligence question. Two forces pull in opposite directions: products spend more reasoning tokens and run longer agent loops, pushing cost per request up, while the price of a given level of model capability keeps falling, and caching, batching, routing to smaller models, and quantization all help. So a low margin today is not automatically a broken business. The question is where the improvement comes from. If margin expands because the company engineered its own cost down, that can compound. If it expands only because the model vendor cut prices, every competitor receives the same gift on the same day. That is not a moat. It is weather.

This is also why ARR needs a second look. In classic SaaS, annual recurring revenue was close to locked-in revenue. When a large share of revenue is usage-based, ARR becomes closer to a forecast. The number did not get worse. Its meaning changed, and anyone reading it with the old meaning will misprice the company.

---

## The Seat Inverts

Seat pricing, charging a flat fee per person who uses the software, rests on a simple assumption: the number of people using the tool is proportional to the value delivered. More employees, more seats, more revenue. For twenty years that assumption was good enough.

An agent breaks it. If software performs the work instead of assisting the person, success means fewer people need seats. The better the product works, the less revenue it collects. The billing unit points in the opposite direction from the value.

The industry has produced four main responses, and each one trades the problem for a different problem.

Hybrid pricing pairs a base subscription with usage overage. It protects the vendor's margin, but customers cannot forecast the bill, so they hesitate to adopt the thing that might surprise them at month-end.

Credits wrap usage in an abstract unit. They hide the underlying cost structure, which is useful, until credits run out mid-task or quietly buy less than they used to. Credits are a loan against trust, and repeated run-out experiences collect on that loan as churn.

Outcome pricing charges per finished result: per resolved support ticket, per booked meeting, per processed claim. Intercom's Fin at $0.99 per outcome and Sierra's pay-for-resolution model are the cleanest examples. Alignment looks perfect until both sides have to agree on what counts as resolved, and until a failed attempt leaves the vendor holding the inference cost with no revenue to show for it.

The agent SKU sells an "AI employee" for a flat monthly fee. It is seat pricing in a costume, and it invites the most dangerous comparison in software: not against competing software, but against a human salary.

Here is the footnote most commentary skips. Seat pricing is logically broken and still alive, because procurement is not logic. Corporate buyers budget annually and want predictable fixed fees. An unpredictable usage invoice struggles to pass a purchasing department even when it is fairer. Microsoft still sells Copilot by the seat; Salesforce sells Agentforce through a mixture of user licenses, conversations, actions, and credits. The transition is real, and it is running far slower than the logic suggests.

So when a founder says "we price on outcomes, so alignment is perfect," the useful questions are boring ones. How many customers actually signed on those terms? How many measurement disputes have you had? Boring questions are where pricing models tell the truth.

---

## TAM Moves to the Payroll Budget

Traditional SaaS sold into the IT budget. Its TAM, the total market it could plausibly capture, was the money companies already spent on software. Services-as-software aims somewhere else: the payroll and outsourcing budgets. Instead of replacing a tool, it replaces work. The comparison stops being competing software and becomes a human hourly rate, a BPO contract, a consultancy invoice. On paper the market grows by tens of times.

Two traps wait inside that paper.

The first is TAM self-deception. "American legal payroll is trillions of dollars, and even one percent of that..." is not an argument. The thing that has to open is not a budget. It is an accountability structure. When the agent's output is wrong, who is responsible: the vendor, the customer, the human who was supposed to check? Until that is answered in a contract someone will sign, the payroll budget stays shut no matter how large it looks in a pitch deck.

The second trap is that you inherit the margin profile of a services business. Displacing labor does not eliminate humans; it moves them to the last twenty percent: review, exception handling, customer communication, the weird cases. That work persists as forward deployed engineers embedded with customers and operations teams behind the product. The financials start to resemble a services firm wearing SaaS clothing. Which is why revenue per employee now has to be read alongside gross margin. One number without the other is a costume check with the lights off.

The organization changes with it. Small teams generating large revenue are real. So is the opposite pattern: revenue velocity at historic highs, durability completely unverified, because the first renewal cycle has not happened yet. Speed is not quality. In this cycle, mistaking one for the other is the most expensive reading error available.

---

## The Moat Moves Outside the Product

AI commoditized some things and made others scarce, and the split is clean.

Commoditized: model capability itself, interface polish, feature velocity, prompt engineering, generic workflows, and increasingly the code. When building software gets cheap, the product stops being a defensive line. Features get replicated within six months, sometimes within a model release.

Newly scarce: proprietary data access, integration with legacy systems like hospital records, bank cores, and enterprise resource planning software, regulatory approval and audit readiness, distribution channels and existing customer relationships, permission to actually take action inside a customer's systems, and an in-house eval set with domain ground truth. Notice what these have in common. None of them is the product. The defensive line now sits outside it.

That redraws the map of winners and losers. Structurally disadvantaged: seat-based simple workflow tools with no proprietary data, outsourcing businesses that bill on headcount, thin interfaces wrapped around a model API, businesses dependent on search traffic, data-entry software, and late-stage point solutions getting squeezed by stack consolidation and AI absorption at once.

Structurally advantaged: the system of record that already holds the data, regulated-industry verticals where compliance is a barrier AI cannot replicate, proprietary data holders, the execution and integration layer that owns action rather than judgment, AI infrastructure and tooling that wins regardless of which application does, and the trust, security, and audit layer whose demand grows with adoption.

Then there is the counterattack early-stage investors most often underweight. Incumbent SaaS already holds distribution inside the customer, a signed procurement contract, the data the AI feature needs, and the ability to bundle the feature into an existing plan without booking separate revenue. Bundling can drive a startup's standalone price to zero without the incumbent ever building a better product.

So the seed question is simple to ask and hard to answer: what happens to this company if the incumbent gives this capability away free inside a bundle? If there is no answer, it is a feature, not a company. And the companion question: what does this company hold that cannot be bought with capital and time? If the answer is "our team moves fast," there is no moat. Speed is a tactic. It is not an asset.

---

## Fact vs. Narrative

A thesis is only useful if it separates what has been observed from what is still a story. As of late 2026, the honest split looks like this.

Substantially supported by evidence: AI products carry lower gross margins than traditional SaaS. Inference cost per unit of capability keeps falling. Hybrid pricing, subscription plus usage, has become the default for AI startups. Coding and customer support are verified categories where real revenue materializes. Time from zero to initial scale is the fastest in history. Declining search traffic is doing real damage to content-dependent businesses.

Still closer to narrative: outcome pricing becomes the standard, when most contracts remain fixed or hybrid. AI replaces SaaS, when evidence of actual revenue decline at major public SaaS companies remains weak; slowing growth and replacement are not the same thing. Payroll budgets shift to software at scale, when the direction is right but the pace is unproven and accountability is the bottleneck. The one-person unicorn, a high-salience story built on a tiny sample. AI ARR being equivalent in quality to traditional SaaS ARR, when churn data has not matured past the first renewal cycle. Agentic commerce reshaping distribution, when protocol competition is loud and transaction volume is still negligible.

The discipline is not to avoid narrative. Every investment is partly narrative. The discipline is to label it, and to write down the downside if the narrative turns out wrong.

---

## What Would Prove This Wrong

Three counter-scenarios deserve to be stated plainly, because if they play out, half of this piece is void.

First, inference cost becomes irrelevant. If token prices keep collapsing, AI cost of goods sold shrinks into a negligible line item like server hosting, margins return toward 85 percent, and today's pricing experiments become transitional artifacts. Under that scenario, penalizing low-margin companies today is the mistake; growth and retention matter more.

Second, procurement habits do not change. Buyers want predictable fixed fees, accounting runs on annual cycles, and conventions that took twenty years to build do not dissolve in three. Seat and fixed pricing keep dominating, AI gets absorbed as a feature inside them, and incumbents with distribution are the biggest winners.

Third, the trust bottleneck does not clear. Agents keep making mistakes, accountability is never resolved, payroll budgets never open, and AI stays a copilot. The services-as-software TAM argument collapses, and the safer money is in audit, permissions, and security.

The highest-probability outcome is that all three partially happen, in different categories at different speeds. So the practical stance is narrower than the headlines: monitor margin and pricing, but do not make declarations about them. Select on assets that hold their value under any scenario: proprietary data access, integration difficulty, distribution, and an accountability structure a customer can actually sign.

AI does not kill SaaS. It kills the assumption that software is free to serve. Everything else, the seat, the margin, the TAM slide, the metric language, is downstream of that.

---

## The Investor Footnote

Ten questions that carry most of the weight:

1. What is inference cost as a share of revenue, and what is the six-month trend?
2. Does margin improve from in-house optimization, or from waiting on model price cuts?
3. Is there any segment where cost scales with usage but price is flat?
4. What share of revenue is pilots, and what is the pilot-to-annual-contract conversion rate?
5. What share of work completes with no human intervention, and is that share rising?
6. Who is responsible when the output is wrong, and how is that written in the contract?
7. What asset cannot be bought with capital and time?
8. What happens if an incumbent gives this away in a bundle?
9. How many days to switch base models, and does the license permit this pricing model?
10. Is there an in-house eval set, and can improvement be shown numerically?

And the metric language, translated:

| Metric | Traditional reading | AI-era reading |
| --- | --- | --- |
| ARR | Effectively locked-in revenue | With usage pricing, closer to a forecast |
| NDR | Evidence of expansion | May just be usage growth, which also means cost growth |
| Gross margin | A near-fixed constant | The key variable to press on |
| Rule of 40 | Composite health metric | Not comparable across cost structures; a reference figure |
| CAC payback | Payback on gross profit | Variable, because gross profit is variable |

---

## References

- [Intercom Fin outcome pricing ($0.99 per outcome, checked 2026-12-15)](https://www.usebaseflow.com/blog/intercom-fin-pricing)
- [Sierra outcome-based pricing (checked 2026-11-29)](https://www.open.cx/blog/sierra-ai-pricing)
- [Zendesk AI per-resolution pricing (checked 2026-12-20)](https://asknumbat.com/blog/zendesk-ai-pricing/)
- [SaaS gross-margin benchmarks (Bessemer / KeyBanc surveys)](https://blog.nonoisemetrics.com/saas-gross-margin/)
- [LLM inference price curves: fixed-capability vs frontier](https://www.llms.blog/posts/the-two-price-curves-of-llm-api-pricing-why-fixed-capability-tokens-collapsed-while-the-frontier-held)
