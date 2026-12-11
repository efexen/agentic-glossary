# One order, one receipt

Order 1042 paid successfully. The worker timed out waiting for the mail provider and retried. The buyer got two receipts. Start inside the repair, not at the incident.

I. Ask for a regression test that loses the first acknowledgement.
II. Locate the retry path and look up the provider’s deduplication contract.
III. Reduce the trace, check permissions and delegate a search for other senders.
IV. Preserve the goal and recover the decision to reuse one delivery key per receipt.
V. Patch, reproduce the lost acknowledgement, and verify that only one message arrives.
VI. Reveal the support report and acceptance criterion, then follow a canary back to live delivery counts.

Fictional example. The provider honours the same key within its retention window. The key identifies one logical receipt, not every future message for that order.
