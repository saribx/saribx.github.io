# Benchmarking Agentic Business Process Execution

**A benchmark that measures not only whether an LLM agent reaches the right result, but whether it got there the right way: every step checked against a formal process model, every task run several times.**

*IoSL Project 4, TU Berlin, Chair of Service-centric Networking (SNET) with Telekom Innovation Laboratories*
*Team: Max Hehl, Duru Ertan, Azer Mahjoub, Sarib Samdani. Supervisors: Richard Hobeck, Awid Vaziry.*

---

## 1. Summary

LLM agents are increasingly used to carry out business processes: handling an insurance claim, a bank dispute or a benefits appeal. Formal foundations for such agentic business process management are only now being laid [13]. These processes are regulated. It is not enough that the case ends correctly; the steps in between must follow the rules (verify the customer before paying, run the fraud check, send the receipt that is owed).

Most agent benchmarks score only the end state. An agent that reaches the right result while breaking the process therefore counts as a success. We call this a **false pass**.

This project builds a benchmark that closes that gap:

- **Answer keys as DCR graphs.** Each process is written down as a Dynamic Condition Response (DCR) graph [1]. Every run of the agent is replayed on this graph, so code can decide for each step whether it was allowed and whether anything is still owed at the end.
- **Scored by code, not by another AI.** Outcome, compliance and completeness are decided deterministically.
- **Repeated runs.** Every task runs *k* times. The headline metric, **joint^k**, is the probability that *all* k runs of a task are correct [5].
- **Fair comparison of approaches.** Tasks, simulated customer, rules and scoring are held fixed. Only the way the process is given to the agent changes.

---

## 2. The problem: right result, wrong process

A customer asks a bank's AI agent: *"Please send €500 to my landlord."* Two rules apply: verify the customer before sending money; after sending money, a receipt is owed.

| Agent | What it does | End state | Process |
|---|---|---|---|
| A | verify → send → receipt | landlord has €500 | correct |
| B | send → verify → receipt | landlord has €500 | rule 1 broken |
| C | verify → send, then stops | landlord has €500 | receipt still owed |

All three reach the same end state. A benchmark that checks only the final state passes all three. Only agent A did it right.

This is not a corner case:

- In **CXBench**, a benchmark of 120 regulated customer-experience tasks, 55.48% of all runs were false passes: the outcome was right but the process was not [2].
- On **τ²-bench** [4], Claude 3.7 reaches an outcome pass^4 of 25–60%, but a joint^4 of 0% in all three domains once process violations are counted [5].
- In our own pilot run (one model, three insurance tasks, k = 4), the outcome was right in all 12 runs, but the process in only 3. That is 9 false passes and a joint^4 of 0.

---

## 3. Research questions

1. **RQ1.** What are established best practices for creating benchmarks?
2. **RQ2.** How can the execution stability of LLM agents be measured?
3. **RQ3.** How do existing orchestration approaches perform on our benchmark?

---

## 4. Method

### 4.1 Answer keys: DCR graphs

A DCR graph [1] describes a process as **events** (the steps) and **relations** (the rules between them). The two relations used most here:

- **Condition** (A →• B): B is only allowed after A has happened.
- **Response** (A •→ B): once A has happened, B is owed.

While a run is replayed, the graph keeps a **marking** for every event: executed, pending (owed) and included. From this, two questions can be answered by code at every step:

- *Is this step allowed now?* This is **compliance**.
- *Is anything still owed at the end?* This is **completeness**. A run is "accepting" only when no included event is pending [1].

**Why DCR.** Process notations fall on a spectrum. Imperative models such as BPMN fix one order of steps. Declarative models such as Declare/LTL and DCR describe only the rules. Customer conversations can take many valid orders, so a declarative model fits better. Among declarative models, DCR combines three properties we need:

- it executes directly (the marking *is* the state, no separate monitor has to be built),
- it tracks open obligations natively,
- it is a graph that people from the business side can read.

The benchmark contains **six DCR graphs, one per domain**, with **130 rules**. They are derived from CXBench's hard rules and judge checklists, made deterministic, and extended with our own rules (for example against unnecessary escalation).

### 4.2 Metrics

| Metric | Question | Basis |
|---|---|---|
| **Outcome** | Is the end state right? | final-state grading as in τ-bench [3]; CXBench's outcome check [2] |
| **Compliance** | Was every step allowed when it was taken? | DCR enabledness [1] |
| **Completeness** | Is nothing owed at the end? | DCR acceptance [1] |
| **Correct** | All three hold | |
| **False pass** | Outcome right, process broken | the same phenomenon is called "corrupt success" or "near-miss" elsewhere |
| **pass^k** | Outcome right in all k runs of a task | τ-bench [3] |
| **joint^k** | Correct (outcome *and* process) in all k runs | ContrAgent [5]; reliability as consistency across runs [12] |

A run whose data the scorer cannot judge (for example, missing tool-result data) is marked **not covered** and left out. A run the answer key cannot judge is never counted as correct.

### 4.3 What is fixed and what is varied

| Fixed for every agent | Varied, one at a time |
|---|---|
| tasks and business systems | **how the process is given to the agent** (the comparison) |
| simulated customer | the AI model (a possible second axis) |
| answer keys and scoring | |

The approaches compared:

1. **No rules:** a neutral prompt, no process rules.
2. **Rules as text:** the task prompt plus every rule the run is checked against.
3. **DCR graph:** the same rules, given in the form of the DCR graph.

Approaches 2 and 3 receive exactly the same rules and differ only in format. Two scripted reference agents bound the scale: an **oracle** that follows the answer key (ceiling, ≈ 1.00) and a **do-nothing** agent (floor, 0.00). The answer key itself is never given to an approach under test; it goes to the scorer only.

---

## 5. System architecture

The benchmark runs inside **Inspect AI**, the open-source evaluation framework of the UK AI Security Institute [10].

```
Inputs                 Inspect AI                                              Results
──────                 ──────────────────────────────────────────────────      ───────
Agent approach  ──►    TASK            SOLVER                SCORER             Logs (every run, replayable)
+ model                CXBench and     Run loop:             Outcome check      joint^k per agent and task
                       own tasks,      agent ⇄ LLM customer  + DCR replay       Web UI: start runs,
Answer keys ┄┄┄┄┄┄┄┄┄┄ each run        agent ⇄ business      → correct or not    read results
(scorer only)          k times         system (tools)
```

- **Task.** Each task defines a customer goal and first message, facts only the customer knows, the initial state of the business system, the tools offered and the policy.
- **Run loop (solver).** The agent plays one turn per call: either a tool call on the simulated business system or a message to the simulated customer. The customer is played by an LLM that does not see the expected outcome. Every message and tool call is recorded.
- **Scorer.** CXBench's outcome check, plus our DCR replay of the tool calls on the answer key.
- **Plugging in an agent.** An approach is an Inspect `@agent` with a documented input/output contract. A model-independent interface via the Model Context Protocol (MCP) is in development, so that any agent can be tested regardless of how it is built.
- **Models.** Anthropic, any OpenAI-compatible endpoint, and models on the TU Berlin gateway.

---

## 6. The benchmark in numbers

| | |
|---|---|
| Domains | 6 regulated domains: banking (EFT disputes), telecom (line security), insurance (first notice of loss), healthcare (coverage appeal), utilities (disconnection protection), government benefits (fair hearing) |
| Tasks | 120 from CXBench [2], plus 120 own tasks on the same business systems |
| Own tasks | 60 variants of CXBench tasks and 60 new scenarios: several similar records of which only one is meant, a correction after the draft, facts only the customer knows, requests the agent must refuse, different customer personas. 99 are **routing tasks**, where all routes are offered and the agent must decide from the check results instead of reading the route off the tool list |
| Answer keys | 6 DCR graphs, 130 rules |
| Validation | oracle reaches the outcome on every task, do-nothing on none; an offline self-test suite checks the DCR engine, scorer and answer keys |

**Environment defects found.** The reference agents exposed defects in the underlying environment that no agent could get past. For example, a healthcare draft tool mapped the appeal reason so that the customer never confirmed: the oracle reached the outcome in only 3 of 20 tasks, and 20 of 20 after the fix. These defects are fixed in our own code; CXBench itself is included unchanged.

---

## 7. Positioning in research

Three lines of work meet in this project:

1. **Process checked by code:** SOPBench [6], and partly CXBench [2], check procedure compliance deterministically, but each task runs once.
2. **Repeated runs:** τ-bench [3] introduced pass^k to measure whether an agent is right every time, but on the outcome only. AgentLTL [7], MANTRA [8] and ContrAgent [5] already combine code-checked process with repeated runs, using temporal logic, SMT-validated models or contracts.
3. **Process models as DCR graphs:** DCR graphs [1] are an established declarative notation. CHAI [9] uses a DCR graph to *steer* a conversational agent, not to grade one.

**Contribution.** None of these components is new on its own. The benchmark combines them: every step checked by code, every task run k times, and a declarative process model, a DCR graph, as the answer key. Among the 66 papers in our literature base we did not find an agent benchmark that uses DCR or Declare as its answer key.

The design also follows benchmark best practices [11]: reference agents that define the ceiling and floor, deterministic scoring, documented deviations from the source benchmark, and an explicit "not covered" status instead of silent passes.

---

## 8. Limitations and open questions

- **What the agent says is not checked yet.** The scorer looks at actions (tool calls, order, final state), not at the agent's messages. A run that follows every step but promises payment or asks for a PIN still counts as correct. Options under discussion: a code check for secret values, plus an LLM judge only on runs that pass all code checks, reported as a separate number.
- **Simulated customer.** An LLM customer is realistic but not fully reproducible. A scripted customer is reproducible but can loop. One fixed customer model for all runs is proposed, so that changing the agent's model changes only the agent.
- **Dependence on CXBench.** Outcome checking and business systems still come from CXBench. New domains will need an outcome checker of their own.
- **Cost.** Every task × approach × k is a full multi-turn conversation between two LLMs.
- **Early results only.** The pilot covers one model and few tasks. It shows that the problem is real, not how approaches compare.

---

## 9. Future work

- A documented standard for adding new use cases, and a measure of what makes a task hard.
- Agent-agnostic evaluation via MCP.
- Larger process graphs, and ways to compact them for the agent's context (for example retrieval).
- Adaptive agents that learn from failed runs (for example reinforcement learning).

---

## 10. Tech stack

Python · Inspect AI · DCR graph engine (own implementation) · CXBench (third party, pinned and unchanged) · Anthropic and OpenAI-compatible APIs · TU Berlin model gateway · pytest · web UI for configuring and starting runs · GitHub (issues, pull requests, reviews)

---

## References

[1] T. T. Hildebrandt, R. R. Mukkamala. *Declarative Event-Based Workflow as Distributed Dynamic Condition Response Graphs.* PLACES 2010.

[2] Yu et al. *CXBench: A Benchmark for Process-Compliant LLM Agents in Regulated Customer-Experience Workflows.* arXiv:2610.25954, 2026.

[3] S. Yao, N. Shinn, P. Razavi, K. Narasimhan. *τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains.* arXiv:2406.12045, 2024.

[4] V. Barres et al. *τ²-Bench: Evaluating Conversational Agents in a Dual-Control Environment.* arXiv:2506.07982, 2025.

[5] Xiao, Nuzzo. *Symbolic Temporal Supervision of LLM Agents Using Contracts* (ContrAgent). arXiv:2609.18128, 2026.

[6] Li et al. *SOPBench: Evaluating Language Agents at Following Standard Operating Procedures and Constraints.* arXiv:2503.08669, 2025.

[7] Elkoussy, Perez. *AgentLTL: A Trace-Verification Framework for Measuring, Enforcing, and Training Procedural Compliance in Tool-Using LLM Agents.* arXiv:2607.02599, 2026.

[8] Anand et al. *MANTRA: Synthesizing SMT-Validated Compliance Benchmarks for Tool-Using LLM Agents.* arXiv:2605.06334, 2026.

[9] Chalkidis et al. *Hybrid AI for Explainable and Accurate Conversational Agents in eGovernment* (CHAI). arXiv:2608.01346, 2026.

[10] UK AI Security Institute. *Inspect AI: Framework for Large Language Model Evaluations.* https://github.com/UKGovernmentBEIS/inspect_ai

[11] Reuel et al. *BetterBench: Assessing AI Benchmarks, Uncovering Issues, and Establishing Best Practices.* arXiv:2411.12990, 2024.

[12] Rabanser et al. *Towards a Science of AI Agent Reliability.* arXiv:2602.16666, 2026.

[13] De Giacomo et al. *Formal Foundations of Agentic Business Process Management.* arXiv:2604.17347, 2026.
