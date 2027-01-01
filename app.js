const examples={
fee:{weak:"Write a notice asking students to pay their fees.",role:"a friendly administrator at a local coaching centre",context:"Some students have pending tuition fees. The audience is {audience}.",task:"Write a polite reminder to clear pending fees.",format:"A short heading followed by a concise 60–90-word notice.",fields:"Payment deadline: [DATE]. Payment details: [PAYMENT DETAILS]. Contact: [PHONE / EMAIL].",why:"The rewrite identifies the audience, specifies required facts and uses placeholders instead of allowing the model to guess."},
exam:{weak:"Write an exam notice.",role:"the academic coordinator of a local coaching centre",context:"Students and parents need details about an upcoming examination. The audience is {audience}.",task:"Draft a clear examination announcement.",format:"A heading, short introduction and bullet list of essential details.",fields:"Date: [DATE]. Reporting/exam time: [TIME]. Subjects or syllabus: [SUBJECTS]. Venue: [VENUE]. Instructions: [INSTRUCTIONS].",why:"It asks for the logistical details students need and makes the notice easy to scan."},
cancel:{weak:"Tell students there is no class tomorrow.",role:"the student communication coordinator at a coaching centre",context:"A scheduled class is cancelled. The audience is {audience}.",task:"Inform affected readers about the cancellation and when classes resume.",format:"A clear heading and short notice.",fields:"Class/batch: [CLASS OR BATCH]. Cancellation date: [DATE]. Reason: [REASON]. Next class: [RESUMPTION DATE / TIME].",why:"It replaces the ambiguous word tomorrow with a date and requests the affected batch and resumption plan."},
batch:{weak:"Write an advertisement for a new batch.",role:"a responsible education-centre communications writer",context:"A local coaching centre is announcing admissions to prospective students and parents. The audience is {audience}.",task:"Write a welcoming new-batch announcement.",format:"An engaging heading, short introduction, key details and call to action.",fields:"Course: [COURSE]. Start date: [DATE]. Schedule: [DAYS AND TIME]. Location/mode: [VENUE / MODE]. Contact: [PHONE / EMAIL].",why:"It supplies admission facts, defines a trustworthy promotional tone and avoids unsupported promises."},
holiday:{weak:"Write a holiday notice for students.",role:"the office administrator at a coaching centre",context:"The centre will remain closed for an occasion. The audience is {audience}.",task:"Inform readers about the holiday and reopening.",format:"A short heading, greeting, closure information, reopening information and courteous closing.",fields:"Occasion/reason: [OCCASION / REASON]. Closure date: [CLOSURE DATE]. Reopening date/time: [REOPENING DATE / TIME].",why:"It distinguishes the closure date from the reopening date and prevents the model from assuming either."}
};
const $=id=>document.getElementById(id);let current="fee";let lastPrompt="";
function makePrompt(){const e=examples[current],aud=$("audience").value,tone=$("tone").value,details=$("details").value.trim()||"[Add verified centre-specific facts; do not guess.]";return `ROLE
You are ${e.role}.

CONTEXT
${e.context.replace("{audience}",aud)}
Verified details supplied by the user: ${details}

TASK
${e.task}

REQUIRED INFORMATION
${e.fields}

TONE
${tone}. Use natural, human-centred language. Avoid robotic, repetitive or unnecessarily formal phrasing.

OUTPUT FORMAT
${e.format}
Use clear, readable wording and include only relevant information.

CONSTRAINTS
- Do not invent dates, fees, schedules, names, reasons or contact details.
- Preserve all supplied facts exactly.
- Use [PLACEHOLDERS] for missing information.
- Do not make unsupported promises or claims.
- Keep the notice appropriate for ${aud.toLowerCase()}.
- Return the finished notice only, unless essential information must first be clarified.`}
function notify(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1900)}
function update(){const e=examples[current];$("weakText").textContent="“"+e.weak+"”";$("strongText").textContent=e.why;$("exampleTabs").querySelectorAll("button").forEach(b=>b.classList.toggle("selected",b.dataset.key===current))}
function scorePrompt(p){const checks=[/ROLE/.test(p),/CONTEXT/.test(p),/TASK/.test(p),/OUTPUT FORMAT/.test(p),/TONE/.test(p),/Do not invent/.test(p)];const n=checks.filter(Boolean).length;$("qualityCount").textContent=n+" / 6 checks";$("qualityBar").style.width=(n/6*100)+"%";$("qualityText").textContent=n===6?"All structural and factual guardrails are present.":"Some prompt components are missing."}
$("scenario").addEventListener("change",e=>{current=e.target.value;update();$("promptOutput").textContent="Scenario changed. Generate the improved prompt to see the updated structure.";});
$("exampleTabs").addEventListener("click",e=>{const b=e.target.closest("button[data-key]");if(!b)return;current=b.dataset.key;$("scenario").value=current;update();});
$("generate").addEventListener("click",()=>{lastPrompt=makePrompt();$("promptOutput").textContent=lastPrompt;scorePrompt(lastPrompt);notify("Improved prompt generated.");});
$("copyPrompt").addEventListener("click",async()=>{if(!lastPrompt){notify("Generate a prompt first.");return;}try{await navigator.clipboard.writeText(lastPrompt);notify("Prompt copied to clipboard.");}catch(e){notify("Clipboard unavailable in this browser.");}});
update();