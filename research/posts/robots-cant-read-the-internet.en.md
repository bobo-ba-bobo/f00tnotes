# Robots Can't Read the Internet: Why the Robot Foundation Model Wars Will Be Won on Data

The industry is pouring its best capital and talent into humanoid hardware and ever-smarter robot models. This is the wrong bet. In RFM, the model is the layer that commoditizes fast, exactly as it did in LLMs, and the hardware is the layer that only burns capital. The one layer that compounds over time and that no one can copy is physical interaction data. The winners of this cycle will not be the company that built the best-walking robot or the smartest model. They will be the company that accumulated the most real-world data.

> Robotics / Physical AI
> Reading Time: ~8 min
> Published: 2026-06-29

---

## Rundown

- Every Robot Wakes Up Data-Starved
- The Three Camps, and Where the Money Is Flowing
- The Model Is Already Commoditizing
- Hardware Burns, It Does Not Own
- The Data Problem
- Can robot data have a foundry?
- Where Korea Should Bet

---

## Every Robot Wakes Up Data-Starved

LLMs were born on top of a vast pre-existing training set: the internet. Text had been accumulating in digital form for decades, and the model simply ate it. Robots have no such luck. The action data for a robot picking up an object, seating a cable, or cleaning an unfamiliar kitchen barely exists online. Someone has to create it, one teleoperated demonstration at a time.

Open X-Embodiment brought together data from 22 robots. A token and a robot trajectory have different units. Comparing their raw counts tells us little about what a model learns. A useful measure is how many distinct failures the dataset covers on the target hardware.

The industry's standard answer is that as models get better, data efficiency improves and the problem resolves itself. This piece argues the reverse. The model is the commodity. The data is the moat. And the ratio of attention flowing to each of them right now is the single most mispriced thing in the RFM stack.

---

## The Three Camps, and Where the Money Is Flowing

I divide the market by what a buyer pays for. A policy developer sells a capability, an integrated manufacturer delivers a working machine, and a data supplier records demonstrations and failures. One company can operate in several layers.

```
Raw demo data -> [data infra] -> [model] -> [hardware] -> real-world action
                   Data          PI/Skild   Figure/1X
                 (mid capital eff) (compute-bound) (CapEx explodes)
```

Figure announced more than $1 billion in Series C commitments at a $39 billion post-money valuation. That price captures investor expectations. How much of that value depends on hardware, and how much depends on learning from machines already at work?

These are precisely the two layers most exposed to commoditization. The model layer is becoming something everyone can buy at the same quality, and the hardware layer only burns capital without preventing copying. The industry is sprinting toward the parts of the stack that are about to stop being defensible.

---

## The Model Is Already Commoditizing

The model layer is the one people point to when they say "the robot AI." It is also the layer standardizing fastest.

Physical Intelligence reports that π0.5 completed tasks in homes outside its training set. That shows transfer under the conditions of the study. It leaves open how often a deployment needs human intervention.

Shared datasets such as Open X-Embodiment give more teams a starting point. I expect that to make a generic demonstration less valuable over time.

This is the textbook shape of commoditization: a capability that was scarce and bespoke becomes abundant and standardized. Just as reasoning did in LLMs, the generalization ability of a robot policy is becoming table stakes. A startup whose only edge is model capability is building on a layer that the next foundation model release will partly absorb, for free, for everyone. Worse, model-only companies are compute-bound and capital-inefficient. Expensive to run, impossible to own. The worst combination in the stack.

---

## Hardware Burns, It Does Not Own

Vertical integration is dangerous in a different way. Software at least has low marginal cost; hardware burns the capital itself.

Figure reports more than 1,250 hours of runtime and over 90,000 parts loaded at BMW. Those are production figures from the supplier. They say little about the cost per part without downtime, staffing and maintenance costs.

The next question is whether each shift makes the next deployment cheaper. A manufacturer that cannot reuse the data may have to pay for the same lesson at every new plant.

If the model is commoditizing and the hardware just burns capital, a question remains. What is the one thing the model, however good it gets, structurally cannot absorb?

---

## The Data Problem

It cannot absorb your data. More precisely, it cannot absorb the record of what your specific robot learned handling your specific parts on your specific factory floor over months. That is data, and it has a property no other layer has: it compounds.

Every other layer is roughly as good on day one as on day five hundred. A model's generalization does not get smarter for having run a year. Hardware only wears down with use. But a data asset is unconditionally more valuable on day five hundred than on day one, because it now holds five hundred days of demonstrations, failures and corrections, edge cases, and domain specifics that no competitor can copy. Data is the only layer where time is an asset instead of a liability.

The kinds of physical data matter, too. Teleoperated demonstrations are the most expensive and accurate, made by hand. Simulation data is cheap and mass-produced but has to cross the Sim2Real gap before it is usable. Field-operation logs are the data a deployed robot generates by itself every day, owned by that company alone. The genuinely hard, still-unsolved problem is how to collect, clean, and fuse these three inside one model. Dumping demonstration video into a vector store does not solve it. You have to decide what to keep as a demonstration and what to discard, how to bridge the distribution gap between simulation and reality, and how to retrain a new task in minutes rather than days. This is real infrastructure, and it is badly under-built relative to its importance, precisely because the field's attention is pointed at the layers that demo well.

Consider a gripper that drops a wet part. A video shows the drop. A synchronized record of force, angle and the operator’s correction can show what to change.

That distinction is the starting point for a data supplier.

---

## Can robot data have a foundry?

TechCrunch reported in May 2026 that Samsung Venture Investment led a $27 million seed round in Config. Its stated goal was to scale collection in Seoul and Vietnam to one million hours. That was a target, not a reported dataset size. The foundry analogy raises a question of trust. The factory has to trust the supplier with sensitive production details.

Start with the contract. Who owns the raw logs? Can a correction learned on one line be used on another? Who pays to label an unusual failure?

If each buyer requires complete isolation, the supplier sells hours of collection. If buyers permit reuse of anonymized patterns, the supplier could build an asset that gets more valuable with each shift.

I would look for evidence that the next customer reaches production faster.

---

## Where Korea Should Bet

If the thesis holds, a few things follow, and most of them cut against where attention is currently pointed.

For builders: stop trying to win on the layers the foundation labs will own. A better-walking robot and a smarter general policy are depreciating assets. On that layer, the next model release is your competitor, and it ships for free. Put the engineering into the layer that compounds. An application layer built on data collected and labeled from Korean manufacturing floors (semiconductor back-end, displays, batteries), fine-tuning a model from RLWRLD or Physical Intelligence on top. Sim2real bridge tooling that connects simulation to real data. Teleoperation and data-collection SaaS for robot OEMs. This is where capital efficiency is good and the barrier to entry accrues as data.

For investors: discount the model-layer and hardware-layer pitches and underwrite the compounding. The sharpest question to ask any RFM company is this: when the underlying model doubles in capability and halves in price next year, does that make you stronger or does it erase your edge? A company whose edge is model capability gets eroded by that release. A company accumulating proprietary data gets a free upgrade laid on top of a moat the upgrade cannot touch. The first kind rents its advantage from a lab. The second owns what the lab will never have: the compounding record of one specific floor.

The model layer is where the magic appears to happen, and that is exactly why it is commoditizing. The hardware layer is where the demos dazzle, and that is exactly why it burns capital. The data layer is unglamorous, under-funded, and technically unfinished. And it is the only layer in the stack where time is on your side. Foundation models will keep getting smarter, cheaper, and more alike. The one thing they will never do is remember your factory for you. That is the layer left standing, and almost no one is building it as if the company's life depended on it. The ones who do are the ones still here after the model beneath them becomes a commodity.


## Sources and scope

These sources document the technical examples and company disclosures. The investment conclusions are my own. Prices can change.

- [Open X-Embodiment • Data across 22 robots](https://arxiv.org/abs/2310.08864)
- [Physical Intelligence • π0.5 in unfamiliar homes](https://www.pi.website/blog/pi05)
- [Figure • Series C terms](https://www.figure.ai/news/series-c)
- [Figure • Production deployment at BMW](https://www.figure.ai/news/production-at-bmw)

## References

- [Open X-Embodiment Collaboration, "Open X-Embodiment: Robotic Learning Datasets and RT-X Models" (2023)](https://arxiv.org/html/2310.08864v1)
- [Physical Intelligence, pi0 paper summary (Oct 2024)](https://ai.noblerworks.com/papers/robotics/124-pi0/summary/)
- [Figure AI valuation history: Series B Feb 2024, Series C Sep 2025](https://humanoid.observer/companies/figure-ai/)
- [Skild AI Series C, Jan 2026](https://thecitingcompany.com/funding/skild-ai)
- [Physical Intelligence funding history](https://preipodata.com/physical-intelligence/)
- [Carbon Robotics, Carbon AI / Large Plant Model](https://carbonrobotics.com/carbon-ai)
- [TechCrunch, "Korea's biggest manufacturers back Config, the TSMC of robot data" (2026-05-11)](https://techcrunch.com/2026/05/11/koreas-biggest-manufacturers-back-config-the-tsmc-of-robot-data/)
