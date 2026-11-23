# Daftar Soal Pembuktian (*Natural Deduction*) - Computational Logic (Deeba Kannan)

## A. Propositional Logic (Logika Proposisional)

**1. [The Rules for Conjunction](http://www.youtube.com/watch?v=vbXz1K_oqU8)**
* $p \land q, \, r \vdash q \land r$ `[00:02:53]`
* $p \land q \land r, \, s \land t \vdash q \land s$ `[00:05:28]`

**2. [Rule for Disjunction](https://www.youtube.com/watch?v=NoRXeCKOH_s)**
* $p \lor q \vdash q \lor p$ `[00:03:58]`

**3. [Rule for Implication](http://www.youtube.com/watch?v=113CVFwWSG4)**
* $(p \land q) \rightarrow r \vdash p \rightarrow (q \rightarrow r)$ `[00:02:20]`
* $p, \, p \rightarrow q, \, p \rightarrow (q \rightarrow r) \vdash r$ `[00:06:11]`

**4. [To Prove the Equivalence Using Natural Deduction](http://www.youtube.com/watch?v=PKzaykYhQoU)**
* $p \rightarrow (q \rightarrow r) \dashv\vdash (p \land q) \rightarrow r$ *(pembuktian dua arah)* `[00:01:56]`

**5. [Example 1 Natural Deduction](http://www.youtube.com/watch?v=-L16vbBWhIo)**
* $\neg p \rightarrow p \vdash p$ `[00:00:08]`
* $(p \land q) \lor (p \land r) \vdash p \land (q \lor r)$ `[00:04:17]`

**6. [Rule for Negation](http://www.youtube.com/watch?v=pTjqKMH_V_o)**
* $\neg p \rightarrow p \vdash p$ `[00:02:27]`

**7. [Derived Rules](http://www.youtube.com/watch?v=mrEmUf7YSz4)**
* **Modus Tollens:** $p \rightarrow q, \, \neg q \vdash \neg p$ `[00:00:43]`
* **Proof by Contradiction:** $\neg p \rightarrow \bot \vdash p$ `[00:04:43]`
* **Double Negation Insertion:** $p \vdash \neg\neg p$ `[00:06:20]`
* **Law of Excluded Middle:** $\vdash p \lor \neg p$ `[00:07:57]`

**8. [Example for Modus Tollens](http://www.youtube.com/watch?v=lhWxr8K34tk)**
* $p \rightarrow (q \rightarrow r), \, p, \, \neg r \vdash \neg q$ `[00:00:46]`
* $p \rightarrow q \vdash \neg q \rightarrow \neg p$ `[00:02:10]`
