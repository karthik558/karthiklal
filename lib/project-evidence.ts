// Project IDs follow the archive order and can change when new work is added.
export type ProjectEvidence = {
  summary: string
  challenge: string
  approach: string
  outcome: string
}

export const projectEvidence: Record<string, ProjectEvidence | undefined> = {
  Clario: {
    summary: "Ask questions about your documents and compare what changed between drafts.",
    challenge: "Imagine reviewing a contract before renewal. You need to find the notice period and check whether it changed in the latest draft. Searching for “notice” can miss a clause that calls it a “cancellation deadline.”",
    approach: "Clario combines keyword matches with passages that have a similar meaning. It ranks those results together and gives the relevant text to an AI model to answer the question. A separate comparison view shows changes between versions.",
    outcome: "A reviewer can go from a question about a deadline to the wording in each draft, then check the change before making a decision.",
  },
  Vistora: {
    summary: "A way for hotel teams to follow a guest complaint from the first report to the final response.",
    challenge: "When a guest reports a problem during a stay, the next shift needs to know who is handling it, when a response is due and what the team has already tried.",
    approach: "Guests scan a QR code to share feedback. Vistora sets response deadlines and records staff actions. Access depends on each person’s role and property, so different hotels can use the same platform.",
    outcome: "Staff can pick up an open issue with its history intact. Managers can also review guest satisfaction scores across many stays.",
  },
  RustPing: {
    summary: "A live view of network health that puts failures and recent events side by side.",
    challenge: "A status indicator can tell an operator that something is down. The next question is when it happened and what else was going on at the time.",
    approach: "Rust handles the monitoring work. A React dashboard shows the current network status alongside a live stream of log entries, so the operator can read both views together.",
    outcome: "When a service changes state, the operator can check the surrounding events while the network view stays visible.",
  },
  "Devi Project": {
    summary: "An introduction to Agnividya through a ten-day programme rooted in the Vedic tradition of Agnihotra.",
    challenge: "Someone encountering Agnividya for the first time may be unfamiliar with both the terminology and the commitment involved in learning the practice.",
    approach: "The site introduces the tradition through a ten-day journey. It connects the main elements of the programme, including fire, breath and mantra, to the practice of Agnihotra.",
    outcome: "Visitors can understand what the programme covers and how much time to set aside before deciding whether to take part.",
  },
  GreenLandKerala: {
    summary: "A booking site for airport pickups, sightseeing tours and longer journeys across Kerala.",
    challenge: "A traveller landing at the airport knows exactly where they need to go. A family planning a holiday may still be choosing destinations. The two trips call for different starting points.",
    approach: "The site separates airport transfers, sightseeing packages and outstation trips. Each option describes a type of journey in terms a traveller can recognise.",
    outcome: "Travellers can choose a ride for a specific destination or explore a tour package through the same booking site.",
  },
  AuraFemme: {
    summary: "A personal dashboard for tracking menstrual cycles and understanding estimated fertility windows.",
    challenge: "Individual dates on a calendar give little context about how one cycle compares with another. A useful overview needs to show where an estimate fits in the wider cycle.",
    approach: "AuraFemme brings cycle tracking, estimated ovulation and the fertile window into one dashboard. The focus stays on the individual’s own cycle information.",
    outcome: "People can review their cycle and see estimated dates in context. These estimates are a guide and cannot confirm ovulation.",
  },
  SAMS: {
    summary: "A QR label connects each physical asset to its location, owner and audit record.",
    challenge: "A laptop can move between departments or properties several times. During an audit, the team holding it needs to know which record belongs to that particular device.",
    approach: "Staff register an asset, assign ownership and attach a QR label. The same label identifies the record when staff track the item or check it during an audit.",
    outcome: "An auditor can match the item in front of them to its record and check which department is responsible for it.",
  },
  "namashivalaya.org": {
    summary: "The official website for Shivalaya Arunachala Hotels and Resort.",
    challenge: "Guests researching a stay may come across several third-party listings. They need a clear way to identify information published by the property itself.",
    approach: "The hotel presents its property under its own name and domain. The website gives visitors a direct route to the resort’s information on desktop and mobile.",
    outcome: "Guests have one official address they can return to or share while planning a stay.",
  },
  "Nivara dining": {
    summary: "In-room dining and service requests from a hotel guest’s own device.",
    challenge: "When guests order by phone, they need to describe their choices while a staff member takes down the details. That can be awkward when a guest is still deciding what to order.",
    approach: "Nivara gives guests a web interface for selecting meals and requesting services from their room. Vue handles the choices guests make as they put an order together.",
    outcome: "A guest can decide at their own pace and submit a dining order or service request directly from the room.",
  },
  MorphAgent: {
    summary: "A Firefox extension for checking how websites present themselves to different device profiles.",
    challenge: "A developer comparing a mobile layout with a desktop one may want to change how a single site sees the browser while keeping other sites as they are.",
    approach: "MorphAgent groups browser and touch settings into more than 70 profiles. Site-specific rules keep the choice associated with the website being reviewed.",
    outcome: "Developers can compare how a site responds to different profiles while keeping their day-to-day browsing settings separate.",
  },
  InvoicelyStudio: {
    summary: "An invoicing workspace for freelancers who prepare and manage their own client bills.",
    challenge: "A freelancer has two audiences for every invoice. The client needs a clear bill and the freelancer needs to keep track of the work they have billed for.",
    approach: "InvoicelyStudio brings invoice creation and billing management into a single web workspace. It gives the client-facing document as much attention as the process of preparing it.",
    outcome: "A freelancer can prepare a presentable invoice and return to the same workspace to manage billing across clients.",
  },
  "Github Burner": {
    summary: "A playful AI-written roast based on a developer’s public GitHub work.",
    challenge: "Most repository summaries read like a statistics report. The creative challenge was to turn a developer’s habits into a joke that feels specific to them.",
    approach: "The app looks at repositories, programming languages and coding patterns. It uses those details as material for an AI-generated roast.",
    outcome: "Developers get a humorous reading of their coding habits. The punchlines come from details they can recognise in their own work.",
  },
  "Guest-IT Portal": {
    summary: "A direct way for hotel guests to send technical support requests to the IT team.",
    challenge: "A guest who needs help with a connection may explain the same issue to the front desk and then to a technician. Details can get lost in the handoff.",
    approach: "Guests submit their request through a web portal. The request reaches hotel IT directly, with a path for escalating issues that need further attention.",
    outcome: "The support team can start from the guest’s own description of the problem and use it when escalating the request.",
  },
  "Rust-Crypt": {
    summary: "A Rust utility for protecting individual files with a password.",
    challenge: "When someone stores a private file, they need to protect its contents and know if the encrypted copy has changed before they open it again.",
    approach: "Rust-Crypt derives an encryption key from the password. It uses AES-256-GCM, which checks the integrity of the encrypted data as part of decryption.",
    outcome: "The same utility handles encryption and recovery. An incorrect password or a modified file fails the integrity check.",
  },
  "GPM-DarkMode": {
    summary: "An unofficial dark theme for GPM Software in Firefox and Chromium browsers.",
    challenge: "People who prefer dark interfaces can still encounter a bright workspace when they switch to GPM. They need a theme that works in the browser they already use.",
    approach: "The extension applies a dark colour scheme to GPM through the browser. It supports both Firefox and browsers built on Chromium.",
    outcome: "GPM users can keep their familiar workspace and view it in a darker palette.",
  },
  "Pixel-Pulse": {
    summary: "A browser extension with a compact popup for reviewing activity preferences.",
    challenge: "A browser popup offers little space for settings. People need to see which preferences they have chosen without losing sight of the page behind it.",
    approach: "Pixel Pulse puts its controls in a compact panel and adapts the colours to the current theme. The panel keeps settings close to the browsing context.",
    outcome: "People can check their choices in the popup and return to the page they were viewing.",
  },
  LogAnalyzerPro: {
    summary: "A Python tool for finding and sharing the relevant lines in a large log file.",
    challenge: "A support report might point to a single error in thousands of entries. A colleague reviewing the issue needs the surrounding evidence without having to repeat the whole search.",
    approach: "LogAnalyzerPro combines filtering, text search and export. An analyst can narrow the data, look for a specific message and save the matching entries.",
    outcome: "The analyst can pass on a focused set of records that another person can review independently.",
  },
  euclidOS: {
    summary: "A website introducing euclidOS, an open-source Android skin.",
    challenge: "People choosing an Android skin want to understand how it will change their everyday experience before they commit to customising a phone.",
    approach: "The project website introduces the visual design and personalisation options of euclidOS. React and Next.js provide the web presentation for the Android project.",
    outcome: "Visitors can explore the look of euclidOS in a browser and decide whether it fits their preferences.",
  },
  CyberKeyGen: {
    summary: "A password generator with a strength estimate that updates as the password changes.",
    challenge: "A generated password can look complicated without giving its owner much sense of its strength. A separate strength checker adds another step.",
    approach: "A React and TypeScript interface pairs password generation with immediate strength feedback. The estimate appears alongside the generated result.",
    outcome: "People can see the estimate while creating a password and decide whether to generate a different one.",
  },
  CherishOS: {
    summary: "A web showcase for the design and customisation options of CherishOS.",
    challenge: "An open-source Android project has to explain both how it looks and what a person can change. A list of features alone makes that hard to picture.",
    approach: "The site presents the Android skin through its visual style and its customisation features. The web interface uses Next.js and React with Sass for styling.",
    outcome: "Visitors can get a feel for the design and see which aspects of the phone experience they can personalise.",
  },
  "RyZeN Kernel": {
    summary: "The official website and distribution point for an Android kernel focused on performance and battery use.",
    challenge: "People looking for an Android kernel care about everyday trade-offs. They want to know how responsiveness, gaming and multitasking fit alongside battery life.",
    approach: "The website describes those priorities in terms of phone use and brings the project information together with its distribution page.",
    outcome: "Visitors can review the kernel’s design goals and find its official releases in the same place.",
  },
  "24Online-Server Portal": {
    summary: "A customisable 24Online portal for Paul John Hotels and Resorts.",
    challenge: "A hotel network portal serves guests and administrators. Each group needs to recognise where to go, even when the same property branding appears throughout.",
    approach: "The template covers both client and administrator views. Shared styles give the hotel a consistent identity while allowing each view to serve its own audience.",
    outcome: "The property has a reusable starting point for both sides of its 24Online service.",
  },
  CodeLogger: {
    summary: "An educational Python project about keyboard events and input privacy.",
    challenge: "Even ordinary keyboard input can contain sensitive information. A classroom discussion about input handling needs to account for what happens to that information.",
    approach: "The example considers keyboard events across Windows, macOS and Linux. The privacy question is the same on each platform. What information should an application retain?",
    outcome: "The project offers a starting point for discussing explicit consent, data collection and the risks of retaining sensitive input.",
  },
  "DDOS-ATTACK": {
    summary: "An educational project about service availability and the impact of traffic overload.",
    challenge: "A site that stops responding looks much the same to a visitor regardless of the cause. That makes availability a useful starting point for a discussion about resilience.",
    approach: "The project uses a simulated overload scenario to illustrate what an interruption means for people who depend on a service.",
    outcome: "The example gives students a concrete way to discuss service continuity and the importance of protecting shared resources.",
  },
  CleanWindowsPro: {
    summary: "A Windows maintenance script for cleaning unwanted files and repairing damaged system files.",
    challenge: "A cluttered drive and damaged system files are different maintenance problems. Freeing space alone leaves the second problem unresolved.",
    approach: "CleanWindowsPro groups file cleanup and system repair into a single maintenance script. Each task addresses a different source of trouble.",
    outcome: "The person maintaining the computer has one utility for routine cleanup and system file repair.",
  },
  "Ace Redirect": {
    summary: "A single starting point for the services offered by Ace Financials Software.",
    challenge: "When each service has its own address, customers have to remember which link goes where. An old bookmark can easily take them to the wrong place.",
    approach: "The React and Next.js site groups the available services on one page. A customer chooses the service they need and follows its link to the destination.",
    outcome: "Customers can bookmark one address and use it to reach the different Ace Financials services.",
  },
}
