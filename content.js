/* =====================================================================
   iNet Lab website: ALL TEXT LIVES IN THIS FILE.
   To update the site, edit the values below and save. You never need to
   touch index.html. Keep the quotes and commas as they are.
   - Add a news item: copy one { date, title, text } line in `news`.
   - Papers live in publications.js (one line per paper).
   - Add a person: copy one entry in `people.members` or `people.researchers`.
   - Testbeds: edit the `testbeds` list; pictures live in /assets/testbeds.
   - Photos: put the file in /assets and set photo: "assets/name.jpg".
     Leave photo: "" to show initials instead.
   ===================================================================== */

window.SITE = {
  lab: {
    short: "iNet",
    name: "Intelligent Networks Lab",
    host: "Department of Computer Science · Faculty of Science and Informatics · Munster Technological University, Cork",
    tagline: "Intelligent, secure and sustainable networks for 6G and beyond.",
    intro: "iNet studies the network fabric itself: how 6G networks can control themselves with AI, keep data private under zero-trust rules, connect the ground with satellites and drones, cut their energy use, and carry quantum-secure links.",
    email: "kapal.dev@mtu.ie",
    phone: "", // optional, e.g. "+353 ..."
    address: "Department of Computer Science, MTU Bishopstown Campus, Cork, Ireland",
    scholar: "https://scholar.google.com/citations?hl=en&user=KQ-c2q8AAAAJ&view_op=list_works&sortby=pubdate",
    linkedin: "https://www.linkedin.com/in/kapal-dev-phd-41451630/"
  },

  // Big numbers in the top band. Update whenever you like.
  stats: [
    { value: "260+", label: "Publications listed on this site" },
    { value: "€590k", label: "Research income to MTU, 2024–2026" },
    { value: "43", label: "International collaborations, 2024–2026" },
    { value: "8", label: "Academic members" }
  ],

  about: {
    heading: "Advancing the networks themselves",
    paragraphs: [
      "Most applied work builds on top of networks: smart devices, apps and prototypes. iNet works one layer down, on the architectures, protocols and control intelligence of next-generation networks. Our questions come from the open challenges set out by the European Smart Networks and Services Joint Undertaking (SNS JU) and the IEEE Future Networks Initiative, including semantic communications, integrated sensing and communications, and network-native AI.",
      "In 2026 we extended this agenda to Physical AI for 6G, where networks sense, understand and act on their physical surroundings: joint path and beam planning for connected robots, and radio-based sensing for crowd safety. We also work on sovereign, trustworthy AI for network infrastructure.",
      "The lab is hosted in the Department of Computer Science at MTU and works alongside the Research Ireland CONNECT and ADAPT centres, as well as MTU groups including Nimbus, Cyber Explore and Human-Centered AI."
    ]
  },

  // Research themes. `lead` is shown on each card.
  research: [
    { title: "Distributed, agentic and Physical AI for networks", lead: "Dr Kapal Dev",
      text: "AI, agentic-AI and Physical-AI driven control and orchestration across large distributed infrastructures, from beam planning for connected robots to self-organising network management." },
    { title: "Privacy-preserving and zero-trust communication", lead: "Dr Saqib Chaudhry",
      text: "Zero-trust architectures and privacy-preserving protocols for terrestrial and non-terrestrial (satellite and UAV) networks, including cooperative vehicular networks." },
    { title: "Secure next-generation network infrastructure", lead: "Dr Nauman Qureshi",
      text: "Trustworthy machine learning and federated learning for mission-critical services, and defences such as zero-trust protection against model inversion attacks in 5G/6G." },
    { title: "Sustainable and carbon-neutral networks", lead: "Dr Kashif Ahmad",
      text: "Resilient, energy-efficient architectures and operations that reduce the environmental footprint of digital infrastructure and support carbon-neutral connectivity." },
    { title: "Quantum communication networks", lead: "Dr Kapal Dev",
      text: "Quantum key distribution, quantum-secure networking and quantum error correction for sustainable quantum networks, in line with the European EuroQCI initiative." }
  ],

  // Testbeds: shown as cards on the home page and in full on testbeds.html.
  // To edit a testbed, change its text here. `id` is the link target (testbeds.html#isense);
  // `card` picks which of its three results is shown on the home-page card (0, 1 or 2).
  testbedsIntro: "Eight testbeds where we build and measure AI-native 6G networks end to end. They are built on 3GPP models, and calibrated against 3GPP reference results where those exist. Every number comes from code with a fixed seed. The code is Apache-2.0 licensed and shared with partners. All eight share one software stack, so a result in one testbed can be reused by the next.",
  testbedsStatus: "All eight run today as calibrated simulations with automated tests (97 in all). Next come GPU acceleration with NVIDIA's AI Aerial tools, a lab bench with software-defined radios and timing equipment, and over-the-air trials with partners.",
  testbeds: [
    { id: "isense", card: 1, name: "iSENSE", title: "Integrated sensing and communication",
      icon: "assets/testbeds/isense-icon.svg",
      summary: "iSENSE turns a 5G/6G base station into a radar. The base station sends its normal reference signals, listens to the echoes, and detects people, vehicles and drones, measuring their range and speed, while it keeps serving users.",
      does: [
        "Models the 3GPP Release 19 sensing channel (TR 38.901, clause 7.9) for cars, drones and people",
        "Builds range-Doppler maps and detects targets with a standard CFAR detector",
        "Removes static clutter with the suppressors of the NVIDIA Aerial ISAC SDK",
        "Ray-traces a moving car in a street canyon with NVIDIA Sionna RT"
      ],
      results: [
        { value: "0.27 dB", label: "Calibration", text: "average gap to the official 3GPP Release 19 sensing calibration results" },
        { value: "98%", label: "Detection", text: "of moving cars detected in a city street at 20 dBm transmit power" },
        { value: "58%", label: "Fewer ghost targets", text: "false detections per interval fall from 0.74 to 0.31 once clutter is removed" }
      ],
      figure: "assets/testbeds/isense-result.png",
      caption: "A car in a street-canyon digital twin (a), and the base station's range-velocity map before (b) and after (c) static clutter is removed: once the clutter is gone, the car stands out.",
      uses: ["Smart roads", "Public safety", "Drone detection", "Crowd monitoring"],
      tools: ["NVIDIA Sionna RT", "NVIDIA Aerial ISAC SDK", "3GPP TR 38.901 Rel-19", "Python"],
      standards: "3GPP Release 20 study on ISAC for NR (RP-251861)"
    },
    { id: "imove", card: 1, name: "iMOVE", title: "AI mobility and beams on a city digital twin",
      icon: "assets/testbeds/imove-icon.svg",
      summary: "iMOVE builds a ray-traced digital twin of a small city network, moves pedestrians, robots and vehicles through it, and tests the AI that is meant to keep them connected: predictive handover, beam prediction and radio-aware route planning for robots.",
      does: [
        "Builds a site-specific digital twin of a 5G/6G network with NVIDIA Sionna RT",
        "Compares a learned, predictive handover policy with standard 3GPP A3 handover",
        "Predicts the best beam 0.2, 0.5 and 1 second ahead",
        "Plans robot routes that trade a little distance for much better radio coverage"
      ],
      results: [
        { value: "4.33 → 2.24 dB", label: "Beam prediction", text: "beam gain lost one second ahead: reusing the last beam, then AI prediction" },
        { value: "8.5% → 2.8%", label: "Robot connectivity", text: "of time a robot is out of coverage: shortest route, then radio-aware route" },
        { value: "+1.5%", label: "Cost of safer routes", text: "extra path length that the radio-aware routes need" }
      ],
      figure: "assets/testbeds/imove-result.png",
      caption: "Handover cost for each kind of user, the trade-off between handovers and outage, beam prediction against reusing the last beam, and robot routes that trade a little distance for coverage.",
      uses: ["Connected robots", "Smart cities", "Connected vehicles", "Network planning"],
      tools: ["NVIDIA Sionna RT", "PyTorch", "scikit-learn", "3GPP A3 handover"],
      standards: "3GPP Release 20 work item on AI/ML for mobility in NR (RP-251864)"
    },
    { id: "itrust", card: 0, name: "iTRUST", title: "Trustworthy AI in the radio network",
      icon: "assets/testbeds/itrust-icon.svg",
      summary: "iTRUST asks what happens when an AI component in the radio network is attacked, poisoned or simply wrong, and whether the network can notice and fall back safely. It red-teams a neural receiver and checks an AI agent's decisions in a digital twin before they go live.",
      does: [
        "Attacks a neural receiver with jamming, pilot spoofing, adversarial noise and poisoned training data",
        "Runs a trust gate that hands control back to the classical receiver when the AI looks wrong",
        "Tests an AI model on radio hardware it was not trained on, with a drift alarm",
        "Checks an agent's network settings in the iMOVE twin before they are applied"
      ],
      results: [
        { value: "84 → 0", label: "Safe AI decisions", text: "unsafe AI settings reaching the network, out of 120: without, then with the twin check" },
        { value: "0.25 → 0.08", label: "AI receiver quality", text: "block error rate at 14 dB: classical receiver, then neural receiver" },
        { value: "98%", label: "Attack detection", text: "of jammed signals flagged by the trust gate before the AI acts on them" }
      ],
      figure: "assets/testbeds/itrust-result.png",
      caption: "The neural receiver with no attack, under jamming, spoofing, adversarial noise and poisoned training; what the trust gate catches; and agent settings checked in the twin before they go live.",
      uses: ["AI-RAN assurance", "Anti-jamming", "Safe automation", "AI certification"],
      tools: ["NVIDIA Sionna", "PyTorch", "5G NR LDPC link", "iMOVE digital twin"],
      standards: "3GPP Release 20 work item on AI/ML for the NR air interface (RP-251870), lifecycle management"
    },
    { id: "ipnt", card: 0, name: "iPNT", title: "Resilient positioning and timing under GNSS attack",
      icon: "assets/testbeds/ipnt-icon.svg",
      summary: "Mobile networks depend on GNSS for their timing and for locating users, and a cheap jammer can remove both. iPNT follows the threat from the GPS signal up to a city block of 23 base stations: it measures the damage, finds the jammer, catches spoofing and keeps positioning and timing running without GNSS.",
      does: [
        "Models jamming and spoofing of the GPS signal and what a receiver can remove",
        "Locates a jammer from reports the network already collects",
        "Cross-checks GNSS positions against 5G positioning to catch spoofing",
        "Keeps base-station timing in holdover and positions users with 5G multi-RTT"
      ],
      results: [
        { value: "109 → 27 m", label: "Jammer localisation", text: "median error locating a 10 mW jammer in a car: signal-drop method, then iPNT" },
        { value: "93–100%", label: "Spoofing detection", text: "of power-matched spoofing attacks caught by the 5G cross-check" },
        { value: "5.4–5.8 m", label: "A day without GNSS", text: "median 5G multi-RTT positioning error after 24 hours with no GNSS at all" }
      ],
      figure: "assets/testbeds/ipnt-result.png",
      caption: "A jammer driving through a block of 23 base stations (a), and how accurately the network locates it from different reports (b).",
      uses: ["Critical timing", "Transport", "Security and defence", "Energy grids"],
      tools: ["GPS L1 C/A signal model", "5G DL-TDOA and multi-RTT", "PTP timing models", "Python"],
      standards: "GNSS-resilient operation, 3GPP Release 20 (RP-251863)"
    },
    { id: "iqsafe", card: 0, name: "iQSAFE", title: "Post-quantum security for 5G and 6G",
      icon: "assets/testbeds/iqsafe-icon.svg",
      summary: "iQSAFE measures what it costs to move a mobile network to post-quantum cryptography, and where to start. It runs NIST post-quantum algorithms inside real TLS 1.3 handshakes, protects 5G subscriber identities with ML-KEM, and scans a network estate for quantum risk.",
      does: [
        "Measures hybrid and pure post-quantum TLS 1.3 on real OpenSSL 3.5",
        "Conceals 5G subscriber identities (SUCI) with ML-KEM",
        "Scans a lab estate into a cryptographic bill of materials ranked by quantum risk",
        "Benchmarks 256-bit protection of the air interface, and models QKD and crypto-agility"
      ],
      results: [
        { value: "+0.1 ms", label: "Processing cost", text: "extra CPU per secure connection with hybrid post-quantum keys (X25519 + ML-KEM-768)" },
        { value: "1.6 → 17.3 kB", label: "Handshake size", text: "data per connection once certificates move to post-quantum ML-DSA-65" },
        { value: "3.8×", label: "256-bit speed", text: "AES-256-GCM against today's 128-bit protection at 1,500-byte packets" }
      ],
      figure: "assets/testbeds/iqsafe-result.png",
      caption: "Bytes on the wire and CPU time per TLS 1.3 handshake, from classical to pure post-quantum, measured on OpenSSL 3.5.",
      uses: ["PQC migration", "Mobile operators", "Government networks", "Finance"],
      tools: ["OpenSSL 3.5", "ML-KEM and ML-DSA", "TLS 1.3", "5G SUCI"],
      standards: "3GPP SA3 post-quantum study (TR 33.703) and 256-bit algorithms (TS 35.240 to 35.248)"
    },
    { id: "iedge", card: 2, name: "iEDGE", title: "AI across device, edge and cloud",
      icon: "assets/testbeds/iedge-icon.svg",
      summary: "iEDGE asks what it takes to run AI inside the radio network and next to it: which models are worth running, how portable and cheap they can be, where each inference should run, and how a time-critical radio function stays safe when AI shares its server.",
      does: [
        "Predicts radio channels with compact AI models and a guard for unseen conditions",
        "Places each inference on the device, the edge or the cloud to save energy",
        "Isolates time-critical radio work from AI tenants on a shared server",
        "Lets sites learn together without sharing data, and maps multi-vendor telemetry"
      ],
      results: [
        { value: "14.2% → 0.08%", label: "Radio deadlines", text: "uplink slots missed when AI shares the edge server: no isolation, then isolation" },
        { value: "0.18 → 0.99", label: "Cross-vendor AI", text: "anomaly-detection F1 score on another vendor's data: raw, then mediated" },
        { value: "51% less", label: "Device energy", text: "per AI decision with adaptive placement: 193 mJ down to 95 mJ" }
      ],
      figure: "assets/testbeds/iedge-result.png",
      caption: "Share of AI decisions that meet their deadline, and device energy per decision, for each place an inference can run: a light sensing model (a) and a heavy vision model (b).",
      uses: ["AI-RAN", "Video analytics", "Robotics", "Multi-vendor operations"],
      tools: ["PyTorch", "ONNX Runtime", "scikit-learn", "O-RAN E2 telemetry"],
      standards: "3GPP Release 20 work item on AI/ML for the NR air interface (RP-251870)"
    },
    { id: "ifactory", card: 1, name: "iFACTORY", title: "6G for smart industry",
      icon: "assets/testbeds/ifactory-icon.svg",
      summary: "iFACTORY asks what a 5G/6G network must do before it can carry a factory's control loops, keep its clocks in step, protect the people on its floor and run a fleet of AGVs with AI that can be audited.",
      does: [
        "Maps ultra-reliable coverage in a factory hall with multi-point transmission",
        "Carries time sync from grandmaster to device through a 5G-TSN bridge",
        "Senses workers near a robot cell and stops it only when needed",
        "Coordinates an AGV fleet and logs every AI decision for audit"
      ],
      results: [
        { value: "56–79%", label: "Six-nines coverage", text: "of the hall reaches 99.9999% reliability with three transmission points, against 0–14% with one" },
        { value: "256–557 ns", label: "Time synchronisation", text: "time error from grandmaster to device, inside the 900 ns budget" },
        { value: "100% → 2.6%", label: "Worker safety", text: "of time the robot stands stopped with nobody in the zone, while every worker entry is caught" }
      ],
      figure: "assets/testbeds/ifactory-result.png",
      caption: "Time error from grandmaster to device against the 900 ns budget (a), and how long a base station keeps time once GNSS is lost, by oscillator (b).",
      uses: ["Industry 5.0", "AGV fleets", "Worker safety", "Motion control"],
      tools: ["3GPP TR 38.901 indoor factory", "IEEE 802.1AS gPTP", "5G URLLC models", "Python"],
      standards: "3GPP 6G scenarios and requirements (TR 38.914), industrial deployment"
    },
    { id: "intn", card: 1, name: "iNTN", title: "LEO satellites in 6G",
      icon: "assets/testbeds/intn-icon.svg",
      summary: "iNTN studies what an integrated ground and satellite 6G system needs before it can serve handheld phones and terminals directly from low-Earth orbit: link budgets, pass geometry, dependence on GNSS, handover between beams, and priority service for first responders.",
      does: [
        "Models a LEO-600 link calibrated against 3GPP reference results",
        "Simulates satellite passes over Cork, the Atlantic and Seoul",
        "Gives phones access with no GNSS at all, from satellite Doppler",
        "Compares handover triggers and serves first responders first when ground sites fail"
      ],
      results: [
        { value: "0.21 dB", label: "Calibration", text: "average gap to the official 3GPP TR 38.821 satellite calibration" },
        { value: "5 s", label: "Access without GNSS", text: "for 96% of handhelds to locate themselves from three satellites" },
        { value: "4% → 100%", label: "Public safety first", text: "of first-responder voice calls served: first come first served, then priority" }
      ],
      figure: "assets/testbeds/intn-result.png",
      caption: "With no GNSS, a phone locates itself from the Doppler of the satellites it hears: position error against listening time, for a handheld (a) and a car (b).",
      uses: ["Disaster response", "Rural coverage", "Maritime", "Public safety"],
      tools: ["3GPP TR 38.821", "Walker LEO constellation", "ITU-R P.618 rain fade", "Python"],
      standards: "3GPP Release 20 study on GNSS-resilient NR-NTN operation (RP-251863)"
    }
  ],

  // status: "Active", "Starting", "Completed" (shown as a badge)
  projects: [
    { name: "TALENTS", status: "Active", years: "2026–2030",
      title: "Towards Artificial Intelligence Empowered Green Internet of Things",
      funder: "Horizon Europe · MSCA Staff Exchanges",
      budget: "€756,000 (MTU €77,760)",
      text: "A 48-month exchange programme with partners in six countries on AI-empowered, energy-efficient IoT. Dr Kapal Dev is MTU Principal Investigator; secondments include Stockholm University." },
    { name: "AI4Mobility in 6G", status: "Starting", years: "From January 2027",
      title: "Intelligent Mobility for Future Networks",
      funder: "Horizon Europe · MSCA Postdoctoral Fellowship",
      budget: "€264,000",
      text: "AI-driven mobility management for 6G, supervised by Dr Kapal Dev. Funded after an evaluation score of 97.6/100." },
    { name: "Carbon-Neutralised 6G", status: "Active", years: "2024",
      title: "Carbon-Neutralised 6G Networks",
      funder: "Erasmus+ International Credit Mobility",
      budget: "€127,032",
      text: "Architectural and operational approaches to carbon-neutral 6G networks." },
    { name: "ACTIVE", status: "Completed", years: "2022–2026",
      title: "ICT Applications for Sustainable Environmental Protection",
      funder: "Erasmus+ Capacity Building in Higher Education",
      budget: "€103,746 (MTU portion)",
      text: "Capacity building in ICT applications for sustainable environmental protection." },
    { name: "VILLAGE", status: "Active", years: "2023–",
      title: "Virtual Innovative Learning Laboratories for Global Engineering Education",
      funder: "Horizon Europe · MSCA Staff Exchanges",
      budget: "€82,000 (MTU portion of €837,000)",
      text: "Virtual learning laboratories for engineering education across partner institutions." }
  ],

  people: {
    head: {
      name: "Dr Kapal Dev",
      role: "Head of Lab · Assistant Professor, Department of Computer Science",
      photo: "assets/kapal-dev.jpg",
      bio: [
        "Kapal Dev leads iNet at Munster Technological University, where his research covers 6G, wireless AI, agentic and Physical AI for networks, security and privacy, and Industry 5.0. He is a Funded Investigator at the Research Ireland CONNECT Centre and an Academic Collaborator at the ADAPT Centre.",
        "Before MTU he was a Postdoctoral Research Fellow with CONNECT at Trinity College Dublin, a 5G consultant and engineer at Altran Italia in Milan, and Head of Projects for the EU-funded OCEANS Network. He received his PhD from Politecnico di Milano in 2019 as an Erasmus Mundus fellow."
      ],
      honours: [
        "Stanford/Elsevier World's Top 2% Scientists (including 2026)",
        "Scilit Top Cited Young Scholar 2026",
        "Member, Global Young Academy (2024)",
        "Irish Research Council Research Ally Prize (2024)",
        "Tom Brazil Excellence in Research Award, CONNECT (2023)",
        "IEEE ComSoc EMEA Outstanding Young Researcher (2022)"
      ],
      service: [
        "Symposium Co-Chair, IoT and Sensor Networks, IEEE ICC 2027",
        "Chair, IEEE ComSoc Technical Working Group on Industrial Communication Networks",
        "Chair, IEEE CTSoc UK and Ireland Chapter",
        "Chair, IEEE CCN Technical Committee; Standards Lead, IEEE ComSoc GCCTC",
        "Member, IEEE European Public Policy Committee Working Group on ICT (2026)",
        "Member, MTU Academic Council"
      ]
    },
    members: [
      { name: "Dr Kashif Ahmad", role: "Lecturer", theme: "Lead, sustainable networks", photo: "" },
      { name: "Dr Saqib Chaudhry", role: "Lecturer", theme: "Lead, zero-trust communication", photo: "" },
      { name: "Dr Nauman Qureshi", role: "Lecturer", theme: "Lead, secure infrastructure", photo: "" },
      { name: "Farshad Ghassemi Toosi", role: "Lecturer", theme: "", photo: "" },
      { name: "Hamdan Awan", role: "Lecturer", theme: "", photo: "" },
      { name: "Yasantha Samarawickrama", role: "Assistant Lecturer", theme: "", photo: "" },
      { name: "Nasir Ahmad", role: "Assistant Lecturer", theme: "", photo: "" }
    ],
    // Postdocs, research assistants and students. Add names when ready.
    researchers: [
      { name: "MSCA Postdoctoral Fellow", role: "AI4Mobility in 6G · joining January 2027", theme: "", photo: "" },
      { name: "Research Assistant", role: "iNet Lab", theme: "", photo: "" }
    ]
  },

  // Publications are in publications.js

  // Newest first. date is free text.
  news: [
    { date: "Nov 2026", title: "Dell Technologies in the classroom", text: "Speakers from Dell Technologies' Office of the CTO joined the redesigned Distributed Systems Programming module." },
    { date: "2026", title: "Paper on Physical AI for 6G", text: "New preprint on moving 6G networks from channel awareness to environmental intelligence." },
    { date: "Jun 2026", title: "TALENTS project starts", text: "Our €756,000 Horizon Europe MSCA Staff Exchanges project on AI-empowered green IoT is under way, with partners in six countries." },
    { date: "2026", title: "MSCA Postdoctoral Fellowship funded", text: "AI4Mobility in 6G scored 97.6/100; the fellow joins iNet in January 2027." },
    { date: "2026", title: "Panel at IEEE ICC 2026", text: "Kapal Dev moderated the panel “Trustable Physical AI for Future Wireless Systems”." },
    { date: "2026", title: "Bid to host IEEE ICCT 2027 in Cork", text: "iNet is leading a bid to host the IEEE International Conference on Consumer Technology at MTU on 10–11 June 2027, subject to IEEE approval." }
  ],

  teaching: [
    "Distributed Systems Programming (SOFT8023), redesigned for the AI era with weekly Python labs on sockets, messaging, RPC (RabbitMQ, gRPC) and containers.",
    "MSc in AI thesis projects in Physical AI, each built around a working simulated prototype.",
    "Research-led final-year projects and new elective content on 6G architectures, network AI, zero-trust security and quantum networks."
  ],

  collaborators: {
    national: [
      "Dublin City University", "Trinity College Dublin", "University College Dublin",
      "Atlantic Technological University", "Research Ireland CONNECT Centre", "Research Ireland ADAPT Centre"
    ],
    international: [
      "University of Bologna, Italy", "University of Calabria, Italy", "National Sun Yat-sen University, Taiwan",
      "Khalifa University, UAE", "FORTH, Greece", "National and Kapodistrian University of Athens, Greece",
      "DFKI, Germany", "Democritus University of Thrace, Greece", "Stockholm University, Sweden",
      "Samsung R&D Institute Bengaluru, India", "Korea University, South Korea"
    ]
  },

  join: {
    text: "We welcome motivated PhD, MSc and postdoctoral researchers in 6G, network AI, security and privacy, and quantum networks. We also support applications for MSCA Postdoctoral Fellowships, Research Ireland and Horizon Europe programmes.",
    roles: [
      { title: "PhD and research MSc", text: "Funded positions are posted here as projects start. Send a CV and a one-page research idea." },
      { title: "Postdoctoral fellows", text: "We host MSCA and Research Ireland fellowship applications in our research themes." },
      { title: "Industry partners", text: "Joint PhDs, collaborative projects and testbed studies on secure, AI-driven networks." }
    ]
  }
};
