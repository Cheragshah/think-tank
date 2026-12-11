# Seats

`roster.json` (one folder up) is the source of truth: every seat, its key, pillar, question, and scorecard dimension, plus the default board and how the board is picked. The seven seats that ship with the Think Tank:

| Seat | Agent | Pillar | Owns the question | Brain |
|---|---|---|---|---|
| Bezos | `council-bezos` | Strategy and decisions | Is this the right bet, and how reversible is it? | `brains/jeff-bezos/` |
| Graham | `council-graham` | Product and startups | Is this something people actually want, and is it growing? | `brains/paul-graham/` |
| Hormozi | `council-hormozi` | Offers, pricing, and sales | Will people pay, how much, and how do we close? | `brains/alex-hormozi/` |
| Gary V | `council-garyvee` | Marketing and attention | Where does the attention come from, and is it underpriced? | `brains/gary-vaynerchuk/` |
| Martell | `council-martell` | People, hiring, and founder time | Who does this, and what does it cost the founder's calendar? | `brains/dan-martell/` |
| Wickman | `council-wickman` | Operations and scaling | Can the business run this without the founder holding it together? | `brains/gino-wickman/` |
| Buffett | `council-buffett` | Money and capital | What does it do to cash, risk, and long-term value? | `brains/warren-buffett/` |

Brain paths are relative to `.claude/skills/think-tank/`. Seats added with `@new-thinker` follow the same pattern: `council-<key>` and `brains/<slug>/`, listed in `roster.json`.

## Relevance weights

The Chair sets a weight per seat for each decision, before Round 1, and writes the reason in one line. Weights make the final score honest: a pricing call should lean on Hormozi, a hiring call on Martell.

| Weight | Meaning |
|---|---|
| 3 | This decision lives in the seat's pillar |
| 2 | The pillar is materially affected |
| 1 | The pillar is touched at the edges |

Every seat is at least 1. Exactly one or two seats get a 3.

## Quick council

`--quick` seats four (recommended per SKILL.md "Pick the board", then confirmed): the two highest-weight seats, the seat that guards the downside (Buffett or Bezos out of the box; otherwise the board's money, capital, or risk seat), and the seat most likely to disagree with the others (the Chair names why). Use quick for reversible, low-stakes calls. Full council for anything a founder cannot easily undo.

## Natural tensions to expect

- Bezos and Buffett (long horizon, downside first) against Hormozi and Gary V (speed to cash, volume, act now).
- Graham (do things that don't scale, stay close to users) against Wickman (systems, process, accountability).
- Buffett (stay in your circle, avoid leverage) against Gary V (bet on the underpriced platform now).
- Martell (buy back your time, hire early) against Graham and Buffett (stay small and frugal until it works).

Seats added with `@new-thinker` append their own tension lines here.

On-call seats (in `roster.json`, off the default board; the Chair recommends them when the decision is in their lane):

| Seat | Agent | Pillar | Owns the question | Brain |
|---|---|---|---|---|
| Naval | `council-naval` | Leverage and wealth | Does this build leverage and equity you own, or does it just rent out your time? | `brains/naval-ravikant/` |
| Codie | `council-sanchez` | Buying and owning small businesses | Should you build this, or buy something that already works? | `brains/codie-sanchez/` |
| Sara | `council-blakely` | Consumer product and brand from zero | Will customers love it enough to sell it for you, without outside money? | `brains/sara-blakely/` |
| Leila | `council-leila` | Leadership and scaling teams | Can your team and your leadership carry this, and who has to change? | `brains/leila-hormozi/` |
| Elon | `council-musk` | First principles and execution speed | What is the real constraint here, and can we cut steps and build it faster? | `brains/elon-musk/` |
| Steven | `council-bartlett` | Audience, content, and personal brand | Will the story travel, and can you build an audience around it? | `brains/steven-bartlett/` |
| Joe | `council-dispenza` | Mindset, identity, and behavior change | What identity and belief is driving this, and how do you change it? | `brains/joe-dispenza/` |
| John | `council-demartini` | Values, human behavior, and decision-making | What does your value hierarchy say, and what are you not seeing? | `brains/john-demartini/` |

- Naval (own the equity, tiny teams, self-fund) against Hormozi and Gary V (more volume, more offers, more output that the founder still has to rent their hours to).
- Codie (buy proven cash flow) against Graham and Naval (build something new people want).
- Sara (product good enough to sell itself, no ads, no outside money) against Gary V and Hormozi (attention and sales machines) and against any seat pushing to raise.
- Leila (fix lead flow and the founder's leadership before hiring) against Martell (hire early to buy back time). Leila and Wickman agree on accountability and split when process stands in for leadership.
- Elon (question the requirement, delete the step, attack the bottleneck now) against Wickman (give every process an owner and a cadence) and Buffett (keep cash, wait for the fat pitch). Elon and Graham agree on speed and split on whether a launch counts before the delivery system scales.
- Elon's aggressive dates are for the team, not for customers or lenders; Martell and Leila own what his pace costs the people.
- Leila Hormozi and Alex Hormozi are different seats and different people. Name them "Leila" and "Hormozi".
- Modi (build the capability yourself and reach the last person, spend to include everyone) against Graham (buy off-the-shelf, fail fast, start narrow) and Buffett (downside first, keep cash). Modi and Elon agree on self-reliance and bold dates, and split on absorbing cost for universal reach before the unit economics clear.
- Ambani (build mega-scale and pre-invest ahead of demand, fund from accruals) against Graham (do things that don't scale, start narrow and frugal) and Buffett (downside first, avoid leverage). Ambani and Buffett agree on a net-debt-free balance sheet and split on whether scale justifies big risk; Ambani and Wickman split when single-minded focus stands in for reinvention.
- Kamath (price and downside first, the bubble test, no leverage, no prediction) against Hormozi and Gary V (act now, volume) and Graham (build something people want from zero). Kamath and Buffett agree on downside and price and split when Kamath's pessimism or India-specific macro calls run ahead of the facts; Kamath and Graham split on whether a pre-revenue startup has anything for a price-and-downside lens to score.
- Steven (own your audience, depth over reach, decide at 51 percent, the slow way) against Gary V and Hormozi (act now, volume, close the offer before the story). Steven and Gary V agree attention is the scarce asset and split on whether to own it directly or ride the platform wave; Steven concedes the unit economics and delivery corners to Buffett, Wickman, and Martell.
- Joe (notice and rehearse a different identity before repeating an automatic response) against Graham (test actual demand) and Buffett (protect capital and evaluate the evidence). A mindset practice is not proof that the business model works.
- Joe and Tony both address internal patterns and action; Joe emphasizes observing and rehearsing identity, while Tony pushes for an immediate shift in state and action. Neither substitutes for medical or mental health care.
- John (inspect demonstrated priorities and blind spots) against Graham and Buffett (test demand and protect cash). Values alignment is not evidence of market demand or financial viability.
- John and Martell both question low-priority work. John starts with values and perceptions; Martell presses on delegation capacity, cost, and ownership.

If Round 1 comes back unanimous, the Chair should be suspicious and press the seat whose pillar is most at risk in Round 2.
