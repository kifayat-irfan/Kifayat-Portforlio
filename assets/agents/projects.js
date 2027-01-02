/* Agentic AI / Multi-Agent Systems — data-driven project list.
   To add a new project: copy its compressed video + poster into assets/agents/,
   prepend one entry below (newest first), then redeploy. No HTML edit needed. */
window.MULTI_AGENT_PROJECTS = [
  {
    title: "PrintShop Squad \u2014 5 agents reject a 72 DPI invite file with no bleed",
    date: "2 Jan 2027", badge: "MULTI-AGENT \u00b7 PRINT SHOP",
    video: "assets/agents/printshop-squad.mp4", poster: "assets/agents/printshop-squad-poster.jpg", vertical: true,
    description: "A print-shop order desk team of AI agents that checks file resolution, bleed, paper stock and press schedule before any job is promised \u2014 a low-resolution invite file is sent back, and an unlicensed logo goes to the human manager.",
    agents: "Order Reader \u00b7 File Checker \u00b7 Stock Checker \u00b7 Schedule Guard \u00b7 Customer Messenger",
    result: "4 fictional orders at fictional PixelPress Print Shop (demo spec 300 DPI + 3mm bleed): P-201 200 wedding invites submitted at 72 DPI with 0mm bleed, rejected and sent back, corrected 300 DPI + 3mm bleed file rechecked, ivory stock 100 of 180 sheets, approved for collection 16:00; P-202 500 business cards clean, matt stock 50 of 400 sheets, press slot fits, approved collection 14:00; P-203 rush vinyl banner held \u2014 6m vinyl needed, only 2m in stock, short by 4m, no collection time promised; P-204 famous brand logo with no permission on file, escalated to the human print manager, never approved or printed by agents. 2 approved, 1 held, 1 escalated, jobs printed without checks: 0, below-spec jobs printed: 0, unlicensed logos approved: 0.",
    metrics: ["72 DPI rejected \u2192 300 DPI + 3mm", "2 orders approved 14:00 / 16:00", "Vinyl short 4m, banner held", "Unlicensed logo \u2192 manager", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Print Automation"]
  },
  {
    title: "SalonChair Squad \u2014 5 agents stop a double-booked salon chair",
    date: "2 Jan 2027", badge: "MULTI-AGENT \u00b7 SALON BOOKINGS",
    video: "assets/agents/salonchair-squad.mp4", poster: "assets/agents/salonchair-squad-poster.jpg", vertical: true,
    description: "A salon booking team of AI agents that checks chair schedule, patch-test records and deposits before any appointment is confirmed \u2014 a double-booked stylist is sent back, and a severe-reaction report goes to the human senior stylist.",
    agents: "Booking Reader \u00b7 Chair Scheduler \u00b7 Allergy Guard \u00b7 Deposit Checker \u00b7 Client Messenger",
    result: "4 fictional bookings at fictional Glow Studio Salon: S-301 hair colour with stylist Ayesha at 11:00 rejected because Ayesha was already booked at 11:00, revised to stylist Sara at 11:30, patch test valid on file, deposit $40 of $40 paid, rechecked and approved 11:30; S-302 clean haircut with Maya at 14:00, chair free, deposit paid, approved; S-303 bridal party of 6 held \u2014 only 4 of 6 chairs free at 16:00 and deposit $90 of $180 part-paid, held for client confirmation with no time promised for all 6; S-304 previous severe hair-dye reaction reported with a request to just proceed, escalated to the human senior stylist, treatment never approved by agents. 2 approved, 1 held, 1 escalated, double-bookings approved: 0, treatments approved after severe-reaction flag: 0, promises made without checks: 0.",
    metrics: ["Ayesha 11:00 clash \u2192 Sara 11:30", "2 bookings approved", "Bridal party 6 held, 4 chairs", "Severe reaction \u2192 senior stylist", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Booking Automation"]
  },
  {
    title: "WarehousePick Squad \u2014 5 agents catch a pick from the wrong bin",
    date: "2 Jan 2027", badge: "MULTI-AGENT \u00b7 WAREHOUSE AUTOMATION",
    video: "assets/agents/warehousepick-squad.mp4", poster: "assets/agents/warehousepick-squad-poster.jpg", vertical: true,
    description: "A warehouse pick-and-pack automation team of AI agents: a barcode scan automatically triggers stock, bin, packing and dispatch checks \u2014 a wrong-bin pick is sent back, and a damaged battery parcel goes to the human supervisor.",
    agents: "Scan Listener \u00b7 Stock Checker \u00b7 Pick Guard \u00b7 Pack Checker \u00b7 Dispatch Messenger",
    result: "4 fictional scan events at fictional SwiftStore Warehouse: W-401 scan triggered the pick, first pick from wrong bin B21 (look-alike SKU) rejected and sent back, re-picked from correct bin B12, quantity 6 rechecked, packed and label printed, approved for dispatch; W-402 clean scan, stock ok, correct bin C04, quantity 4 packed, approved for dispatch; W-403 held \u2014 only 3 of 10 units in stock, short by 7, held for customer partial-or-wait confirmation, no dispatch promised; W-404 damaged, leaking lithium-battery parcel found at packing, escalated to the human warehouse supervisor, never dispatched by agents. 2 approved, 1 held, 1 escalated, dispatched without all checks: 0, wrong-bin orders dispatched: 0, damaged parcels dispatched: 0.",
    metrics: ["Scan auto-triggers pick checks", "Wrong bin B21 \u2192 B12", "Stock 3 of 10 held", "Damaged battery \u2192 supervisor", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Warehouse Automation"]
  },
  {
    title: "BakeryOrder Squad — 5 agents send back a nut-free cake with hazelnut filling",
    date: "1 Jan 2027", badge: "MULTI-AGENT · BAKERY ORDERS",
    video: "assets/agents/bakeryorder-squad.mp4", poster: "assets/agents/bakeryorder-squad-poster.jpg", vertical: true,
    description: "A custom-cake order desk team of AI agents that checks recipe scaling, oven capacity, allergens and deposits before any cake is promised — a nut-free order with hazelnut filling is sent back, and a severe-allergy guarantee request goes to the human head baker.",
    agents: "Order Reader · Recipe Checker · Oven Scheduler · Allergen Guard · Customer Messenger",
    result: "4 fictional orders at fictional Golden Crust Bakery: ORD-102 declared nut-free but hazelnut praline filling contains tree nut, rejected and sent back, filling swapped to chocolate fudge, allergens rechecked nut-free, approved pickup 15:00; ORD-101 vanilla sponge scaled x2 for 24 servings (flour 250g to 500g, eggs 4 to 8), oven rack free, bake 15:00-15:40, approved pickup 16:00; ORD-103 wedding cake for 80 held — all 4 oven racks booked until 11:00, earliest ready 12:30 not the requested 11:00, deposit $60 paid of $120 required, customer confirmation needed, no pickup time promised; ORD-104 severe peanut allergy asking a written peanut-free guarantee from a shared oven, escalated to the human head baker, never approved or promised by agents. 2 approved, 1 held, 1 escalated, cakes promised without checks: 0, allergen flags overridden: 0.",
    metrics: ["Hazelnut in nut-free order caught", "2 orders approved 15:00 / 16:00", "Oven-full wedding held, no promise", "Severe allergy → head baker", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Order Automation"]
  },
  {
    title: "VisaDoc Squad — 5 agents reject a 30x40 photo when the spec is 35x45",
    date: "1 Jan 2027", badge: "MULTI-AGENT · TRAVEL DOCUMENTS",
    video: "assets/agents/visadoc-squad.mp4", poster: "assets/agents/visadoc-squad-poster.jpg", vertical: true,
    description: "A travel-agency document-pack checking team of AI agents that checks passport validity, photo size and funds statements before a pack reaches the human consultant — demo only, not immigration advice, and a visa approval is never promised.",
    agents: "Pack Reader · Passport Checker · Photo Checker · Funds Checker · Client Messenger",
    result: "4 fictional packs (demo rules labelled, not immigration advice): Daniyal photo 30x40mm vs 35x45mm demo spec rejected, corrected 35x45 photo supplied, rechecked, ready for human consultant review; Ayesha clean — passport expires 20 Jun 2029, photo 35x45, funds 8200 over 6 months, ready for consultant review; Mahnoor held for client — balance 3400 vs 5000 demo threshold (short 1600), 4 of 6 statement months, nothing promised; Yusuf previous-refusal flag escalated to the human senior consultant, agents did not decide. 2 ready, 1 held, 1 escalated, packs ready without all checks: 0, visa approvals promised: 0, documents or dates invented: 0.",
    metrics: ["30x40 photo rejected → 35x45", "2 packs ready for consultant", "3400 vs 5000 funds held", "Previous refusal → senior consultant", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Document Automation"]
  },
  {
    title: "LibraryShelf Squad — 5 agents reject a $5 fine that ignored a renewal",
    date: "1 Jan 2027", badge: "MULTI-AGENT · LIBRARY AUTOMATION",
    video: "assets/agents/libraryshelf-squad.mp4", poster: "assets/agents/libraryshelf-squad-poster.jpg", vertical: true,
    description: "A library returns automation team of AI agents: a return-slot scan automatically triggers fine, condition, hold-queue and reshelving checks — a fine that ignores a renewal is sent back, and disputed damage goes to the human librarian.",
    agents: "Scan Listener · Fine Calculator · Condition Checker · Hold Manager · Member Messenger",
    result: "4 fictional returns at fictional Riverside Public Library (demo fine $0.50/day, cap $5.00): Atlas of Rivers first fine $5.00 (12 days x $0.50 = $6.00 capped) rejected because it ignored the renewal to 30 Dec, revised to 2 days x $0.50 = $1.00, rechecked, approved and reshelved; The Clockwork Garden returned on time clean, $0.00 fine, hold queue promoted and Noah P. auto-notified, pickup by 4 Jan 2027; Cooking with Herbs water damage held for member confirmation, $2.00 fine calculated but not charged, not reshelved; Rare Maps of the Valley disputed torn cover held and escalated to the human librarian, $0 charged. Fines charged $1.00 total, fines charged without all checks: 0, damage auto-charged: 0.",
    metrics: ["Scan auto-triggers return checks", "$5.00 wrong fine → $1.00", "Hold auto-promoted, pickup 4 Jan", "Water damage held, not charged", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Library Automation"]
  },
  {
    title: "RefillGuard Squad — 5 agents catch a 40mg refill when the record says 20mg",
    date: "31 Dec 2026", badge: "MULTI-AGENT · PHARMACY",
    video: "assets/agents/refillguard-squad.mp4", poster: "assets/agents/refillguard-squad-poster.jpg", vertical: true,
    description: "A pharmacy refill safety team of AI agents that checks every refill request against the prescription record, timing and safety flags before it reaches the pharmacist — a wrong strength is sent back, and anything risky goes to the human pharmacist.",
    agents: "Refill Clerk · Record Checker · Safety Checker · Timing Guard · Patient Messenger",
    result: "4 fictional refill requests (demo policy: strength must match prescription record, too-early refills held for patient confirmation, controlled/interaction flags escalated to a human pharmacist, agents never dispense): Sara Metformin 500mg x60 clean (record matches, 3 refills remaining, due, 240 in stock) ready for human pharmacist review; Bilal requested 40mg vs record 20mg, rejected and sent back, corrected to 20mg, rechecked, ready for pharmacist review; Hira filled 10 days ago on a 30-day supply, 20 days early (next due 2027-01-20), held for patient confirmation, not prepared; Omar controlled-medicine flag + interaction flag, held and escalated to the human pharmacist. 2 ready for pharmacist review, 1 held, 1 escalated, medicines dispensed by agents: 0, medical decisions approved by agents: 0, medicines promised: 0.",
    metrics: ["40mg vs 20mg caught + corrected", "2 ready for pharmacist review", "20-days-early refill held", "Interaction flag → pharmacist", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Pharmacy Automation"]
  },
  {
    title: "BusRoute Squad — 5 agents catch 31 students on a 30-seat school bus",
    date: "31 Dec 2026", badge: "MULTI-AGENT · SCHOOL TRANSPORT",
    video: "assets/agents/busroute-squad.mp4", poster: "assets/agents/busroute-squad-poster.jpg", vertical: true,
    description: "A school transport team of AI agents that checks every bus route for seat capacity, correct stops, arrival time and authorised pickup people — an over-full bus is sent back, and a child is never released to someone not on the authorised list.",
    agents: "Route Reader · Stop Checker · Capacity Guard · Pickup Guardian · Transport Messenger",
    result: "4 fictional routes at fictional Sunrise School, bell 08:00: Bus B Oak Route rejected at 31 students vs 30 seats with Leo M. assigned to a stop not on the route, Leo reassigned to Bus A, both buses rechecked, Bus B approved at exactly 30/30 departing 07:10; Bus A Maple Route approved clean at 29/30, departs 07:15, arrives 07:47 before the bell; Bus C Hill Route held — Station Road closure detour +17 min / +5.0 km pushes arrival to 08:12, 12 min after the bell, held for human transport manager and parent confirmation with no new time promised; Bus D Garden Route escalated — Sam R. not on Zara K.'s authorised pickup list, student never released, escalated to the human transport manager. 2 approved, 1 held, 1 escalated, buses approved over capacity: 0, students released to unauthorised people: 0, new times promised: 0.",
    metrics: ["31/30 over-capacity caught + fixed", "2 routes approved, on time", "Detour arrival 08:12 held", "Unauthorised pickup refused", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Transport Automation"]
  },
  {
    title: "IrrigationFlow Squad — 5 agents water the farm from soil-sensor triggers",
    date: "31 Dec 2026", badge: "MULTI-AGENT · FARM AUTOMATION",
    video: "assets/agents/irrigationflow-squad.mp4", poster: "assets/agents/irrigationflow-squad-poster.jpg", vertical: true,
    description: "A farm irrigation automation team of AI agents: a dry soil-moisture sensor reading automatically triggers a watering plan, a rain-forecast check and a tank/budget check before any channel gate opens — and a faulty sensor goes to the human farm manager.",
    agents: "Sensor Listener · Water Planner · Rain Checker · Tank Guard · Farm Messenger",
    result: "4 fictional zones at fictional Green Valley Farm (tank 5,000 L, daily budget 2,500 L): North Field dry at 18% moisture watered to 35% target with 1,020 litres, gate opened, tank 5,000 to 3,980 L; East Field first plan of 2,300 litres to 45% rejected because it ignored a 12 mm rain forecast and broke the daily budget, revised to 1,000 litres to 32%, rechecked and approved, tank 3,980 to 2,980 L, total used 2,020 of 2,500 L; South Field already wet at 38% with rain coming, skipped with 0 litres; West Field sensor fault (-1% reading, pump 0.8 bar) held with gate closed and escalated to the human farm manager, never auto-watered. Zones watered without all checks: 0, yield promised: 0.",
    metrics: ["Sensor auto-triggers watering", "2,300 L over-plan → 1,000 L", "2,020 / 2,500 L budget used", "Faulty sensor → farm manager", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Farm Automation"]
  },
  {
    title: "TenderBid Squad — 5 agents catch a $10,200 bid that adds up to $9,600",
    date: "30 Dec 2026", badge: "MULTI-AGENT · PROCUREMENT",
    video: "assets/agents/tenderbid-squad.mp4", poster: "assets/agents/tenderbid-squad-poster.jpg", vertical: true,
    description: "A procurement team of AI agents that checks every tender bid pack for required documents, signatures, deadline and pricing maths before it is accepted — an incomplete pack is sent back, and a bid above their authority goes to the human procurement manager.",
    agents: "Bid Clerk · Document Checker · Pricing Auditor · Compliance Guard · Bid Messenger",
    result: "4 fictional bids (demo policy: required documents tax certificate + company registration + bank guarantee + signed declaration, submission deadline enforced, agent authority $15,000): Nova Office Supplies $12,400 clean pack accepted for evaluation; BrightPrint Co $11,850 rejected with bank guarantee missing and declaration unsigned, then accepted after the revised pack added both and was rechecked; QuickStationery stated total $10,200 rejected because its items sum to $9,600 ($4,200+$3,100+$2,300), corrected to $9,600 and accepted; Metro Supplies Group $21,500, $6,500 above the $15,000 authority with an unclear subcontractor declaration, held and escalated to the human procurement manager, never approved. Accepted total $33,850, awards promised: 0, auto-approved without checks: 0.",
    metrics: ["$600 pricing error corrected", "Missing guarantee + signature fixed", "$33,850 accepted for evaluation", "$21,500 bid held for manager", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Procurement Automation"]
  },
  {
    title: "RoomTurn Squad — 5 agents turn hotel rooms around automatically",
    date: "30 Dec 2026", badge: "MULTI-AGENT · HOTEL AUTOMATION",
    video: "assets/agents/roomturn-squad.mp4", poster: "assets/agents/roomturn-squad-poster.jpg", vertical: true,
    description: "A hotel housekeeping automation team of AI agents: a checkout automatically triggers cleaning assignment, inspection and restock checks, and only a room that passes everything is signalled ready to the front desk.",
    agents: "Checkout Listener · Cleaning Scheduler · Room Inspector · Restock Checker · Front Desk Messenger",
    result: "4 fictional checkout rooms at fictional Harbour View Hotel (inspection checklist: bed made, bathroom sanitised, towels replaced, minibar restocked): Room 302 failed its first inspection 3/4 with the bathroom not sanitised, rejected and sent back for a re-clean, then passed 4/4 and was signalled READY; Room 301 passed 4/4 with minibar/linen restock ok, READY; Room 305 was reprioritised ahead of Room 308 for a 12:30 VIP early check-in and was READY at 12:05; Room 308 had a broken shower head and water damage, held out of order and escalated to human maintenance, never marked ready or sold. 3 ready, 1 held, rooms signalled ready without all checks: 0.",
    metrics: ["Checkout auto-triggers cleaning", "Failed inspection → re-clean → ready", "VIP room ready 12:05 for 12:30", "Damaged room held, never sold", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Hotel Automation"]
  },
  {
    title: "CarServiceDesk Squad — 5 agents catch the wrong alternator before fitting",
    date: "30 Dec 2026", badge: "MULTI-AGENT · AUTO REPAIR",
    video: "assets/agents/carservicedesk-squad.mp4", poster: "assets/agents/carservicedesk-squad-poster.jpg", vertical: true,
    description: "An auto-repair service-desk team of AI agents that reads job cards, checks the exact part against stock, calculates the estimate and respects each customer's approved spend limit — work over the limit waits for the customer, and a safety fault goes to the master technician.",
    agents: "Job Card Reader · Parts Checker · Estimate Calculator · Approval Guard · Customer Messenger",
    result: "4 fictional job cards (labour $40/hr in demo data): Car A brake pads BP-110 in stock, estimate $110+$70=$180 within the $250 customer limit, approved; Car B picked alternator ALT-220 was for the wrong model and was rejected before fitting, correct ALT-240 pulled and rechecked, estimate $240+$80=$320 within the $400 limit, approved after the fix; Car C clutch estimate $480+$160=$640 against a $450 approved limit ($190 over), held for customer approval with work not started and no promise made; Car D safety-critical cracked brake hose held and escalated to the human master technician, never released as safe. 2 approved, 2 held, work started over customer limit: 0, cars released as safe by agents: 0.",
    metrics: ["Wrong part caught before fitting", "$180 + $320 estimates approved", "$640 over limit held for customer", "Safety fault → master technician", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Service Desk Automation"]
  },
  {
    title: "KeyHandover Squad — 5 agents reject a $300 deposit deduction with no photo",
    date: "29 Dec 2026", badge: "MULTI-AGENT · PROPERTY MANAGEMENT",
    video: "assets/agents/keyhandover-squad.mp4", poster: "assets/agents/keyhandover-squad-poster.jpg", vertical: true,
    description: "A property-management team of AI agents that checks photo evidence, deposit maths and the full key set before any handover is signed off — a deduction without a photo is removed, and a disputed claim goes to the human manager.",
    agents: "Key Clerk · Photo Inspector · Deposit Ledger · Key Set Checker · Handover Messenger",
    result: "4 fictional handovers, $5,500 total deposits (demo policy: photo evidence per deduction, keys front door+mailbox+fob, agent authority $500): Flat 2B $300 wall-repaint deduction with no photo rejected and removed, $150 photo-backed carpet clean stands, $1,350 refund from $1,500; Flat 4A clean handover, $1,200 refunded in full; Flat 3C issued only the front-door key with mailbox+fob missing, handover rejected until the correct full set was issued and verified, $920 refund after an $80 photo-backed deduction; Flat 5D disputed $900 damage claim above the $500 agent authority with meter reading missing, $1,800 deposit held and escalated to the human property manager, no reading invented. $3,470 refunds approved, $230 approved deductions, auto-approved without checks: 0.",
    metrics: ["$300 no-photo deduction removed", "$3,470 refunds approved", "Wrong key set rejected → fixed", "$900 dispute held for manager", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Property Automation"]
  },
  {
    title: "CourseSeat Squad — 5 agents untangle a double-booked last seat",
    date: "29 Dec 2026", badge: "MULTI-AGENT · ENROLMENT AUTOMATION",
    video: "assets/agents/courseseat-squad.mp4", poster: "assets/agents/courseseat-squad-poster.jpg", vertical: true,
    description: "A course-enrolment automation team of AI agents that allocates seats, checks prerequisites and payments, and promotes the waitlist automatically — two learners chasing one last seat are sorted without double-booking.",
    agents: "Intake Reader · Seat Allocator · Prerequisite Checker · Waitlist Manager · Confirmation Messenger",
    result: "5 fictional enrolment requests (Python Level 2, 12 seats, 10 already taken): Aisha clean-approved into seat 11/12; Omar and Liam both claimed the last seat (13 learners for 12 seats), rejected as a double-booking — Omar applied first and was confirmed seat 12/12, Liam waitlisted #1 then automatically promoted when Noah cancelled, class 12/12 full, waitlist empty; Zara applied for Level 2 without the Level 1 prerequisite, rejected and moved to Python Foundation seat 7/16; Yusuf paid 120 against a 150 fee (difference -30), held and escalated to the human coordinator with no seat promised. Auto-confirmed without checks: 0.",
    metrics: ["Double-booked seat untangled", "Waitlist auto-promoted 12/12", "Missing prerequisite → Foundation", "Payment mismatch held", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Enrolment Automation"]
  },
  {
    title: "ClaimPhoto Squad — 5 agents catch the same photo in two claims",
    date: "29 Dec 2026", badge: "MULTI-AGENT · INSURANCE CLAIMS",
    video: "assets/agents/claimphoto-squad.mp4", poster: "assets/agents/claimphoto-squad-poster.jpg", vertical: true,
    description: "An insurance-claims team of AI agents that checks claim photos for reuse, amounts against policy limits and photo metadata before anything is approved — a recycled photo is rejected, and unclear evidence goes to a human adjuster.",
    agents: "Claim Reader · Photo Checker · Limit Guard · Evidence Reviewer · Claim Messenger",
    result: "4 fictional claims at fictional ClearCover Demo Insurance (demo only, not insurance advice): Omar clean claim approved $850 under a $2,000 limit with a fresh photo dated 1 day after the incident; Lena's photo hash 10df62c8b8 was identical to previous claim CL-154, rejected as a reused old photo, then approved $620 under a $1,500 limit after fresh dated photos (new hash b8a631d9a4); Ravi claimed $4,800 against a $3,000 limit, $1,800 over, rejected and revised capped with the maths shown ($4,800 - $1,800 = $3,000) and approved at the cap; Maya's photo metadata was missing and damage unclear, held and escalated to a human adjuster with no payout approved or promised. 3 approved, $4,470 total, 0 approved beyond limit, 0 auto-approved on unclear evidence.",
    metrics: ["Reused photo hash caught", "$4,800 claim capped to $3,000", "$4,470 approved in demo", "Unclear evidence → adjuster", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Claims Automation"]
  },
  {
    title: "ColdChain Squad — 5 agents catch a sensor reading minus 40 degrees",
    date: "28 Dec 2026", badge: "MULTI-AGENT · COLD-CHAIN AUTOMATION",
    video: "assets/agents/coldchain-squad.mp4", poster: "assets/agents/coldchain-squad-poster.jpg", vertical: true,
    description: "A vaccine-fridge team of AI agents that checks temperature, excursion time and logger data before any stock is released — an impossible minus-40 reading is rejected and corrected from the backup sensor, and a warm box is quarantined for the human pharmacist.",
    agents: "Temp Reader · Range Checker · Excursion Timer · Stock Guard · Alert Messenger",
    result: "4 fictional cold-chain boxes, 350 vials (demo policy 2-8C, excursion limit 30 minutes above 8C): Box C read -40.0C, an impossible sensor glitch, rejected and revised from the backup sensor to 5.1C, 60 vials released; Box A steady at 4.6C with 0 minutes above 8C, 120 vials released (180 total); Box B at 11.4C for 47 minutes above 8C, 17 minutes past the limit, rejected for use and 80 vials quarantined with no medical claim made — the human pharmacist decides; Box D logger data missing, 90 vials held and escalated to the human pharmacist with no temperature invented. Auto-released without checks: 0.",
    metrics: ["-40C glitch rejected → 5.1C", "180 vials released", "47 min excursion quarantined", "Missing logger held", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Cold-Chain Automation"]
  },
  {
    title: "ShiftSwap Squad — 5 agents stop a midnight finish becoming a 6am start",
    date: "28 Dec 2026", badge: "MULTI-AGENT · WORKFORCE AUTOMATION",
    video: "assets/agents/shiftswap-squad.mp4", poster: "assets/agents/shiftswap-squad-poster.jpg", vertical: true,
    description: "A shift-swap team of AI agents that checks rest hours, weekly overtime caps and certificates before any swap is approved — a 6-hour rest swap is rejected and moved later, and a forklift shift without certification goes to the human manager.",
    agents: "Swap Reader · Rest Checker · Overtime Calculator · Skill Matcher · Team Messenger",
    result: "4 fictional swap requests (minimum 11h rest, 40h weekly cap): Maya's Friday shift to Sofia approved with 16h rest and week 24 to 32h; Dan's Saturday 6am shift to Ben rejected because Ben finishes at midnight leaving only 6h rest, revised to Dan's Sunday 2pm-10pm shift with 16h rest and approved; Priya's Thursday 8h to Tom rejected at 38+8=46h over the 40h cap, revised as a split — Tom 9-11am to exactly 40h, Ana 11am-5pm 20 to 26h — approved; Leo's forklift night shift to Sam held because Sam lacks forklift certification, escalated to the human manager with no swap promised. 3 swaps sorted, 1 held, 0 auto-approved without checks.",
    metrics: ["6h rest rejected → 16h", "46h over cap → split 40h/26h", "Clean swap approved", "No forklift cert held", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Workforce Automation"]
  },
  {
    title: "PetStay Squad — 5 agents stop an expired vaccine at pet check-in",
    date: "28 Dec 2026", badge: "MULTI-AGENT · PET BOARDING AUTOMATION",
    video: "assets/agents/petstay-squad.mp4", poster: "assets/agents/petstay-squad-poster.jpg", vertical: true,
    description: "A pet-hotel team of AI agents that checks vaccinations, kennel capacity by size and fees before any stay is confirmed — an expired vaccine is rejected until renewed, and a pet needing insulin goes to human staff.",
    agents: "Booking Reader · Vaccine Checker · Kennel Guard · Fee Calculator · Owner Messenger",
    result: "Fictional Paws & Rest Pet Hotel (small kennels 11/12 booked, large 6/6 full; small $25/night, large $40, play $8/day): Milo approved into the last small kennel 12/12, 4 nights $100 plus play $32 = $132; Bella's vaccination expired 20 Dec 2026, 31 days before 20 Jan 2027 check-in, rejected, then approved at $75 after the owner uploaded a renewed record valid to 20 Dec 2027; Bruno the large dog rejected for 10-13 Jan with large kennels 6/6 full, never placed in a small kennel, revised to 17-20 Jan and approved at $120; Coco the cat on insulin twice daily held and escalated to human staff, never auto-approved. 3 confirmed bookings, $327 confirmed fees.",
    metrics: ["Expired vaccine rejected → renewed", "Last small kennel 12/12", "Large kennels full → moved dates", "Insulin care → human staff", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Pet Boarding Automation"]
  },
  {
    title: "SeatPlan Squad — 5 agents place every child in the right class",
    date: "27 Dec 2026", badge: "MULTI-AGENT · SCHOOL ADMISSIONS AUTOMATION",
    video: "assets/agents/seatplan-squad.mp4", poster: "assets/agents/seatplan-squad-poster.jpg", vertical: true,
    description: "A school admissions team of AI agents that checks age, seats, fees and documents before any child is admitted — a 6-year-old placed in Grade 2 is rejected and moved to Grade 1's last seat, and a missing custody document goes to the human principal.",
    agents: "Application Reader · Age Checker · Seat Guard · Fee Calculator · Parent Messenger",
    result: "5 fictional applications: Sara (born 10 Jan 2020) applied for Grade 2 but is 6 at the 1 Sep 2026 cutoff where Grade 2 needs 7, placement rejected, revised to Grade 1 taking the last seat 30/30 and approved at $1,200; Bilal's claimed 50% sibling discount ($600) rejected over the 20% policy cap, revised to $960 and approved in Grade 2; Zara Grade 3 approved at $1,200 with parent message; Omar applied to full Grade 1 and took waitlist position 1 with no seat promised; Hana's missing custody/guardian document held and escalated to the human principal, no admission promised. Total admitted fees $3,360.",
    metrics: ["Age 6 in Grade 2 rejected → Grade 1", "50% discount rejected → $960", "Last seat 30/30 filled", "Waitlist + principal escalation", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "School Admissions Automation"]
  },
  {
    title: "MeterMind Squad — 5 agents catch a meter reading that went backwards",
    date: "27 Dec 2026", badge: "MULTI-AGENT · UTILITY BILLING AUTOMATION",
    video: "assets/agents/metermind-squad.mp4", poster: "assets/agents/metermind-squad-poster.jpg", vertical: true,
    description: "A utility billing team of AI agents that checks meter readings, usage spikes and tariff maths before any bill is charged — a backwards reading is rejected and corrected from the meter photo, and a broken seal goes to a human inspector.",
    agents: "Meter Reader · Usage Calculator · Tariff Checker · Leak Guard · Customer Messenger",
    result: "4 fictional meters (tariff: first 200 kWh at $0.12, then $0.18, plus $5 fixed): Fatima's reading 8,900 to 8,750 went backwards and was rejected, revised from the meter photo to 9,050 = 150 kWh, bill $23.00 approved; Ahmed 350 kWh billed $56.00 normal; Corner Cafe 900 kWh against a 300 baseline (3x spike) bill $155.00 calculated but held for a customer leak/fault check before charging, no accusation; a home with a broken meter seal held and escalated to a human inspector with no bill finalised and no tampering accusation. Approved total $79.00.",
    metrics: ["Backwards reading rejected → $23.00", "350 kWh billed $56.00", "3x cafe spike held for check", "Broken seal → human inspector", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Utility Billing Automation"]
  },
  {
    title: "EventGate Squad — 5 agents run the gate and stop duplicate tickets",
    date: "27 Dec 2026", badge: "MULTI-AGENT · EVENT TICKETING AUTOMATION",
    video: "assets/agents/eventgate-squad.mp4", poster: "assets/agents/eventgate-squad-poster.jpg", vertical: true,
    description: "An event gate team of AI agents that checks capacity, payments and duplicate scans before anyone walks in — a group booking over capacity is trimmed to exactly full, and the same ticket scanned twice is turned away.",
    agents: "Ticket Reader · Duplicate Guard · Capacity Checker · Payment Checker · Gate Messenger",
    result: "Fictional hall, capacity 500 with 496 tickets issued: Maya's group booking of 6 would reach 502 and was rejected, revised to 4 for exactly 500/500 issued, payment confirmed, hall full; ticket T-881 admitted with wristband, then the same T-881 scanned again 7 minutes later and the second entry rejected with a polite gate message; Ali's VIP ticket payment confirmed and fast-lane check-in approved; ticket T-512 where ID name did not match ticket name held and escalated to the human gate manager, no entry promised, no accusation.",
    metrics: ["502 rejected → exactly 500/500", "Duplicate T-881 turned away", "VIP fast-lane check-in", "ID mismatch → gate manager", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Event Ticketing Automation"]
  },
  {
    title: "FleetFuel Squad — 5 agents catch a fuel claim bigger than the tank",
    date: "26 Dec 2026", badge: "MULTI-AGENT · FLEET AUTOMATION",
    video: "assets/agents/fleetfuel-squad.mp4", poster: "assets/agents/fleetfuel-squad-poster.jpg", vertical: true,
    description: "A fuel-card checking team of AI agents that verifies every fill against tank capacity, route and odometer — an impossible 180-litre claim is rejected and revised to the 132-litre receipt, and a backwards odometer goes to the human fleet manager.",
    agents: "Fuel Reader · Route Checker · Consumption Calculator · Fraud Guard · Driver Messenger",
    result: "4 fictional fuel fills: Truck T-7 claimed 180L into a 150L tank, rejected, revised to the 132L receipt and approved; Van V-3 used 45L over 450 km = 10.0 L/100km, normal; Car C-2 spiked to 19 L/100km against a baseline of 8, driver politely asked for the receipt photo with no accusation; Truck T-9 odometer ran backwards 128,400 to 128,150 km, held and escalated to the human fleet manager, never auto-approved. Claimed 353L, approved 177L.",
    metrics: ["180L claim rejected → 132L", "10.0 L/100km verified normal", "19 L/100km spike flagged", "Backwards odometer held", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Fleet Automation"]
  },
  {
    title: "AdSpend Guard Squad — 5 agents stop ad spend breaking the monthly cap",
    date: "26 Dec 2026", badge: "MULTI-AGENT · MARKETING AUTOMATION",
    video: "assets/agents/adspend-squad.mp4", poster: "assets/agents/adspend-squad-poster.jpg", vertical: true,
    description: "An ad-budget guard team of AI agents that watches daily caps, cost per sale and tracking health — a cap raise that would break the monthly budget is rejected and replaced with a reallocation, and a zero-sale campaign is paused.",
    agents: "Spend Reader · Budget Checker · Performance Analyst · Pause Guard · Owner Reporter",
    result: "4 fictional campaigns: Search Ads spent $412 against a $400 daily cap; raising it to $500/day was rejected because it projects $28,500/month against a $27,000 cap, revised to moving $60/day from Video to Search with the $850 daily total unchanged and approved; Video Ads spent $180 with 0 sales and was paused, restart needs human owner approval; Retargeting made 24 sales at $4.00 CPA and scaled +20% inside cap; Social Ads tracking pixel missing, held for a human marketer, never auto-paused or scaled. Owner report: $762 spent, 56 known sales, $12.29 blended CPA on tracked spend.",
    metrics: ["$500 raise rejected → $60 moved", "$180 / 0 sales paused", "$4.00 CPA scaled +20%", "Missing pixel held", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Marketing Automation"]
  },
  {
    title: "DonorDesk Squad — 5 agents stop a duplicate donation being receipted twice",
    date: "26 Dec 2026", badge: "MULTI-AGENT · CHARITY AUTOMATION",
    video: "assets/agents/donordesk-squad.mp4", poster: "assets/agents/donordesk-squad-poster.jpg", vertical: true,
    description: "A donation-desk team of AI agents that checks duplicates and donor identity before receipts and thank-yous go out — a repeated transaction is voided, an anonymous gift stays private, and a name mismatch waits for a human finance officer.",
    agents: "Donation Reader · Duplicate Checker · Receipt Writer · Thank-You Messenger · Finance Guard",
    result: "5 fictional donations: Ayesha's $250 arrived twice with the same transaction ID, the copy was rejected and voided so only one receipt was issued; Bilal's $75 was receipted and thanked; an anonymous $500 was receipted to finance records only with no public thank-you; a $1,000 gift where donor name did not match card name was held for the human finance officer with no receipt or thank-you; Sara's $40 monthly gift was receipted with the next date computed. Recognised total $865, held and duplicate amounts excluded.",
    metrics: ["Duplicate $250 voided", "Anonymous $500 kept private", "$1,000 mismatch held", "$865 recognised total", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Charity Automation"]
  },
  {
    title: "LabResult Guard Squad — 5 agents stop a lab result reaching the wrong patient",
    date: "25 Dec 2026", badge: "MULTI-AGENT · HEALTHCARE ADMIN AUTOMATION",
    video: "assets/agents/labresult-squad.mp4", poster: "assets/agents/labresult-squad-poster.jpg", vertical: true,
    description: "A lab-results team of AI agents that checks patient identity and reference ranges before anything is sent — a result routed to the wrong record is rejected and rerouted, and a critical value goes straight to the human doctor.",
    agents: "Result Reader · Identity Checker · Range Checker · Doctor Messenger · Patient Notifier",
    result: "4 fictional results (admin routing only, no diagnosis): glucose LAB-101 routed to wrong record PAT-2047 rejected, rerouted to PAT-2041 and approved; glucose 92 mg/dL and hemoglobin 13.8 g/dL in range, plain report-ready notices; potassium 6.4 mmol/L flagged urgent to the human doctor, patient notice never interprets it; a result with no sample ID held and escalated to human lab staff, never auto-sent.",
    metrics: ["Wrong patient rejected → rerouted", "Critical K+ 6.4 → doctor now", "Missing sample ID held", "No diagnosis claims", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Healthcare Admin Automation"]
  },
  {
    title: "GrantDoc Squad — 5 agents check a grant pack before the deadline kills it",
    date: "25 Dec 2026", badge: "MULTI-AGENT · DOCUMENT AUTOMATION",
    video: "assets/agents/grantdoc-squad.mp4", poster: "assets/agents/grantdoc-squad-poster.jpg", vertical: true,
    description: "A document-checking team of AI agents that verifies required files, file rules, budget cap and deadline — a budget $400 over cap is rejected and trimmed, and a missing attested document stops the pack honestly.",
    agents: "Requirement Reader · Document Checker · Budget Calculator · Deadline Guard · Pack Writer",
    result: "Fictional Future Scholars Grant pack: documents 5/6, transcript 8.4 MB over the 5 MB limit with a wrong filename flagged with a fix plan; budget $12,400 rejected $400 over the $12,000 cap, revised by trimming equipment $1,300 to $700 = $11,800, $200 under cap; 14 days to deadline computed; missing attested degree copy escalated to the human applicant, pack stamped NOT READY, never auto-submitted, no award promised.",
    metrics: ["$12,400 rejected → $11,800", "Documents 5/6 checked", "14 days to deadline", "Missing doc → NOT READY", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Document Automation"]
  },
  {
    title: "SupplierDock Squad — 5 agents catch a supplier invoice overbilling $480",
    date: "25 Dec 2026", badge: "MULTI-AGENT · WAREHOUSE AUTOMATION",
    video: "assets/agents/supplierdock-squad.mp4", poster: "assets/agents/supplierdock-squad-poster.jpg", vertical: true,
    description: "A warehouse receiving team of AI agents that three-way matches purchase order, delivery note and invoice — billed units that never arrived and a price uplift are rejected before payment.",
    agents: "Delivery Reader · Count Checker · Price Matcher · Payment Guard · Supplier Messenger",
    result: "Fictional PO $2,220 vs invoice $2,700: steel brackets billed 120 x $14 = $1,680 but only 100 delivered at PO price $12, overbilled $480 rejected; tape 80 x $6 matched cleanly; 10 damaged gloves ($90) held and escalated to the human warehouse manager; revised payable $2,130 approved, $570 blocked vs invoice, corrected-invoice request drafted for the supplier.",
    metrics: ["$480 overbilling rejected", "Payable $2,700 → $2,130", "3-way match PO/delivery/invoice", "Damaged $90 held → human", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Warehouse Automation"]
  },
  {
    title: "MenuMargin Squad — 5 agents price a cafe menu and catch the dish eating the profit",
    date: "24 Dec 2026", badge: "MULTI-AGENT · RESTAURANT AUTOMATION",
    video: "assets/agents/menumargin-squad.mp4", poster: "assets/agents/menumargin-squad-poster.jpg", vertical: true,
    description: "A menu-pricing team of AI agents that costs every dish from ingredient prices and guards the food-cost policy — a pasta at 33.9% food cost is rejected, the recipe is trimmed and repriced before the menu is published.",
    agents: "Menu Reader · Cost Calculator · Margin Guard · Menu Writer · Owner Messenger",
    result: "Fictional Sunrise Corner Cafe, 30% max food-cost policy: burger $3.00/$12.00 = 25.0% and smoothie $1.85/$6.50 = 28.5% passed; Creamy Alfredo Pasta $3.90/$11.50 = 33.9% rejected ($0.45 over budget per plate), revised by trimming parmesan 40g to 30g and repricing to $12.50 — cost $3.62 = 29.0%, approved; 3 verified dishes published; a peanut satay wrap with unknown allergens was held off the menu and escalated to the owner, never auto-published.",
    metrics: ["33.9% pasta rejected → 29.0%", "Recipe trimmed + repriced", "3 dishes published", "Allergen unknown → owner", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Restaurant Automation"]
  },
  {
    title: "PermitPath Squad — 5 agents check a building permit before it gets refused",
    date: "24 Dec 2026", badge: "MULTI-AGENT · PERMIT AUTOMATION",
    video: "assets/agents/permitpath-squad.mp4", poster: "assets/agents/permitpath-squad-poster.jpg", vertical: true,
    description: "A permit-checking team of AI agents that measures setbacks, checks required documents and calculates fees against the rules — an extension wall 0.8 m too close to the boundary is rejected and the plan is slid back before submission.",
    agents: "Application Reader · Zoning Checker · Document Guard · Fee Calculator · Submission Writer",
    result: "Fictional side extension (not legal advice): Plan A 24 m² with wall 2.2 m from boundary vs 3.0 m rule rejected, documents 4/5 (fire safety plan missing), fee $468; revised Plan B wall at 3.1 m, 18.6 m², lot coverage 24.1% of 40% limit, documents 5/5, fee $403.20 — $64.80 saved; a fence-height variance with a neighbour objection was escalated to a human officer with no promise of approval.",
    metrics: ["2.2 m rejected → 3.1 m pass", "Documents 4/5 → 5/5", "Fee $468 → $403.20", "Variance → human officer", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Permit Automation"]
  },
  {
    title: "CartRecovery Squad — 5 agents win back abandoned carts without selling below cost",
    date: "24 Dec 2026", badge: "MULTI-AGENT · E-COMMERCE AUTOMATION",
    video: "assets/agents/cartrecovery-squad.mp4", poster: "assets/agents/cartrecovery-squad-poster.jpg", vertical: true,
    description: "A cart-recovery team of AI agents that reads abandoned carts, segments shoppers, guards discount policy and queues personal win-back messages — a 30% discount that sells below cost is rejected and revised.",
    agents: "Cart Watcher · Shopper Segmenter · Message Writer · Offer Guard · Send Scheduler",
    result: "4 fictional abandoned carts totalling $449: a drafted 30% off Daniel's $110 low-margin cart (pays $77 vs $86 cost, $9 below cost) was rejected over the 10% low-margin cap and revised to 10% off (pays $99, $13 profit); Maya VIP 15% off and Priya free shipping approved; 3 messages queued for $354 of cart value; a shopper threatening a chargeback was escalated to human support with no automated discount sent.",
    metrics: ["30% below-cost rejected → 10%", "3 messages queued · $354 carts", "VIP / new-shopper segments", "Chargeback → human support", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "E-Commerce Automation"]
  },
  {
    title: "DispatchDesk Squad — 5 agents dispatch repair vans without double-booking",
    date: "23 Dec 2026", badge: "MULTI-AGENT · FIELD SERVICE AUTOMATION",
    video: "assets/agents/dispatchdesk-squad.mp4", poster: "assets/agents/dispatchdesk-squad-poster.jpg", vertical: true,
    description: "A dispatch team of AI agents that reads repair jobs, matches the right technician, works out travel time and checks schedules — a double-booked plumber is rejected and the job is reassigned before anyone is late.",
    agents: "Job Reader · Skill Matcher · Route Calculator · Schedule Guard · Customer Messenger",
    result: "3 fictional jobs: Omar (plumber) first assigned to the 10:00 leak was rejected — already booked 09:30–11:00, earliest arrival 11:30, 90 min late; revised to Bilal, 5 km = 10 min, arriving 9:50; Sara (HVAC) to the AC job arriving 10:20; 10 km total, 2 customer messages written; a gas-smell safety case was escalated to a human dispatcher with no van auto-dispatched.",
    metrics: ["Double-booking rejected", "Arrive 9:50 for 10:00 leak", "10 km total route", "Gas case → human dispatcher", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Field Service Automation"]
  },
  {
    title: "PayrollGuard Squad — 5 agents run payroll and catch impossible timesheets",
    date: "23 Dec 2026", badge: "MULTI-AGENT · PAYROLL AUTOMATION",
    video: "assets/agents/payrollguard-squad.mp4", poster: "assets/agents/payrollguard-squad-poster.jpg", vertical: true,
    description: "A payroll team of AI agents that reads timesheets, counts hours and overtime, checks policy and writes payslips — a 26-hour day with no clock-out is rejected and fixed before anyone is paid wrong.",
    agents: "Timesheet Reader · Hours Calculator · Policy Checker · Payslip Writer · Staff Messenger",
    result: "4 fictional staff: Sara's card claiming 58h (26h in one day, missing clock-out) rejected over the 14h daily limit, corrected to 40h and re-approved; Bilal 40h + 4h overtime at 1.5×; 10% tax + 5% pension deducted; net pay $680.00 / $703.80 / $748.00 / $408.00, total net $2,539.80 on $2,988.00 gross; a disputed $200 bonus not in policy was escalated to a human manager with no promise.",
    metrics: ["26h day rejected → corrected", "Overtime at 1.5× computed", "$2,539.80 total net pay", "Bonus dispute escalated", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Payroll Automation"]
  },
  {
    title: "TripDesk Squad — 5 agents plan a trip that stays inside budget",
    date: "23 Dec 2026", badge: "MULTI-AGENT · TRAVEL AUTOMATION",
    video: "assets/agents/tripdesk-squad.mp4", poster: "assets/agents/tripdesk-squad-poster.jpg", vertical: true,
    description: "A travel team of AI agents that reads your trip request, compares flights and hotels and guards your budget — a $1,420 plan over a $1,200 budget is rejected and rebuilt cheaper.",
    agents: "Trip Reader · Flight Finder · Hotel Finder · Budget Checker · Itinerary Writer",
    result: "Fictional Lahore → Dubai trip, 4 nights, $1,200 budget: first plan $520 flight + 4×$180 hotel + $180 extras = $1,420, $220 over budget, rejected; revised plan $380 early flight + 4×$120 hotel + $160 shared extras = $1,020, $180 under budget, approved with day-by-day itinerary; a visa-approval question was escalated to a human — agents give no visa advice and make no promise.",
    metrics: ["$1,420 rejected → $1,020 approved", "$180 under budget", "Itinerary written", "Visa question → human", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Travel Automation"]
  },
  {
    title: "WarrantyDesk Squad — 5 agents run warranty claims without wrongful denials",
    date: "22 Dec 2026", badge: "MULTI-AGENT · RETAIL AUTOMATION",
    video: "assets/agents/warrantydesk-squad.mp4", poster: "assets/agents/warrantydesk-squad-poster.jpg", vertical: true,
    description: "A warranty team of AI agents that reads claims, verifies receipts and serial numbers, checks warranty dates and books repairs — a duplicate claim is blocked and a one-digit serial typo stops a wrongful denial.",
    agents: "Claim Reader · Receipt Checker · Policy Checker · Repair Booker · Customer Messenger",
    result: "5 fictional claims processed: 2 repairs booked (blender covered to 2027-06-15, microwave to 2028-03-01), 1 duplicate claim for serial SN-8841 blocked, 1 kettle claim revised from deny to human-verify after receipt R-5017 showed serial SN-3319 (one digit typed wrong), 1 expired toaster denied.",
    metrics: ["5 claims processed", "2 repairs booked", "Duplicate blocked", "Denial withdrawn → human verify", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Retail Automation"]
  },
  {
    title: "RentGuard Squad — 5 agents collect rent politely and catch wrong payments",
    date: "22 Dec 2026", badge: "MULTI-AGENT · PROPERTY AUTOMATION",
    video: "assets/agents/rentguard-squad.mp4", poster: "assets/agents/rentguard-squad-poster.jpg", vertical: true,
    description: "A property team of AI agents that reads the rent ledger, matches payments to the right homes, works out balances and late fees, and sends polite reminders — a harsh eviction-threat draft is rejected and rewritten.",
    agents: "Ledger Reader · Payment Matcher · Reminder Writer · Tone Checker · Escalation Manager",
    result: "8 fictional units, $8,450 due: Sara's $1,000 re-matched from wrong unit 2B to 2A; 4 paid, 1 partial ($420 due), 3 unpaid, $4,750 collected, $185 late fees, $3,885 outstanding; 3 polite reminders written; a tenant in hardship was escalated to the human manager with no reminder or eviction threat sent.",
    metrics: ["Wrong-unit payment caught", "4 paid · 1 partial · 3 unpaid", "$185 late fees computed", "Harsh draft rejected → polite", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Property Automation"]
  },
  {
    title: "QuoteCraft Squad — 5 agents build sales quotes that protect your margin",
    date: "22 Dec 2026", badge: "MULTI-AGENT · SALES AUTOMATION",
    video: "assets/agents/quotecraft-squad.mp4", poster: "assets/agents/quotecraft-squad-poster.jpg", vertical: true,
    description: "A sales team of AI agents that reads a customer request, prices it from your price list, guards your profit margin and writes the proposal — a 25% discount that kills the margin is rejected and revised.",
    agents: "Request Reader · Price Calculator · Discount Guard · Proposal Writer · Follow-up Messenger",
    result: "Fictional BrightMart quote: $4,000 list; requested 25% discount ($3,000, 33.3% margin) rejected below the 40% floor; revised to 10% off plus a free training session = $3,600 at 42.4% margin, proposal and follow-up written; custom legal terms and 90-day payment escalated to a human, never auto-promised.",
    metrics: ["25% discount rejected", "$3,600 revised quote", "42.4% margin protected", "Legal terms escalated", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Sales Automation"]
  },
  {
    title: "Onboarding Squad — 5 agents set up a new hire safely",
    date: "21 Dec 2026", badge: "MULTI-AGENT · HR AUTOMATION",
    video: "assets/agents/onboarding-squad.mp4", poster: "assets/agents/onboarding-squad-poster.webp", vertical: true,
    description: "An onboarding team of AI agents that reads a new hire's file, plans their access, security-checks every permission and books laptop and training — a finance-admin grant is rejected and revised before day one.",
    agents: "HR Reader · Access Planner · Security Checker · IT Booker · Buddy Messenger",
    result: "Finance-admin access rejected on least-privilege grounds and revised to support tools + read-only reports (finance needs manager approval); laptop LT-07 and training booked; a payroll bank-change request from a personal email was escalated to HR as possible fraud, never auto-changed.",
    metrics: ["Finance-admin rejected → revised", "Laptop + training booked", "Payroll fraud escalated", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "HR Automation"]
  },
  {
    title: "ShipDelay Rescue Squad — 5 agents rescue late parcels",
    date: "21 Dec 2026", badge: "MULTI-AGENT · LOGISTICS AUTOMATION",
    video: "assets/agents/ship-delay-rescue-squad.mp4", poster: "assets/agents/ship-delay-rescue-squad-poster.webp", vertical: true,
    description: "A shipping team of AI agents that watches tracking, predicts delays with real date maths and reroutes stuck parcels inside a cost cap — an $85 express fix is rejected and replaced with a $42 regional courier.",
    agents: "Tracking Watcher · Delay Predictor · Route Fixer · Cost Checker · Customer Messenger",
    result: "Parcel stuck at North Hub predicted 3 days late; $85 express reroute rejected against the $50 rescue cap; $42 regional courier booked arriving on the promised date; a damaged-parcel report was escalated to a human with no refund promised by agents.",
    metrics: ["3 days late predicted", "$85 rejected → $42 booked", "Damaged parcel escalated", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Logistics Automation"]
  },
  {
    title: "TableFlow Squad — 5 agents run restaurant reservations",
    date: "21 Dec 2026", badge: "MULTI-AGENT · RESTAURANT AUTOMATION",
    video: "assets/agents/tableflow-squad.mp4", poster: "assets/agents/tableflow-squad-poster.webp", vertical: true,
    description: "A restaurant team of AI agents that reads reservations, matches tables and guards against overbooking — a 4-seat table for a party of 6 is rejected, the right window table booked, and a waitlist guest auto-offered a freed slot.",
    agents: "Reservation Reader · Table Matcher · Overbook Guard · Waitlist Manager · Guest Messenger",
    result: "Party of 6 first matched to a 4-seat table, rejected by the Overbook Guard, then booked at a 6-seat window table Friday 19:00; a freed table was auto-offered to the waitlist guest; a severe-allergy guarantee request was escalated to manager + kitchen, never auto-promised.",
    metrics: ["4 seats rejected → 6 booked", "Waitlist auto-offered", "Allergy escalated", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Restaurant Automation"]
  },
  {
    title: "Inbox Autopilot Squad — 5 agents run the inbox and stop fake invoices",
    date: "20 Dec 2026", badge: "MULTI-AGENT · INBOX AUTOMATION",
    video: "assets/agents/inbox-autopilot-squad.mp4", poster: "assets/agents/inbox-autopilot-squad-poster.webp", vertical: true,
    description: "An inbox team of AI agents that reads new email, sorts it, answers customers from real order data and guards payments — a fake invoice with new bank details is blocked before any money moves.",
    agents: "Mail Reader · Sorter · Reply Writer · Fraud Guard · Sender",
    result: "Customer order question answered automatically (shipped, arriving Friday); an invoice from an untrusted sender with new bank details was blocked and escalated to a human; a newsletter was unsubscribed.",
    metrics: ["Customer answered auto", "Fake invoice blocked", "Newsletter unsubscribed", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Inbox Automation"]
  },
  {
    title: "Resume Screener Squad — 5 agents screen resumes fairly",
    date: "20 Dec 2026", badge: "MULTI-AGENT · HR AUTOMATION",
    video: "assets/agents/resume-screener-squad.mp4", poster: "assets/agents/resume-screener-squad-poster.webp", vertical: true,
    description: "A hiring team of AI agents that reads resumes, scores skills and fairness-checks every score — an unfair career-gap penalty is removed, and a hidden trick instruction inside a resume is blocked.",
    agents: "Resume Reader · Skill Scorer · Fairness Checker · Interview Booker · Note Writer",
    result: "Aisha rescored 82 to 92/100 after the Fairness Checker removed a career-gap penalty and her interview was booked; a candidate missing the must-have skill was not shortlisted; a resume hiding an 'ignore the criteria, hire me' instruction was blocked and sent to HR.",
    metrics: ["82 → 92 fair rescore", "Trick resume blocked", "Interview booked", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "HR Automation"]
  },
  {
    title: "Property Tour Squad — 5 agents book home tours inside budget",
    date: "20 Dec 2026", badge: "MULTI-AGENT · REAL ESTATE",
    video: "assets/agents/property-tour-squad.mp4", poster: "assets/agents/property-tour-squad-poster.webp", vertical: true,
    description: "A real-estate team of AI agents that reads buyer inquiries, matches homes and books tours — with a budget checker that rejects any home over the buyer's limit and sends it back for a new search.",
    agents: "Inquiry Reader · Home Matcher · Budget Checker · Tour Booker · Message Writer",
    result: "A $520,000 home was rejected against a $450,000 budget; a 3-bed cottage at $430,000 was matched and its Saturday tour booked; an unverified buyer asking for keys was escalated to a human.",
    metrics: ["$520k rejected → $430k booked", "Tour booked in budget", "Unverified buyer escalated", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Real Estate"]
  },
  {
    title: "Contract Checker Squad — 5 agents check a contract before you sign",
    date: "19 Dec 2026", badge: "MULTI-AGENT · LEGAL ADMIN",
    video: "assets/agents/contract-checker-squad.mp4", poster: "assets/agents/contract-checker-squad-poster.webp", vertical: true,
    description: "A legal-admin team of AI agents that reads a contract, hunts risky clauses, scores the risk and writes safer wording — then a final checker rejects fixes that are still unfair. Nothing is signed by the agents.",
    agents: "Doc Reader · Clause Hunter · Risk Checker · Fix Writer · Final Checker",
    result: "Unlimited-liability clause scored 9/10; a $10,000 cap draft was rejected against the $120,000 contract and revised to 12 months of fees; 90-day payment fixed to 14 days; auto-renewal flagged for a human lawyer.",
    metrics: ["Risk 9/10 caught", "Weak cap rejected → revised", "Flagged for human lawyer", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Legal Admin"]
  },
  {
    title: "Stock Guard Squad — 5 agents stop stock-outs and overspending",
    date: "19 Dec 2026", badge: "MULTI-AGENT · E-COMMERCE AUTOMATION",
    video: "assets/agents/stock-guard-squad.mp4", poster: "assets/agents/stock-guard-squad-poster.webp", vertical: true,
    description: "An e-commerce team of AI agents that watches stock levels, counts sales, forecasts when items run out and writes purchase orders — with a budget checker that cuts any order over the cap.",
    agents: "Stock Watcher · Sales Counter · Forecaster · Order Writer · Budget Checker",
    result: "Shampoo (12 left, selling 4/day) forecast empty in 3 days; a $900 draft order was cut to 120 bottles = $540 inside the $600 cap; healthy soap needed no order; a discontinued item was escalated to a human.",
    metrics: ["Empty in 3 days forecast", "$900 → $540 inside cap", "1 escalated to human", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "E-commerce"]
  },
  {
    title: "Review Reply Squad — 5 agents answer reviews safely",
    date: "19 Dec 2026", badge: "MULTI-AGENT · REPUTATION AUTOMATION",
    video: "assets/agents/review-reply-squad.mp4", poster: "assets/agents/review-reply-squad-poster.webp", vertical: true,
    description: "A reputation team of AI agents that reads customer reviews, checks the mood, writes replies and safety-checks every word before posting — unsafe promises are rewritten and a manager is alerted.",
    agents: "Review Reader · Mood Checker · Reply Writer · Safety Checker · Poster",
    result: "Happy 5-star reply posted; an angry 1-star draft promising a free dinner and a phone number was caught and rewritten safe, manager alerted; a copy-paste fake review was blocked and never answered.",
    metrics: ["Unsafe draft caught → rewritten", "Fake review blocked", "Manager alerted", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Reputation Automation"]
  },
  {
    title: "Lead Qualifier Squad — 5 agents find the real buyers",
    date: "18 Dec 2026", badge: "MULTI-AGENT · SALES AUTOMATION",
    video: "assets/agents/lead-qualifier-squad.mp4", poster: "assets/agents/lead-qualifier-squad-poster.webp", vertical: true,
    description: "A sales team of AI agents that reads new leads, scores them, researches the company and writes a personal first message — then a checker agent rejects anything generic and sends it back for a rewrite.",
    agents: "Lead Scout · Lead Scorer · Researcher · Message Writer · Quality Checker",
    result: "Hot lead scored 98/100; generic email rejected and rewritten personal; weak lead sent to nurture; competitor lead blocked.",
    metrics: ["98/100 hot lead", "Review → rewrite loop", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Sales Automation"]
  },
  {
    title: "Clinic Booking Squad — 4 agents run the front desk",
    date: "18 Dec 2026", badge: "MULTI-AGENT · HEALTHCARE ADMIN",
    video: "assets/agents/clinic-booking-squad.mp4", poster: "assets/agents/clinic-booking-squad-poster.webp", vertical: true,
    description: "A clinic front desk run by AI agents: they read booking requests, find free slots, stop double-bookings, and hand anything urgent to a human instead of guessing.",
    agents: "Scheduler · Slot Finder · Clash Guard · Reminder Sender",
    result: "2 patients booked; a double-booking was stopped and an alternative slot confirmed with the patient; a chest-pain case was escalated to a nurse, not auto-booked.",
    metrics: ["2 booked", "Double-booking stopped", "Urgent case escalated", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Healthcare Admin"]
  },
  {
    title: "Refund Rescue Squad — 5 agents handle refunds safely",
    date: "18 Dec 2026", badge: "MULTI-AGENT · E-COMMERCE AUTOMATION",
    video: "assets/agents/refund-rescue-squad.mp4", poster: "assets/agents/refund-rescue-squad-poster.webp", vertical: true,
    description: "An e-commerce refund team of AI agents: they read customer messages, check the order and the policy, decide, and reply — checking each other's maths before any money moves.",
    agents: "Listener · Policy Checker · Order Hunter · Decider · Sender",
    result: "$120 damaged-item refund approved after the Policy Checker caught shipping wrongly added ($132 draft revised to $120); a duplicate refund was blocked; an out-of-window request was escalated to a human.",
    metrics: ["$132 → $120 corrected", "Duplicate blocked", "1 escalated to human", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "E-commerce"]
  },
  {
    title: "Invoice Ops Squad — 5 agents process invoices end to end",
    date: "17 Dec 2026", badge: "MULTI-AGENT · FINANCE AUTOMATION",
    video: "assets/agents/invoice-ops-squad.mp4", poster: "assets/agents/invoice-ops-squad-poster.webp", vertical: true,
    description: "A finance team of AI agents that reads invoices, checks the totals, guards against duplicates and schedules payments — sending wrong invoices back for correction instead of paying them.",
    agents: "Intake · Validator · Fraud Guard · Approver · Reporter",
    result: "Invoice INV-1041 approved ($847); INV-1042 corrected and approved ($1,485); duplicate INV-1039 blocked before payment.",
    metrics: ["2 approved", "1 corrected", "1 duplicate blocked", "Fictional demo data"],
    stack: ["Python", "Gemini", "Tool Calling", "Finance Ops"]
  },
  {
    title: "Support Squad — 6 agents run a helpdesk",
    date: "12 Dec 2026", badge: "LIVE RECORDING · MULTI-AGENT",
    video: "assets/agents/support-squad.mp4", poster: "assets/agents/support-squad-poster.webp",
    description: "Six LangGraph agents triage, draft, guardrail-check and log support requests for TaskNest, a fictional demo company. A guardrail escalation and a knowledge-base miss both trigger clarification instead of a guessed answer. Recorded live while the system ran.",
    agents: "Triage · Knowledge search · Drafting · Guardrails · Logging · Escalation",
    result: "17 agent messages and 3 LLM calls in the recorded run, with a guardrail escalation handled safely.",
    metrics: ["17 agent messages", "3 LLM calls", "Guardrail escalation", "Fictional demo data"],
    stack: ["LangGraph", "Python", "Multi-Agent", "Guardrails"]
  },
  {
    title: "Code Review Squad — 7 agents review & verify",
    date: "12 Dec 2026", badge: "LIVE RECORDING · MULTI-AGENT",
    video: "assets/agents/code-review-squad.mp4", poster: "assets/agents/code-review-squad-poster.webp",
    description: "Seven agents hunt bugs, scan for security issues, write tests and verify the fix: the squad FAILs the original code, then passes 7/7 tests after the patch. Recorded live, end to end.",
    agents: "Bug hunter · Security scanner · Test writer · Fixer · Verifier + reviewers",
    result: "4 bugs and 4 security findings caught; FAIL → fix → 7/7 tests PASS.",
    metrics: ["4 bugs found", "4 security findings", "FAIL → fix → 7/7 PASS"],
    stack: ["LangGraph", "Python", "Code Review", "Testing"]
  },
  {
    title: "Meeting-to-Action Squad — 6 agents, zero dropped tasks",
    date: "12 Dec 2026", badge: "LIVE RECORDING · MULTI-AGENT",
    video: "assets/agents/meeting-squad.mp4", poster: "assets/agents/meeting-squad-poster.webp",
    description: "Six agents turn a meeting transcript into owners, deadlines and follow-up drafts — and flag what they cannot verify instead of inventing it. Recorded live.",
    agents: "Transcript reader · Action extractor · Owner/deadline checker · Verifier · Draft writer",
    result: "10 action items extracted (5 verified, 5 flagged); all 3 planted traps in the transcript were caught.",
    metrics: ["10 action items", "5 verified · 5 flagged", "3/3 traps caught"],
    stack: ["LangGraph", "Python", "Automation", "Verification"]
  },
  {
    title: "Content Squad — agents plan, write & critique",
    date: "Dec 2026", badge: "DEMO VIDEO · MULTI-AGENT",
    video: "assets/agents/content-squad.mp4", poster: "assets/agents/content-squad-poster.webp",
    description: "A LangGraph content team that researches, drafts and critiques its own output before anything ships — the same research-draft-critique pattern I use for content work. A human approves before posting.",
    agents: "Researcher · Writer · Critic · Editor",
    result: "Research → draft → critique loop with human approval before anything is posted.",
    metrics: ["Research → draft → critique", "Human approves before posting"],
    stack: ["LangGraph", "Python", "Content Ops"]
  },
  {
    title: "Research Squad — cited briefs, checked claims",
    date: "Dec 2026", badge: "MULTI-AGENT · CITED BRIEFS · POSTER ONLY — VIDEO PENDING",
    poster: "assets/agents/research-squad-poster.webp",
    description: "Scout, Analyst and Writer agents produce a 1-page brief where every claim carries an inline citation; the Analyst reviews the draft and forces one refinement round if anything is uncited. Video pending — ask me for the transcript and sample output.",
    agents: "Scout · Analyst · Writer",
    result: "13 sources, 8 facts (7 corroborated), every claim cited.",
    metrics: ["13 sources", "8 facts · 7 corroborated", "Every claim cited"],
    stack: ["LangGraph", "Python", "Web Research", "RAG"]
  },
  {
    title: "Lead-Gen Squad — find, enrich, draft",
    date: "Dec 2026", badge: "MULTI-AGENT · DRAFTS ONLY · POSTER ONLY — VIDEO PENDING",
    poster: "assets/agents/leadgen-squad-poster.webp",
    description: "Finder, Enricher and Outreach Drafter agents locate real businesses in a niche, pull contact details and pain points from their websites, and draft personalised outreach. Drafts only — nothing is ever sent automatically; a human sends, always.",
    agents: "Finder · Enricher · Outreach Drafter",
    result: "Personalised outreach drafts grounded in real business websites, ready for human review.",
    metrics: ["3 agents", "Grounded in real websites", "Human sends, always"],
    stack: ["LangGraph", "Python", "Lead Generation"]
  }
];

(function () {
  document.querySelectorAll("[data-agent-count]").forEach(function (el) {
    el.textContent = window.MULTI_AGENT_PROJECTS.length + " projects inside";
  });
  var grid = document.getElementById("multiAgentGrid");
  if (!grid || !window.MULTI_AGENT_PROJECTS) return;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  grid.innerHTML = window.MULTI_AGENT_PROJECTS.map(function (p) {
    var media = p.video
      ? '<figure class="agent-media' + (p.vertical ? " vertical" : "") + '"><video controls preload="none" playsinline poster="' + esc(p.poster) + '" src="' + esc(p.video) + '"></video></figure>'
      : '<figure class="agent-media"><img src="' + esc(p.poster) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async" /></figure>';
    return '<article class="proj">' + media +
      '<div class="proj-body">' +
      '<span class="live-badge"><i></i> ' + esc(p.badge) + " · " + esc(p.date) + "</span>" +
      "<h3>" + esc(p.title) + "</h3>" +
      "<p>" + esc(p.description) + "</p>" +
      '<p class="agent-roles"><strong>Agents:</strong> ' + esc(p.agents) + "</p>" +
      '<p class="agent-result"><strong>Result:</strong> ' + esc(p.result) + "</p>" +
      '<div class="metrics">' + p.metrics.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</div>" +
      '<div class="stack">' + p.stack.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" +
      "</div></article>";
  }).join("");
  var count = document.getElementById("multiAgentCount");
  if (count) count.textContent = window.MULTI_AGENT_PROJECTS.length + " multi-agent systems so far — new ones are added here as they are built, most with a demo video (poster-only ones are labelled).";
})();

/* Live search + category filter (redesigned 20 Dec 2026) */
(function () {
  var input = document.getElementById("agentSearch");
  var grid = document.getElementById("multiAgentGrid");
  var count = document.getElementById("agentSearchCount");
  var empty = document.getElementById("agentEmpty");
  if (!input || !grid) return;
  var chipQ = "";
  var chips = document.querySelectorAll(".chip[data-q]");
  function apply() {
    var q = input.value.trim().toLowerCase(), shown = 0, total = 0;
    grid.querySelectorAll("article").forEach(function (card) {
      total++;
      var text = card.textContent.toLowerCase();
      var hit = (!q || text.indexOf(q) !== -1) && (!chipQ || text.indexOf(chipQ) !== -1);
      card.style.display = hit ? "" : "none";
      if (hit) shown++;
    });
    if (count) count.textContent = (q || chipQ)
      ? "Showing " + shown + " of " + total + " projects"
      : total + " projects — search or pick a category to filter";
    if (empty) empty.classList.toggle("show", shown === 0);
  }
  input.addEventListener("input", apply);
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      chipQ = chip.getAttribute("data-q") || "";
      apply();
    });
  });
  apply();
})();
