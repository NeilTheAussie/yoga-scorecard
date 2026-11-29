/* PT niche settings for the Client Engine quiz.
   To make a quiz for another niche: copy this folder (index.html + config.js) to /<niche>/ and rewrite this file.
   The engine (../engine/quiz.js) does not change. No prices in here. */
window.QUIZ_CONFIG={
 niche:"pt",
 brand:["PT Client ","Engine"],
 pageTitle:"PT Client Scorecard",

 /* ===== Fill these in ===== */
 deadline:"12 December",
 next:{url:"offer/",label:"See how it works and the founding offer"},   /* sales page / demo link. Empty = "we'll send it" message */
 saveTo:{
  supabaseUrl:"",            /* e.g. https://xxxx.supabase.co */
  supabaseKey:"",            /* anon public key (safe here: the table is insert-only) */
  table:"quiz_leads",
  webhookUrl:""              /* GoHighLevel "Client Engine – Sales" S1 inbound webhook */
 },

 intro:{
  h1:"Is your PT diary filling up on autopilot?",
  html:`<p>For gym-based PTs, studio owners, online coaches and group trainers. Find out where clients are slipping through: enquiries that don't get a fast reply, people who never book, and clients who drift off.</p>
 <p><b>1. Your Client Engine.</b> Every enquiry answered in seconds, booked, paid and followed up, and clients brought back to rebook. We run it all for you; all you need is your phone.<br><b>2. Local clients.</b> Men aged 35–60 near you who want a PT.</p>`,
  chips:["Local clients"],
  note:"Takes about 4 minutes. You'll get your score, a breakdown of each area, and what we'd set up for you."
 },

 typeQuestion:{q:"What best describes your business?",hint:"If you do several, pick the one you most want to grow."},
 /* Business types: items 5 and 8 and their questions change per type */
 segments:{
  gym:{label:"Self-employed PT in a gym",goal:"a booked consultation",
   o5:{name:"Sales training",why:"A proven consultation script for selling your PT packages, plus feedback on your calls and gym-floor chats.",q:["I follow a clear structure when someone asks about training with me.","At least 1 in 3 people I have a consultation with sign up."]},
   o8:{name:"Keeping clients",why:"Progress updates, renewal offers before a block runs out, review and referral requests, and win-back for clients who drift off.",q:["My clients get regular progress updates from me.","Clients are offered their next block before their sessions run out."]}},
  employed:{label:"Employed PT at a gym or leisure centre",goal:"a booked consultation",
   o5:{name:"Sales training",why:"A proven consultation script for turning members into PT clients, plus feedback on your calls.",q:["I follow a clear structure when a member asks about PT.","At least 1 in 3 members I have a consultation with sign up."]},
   o8:{name:"Keeping clients",why:"Progress updates, renewal offers before a block runs out, review and referral requests, and win-back for clients who drift off.",q:["My clients get regular progress updates from me.","Clients are offered their next block before their sessions run out."]}},
  studio:{label:"I own a PT studio or private gym",goal:"a booked intro session",
   o5:{name:"Intro offer to membership",why:"Intro-offer clients get a welcome, check-ins and a package or membership offer timed before their intro ends.",q:["Most people on my intro offer go on to buy a package or membership.","Intro-offer clients hear from us between sessions, not just when they're in."]},
   o8:{name:"Retention and win-back",why:"Spots clients who've stopped booking and brings them back before they cancel, plus win-back offers for lapsed clients.",q:["I know which clients haven't booked for 2 weeks or more.","Lapsed clients get a personal message inviting them back."]}},
  online:{label:"Online coaching",goal:"a booked call or sign-up",
   o5:{name:"Free challenge and launch funnel",why:"A free 5 or 7-day challenge that builds trust and turns into paid coaching sign-ups.",q:["I run a free challenge, trial or masterclass that turns into paid clients.","I promote or launch my coaching on a regular schedule."]},
   o8:{name:"Churn saver",why:"Spots clients who've stopped checking in, nudges them back and offers a pause before they cancel.",q:["I know which online clients have stopped checking in.","Clients thinking of cancelling are offered a pause or a better-fit option."]}},
  group:{label:"Small group training or bootcamps",goal:"a booked first session",
   o5:{name:"Session filler",why:"New-member offers, booking reminders and last-minute messages that fill empty spots in your sessions.",q:["My group sessions are usually full or close to it.","When a session has spaces, I can fill them quickly with one message."]},
   o8:{name:"Group to 1:1 upgrades",why:"Turns regular group members into 1:1, semi-private and programme clients with well-timed offers.",q:["My group members know about my 1:1 and premium options.","I regularly offer members the next step beyond group sessions."]}}
 },
 focusQuestion:{q:"What do you mainly help clients with?",opts:["Weight loss and body composition","Strength and muscle","Sport and performance","Over 50s and healthy ageing","Injury, pain and rehab","General fitness"]},
 placeQuestion:{q:"Which gym do you train clients at?",hint:"Gym name and town, e.g. PureGym Norwich Riverside.",placeholder:"Gym name and town",none:"I don't work from a gym"},

 /* Core: all included. Add-ons: shown only when the rules below recommend them. */
 options:[
  {n:6,core:true,name:"WhatsApp and text AI setter",area:"conversation",why:"Every new enquiry gets a reply in your voice within seconds, first on WhatsApp, and is taken through to {G}, even while you're mid-session."},
  {n:1,core:true,name:"Instagram and DM replies",area:"capture",why:"Every comment and DM gets an instant reply with your quiz or booking link."},
  {n:7,core:true,name:"Follow-ups and reminders",area:"conversation",why:"By text, WhatsApp and email: chasers for people who go quiet, booking reminders and no-show rebooking."},
  {n:12,core:true,name:"Bookings and payments",area:"conversion",why:"Your own booking link, payment when they book, automatic invoices, and the next session booked after every session."},
  {n:8,core:true,area:"conversion"},
  {n:10,core:true,name:"Monday numbers",area:"control",why:"Every enquiry in one place, plus a Monday report of enquiries, bookings, money taken and renewals due."},
  {n:3,core:true,name:"AI that writes in your voice",area:"control",why:"Trained on your business, it writes your replies, emails and messages so they sound like you."},
  {n:5,core:true,area:"conversion"},
  {n:2,core:true,name:"Your own scored quiz",area:"capture",why:"A fitness scorecard for your clients that captures their details and tells you their goal and main blocker before you speak."},
  {n:9,core:false,name:"Content engine",area:"attention",why:"12–20 short video scripts with hooks and captions every month, plus your own clips edited into reels, so you just film between sessions."},
  {n:4,core:false,name:"Ads for your own clients",area:"attention",why:"Facebook and Instagram lead ads to your quiz, judged on what each new paying client costs, with a weekly report."},
  {n:11,core:false,name:"Website",area:"capture",why:"A simple site filled in from your details, with booking and your quiz built in. Live straight away; connect your own domain whenever you like."},
  {n:13,core:false,name:"Replace your social media person",area:"attention",why:"Content, scheduled posting, replies and all the follow-up in one, for less than most social media managers charge."}
 ],
 questions:[
  {o:9,q:"I post short training or client videos at least 3 times a week."},
  {o:9,q:"I always know what to post next, without staring at a blank screen."},
  {o:4,q:"I run paid ads that bring new people enquiring every week."},
  {o:4,q:"I know what each enquiry and each new paying client costs me."},
  {o:2,q:"I have a quiz, scorecard or free assessment that collects people's contact details."},
  {o:2,q:"Before I speak to someone, I already know their goal and what's stopped them before."},
  {o:1,q:"Every Instagram comment and DM gets a reply within an hour."},
  {o:1,q:"My posts ask people to comment a keyword or message me, and every one is followed up."},
  {o:6,q:"New enquiries hear from me within 5 minutes, even when I'm with a client."},
  {o:6,q:"I have set messages that take people from enquiry to {G}."},
  {o:7,q:"People who don't reply are followed up automatically."},
  {o:7,q:"Bookings get automatic reminders, and no-shows are rebooked."},
  {o:12,q:"Clients can book and pay online without messaging me back and forth."},
  {o:12,q:"After each session, clients are prompted to book the next one."},
  {o:5},{o:5},{o:8},{o:8},
  {o:3,q:"I use AI every week to write posts, emails or replies that sound like me."},
  {o:3,q:"My packages, prices and client results (before and afters, testimonials) are written down in one place."},
  {o:10,q:"All my enquiries are in one place, and I can see where each person is."},
  {o:10,q:"Every week I know how many enquiries, consultations and new paying clients I've had."},
  {o:11,q:"I have a website that clearly shows who I help and how to book."}
 ],
 about:[
  {k:"stage",q:"Where are you at with your PT business right now?",opts:["Just starting out","Part-time, alongside another job","Full-time PT","I run a studio or a team"]},
  {k:"enq",q:"How many new enquiries do you get in a typical month?",hint:"DMs, messages, calls and forms from people asking about training with you.",opts:["0–4","5–14","15–39","40 or more"]},
  {k:"clients",q:"How many new paying clients do you get in a typical month?",opts:["0–2","3–9","10–24","25 or more"]},
  {k:"goal",multi:true,q:"What would make the biggest difference in the next 90 days?",opts:["More enquiries","More bookings","More enquiries turning into paying clients","Keeping clients for longer","Less time on messages and admin, more time training clients"]},
  {k:"block",multi:true,q:"What gets in the way right now?",opts:["Not enough time","The tech","Not knowing what to post","Selling feels awkward","Money for ads"]},
  {k:"cpa",q:"How much would you be happy to spend to get one new paying client?",hint:"Think about what a new client is worth to you over the months they stay.",opts:["Under £25","£25–£50","£50–£100","More than £100","Not sure yet"]},
  {k:"smm",q:"Do you pay anyone for social media or marketing at the moment?",opts:["No","Yes, under £300 a month","Yes, £300–£700 a month","Yes, more than £700 a month"]},
  {k:"ai",q:"Do you currently use AI to help with your business?",hint:"For example to write posts, reply to messages or plan programmes.",opts:["Yes","No"]},
  {k:"aiTools",multi:true,showIf:{k:"ai",v:"Yes"},q:"Which AI tools do you use?",opts:["Claude","ChatGPT","Gemini","Other"]}
 ],
 boost:{
  goal:{"More enquiries":[4,9,1,2],"More bookings":[6,7,12],"More enquiries turning into paying clients":[5,6],"Keeping clients for longer":[8,12],"Less time on messages and admin, more time training clients":[3,10,6,12]},
  block:{"Not enough time":[6,7,12],"The tech":[3,10],"Not knowing what to post":[9],"Selling feels awkward":[5],"Money for ads":[]},
  stage:{"Just starting out":[2,1,9],"Part-time, alongside another job":[6,7],"I run a studio or a team":[5,8]}
 },
 lowEnquiries:a=>a.enq==="0–4",
 /* Which add-ons to show. ctx: {about, need, website (0-2 answer to the website question), low} */
 addons:ctx=>{
  const g=ctx.about.goal||[],b=ctx.about.block||[],add=[];
  if(ctx.low||ctx.need[9]>=3||b.includes("Not knowing what to post"))add.push(9);
  if((g.includes("More enquiries")||ctx.low)&&!b.includes("Money for ads")&&ctx.about.cpa!=="Under £25")add.push(4);
  if(ctx.website!==null&&ctx.website<2)add.push(11);
  if(ctx.about.smm==="Yes, £300–£700 a month"||ctx.about.smm==="Yes, more than £700 a month"){const i=add.indexOf(9);if(i>=0)add.splice(i,1);add.unshift(13)}
  return add;
 },
 fit:{
  low:`<b>Right now you don't get many enquiries,</b> so follow-up on its own won't change much yet. The first job is getting more people talking to you: the content engine and local clients do that, then your Client Engine makes sure none of them slip through.`,
  ok:`<b>You're already getting enquiries.</b> The quickest win is making sure none of them slip through, and that the clients you win stay longer.`
 },

 local:{
  noLabel:"No, just the Client Engine",
  questions:[
   {k:"want",q:"Would you like us to send you local clients as well?",hint:"Men aged 35–60 near you take our Men's Fitness MOT. Up to 3 local PTs get their details, and he chooses who to train with.",opts:["Yes, send me clients","Maybe, tell me more","No, just the Client Engine"]},
   {k:"area",q:"Which town or postcode area would you take clients in?",hint:"e.g. Norwich, NR7 or Ipswich.",text:true},
   {k:"cap",q:"How many new clients could you take on each month?",opts:["1–3","4–7","8–15","16 or more"]},
   {k:"call",q:"How quickly could you call a new enquiry?",hint:"Up to 3 PTs contact each man. The first good call usually wins him.",opts:["Within the hour","Same day","Next day or later"]},
   {k:"pay",q:"How would you rather pay for clients?",opts:["Only when someone signs with me","One flat monthly fee, as many clients as I want","Not sure, recommend one"]}
  ],
  result:(d,esc)=>{
   const r=d.pay==="Only when someone signs with me"?"pay per client signed":d.pay==="One flat monthly fee, as many clients as I want"||d.cap==="16 or more"?"one flat monthly fee":"pay per client signed, so it's risk-free";
   return `You're on the list for ${d.area?esc(d.area):"your area"}. We open a town once 6 PTs have joined, starting with Norwich. From what you've said, we'd suggest ${r}; we'll explain both ways to pay when we speak.`;
  }
 },

 offer:{
  title:"Founding offer: closes {deadline}",
  points:["Set up before Christmas, so you're ready for the January rush.","Founding price, locked for life, for PTs who join by {deadline}.","Money-back guarantee: if more of your enquiries aren't turning into booked consultations within 60 days, you get your money back.","We run it all for you. Plus 3 live help sessions a week and our members' WhatsApp group.","Bonus: learn to use Claude (AI) in your own business, with a weekly session, our playbook and templates."]
 },
 consentText:"I'm happy to be contacted by email and text about my results and the PT Client Engine. I can opt out at any time.",
 businessPlaceholder:"e.g. Flow Fitness Norwich"
};
