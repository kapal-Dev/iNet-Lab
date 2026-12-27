/* =====================================================================
   iNet Lab website: ALL TEXT LIVES IN THIS FILE.
   To update the site, edit the values below and save. You never need to
   touch index.html. Keep the quotes and commas as they are.
   - Add a news item: copy one { date, title, text } line in `news`.
   - Papers live in publications.js (one line per paper).
   - Add a person: copy one entry in `people.members` or `people.researchers`.
   - Photos: put the file in /assets and set photo: "assets/name.jpg".
     Leave photo: "" to show initials instead.
   ===================================================================== */

window.SITE = {
  lab: {
    short: "iNet",
    name: "Intelligent Networks Lab",
    host: "Department of Computer Science · Faculty of Science and Informatics · Munster Technological University, Cork",
    tagline: "Intelligent, secure and sustainable networks for 6G and beyond.",
    intro: "iNet studies the network fabric itself: how 5G-Advanced and 6G networks can control themselves with AI, keep data private under zero-trust rules, connect the ground with satellites and drones, cut their energy use, and carry quantum-secure links.",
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
