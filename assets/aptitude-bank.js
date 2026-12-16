/* Original practice material. The first answer in each source row is the key.
   Display order is shuffled independently for every attempt. Keep ids stable for review. */
(() => {
  "use strict";
  const bank = [];
  function add(topic, family, prompt, choices, why) {
    const options = choices.map(String);
    bank.push({topic, family, prompt, options, why});
  }
  function rows(topic, family, data, make) {
    data.trim().split("\n").forEach(line => {
      const [stem, good, a, b, c, note] = line.split("|");
      add(topic, family, make ? make(stem) : stem, [good, a, b, c], note);
    });
  }
  rows("english","agreement",`
Each of the claims ___ a separate note.|needs|need|needing|have needed|Each is singular even when the following noun is plural.
The list of unpaid invoices ___ on my desk.|is|are|be|were|The subject is the singular word “list.”
The payment and the adjustment ___ on different lines yesterday.|appeared|appears|appearing|has appeared|Yesterday calls for the simple past.
Neither of these reports ___ the totals we need.|shows|showing|have shown|are showing|Neither takes a singular verb in formal usage here.
Both coordinators ___ available for the call now.|are|is|was|be|Both indicates more than one person.
There ___ three attachments in the email I just opened.|were|was|is|has|The plural noun “attachments” calls for “were.”
The information you sent ___ helpful.|was|were|are|have been|Information is an uncountable noun and takes a singular verb.
One of our offices ___ at noon every Friday.|closes|close|closing|have closed|The subject is “one.”
The agent, along with two trainees, ___ joining us today.|is|are|be|have|The phrase between commas does not change the singular subject.
A number of applications ___ still pending.|are|is|was|has|“A number of” means several here.
The number of calls ___ increased since Monday.|has|have|are|were|“The number” refers to a single total.
Please tell me whether the figures ___ correct.|are|is|has|be|“Figures” is the plural subject of the embedded question.
Everyone in both offices ___ the same checklist.|uses|use|were using|have used|Everyone takes a singular verb.
The details in this letter ___ a closer look.|require|requires|requiring|has required|Details is plural. “Letter” is part of a modifying phrase.
Our records ___ that the refund was sent.|show|shows|showing|has shown|The subject “records” is plural.
The only item still missing ___ the signature.|is|are|have been|being|Item is singular.
`);
  rows("english","tense",`
By the time the client called yesterday, we ___ the issue.|had resolved|resolve|will resolve|are resolving|Past perfect marks the earlier of two past events.
We ___ the office at 6 p.m. yesterday.|left|leave|have left|leaving|A finished time in the past calls for simple past.
She ___ here since 2020 and still works here.|has worked|worked|work|is work|Use present perfect for an ongoing period beginning in the past.
If the total changes tomorrow, I ___ you.|will notify|notified|would have notified|notifying|A real future condition takes “will” in the result clause.
When the call came in, I ___ the weekly report.|was preparing|am preparing|have prepared|prepare|Past continuous describes an activity in progress when another event happened.
After you ___ the form tomorrow, send it to me.|complete|will complete|completed|completing|Use present simple for a future time clause introduced by “after.”
We have already ___ the request.|sent|send|sending|sends|Have takes a past participle.
The supervisor has ___ a new schedule.|written|wrote|write|writing|The past participle of write is written.
The balance was ___ twice by mistake.|posted|posting|post|posts|A passive construction uses “was” with a past participle.
Has anyone ___ the updated roster?|seen|saw|seeing|see|Present perfect uses “has” plus “seen.”
Did you ___ the call reference?|record|recorded|recording|records|The auxiliary “did” carries the tense, so use the base verb.
By next Friday, I will have ___ all three modules.|completed|complete|completing|completes|Future perfect uses “will have” plus a past participle.
The staff members usually ___ calls before lunch.|return|returns|returning|has returned|A regular habit with a plural subject takes the base present form.
If I had noticed the error, I ___ it before sending the file.|would have fixed|will fix|fix|have fixed|An unreal past result takes “would have” plus the past participle.
At this moment, the two analysts ___ the deposit.|are reconciling|reconciles|was reconciling|is reconciling|A plural action in progress takes “are” plus the -ing form.
This is the first time I ___ this dashboard.|have used|use|using|will use|Use present perfect with “this is the first time” for experience up to now.
`);
  rows("english","word form",`
Could you ___ me on the next step?|advise|advice|advisable|advising|After “could you,” use the verb advise.
Thank you for your prompt ___.|response|respond|responsive|responding promptly|An adjective such as prompt modifies a noun here.
The analyst explained the discrepancy ___.|clearly|clear|clarity|clearness|An adverb describes how the analyst explained it.
Please verify the ___ of the report.|accuracy|accurate|accurately|inaccurate|The word between “the” and “of” must name a quality.
The missing document may ___ our timeline.|affect|effected|affecting|effective|Affect is the base verb meaning to influence.
What was the ___ of the delay on collections?|effect|affecting|effective|effectively|Effect is the noun meaning result.
We received a written ___ of the appointment.|confirmation|confirm|confirmed|confirming it|A written confirmation is the noun for the acknowledgment.
The guide is available for immediate ___.|download|downloaded|downloads it|downloadable|A noun is needed after “immediate.”
This screen is ___ than the old one.|easier to read|more easier|easiest to read|easy to reading|“Than” calls for a comparative with no second comparative marker.
The report must be reviewed ___.|carefully|careful|carefulness|caring for|The adverb describes how it must be reviewed.
We need a ___ summary for the client.|concise|concisely|conciseness|concising|An adjective modifies the noun “summary.”
The task requires close ___ to detail.|attention|attend|attentive|attentively|“Attention to detail” is the standard noun phrase.
The two totals differ ___.|slightly|slight|slightness|a slight|Use an adverb to modify differ.
Please keep the file ___.|confidential|confidentially|confidentiality|confide|The adjective describes the state of the file.
The reviewer asked for further ___.|clarification|clarify|clearly|clarifies|Clarification is the noun for an explanation.
Her ___ to prioritize tasks helped the team.|ability|able|ably|enable|Ability is the noun that fits “her ... to prioritize.”
`);
  rows("english","usage",`
Please follow up ___ the payer tomorrow.|with|from|during|into|Follow up with a person or organization.
The deadline depends ___ the contract.|on|at|to|for|The standard construction is “depend on.”
I look forward to ___ from you.|hearing|hear|heard|have heard|“To” is a preposition here, so use a gerund.
We are responsible ___ maintaining the log.|for|at|with|of|Responsible is followed by “for” when naming a duty.
Please divide the cases equally ___ the two teams.|between|beside|along|inside of|Use between for a division involving two named groups.
We asked the representative ___ a reference number.|for|about to|by|from|Ask someone for something.
Our records are consistent ___ the payment report.|with|to|for|on|The standard phrase is “consistent with.”
This note refers ___ the original request.|to|by|of|into|Refer to means point to or mention.
The meeting begins ___ 9 a.m. sharp.|at|on|in|until|Use “at” with a specific clock time.
Please have the draft ready ___ Friday at the latest.|by|since|throughout|during|By specifies the latest acceptable time.
I have been waiting ___ two hours.|for|since|on|until|For introduces a duration. Since would introduce a starting point.
The portal has been offline ___ Monday morning.|since|for|during|by|Monday morning is the starting point of an ongoing period.
The updated file is attached ___ this email.|to|by|of|into|Attach something to something else.
The team succeeded ___ reducing the backlog.|in|at to|to|of|Use “succeed in” followed by a gerund.
Please refrain ___ sharing your password.|from|of|by|into|“Refrain from” means avoid doing something.
The revised total differs ___ the original by ten dollars.|from|with|into|of|“Differs from” identifies the item being compared.
We have ___ open accounts this week than last week.|fewer|fewest|little|much|Use the comparative fewer for countable items.
How ___ time is left before the meeting?|much|many|more than|few|Time is uncountable in this question.
The manager asked Sara and ___ to join the call.|me|I|my|mine|The direct object takes the object form “me.”
The company updated ___ contact information.|its|it’s|its’|it|The possessive form of it has no apostrophe.
The two reviewers submitted ___ findings.|their|there|they’re|them|Their is the possessive determiner before “findings.”
Please check ___ the transfer was received.|whether|weather|wether|rather than|Whether introduces a yes-or-no question.
The new report is shorter ___ the previous one.|than|then|that|as|Than introduces the second part of a comparison.
We reviewed the report and ___ sent it to the manager.|then|than|that|them|Then means next in time.
`);
  rows("english","vocabulary",`
“Please expedite the review.” What does expedite mean?|Speed up|Cancel|Repeat|Postpone|To expedite is to move a process along faster.
“Reconcile the two reports.” What is being requested?|Compare and resolve differences|Delete both reports|Send a reminder|Rename the files|Reconciling accounts means making the records agree or explaining differences.
“The decision is pending.” What is its status?|Awaiting a result|Approved in full|Already reversed|Declined in writing|Pending describes an unresolved matter.
“The call was deferred.” What happened?|It was put off until later|It was recorded|It was transferred|It was answered early|To defer means to postpone.
“The request is redundant.” What does this imply?|It repeats something unnecessarily|It is urgent|It is confidential|It requires a signature|Redundant means unnecessary because something already serves the purpose.
“Please acknowledge receipt.” What should the recipient do?|Confirm it arrived|Approve the amount|Return the payment|Change the address|Acknowledgment confirms receipt without expressing approval.
“The estimate is tentative.” What does this mean?|It may change|It is overdue|It is final|It was rejected|A tentative estimate is provisional.
“The two reports conflict.” Which word best describes the figures?|Inconsistent|Identical|Unrelated to money|Confidential|Conflicting accounts disagree.
“Resolve this before close of business.” When is it due?|By the end of the workday|Next month|After the weekend|When the office opens tomorrow|Close of business means the end of the working day.
“The supervisor will allocate the cases.” What will the supervisor do?|Assign them|Write them off|Appeal them|Close them|Allocate means distribute or assign.
“Use the most recent version.” What should you choose?|The latest revision|The first draft|The longest version|A random copy|Most recent refers to the latest in time.
“Please omit the final paragraph.” What should you do?|Leave it out|Translate it|Highlight it|Expand it|Omit means leave out.
“The line is busy. Try again shortly.” What does shortly mean?|Soon|Yesterday|Never|Every week|Shortly refers to a brief time from now.
“Keep me in the loop.” What does the speaker want?|Regular updates|A new password|A shorter break|A printed manual|To keep someone in the loop is to keep them informed.
“We are on the same page.” What does this mean?|We share an understanding|We have a dispute|We work in separate time zones|We need paper|The expression signals agreement or shared understanding.
“Please flag urgent cases.” What does flag mean here?|Mark for attention|Remove permanently|Combine into one|Reduce the amount|To flag an item is to draw attention to it.
`);
  rows("english","spelling",`
Payment to a provider for services delivered|reimbursement|reimbursment|reimbursemant|reimburssement|Reimburse keeps its final e before the suffix -ment.
A planned meeting|appointment|apointment|appointmant|oppointment|Appointment has two p’s and ends in -ment.
A difference between records|discrepancy|discrepency|discrepansy|discreppancy|Discrepancy ends with -ancy.
A record that an item was received|receipt|reciept|receit|receept|Receipt contains ei and a silent p.
Being qualified for a benefit|eligibility|eligability|eligiblity|ellegibility|Eligibility contains the sequence “gibility.”
A person acting on behalf of another|representative|representitive|represantative|representatve|Representative ends with -ative.
The act of keeping something in working order|maintenance|maintainance|maintenence|maintinance|Maintenance uses “mainten” before -ance.
A document sent with an email|attachment|attatchment|atachment|attachement|Attachment is attach followed by -ment.
A regular written exchange|correspondence|correspondance|corespondence|corresponddence|Correspondence has two r’s and ends in -ence.
The quality of being correct|accuracy|acuracy|accuraccy|acurracy|Accuracy has two c’s near the beginning and one r.
To make room for a request|accommodate|accomodate|acommodate|acomodate|Accommodate has a double c and a double m.
Something that is essential|necessary|neccessary|necesary|nessessary|Necessary has one c and a double s.
`, s => s + ". Which spelling is correct?");

  // A concept and a distinct application exercise share a family. Rotate
  // families before repeating a skill, so a short session covers more ground.
  const concepts = [
    [
      ["A/R","Accounts receivable","outstanding amounts owed to a practice","A supervisor wants to review balances still owed to the office."],
      ["ERA","Electronic remittance advice","a digital explanation of how a payer processed claims","The posting team needs the electronic breakdown of claim payments and adjustments."],
      ["EFT","Electronic funds transfer","the electronic movement of money between accounts","A payer sends money directly to the provider’s bank."],
      ["EOB","Explanation of benefits","the member’s summary of how a plan handled a claim","A member asks for the plan’s breakdown of charges, coverage and their share."]
    ],
    [
      ["NPI","National Provider Identifier","the standard US health care provider identifier","A form requests the provider’s national ten-digit identifier."],
      ["DOS","Date of service","the date on which care was delivered","Care was provided on Monday and billed on Wednesday. Which field records Monday?"],
      ["DOB","Date of birth","the day, month and year someone was born","A demographic check asks when the member was born."],
      ["POS","Place of service","the setting in which care took place","A reviewer needs the field identifying the service setting on a professional claim."]
    ],
    [
      ["COB","Coordination of benefits","the process of determining how multiple plans share responsibility","Two plans cover a visit. The team must determine which plan processes first."],
      ["TFL","Timely filing limit","the deadline for submitting a claim under the applicable rules","A biller checks how long the practice has to file an initial claim."],
      ["RCM","Revenue cycle management","management of the financial workflow from registration to collection","A practice reviews its complete financial workflow from intake through payment."],
      ["PA","Prior authorization","approval requested before a service under plan rules","The plan requires approval before a scheduled procedure."]
    ],
    [
      ["CARC","Claim Adjustment Reason Code","the code explaining why a billed amount was adjusted","A remittance reviewer needs the code that states the reason for an adjustment."],
      ["RARC","Remittance Advice Remark Code","a code for additional remittance details or alerts","The team needs to read the supplemental remark accompanying an adjustment."],
      ["EDI","Electronic data interchange","standardized exchange of business data between systems","Two systems exchange transactions in agreed electronic formats."],
      ["EHR","Electronic health record","a digital clinical record","Authorized staff need the clinical record with signed visit notes."]
    ]
  ];
  for (const group of concepts) for (const [code, name, meaning, situation] of group) {
    const others = group.filter(entry => entry[0] !== code);
    const why = name + " refers to " + meaning + ".";
    add("billing",code,"In medical billing, what does " + code + " stand for" + (code === "PA" ? " in the context of service approval?" : "?"),
        [name, ...others.map(entry => entry[1])],why);
    add("billing",code,situation + (situation.endsWith("?") ? "" : " Which abbreviation fits?"),
        [code, ...others.map(entry => entry[0])],why);
  }

  const glossary = [
    [
      ["Deductible","The amount a member pays for certain covered services before the plan starts sharing those costs","A plan requires the member to meet a stated annual amount before it starts sharing costs on these services. What is that amount called?"],
      ["Coinsurance","The member’s percentage share of a covered service’s allowed cost","After meeting the deductible, a member owes 20% of an allowed charge. What type of cost sharing is this?"],
      ["Copayment","A fixed amount a member pays for a covered service","A member pays a fixed $25 for each covered office visit under the plan. What is this charge?"],
      ["Premium","A recurring charge for keeping insurance coverage in force","A payment is due each month to maintain enrollment even when the member has no visits. What is it called?"]
    ],
    [
      ["Billed charge","The price the provider submitted for the service","A clinic bills $210. Its contracted rate is $140. What does the $210 represent?"],
      ["Allowed amount","The cost the plan recognizes for a covered service before applying the member’s share","A plan recognizes $150 for a service, pays $120 and assigns $30 to the member. What is the $150?"],
      ["Plan payment","The amount the insurer actually pays toward the claim","An insurer transfers $90 of a $120 allowance. Which label describes the $90?"],
      ["Patient responsibility","The portion assigned to the member in the benefit calculation","A remittance assigns a covered visit’s $15 copay to the member. Which category describes the $15?"]
    ],
    [
      ["Payment posting","Recording payments and adjustments in the billing system","The bank transfer is matched. A biller now enters each payment and adjustment on the corresponding accounts. What is this task?"],
      ["Eligibility verification","Checking whether coverage is active for the relevant dates","Staff check whether the policy was in effect on the date of an appointment. Which task is this?"],
      ["Charge entry","Entering documented services and their charges into a billing system","The team enters documented procedures, units and prices before an initial claim goes out. Which step is this?"],
      ["Denial analysis","Investigating why a payer declined a claim or service","A specialist groups denied lines by cause to identify a recurring issue. Which activity is this?"]
    ],
    [
      ["Aging report","A view of open balances grouped by time outstanding","A lead wants totals for open amounts in the 0–30, 31–60 and 61–90 day groups. What should they open?"],
      ["Fee schedule","A list of payment rates by service","A collector looks for the contracted rate for a procedure on a particular service date. Which reference lists the rates?"],
      ["Call log","A record of contact attempts, references and outcomes","A teammate wants the record of yesterday’s phone call, including the representative’s reference. What should they consult?"],
      ["Deposit report","A list of funds received in a bank account","A payment poster needs the bank’s list of incoming funds for Tuesday. Which report fits?"]
    ],
    [
      ["Rejection","A failure at a front-end check before adjudication","The clearinghouse stops a claim because a required identifier is missing. The payer never receives it. What occurred?"],
      ["Denial","A decision after review refusing payment for a claim or service","The payer completes adjudication and explicitly refuses payment on one service line. What happened on that line?"],
      ["Appeal","A formal request for review of an adverse decision","A practice asks the plan to review an adverse determination through its formal dispute process. What did it file?"],
      ["Recoupment","Recovery of money that was previously paid","A payer takes back a prior payment and identifies it as an overpayment recovery. What is this called?"]
    ]
  ];
  for (const group of glossary) for (const [term, meaning, example] of group) {
    const rest = group.filter(entry => entry[0] !== term);
    const why = term + " — " + meaning.charAt(0).toLowerCase() + meaning.slice(1) + ".";
    add("billing",term,"Which description best matches “" + term.toLowerCase() + "”?",[meaning,...rest.map(e => e[1])],why);
    add("billing",term,example,[term,...rest.map(e => e[0])],why);
  }
  [
    ["270","Which X12 transaction asks for a member’s eligibility and benefits?","A provider sends a 270 inquiry and receives a 271 response."],
    ["271","Which X12 transaction returns a response to an eligibility inquiry?","The 271 carries the response to the 270 inquiry."],
    ["276","Which X12 transaction is the standard request for claim status?","The 276 asks for claim status. The 277 carries the response."],
    ["277","Which X12 transaction answers a 276 claim status request?","A claim status response uses the 277 transaction."],
    ["835","Which X12 transaction carries the electronic remittance advice?","The 835 supplies payment and adjustment information for reconciliation."],
    ["837","Which X12 transaction family carries submitted health care claims?","The 837 family includes professional, institutional and dental claims."],
    ["278","Which X12 transaction is used for health care service review, including prior authorization?","The 278 supports service review requests and responses."]
  ].forEach(([good,q,why],i) => {
    const codes=["270","271","276","277","835","837","278"];
    add("billing","EDI formats",q,[good, codes[(i+1)%7], codes[(i+3)%7], codes[(i+6)%7]],why);
  });
  rows("billing","forms",`
Which standard paper form is used for professional health care claims?|CMS-1500|CMS-1450|CMS-855B|Form W-9|The CMS-1500 is the professional paper claim form.
Which paper form is also known as the UB-04?|CMS-1450|CMS-1500|Form W-9|CMS-855I|CMS-1450 is the institutional claim form, also known as UB-04.
Which electronic claim corresponds to professional billing?|837P|837I|837D|835|The P in 837P indicates professional.
Which electronic claim corresponds to institutional billing?|837I|837D|837P|835|The I in 837I indicates institutional.
Which code set describes diagnoses on US professional claims?|ICD-10-CM|Place of service codes|Remittance remark codes|Claim adjustment reason codes|ICD-10-CM classifies diagnoses. The other choices describe settings or payment messages.
Which group code on a remittance means contractual obligation?|CO|PR|OA|PI|CO marks a contractual obligation. Review the accompanying reason and remark information.
Which remittance group code indicates patient responsibility?|PR|CO|OA|PI|PR is the patient responsibility group. Review any other coverage before deciding what to collect.
`);
  rows("billing","follow-up",`
The portal shows “in review” with no final decision. What should the note say?|Review pending, with the date checked|Claim paid in full|Appeal denied today|No balance remains|Only the pending status is verified. A follow-up date can be added to track the next check.
A payer says the claim is missing. The clearinghouse shows a batch was sent. What would clarify whether the payer accepted this claim?|The claim-level acknowledgment|The number of claims in the batch|The provider’s office hours|The daily call count|A batch transmission alone does not prove acceptance of an individual claim.
A representative gives a call reference and a review date. What is the most useful handoff?|Record both with the status and next action|Record just the call length|Record just the dialed number|Mark the claim as resolved|The next biller needs the outcome, traceable reference and follow-up plan.
A filing deadline is disputed. Which evidence most directly supports the date of payer receipt?|A dated payer acknowledgment for the claim|A future appointment reminder|An undated draft claim|A blank cover sheet|A dated acknowledgment connects the claim to the payer’s receipt record. The payer determines what evidence it accepts.
A correction appears to have been submitted twice. What should the reviewer compare first?|Original and replacement claim history|Today's patient schedule|The provider’s address alone|The monthly call quota|Comparing claim history helps distinguish a replacement from a duplicate.
A claim has an unexpected zero payment. What would best distinguish a deductible from a denial?|The line-level adjustment and benefit details|The zero alone|The office visit time|The patient’s age alone|A zero payment has several possible causes. The remittance explains the adjudication.
A payer reports a payment but the ledger shows none. Which detail can match the funds to the deposit?|EFT trace or check reference|The procedure description|The visit duration|The appointment room|A payment reference links the payer transaction and deposit for reconciliation.
The allowance appears lower than expected. What should be compared with the remittance?|The applicable contract rates for that service date|The billed price alone|A different plan’s newest rates|The count of office visits|Compare like services, dates and contract terms before concluding that a shortfall exists.
A plan requests a specific document. Which action best supports tracking the response?|Log the request, due date and evidence of delivery|Record only a phone extension|Close the claim as paid|Remove the request from the queue|The request, deadline and delivery confirmation make follow-up traceable.
An appeal has a submission receipt and no decision. What is its verified status?|Submitted, awaiting determination|Approved|Denied on review|Payment received|A submission receipt shows delivery. A decision or payment needs separate evidence.
A payer and a clinic list different coverage dates. Which detail is essential for checking the disputed visit?|The actual date of service|Today’s posting total|Next month’s roster|The time of the last meeting|Compare coverage periods with the date the care took place.
What should a report use to calculate an unresolved claim count?|Distinct open claims|All phone calls|All status notes|All service lines regardless of claim|Several calls, notes or service lines can belong to one claim.
When tracking appeal outcomes, which is the clearest evidence of an overturned decision?|A written reversal from the payer|A fax confirmation|A promise to review|A call waiting time|A reversal changes the decision. A receipt or promise only confirms a step in the process.
What makes a sample worklist appropriate for a public job portfolio?|Invented cases with fictional details|Real account numbers only|Actual EOB images|Screenshots of patient charts|Fictional examples can demonstrate skill without disclosing real account information.
`);


  // Numeric exercises use exact integers. Calculate both the key and the
  // worked example from the same inputs, with nearby values as distractors.
  function number(topic, family, prompt, key, why, step=1, format=String) {
    const values = [key];
    for (const k of [[1,-1,2,-2],[-1,-2,1,2],[1,2,3],[-1,-2,-3,1,2,3]][(key+prompt.length)%4]) {
      if (values.length === 4) break;
      if (key+k*step >= 0) values.push(key+k*step);
    }
    add(topic,family,prompt,values.map(format),why);
  }
  const math = (...args) => number("math", ...args);
  const logic = (...args) => number("logic", ...args);
  const money = n => "$" + n;
  const percent = n => n + "%";
  const clock = n => Math.floor(n/60) + ":" + String(n%60).padStart(2,"0");
  const seq = (n,fn) => Array.from({length:n},(_,k) => fn(k));
  const letter = n => "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[n%26];

  for (let i=0; i<12; i++) {
    const a = 12+i, b = 3+i%5, c = 25+3*i, d = 7+i, p = 10+5*i;
    const average = 30+2*i;
    math("average",`A reviewer completes ${average-b}, ${average+2*b} and ${average-b} files over three days. What is the daily average?`,
      average, `The three counts total ${3*average}. Divide by 3 to get ${average} files per day.`, 2);
    math("percentage",`Of ${20*a} entries, ${p}% need a second check. How many entries need that check?`, a*p/5,
      `${20*a} × ${p} ÷ 100 = ${a*p/5} entries.`,b);
    math("balance",`A practice has $${40*a} outstanding. It posts payments of $${18*a} and $${c}. With no other changes, what balance remains?`,22*a-c,
      `Subtract both payments. $${40*a} − $${18*a} − $${c} = $${22*a-c}.`,10,money);
    math("ratio",`A queue is divided between two teams in a 2 to ${b} ratio. If there are ${d*(2+b)} tasks, how many does the smaller team receive?`,2*d,
      `There are ${2+b} equal shares of ${d} tasks. The smaller team takes 2 shares, or ${2*d} tasks.`,2);
    math("rates",`An analyst checks ${a*b} records in ${b} hours at a constant rate. How many records can they check in ${b+2} hours?`,a*(b+2),
      `${a*b} ÷ ${b} = ${a} records per hour. Multiply by ${b+2} hours to get ${a*(b+2)}.`,b);
    math("unit cost",`A box of ${10*a} mailing labels costs $${2*a}. How much would ${5*c} labels cost at the same rate?`,c,
      `Each label costs $0.20. Multiplying ${5*c} by $0.20 gives $${c}.`,5,money);
    math("progress",`An employee has finished ${2*p} of 200 assigned tasks. What percentage of their target is complete?`,p,
      `Divide ${2*p} by 200 and multiply by 100. The result is ${p}%.`,5,percent);
    math("fractions",`A team closes ${b-1}/${b} of a batch of ${b*c} cases. How many cases remain open?`,c,
      `One share out of ${b} remains. ${b*c} ÷ ${b} = ${c}.`,b);
    const start=480+i*10, duration=35+5*b;
    math("time",`A training session starts at ${clock(start)} a.m. and lasts ${duration} minutes. What time does it end?`,start+duration,
      `Adding ${duration} minutes to ${clock(start)} gives ${clock(start+duration)} a.m.`,10,n=>clock(n)+" a.m.");
    math("change",`A backlog of ${100*a} items falls by ${p}%. How many items are still in the queue?`,a*(100-p),
      `${100-p}% remains after the decrease. ${100*a} × ${100-p} ÷ 100 = ${a*(100-p)}.`,a*5);
    math("distribution",`A lead splits ${a*b+b-1} cases equally among ${b} people, holding back any remainder. How many whole cases does each person get?`,a,
      `${a*b+b-1} = ${b} × ${a} + ${b-1}. Each gets ${a} and ${b-1} are held back.`);
    math("totals",`The morning shift completes ${c} calls. The evening shift completes ${d} more than the morning shift. What is the combined count?`,2*c+d,
      `The evening shift completes ${c+d} calls. Together the shifts complete ${c} + ${c+d} = ${2*c+d}.`,b);
    math("conversion",`A coordinator spends ${b} hours and ${c} minutes on calls. How many minutes is that in total?`,60*b+c,
      `Each hour has 60 minutes. ${b} × 60 + ${c} = ${60*b+c} minutes.`,15);
    math("target",`A team must finish ${10*c} reviews. It has finished ${10*c-4*a} and has four days left. How many per day will meet the goal exactly?`,a,
      `There are ${4*a} left. Divide by 4 days to get ${a} per day.`,2);
    
    const gap=2+i%4;
    const progression = (name,fn,why,step=1) =>
      logic(name,"Which number comes next?  " + seq(5,fn).join(", ") + ", …",fn(5),why,step);
    progression("constant gap",k=>d+k*gap,`Add ${gap} each time. ${d+4*gap} + ${gap} = ${d+5*gap}.`);
    progression("doubling",k=>b+i*2+(2**k-1)*d,`The gaps double from ${d} to ${d*2}, ${d*4}, ${d*8} and then ${d*16}. The answer is ${b+i*2+31*d}.`, d);
    progression("descending",k=>4*c-k*d,`Subtract ${d} at each step. ${4*c-4*d} − ${d} = ${4*c-5*d}.`,2);
    progression("growing gap",k=>a+k*b+(k*(k-1))/2,`The gaps grow by one from ${b} through ${b+3}. Add ${b+4} to ${a+4*b+6} to get ${a+5*b+10}.`);
    progression("alternation",k=>c+Math.ceil(k/2)*b-Math.floor(k/2)*2,`Alternate adding ${b} and subtracting 2. The next step adds ${b}, giving ${c+3*b-4}.`);
    const chain = seq(5,k=>letter(i+k*2));
    add("logic","letters",`Which letter continues the pattern?  ${chain.join(" · ")} · …`,
      [10,9,11,12].map(k=>letter(i+k)),`Skip one letter each time. Two places after ${chain[4]} comes ${letter(i+10)}.`);
    const word = ["PLAN","RATE","FORM","DESK","CODE","NOTE","TEAM","TASK","FILE","LIST","CARD","COST"][i];
    const [w,x,y,z]=word;
    add("logic","rotation",`A rule changes BILL to ILLB and TIME to IMET. What does it do to ${word}?`,
      [x+y+z+w,z+w+x+y,y+z+w+x,z+y+x+w],`Move the first letter to the end. Moving ${w} turns ${word} into ${x+y+z+w}.`);
    const encrypted = seq(4,k=>letter(word.charCodeAt(k)-65+1)).join("");
    add("logic","cipher",`In a code, JOB becomes KPC and PAY becomes QBZ. How would you write ${word}?`,
      [encrypted,encrypted.slice(0,3)+z,w+encrypted.slice(1),encrypted.slice(0,2)+y+encrypted[3]],
      `Advance each letter one place in the alphabet. ${word} becomes ${encrypted}.`);
    const people = ["Ali","Sara","Noor","Lina","Jay","Omar","Zara","Hana","Ben","Kim","Ana","Max"];
    const [one,two,three,four]=[0,3,5,8].map(k=>people[(k+i)%12]);
    add("logic","ordering",`${three} calls after ${two} but before ${four}. ${one} calls before ${two}. Who calls second?`,
      [two,one,three,four],`The only possible order is ${one}, ${two}, ${three}, then ${four}.`);
    logic("ranking",`${one} is number ${d} in a queue when counted from the front and number ${b+1} from the back. How many people are in the queue?`,d+b,
      `${one} is counted in both positions, so subtract one. ${d} + ${b+1} − 1 = ${d+b}.`);
    const days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
    add("logic","weekday",`Today is ${days[i%7]}. What day will it be ${a} days from today?`,
      [0,1,-1,2].map(k=>days[(i+a+k)%7]),`Each full week brings you back to the same day. Count forward ${a%7} more day${a%7===1?"":"s"} to reach ${days[(i+a)%7]}.`);
    const tag=letter(i)+letter(i+9)+"-"+(130+7*i);
    const colors=["blue","green","red","purple","gold","orange","black","silver","brown","white","gray","pink"];
    const color=colors[i];
    add("logic","deduction",`Every ${color} folder needs review. Folder ${tag} is ${color}. Which conclusion must be true?`,
      [`${tag} needs review`,`Only ${color} folders need review`,`${tag} has already been reviewed`,"All other folders are complete"],
      `The rule applies to every ${color} folder, including ${tag}. It says nothing about other colors or completed work.`);
    logic("sets",`Of ${4*c} files, ${a} are marked urgent and ${d} need a call. Exactly ${b} have both labels. How many have at least one label?`,a+d-b,
      `Add the two groups and subtract the overlap once. ${a} + ${d} − ${b} = ${a+d-b}.`,2);
    add("logic","matching",`A file must start with ${tag[0]} and end in ${tag.slice(-2)}. Which identifier fits both conditions?`,
      [tag,tag[1]+tag.slice(1),tag.slice(0,-1)+(Number(tag.slice(-1))+1)%10,tag.slice(0,-1)+(Number(tag.slice(-1))+2)%10],
      `Only ${tag} satisfies both the initial letter and the final two digits.`);
  }

  window.ZKAptitude = bank;
})();
