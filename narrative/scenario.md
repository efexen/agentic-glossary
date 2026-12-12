# One order, one receipt

Order 1042 paid successfully. The receipt service timed out waiting for the mail provider and retried. The buyer got two receipts. The coding agent is changing that service, not sending the mail. Start inside the repair, not at the incident.

I. Ask for a regression test that loses the first acknowledgement.
II. Read receipts.py. Line 18 creates a key inside the retry loop. Look up the provider’s deduplication contract.
III. Reduce the trace, check permissions and delegate a search for other senders. Reproduce the timeout with a test clock and fake inbox.
IV. Preserve the goal and recover the decision to reuse one delivery key per receipt.
V. Patch, reproduce the lost acknowledgement, and count deliveries independently. Revise using the failure; stop at one delivery for review or escalate if stuck or out of budget.
VI. Reveal the support signal and intent: one delivery despite a retry within the provider’s window. Follow a canary back to live delivery counts.

Fictional example. The provider honours the same key within its retention window. The key identifies one logical receipt, not every future message for that order.
