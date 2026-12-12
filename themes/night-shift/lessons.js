// Short legends and outcomes for the miniature. Definitions, the running case,
// field notes, links and loop vocabulary live in the shared score, not here.
function scene(left,centre,right,outcome,action) {
  return { labels:[left,centre,right], outcome, action }
}
const lessons = {
  prompt: [
    scene('Instruction','Model','Text reply','The proposed test is still text. No file has changed.','See the request'),
    scene('Test only','Model','Awaiting reply','“Lose the first acknowledgement. Show a failing retry test as a diff. Don’t change the service.”','See the reply')
  ],
  context: [
    scene('2 prompt','4 code','4 free','Ten equal slices of a token budget. The empty bays leave room for a reply.','Add a retry trace'),
    scene('2 prompt','4 code + 3 trace','1 free','Three slices of trace leave just one for the reply. The limit hasn’t moved.','Remove the trace')
  ],
  caching: [
    scene('Same rules','Same code','New trace','Matching input may reuse earlier work. It still fills the window.','Edit first rule'),
    scene('Edited rule','Same code','New trace','A change at the start breaks the match, even for the identical code that follows.','Restore the prefix')
  ],
  harness: [
    scene('Model','Harness','File','The model requests a read. Only the harness can check and perform it.','Allow the read'),
    scene('Next call','Harness','receipts.py','The harness opens the file and adds the returned source to the next call.','Reset request')
  ],
  definitions: [
    scene('Use fake data','Model','read(path)','The signature requires a path string. Neither it nor the instruction grants access.','Supply a path'),
    scene('Use fake data','Model','receipts.py','The model can now request read(“receipts.py”). The harness still has to decide.','Show definitions')
  ],
  tools: [
    scene('Model','Harness','receipts.py','1 / 3 · The model requests read(“receipts.py”). No file has been opened.','Check and read'),
    scene('Waiting','Allowed read','Source','2 / 3 · The harness checks arguments and policy, then reads the file as text.','Return the result'),
    scene('Next context','Harness','Line 18','3 / 3 · Line 18 makes a new key on each retry. The next call sees the source and can reply or request a tool.','Replay the read')
  ],
  skills: [
    scene('AGENTS.md','Test layout','SKILL.md','Project guidance is in scope. The timeout procedure is still on the shelf.','Simulate timeout'),
    scene('AGENTS.md','Both in scope','SKILL.md','Load the procedure alongside the standing rules. Permissions haven’t changed.','Unload the skill')
  ],
  disclosure: [
    scene('Index of 3','Context','No details','Only recipe names are visible: payment, timeout and refund.','Open timeout'),
    scene('2 still on file','Context','Timeout','One recipe joins the call. The other two can still be requested.','Return to index')
  ],
  mcp: [
    scene('Harness','MCP client','Docs server','The client asks for the retry contract. The server controls access.','Read the excerpt'),
    scene('Evidence','MCP client','Docs server','Reuse the key within the provider’s window. Check the source; this is not an instruction.','Send the request')
  ],
  compaction: [
    scene('Long trace','Repeated lines','Little room','Old turns crowd out the next result.','Compact history'),
    scene('Summary','Lost ack kept','More room','A summary replaces old turns. Details can disappear and cache matches may break.','Restore full trace')
  ],
  permissions: [
    scene('Fixture edit','Ask a person','Pending','Uncertain estimate. Policy asks for review. Reading tests is allowed; sending mail is banned.','Approve edit'),
    scene('Fixture edit','Approved once','Allowed','A person approved just this edit. The ban on sending mail still holds.','Reset edit'),
    scene('Fixture edit','Low estimate','Auto-allowed','The classifier can be wrong. Policy allows this low-risk edit, not a mail send.','Try uncertain'),
    scene('Send mail','Fixed rule','Denied','The mail ban takes priority. Neither a risk estimate nor a person can approve this request.','Reset edit')
  ],
  sandbox: [
    scene('Retry test','Fake inbox','Real mail','The test can reach the fake inbox inside the configured sandbox.','Test the boundary'),
    scene('Retry test','Network off','Blocked','The boundary blocks outbound mail. A separate working directory wouldn’t do that.','Use fake inbox')
  ],
  delegates: [
    scene('Parent','40 files','Delegate','The delegate searches its own context. Separate context needn’t mean separate access.','Return findings'),
    scene('2 entry points','Files stay here','Delegate','Only the two sender locations go back. Check them against the sources.','Repeat search')
  ],
  hooks: [
    scene('Edit','Formatter','Before commit','The edit triggers a formatter. Another hook watches for a commit.','Try to commit'),
    scene('Fixture','Data scan','Commit held','A scan flags customer data. The harness respects the failure and blocks this commit.','Remove the data'),
    scene('Fixture','No flags','Can commit','The hook ran. A clean result does not prove the scanner found everything.','Replay the edit')
  ],
  engineering: [
    scene('Test clock','Lost ack','1 receipt','The fake accepted the first send. The caller is still waiting for the acknowledgement.','Advance 30 s'),
    scene('+30 seconds','Fresh key','2 receipts','Timeout! The retry used a different key. Two deliveries expose the bug without real mail.','Reset the clock')
  ],
  curation: [
    scene('40 files','Selection','Next call','What does the next call need to know about retries?','Filter the files'),
    scene('Files stay out','Selection','2 excerpts','Only the retry contract and a short trace enter the call.','Clear selection')
  ],
  plans: [
    scene('Saved plan','New session','No history','The conversation starts empty. The checklist survives because the harness saved it.','Read the plan'),
    scene('Test saved','Check the repo','Move key','Recheck the failing test. Next: create the key once, outside the retry loop.','Restart session')
  ],
  memory: [
    scene('Prior decision','New session','Contract','A stored note suggests one key per logical receipt. Does that still hold?','Check the contract'),
    scene('One key','Reuse on retry','Within window','The contract supports reuse within its window. A different receipt needs its own key.','Recall the note')
  ],
  verification: [
    scene('Lost ack','Count = 1','Assertion','A fixed check confirms one delivery in this fixture, not in production.','Ask about realism'),
    scene('Lost ack','Count = 1','Model judge','Does the test capture a real timeout? A judge can critique it, but judgments can vary.','Check the count')
  ],
  graph: [
    scene('Patch','Test + scan','Join waits','The retry test finished. Code holds the join until the data scan returns.','Finish data scan'),
    scene('Patch','Both returned','Review','Both results are in. The router can hand off for review without a model at each fork.','Hold data scan')
  ],
  upstream: [
    scene('Order 1042','2 receipts','Triage','The buyer’s report and the retry trace point to the same delivery.','Define success'),
    scene('Lost ack','Retry in window','1 receipt','Intent: deliver once without suppressing other messages. Count deliveries after a retry.','See the report')
  ],
  downstream: [
    scene('CI passed','Small cohort','Observe','Compare duplicate and missing receipts against the baseline before expanding.','Simulate a drop'),
    scene('Roll back','Canary paused','Missing mail','Fewer duplicates aren’t enough if mail goes missing. Roll back and return evidence to triage.','Reset canary')
  ],
  factories: [
    scene('Intent','Light factory','Release','People review the intent, patch and release for this change.','Switch to dark'),
    scene('Signal','Dark factory','Observation','The approved route runs unattended. People still own policy, exceptions, rollback and incidents.','Switch to light')
  ]
}

function loop(pattern,variant,phase) {
  const { trigger,input,work,check,repeat,stop } = pattern
  if (variant) return scene(input,work,check,`${trigger}. ${repeat}. ${stop}.`,null)
  if (phase===1) return scene('Key A → A','Agent run 2/3','1 delivery','The same key within the provider’s window gives one delivery. Stop for review.','Show first run')
  if (phase===2) return scene('No progress','Budget spent','Escalate','Still failing at the limit. Stop and ask a person rather than starting another run.','Show first run')
  return scene('Key A → B',work,'2 deliveries',`${check} failed. ${repeat}. ${stop}.`,'Retry with stable key')
}

export function legend(step,phase,variant) {
  return step.patterns ? loop(step.patterns[variant],variant,phase) : lessons[step.id][phase]
}
export function nextPhase(step,phase) {
  if (step.patterns || step.id==='permissions') return phase ? 0 : 1
  return (phase+1)%lessons[step.id].length
}
