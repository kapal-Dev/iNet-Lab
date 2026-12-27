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
    tagline: "Intelligent, secure and sustainable networks for 6G and beyond.",
    intro: "iNet studies the network fabric itself: how 6G networks can control themselves with AI, keep data private under zero-trust rules, connect the ground with satellites and drones, cut their energy use, and carry quantum-secure links.",
    email: "kapal.dev@mtu.ie",
    email2: "kapal.dev@ieee.org", // second email shown on the site
    phone: "", // optional, e.g. "+353 ..."
    address: "Department of Computer Science, MTU Bishopstown Campus, Cork, Ireland",
    scholar: "https://scholar.google.com/citations?hl=en&user=KQ-c2q8AAAAJ&view_op=list_works&sortby=pubdate",
    linkedin: "https://www.linkedin.com/in/kapal-dev-phd-41451630/"
  },

  // Big numbers in the top band. Update whenever you like.
  stats: [
    { value: "260+", label: "Publications listed on this site" },
    { value: "€590k", label: "Research funding" },
    { value: "43", label: "International collaborations, 2024–2026" },
    { value: "8", label: "Academic members" }
  ],


  // Research themes.
  research: [
    { title: "Distributed, agentic and Physical AI for networks",
      text: "AI, agentic-AI and Physical-AI driven control and orchestration across large distributed infrastructures, from beam planning for connected robots to self-organising network management." },
    { title: "Privacy-preserving and zero-trust communication",
      text: "Zero-trust architectures and privacy-preserving protocols for terrestrial and non-terrestrial (satellite and UAV) networks, including cooperative vehicular networks." },
    { title: "Secure next-generation network infrastructure",
      text: "Trustworthy machine learning and federated learning for mission-critical services, and defences such as zero-trust protection against model inversion attacks in 5G/6G." },
    { title: "Sustainable and carbon-neutral networks",
      text: "Resilient, energy-efficient architectures and operations that reduce the environmental footprint of digital infrastructure and support carbon-neutral connectivity." },
    { title: "Quantum communication networks",
      text: "Quantum key distribution, quantum-secure networking and quantum error correction for sustainable quantum networks, in line with the European EuroQCI initiative." }
  ],

  // Testbeds: shown as cards on the home page and in full on testbeds.html.
  // To edit a testbed, change its text here. `id` is the link target (testbeds.html#isense);
  // `card` picks which result is shown on the home-page card (0 = first).
  // `sns` lists the SNS JU Call 2027 topics a testbed fits; `howto` lists how partners can use it.
  testbedsIntro: "Eight testbeds where we build, test and demonstrate AI-native 6G network functions end to end: sensing, mobility, trustworthy AI, positioning, post-quantum security, edge AI, smart factories and satellites. All eight run on one shared platform, so a result in one testbed carries straight into the next. Partners can use them for joint experiments, proposals and student projects.",
  testbedsStatus: "Ready for the SNS JU Call 2027 (opens 14 January 2027, closes 15 April 2027). Each testbed lists the call topics it fits, and we welcome consortium partners. Detailed results, figures and demonstrations are available on request.",
  testbeds: [
    { id: "isense", card: 0, name: "iSENSE", title: "Integrated sensing and communication",
      icon: "assets/testbeds/isense-icon.svg",
      summary: "iSENSE turns a 5G/6G base station into a radar. It uses the network's own signals to detect people, vehicles and drones and to measure their range and speed, while the base station keeps serving its users.",
      does: [
        "Detects cars, drones and people from the echoes of normal network signals",
        "Builds range and speed maps and picks out moving targets automatically",
        "Removes echoes from buildings and other static objects, so only real targets remain",
        "Tests sensing in a digital twin of a city street before any field trial"
      ],
      results: [
        { value: "98%", label: "Detection", text: "of moving cars detected in a city street at 20 dBm transmit power" },
        { value: "58%", label: "Fewer ghost targets", text: "false detections per interval fall from 0.74 to 0.31 once static clutter is removed" }
      ],
      uses: ["Smart roads", "Public safety", "Drone detection", "Crowd monitoring"],
      sns: [
        { code: "STREAM-D-05", title: "ISAC for public policies", fit: "Sensing for public safety, crowd monitoring and smart roads, ready to trial with city and public-authority partners." },
        { code: "EU–Korea", title: "ISAC for public safety and healthcare", fit: "Contactless sensing of people and vehicles with the same signals that carry data." }
      ],
      howto: [
        "Test your sensing or detection algorithm on realistic street scenes",
        "Use iSENSE as the ISAC evaluation platform in a joint proposal",
        "Plan where sensing base stations should go before a pilot"
      ],
      standards: "3GPP Release 20 study on ISAC for NR (RP-251861)"
    },
    { id: "imove", card: 1, name: "iMOVE", title: "AI mobility and beams on a city digital twin",
      icon: "assets/testbeds/imove-icon.svg",
      summary: "iMOVE is a digital twin of a small city network. Pedestrians, robots and vehicles move through it, and iMOVE tests the AI that keeps them connected: predicting handovers, predicting beams and planning routes that keep robots in coverage.",
      does: [
        "Recreates a real network area in 3D, with buildings, base stations and radio coverage",
        "Predicts handovers before the signal drops, and compares them with standard 3GPP handover",
        "Predicts the best beam up to one second ahead",
        "Plans robot routes that trade a little distance for much better coverage"
      ],
      results: [
        { value: "4.33 → 2.24 dB", label: "Beam prediction", text: "beam gain lost one second ahead: reusing the last beam, then AI prediction" },
        { value: "8.5% → 2.8%", label: "Robot connectivity", text: "of time a robot is out of coverage: shortest route, then radio-aware route" },
        { value: "+1.5%", label: "Cost of safer routes", text: "extra path length that the radio-aware routes need" }
      ],
      uses: ["Connected robots", "Smart cities", "Connected vehicles", "Network planning"],
      sns: [
        { code: "EU–Japan", title: "Physical AI: autonomous robots, drones and vehicles", fit: "Robots and vehicles that plan their movement around radio coverage." },
        { code: "STREAM-B-09", title: "EU–Taiwan cooperation on AI-enhanced RAN", fit: "AI-driven mobility and beam management inside the radio network." }
      ],
      howto: [
        "Test mobility or beam-management AI on your own map or traffic",
        "Plan robot and vehicle routes with coverage in mind",
        "Train and compare AI models for handover"
      ],
      standards: "3GPP Release 20 work item on AI/ML for mobility in NR (RP-251864)"
    },
    { id: "itrust", card: 0, name: "iTRUST", title: "Trustworthy AI in the radio network",
      icon: "assets/testbeds/itrust-icon.svg",
      summary: "iTRUST checks whether AI in the radio network can be trusted. It attacks AI components with jamming, spoofing and poisoned data, catches the failures and falls back safely, and checks an AI agent's decisions in a digital twin before they reach the live network.",
      does: [
        "Attacks an AI receiver with jamming, pilot spoofing, adversarial noise and poisoned training data",
        "Runs a trust gate that hands control back to the standard receiver when the AI looks wrong",
        "Raises an alarm when an AI model drifts on radio hardware it was not trained on",
        "Checks an AI agent's network settings in a digital twin before they go live"
      ],
      results: [
        { value: "84 → 0", label: "Safe AI decisions", text: "unsafe AI settings reaching the network, out of 120: without, then with the twin check" },
        { value: "0.25 → 0.08", label: "AI receiver quality", text: "block error rate at 14 dB: standard receiver, then AI receiver" },
        { value: "98%", label: "Attack detection", text: "of jammed signals flagged by the trust gate before the AI acts on them" }
      ],
      uses: ["AI-RAN assurance", "Anti-jamming", "Safe automation", "AI certification"],
      sns: [
        { code: "STREAM-B-07", title: "Security and resilience by design for sovereign connected digital fabrics", fit: "Red-teaming and safe fallback for AI in the network, built in from the start." },
        { code: "STREAM-D-04", title: "Telco AI Platform: a sovereign, vendor-agnostic European telco edge platform", fit: "Assurance of AI functions before they run on a shared telco platform." }
      ],
      howto: [
        "Red-team your AI model before it is deployed",
        "Gather evidence for AI assurance and EU AI Act readiness",
        "Test agentic AI that changes network settings, safely"
      ],
      standards: "3GPP Release 20 work item on AI/ML for the NR air interface (RP-251870), lifecycle management"
    },
    { id: "ipnt", card: 0, name: "iPNT", title: "Resilient positioning and timing under GNSS attack",
      icon: "assets/testbeds/ipnt-icon.svg",
      summary: "Mobile networks depend on GNSS for their timing and for locating users, and a cheap jammer can remove both. iPNT follows the threat from the GPS signal up to a city block of 23 base stations: it measures the damage, finds the jammer, catches spoofing and keeps positioning and timing running without GNSS.",
      does: [
        "Shows how jamming and spoofing of the GPS signal affect a network area",
        "Locates a jammer from reports the network already collects",
        "Cross-checks GNSS positions against 5G positioning to catch spoofing",
        "Keeps base-station timing in holdover and positions users with 5G alone"
      ],
      results: [
        { value: "109 → 27 m", label: "Jammer localisation", text: "median error locating a 10 mW jammer in a car: signal-drop method, then iPNT" },
        { value: "93–100%", label: "Spoofing detection", text: "of power-matched spoofing attacks caught by the 5G cross-check" },
        { value: "5.4–5.8 m", label: "A day without GNSS", text: "median 5G positioning error after 24 hours with no GNSS at all" }
      ],
      uses: ["Critical timing", "Transport", "Security and defence", "Energy grids"],
      sns: [
        { code: "STREAM-B-07", title: "Security and resilience by design for sovereign connected digital fabrics", fit: "Networks that keep positioning and timing when GNSS is jammed or spoofed." },
        { code: "Large-scale pilots", title: "Resilient infrastructures and security", fit: "A ready scenario for pilots on critical timing for transport, energy and defence." }
      ],
      howto: [
        "Assess how a network area copes with a GPS jammer",
        "Test jammer-finding and spoofing-detection methods",
        "Plan timing holdover for critical sites"
      ],
      standards: "GNSS-resilient operation, 3GPP Release 20 (RP-251863)"
    },
    { id: "iqsafe", card: 0, name: "iQSAFE", title: "Post-quantum security for 5G and 6G",
      icon: "assets/testbeds/iqsafe-icon.svg",
      summary: "iQSAFE measures what it costs to move a mobile network to post-quantum security, and where to start. It runs the new NIST post-quantum algorithms in real secure connections, protects 5G subscriber identities with them, and scans a network for quantum risk.",
      does: [
        "Measures post-quantum secure connections (TLS 1.3) on real software",
        "Protects 5G subscriber identities with post-quantum keys (ML-KEM)",
        "Scans a network into a list of its cryptography, ranked by quantum risk",
        "Compares 256-bit protection of the air interface and models quantum key distribution"
      ],
      results: [
        { value: "+0.1 ms", label: "Processing cost", text: "extra CPU per secure connection with hybrid post-quantum keys (X25519 + ML-KEM-768)" },
        { value: "1.6 → 17.3 kB", label: "Handshake size", text: "data per connection once certificates move to post-quantum ML-DSA-65" },
        { value: "3.8×", label: "256-bit speed", text: "AES-256-GCM against today's 128-bit protection at 1,500-byte packets" }
      ],
      uses: ["PQC migration", "Mobile operators", "Government networks", "Finance"],
      sns: [
        { code: "STREAM-D-06", title: "Quantum Safe Security Project", fit: "A ready platform to measure and plan the post-quantum migration of a 6G network." },
        { code: "STREAM-C-02", title: "Quantum Enhanced Connectivity", fit: "Quantum key distribution modelled alongside post-quantum cryptography." }
      ],
      howto: [
        "Measure the cost of post-quantum security on your own traffic",
        "Build a quantum-risk inventory for an operator or public network",
        "Plan a step-by-step migration to post-quantum security"
      ],
      standards: "3GPP SA3 post-quantum study (TR 33.703) and 256-bit algorithms (TS 35.240 to 35.248)"
    },
    { id: "iedge", card: 2, name: "iEDGE", title: "AI across device, edge and cloud",
      icon: "assets/testbeds/iedge-icon.svg",
      summary: "iEDGE shows how to run AI inside the radio network and next to it: which models are worth running, how portable and cheap they can be, where each inference should run, and how a time-critical radio function stays safe when AI shares its server.",
      does: [
        "Predicts radio channels with compact AI models, with a guard for unseen conditions",
        "Places each AI decision on the device, the edge or the cloud to save energy",
        "Isolates time-critical radio work from AI workloads on a shared server",
        "Lets sites learn together without sharing data, and maps telemetry across vendors"
      ],
      results: [
        { value: "14.2% → 0.08%", label: "Radio deadlines", text: "uplink slots missed when AI shares the edge server: no isolation, then isolation" },
        { value: "0.18 → 0.99", label: "Cross-vendor AI", text: "anomaly-detection F1 score on another vendor's data: raw, then mapped" },
        { value: "51% less", label: "Device energy", text: "per AI decision with adaptive placement: 193 mJ down to 95 mJ" }
      ],
      uses: ["AI-RAN", "Video analytics", "Robotics", "Multi-vendor operations"],
      sns: [
        { code: "STREAM-D-04", title: "Telco AI Platform: a sovereign, vendor-agnostic European telco edge platform", fit: "Placing and isolating AI workloads on a shared, vendor-agnostic edge." },
        { code: "STREAM-B-09", title: "EU–Taiwan cooperation on AI-enhanced RAN", fit: "AI that runs inside the radio network without breaking its time-critical work." }
      ],
      howto: [
        "Decide where each AI model should run: device, edge or cloud",
        "Check that AI workloads don't disturb radio functions",
        "Share models across vendors and sites without sharing data"
      ],
      standards: "3GPP Release 20 work item on AI/ML for the NR air interface (RP-251870)"
    },
    { id: "ifactory", card: 1, name: "iFACTORY", title: "6G for smart industry",
      icon: "assets/testbeds/ifactory-icon.svg",
      summary: "iFACTORY shows what a 5G/6G network must do before it can carry a factory's control loops, keep its clocks in step, protect the people on its floor and run a fleet of AGVs with AI that can be audited.",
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
      uses: ["Industry 5.0", "AGV fleets", "Worker safety", "Motion control"],
      sns: [
        { code: "STREAM-D-02", title: "Smart Industry", fit: "Reliable coverage, time sync and worker safety for factory 6G." },
        { code: "EU–Japan", title: "Physical AI: autonomous robots, drones and vehicles", fit: "AGV fleets and robot cells run by AI that can be audited." }
      ],
      howto: [
        "Check whether a factory hall can carry control loops over 5G/6G",
        "Test time-sync designs for industrial devices",
        "Trial safety and AGV coordination before installation"
      ],
      standards: "3GPP 6G scenarios and requirements (TR 38.914), industrial deployment"
    },
    { id: "intn", card: 1, name: "iNTN", title: "LEO satellites in 6G",
      icon: "assets/testbeds/intn-icon.svg",
      summary: "iNTN shows what an integrated ground and satellite 6G system needs before it can serve phones and terminals directly from low-Earth orbit: link budgets, pass geometry, dependence on GNSS, handover between beams, and priority service for first responders.",
      does: [
        "Models links from low-Earth-orbit satellites to phones and terminals",
        "Follows satellite passes over Cork, the Atlantic and Seoul",
        "Gives phones access with no GNSS at all, from satellite Doppler",
        "Compares handover triggers and serves first responders first when ground sites fail"
      ],
      results: [
        { value: "5 s", label: "Access without GNSS", text: "for 96% of handhelds to locate themselves from three satellites" },
        { value: "4% → 100%", label: "Public safety first", text: "of first-responder voice calls served: first come first served, then priority" }
      ],
      uses: ["Disaster response", "Rural coverage", "Maritime", "Public safety"],
      sns: [
        { code: "Large-scale pilots", title: "Terrestrial and non-terrestrial network integration", fit: "Ground and satellite networks working as one, for coverage everywhere." },
        { code: "STREAM-B-07", title: "Security and resilience by design for sovereign connected digital fabrics", fit: "Priority service for first responders when ground sites fail." }
      ],
      howto: [
        "Plan satellite coverage and passes for a region",
        "Test phone access without GNSS",
        "Design priority services for emergencies"
      ],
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
      text: "AI-driven mobility management for 6G, supervised by Dr Kapal Dev." },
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
      role: "Director, iNet Lab · Lecturer, Department of Computer Science, MTU",
      photo: "assets/kapal-dev.jpg",
      bio: [
        "Kapal Dev directs iNet and its research in AI-native 6G, trustworthy AI and secure communications. He is a Funded Investigator at the Research Ireland CONNECT Centre and an Academic Collaborator at the ADAPT and Lero centres. He holds a PhD from Politecnico di Milano, earned as an Erasmus Mundus fellow."
      ],
      // Big numbers under the bio
      figures: [
        { value: "200+", label: "peer-reviewed publications" },
        { value: "12,000+", label: "citations · h-index 52" },
        { value: "€2.5M+", label: "project budgets as PI" },
        { value: "10", label: "IEEE journals as Associate Editor" },
        { value: "32+", label: "researchers supervised" }
      ],
      // Short highlight lists, one line each
      highlights: [
        { title: "Recognition", items: [
          "Outstanding Young Researcher Award, IEEE ComSoc NGNI TC (2026)",
          "World's Top 2% Scientists, Stanford/Elsevier (2026)",
          "Top Cited Young Scholar, Scilit (2026)",
          "Tom Brazil Excellence in Research Award, CONNECT (2023)",
          "Outstanding Young Researcher Award, IEEE ComSoc EMEA (2022)",
          "Member, Global Young Academy"
        ]},
        { title: "Industry projects", items: [
          "SMARTQC with Johnson & Johnson: blockchain for manufacturing quality control (trust and security lead)",
          "5G Slice Broker with Huawei: blockchain-based 5G network slicing (trust and security lead, CONNECT postdoc)",
          "Altran Italia, Milan: 5G use cases and small-cell planning"
        ]},
        { title: "European networks", items: [
          "COST Action CA22168 6G-PHYSEC: physical-layer security for 6G",
          "COST Action CA22104 BEiNG-WISE: behavioural security for wireless networks",
          "Expert evaluator: ERC, MSCA, SNS JU, Digital Europe"
        ]},
        { title: "Leadership", items: [
          "Chair, IEEE ComSoc Industrial Communication Networks Technical Working Group",
          "Chair, IEEE CTSoc UK and Ireland Chapter",
          "Chair, IEEE CTSoc CCN Technical Committee",
          "Associate Editor, IEEE Communications Surveys & Tutorials and IEEE Transactions on Communications",
          "Member, MTU Academic Council"
        ]}
      ]
    },
    members: [
      { name: "Dr Kashif Ahmad", role: "Lecturer", theme: "", photo: "" },
      { name: "Dr Saqib Chaudhry", role: "Lecturer", theme: "", photo: "" },
      { name: "Dr Nauman Qureshi", role: "Lecturer", theme: "", photo: "" },
      { name: "Farshad Ghassemi Toosi", role: "Lecturer", theme: "", photo: "" },
      { name: "Hamdan Awan", role: "Lecturer", theme: "", photo: "" },
      { name: "Yasantha Samarawickrama", role: "Assistant Lecturer", theme: "", photo: "" },
      { name: "Nasir Ahmad", role: "Assistant Lecturer", theme: "", photo: "" }
    ],
    // Postdocs, research assistants and students. Add names when ready.
    researchers: [
      { name: "MSCA Postdoctoral Fellow", role: "AI4Mobility in 6G", theme: "", photo: "" },
      { name: "Research Assistant", role: "iNet Lab", theme: "", photo: "" }
    ]
  },

  // Publications are in publications.js

  // Newest first. date is free text.
  news: [
    { date: "Nov 2026", title: "Dell Technologies in the classroom", text: "Speakers from Dell Technologies' Office of the CTO joined the redesigned Distributed Systems Programming module." },
    { date: "2026", title: "Paper on Physical AI for 6G", text: "New preprint on moving 6G networks from channel awareness to environmental intelligence." },
    { date: "Jun 2026", title: "TALENTS project starts", text: "Our €756,000 Horizon Europe MSCA Staff Exchanges project on AI-empowered green IoT is under way, with partners in six countries." },
    { date: "2026", title: "MSCA Postdoctoral Fellowship funded", text: "AI4Mobility in 6G (€264,000) is funded; the fellow joins iNet in January 2027." },
    { date: "2026", title: "Panel at IEEE ICC 2026", text: "Kapal Dev moderated the panel “Trustable Physical AI for Future Wireless Systems”." },
    { date: "2026", title: "Bid to host IEEE ICCT 2027 in Cork", text: "iNet is leading a bid to host the IEEE International Conference on Consumer Technology at MTU on 10–11 June 2027, subject to IEEE approval." }
  ],


  collaborators: {
    intro: "We work alongside the Research Ireland CONNECT and ADAPT centres and the RINN AI and RINN Quantum research centres, with partners in Ireland and abroad.",
    // Logos: upload each file to assets/partners/ with the name shown here.
    // Until a logo file is there, the partner's name is shown instead.
    national: [
      { name: "Dublin City University", logo: "assets/partners/dcu.png" },
      { name: "Trinity College Dublin", logo: "assets/partners/tcd.png" },
      { name: "University College Dublin", logo: "assets/partners/ucd.png" },
      { name: "Atlantic Technological University", logo: "assets/partners/atu.png" },
      { name: "Research Ireland CONNECT Centre", logo: "assets/partners/connect.png" },
      { name: "Research Ireland ADAPT Centre", logo: "assets/partners/adapt.png" },
      { name: "RINN AI", logo: "assets/partners/rinn-ai.png" },
      { name: "RINN Quantum", logo: "assets/partners/rinn-quantum.png" }
    ],
    international: [
      { name: "University of Bologna, Italy", logo: "assets/partners/bologna.png" },
      { name: "University of Calabria, Italy", logo: "assets/partners/calabria.png" },
      { name: "National Sun Yat-sen University, Taiwan", logo: "assets/partners/nsysu.png" },
      { name: "Khalifa University, UAE", logo: "assets/partners/khalifa.png" },
      { name: "FORTH, Greece", logo: "assets/partners/forth.png" },
      { name: "National and Kapodistrian University of Athens, Greece", logo: "assets/partners/uoa.png" },
      { name: "DFKI, Germany", logo: "assets/partners/dfki.png" },
      { name: "Democritus University of Thrace, Greece", logo: "assets/partners/duth.png" },
      { name: "Stockholm University, Sweden", logo: "assets/partners/stockholm.png" },
      { name: "Samsung R&D Institute Bengaluru, India", logo: "assets/partners/samsung.png" },
      { name: "Korea University, South Korea", logo: "assets/partners/korea.png" }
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
