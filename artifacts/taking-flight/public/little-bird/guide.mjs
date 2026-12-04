export default {
  "name": "Little Bird",
  "deliveryEnabled": false,
  "studio": "Taking Flight",
  "greeting": "What are you working on, and where would you like a hand?",
  "privacy": "Keep invention details and commercially sensitive information out of this first conversation.",
  "contactEndpoint": "https://formspree.io/f/mlgqbova",
  "fields": [
    {
      "key": "venture",
      "label": "Your venture",
      "prompt": "What are you working on?",
      "hint": "A sentence about the venture and its stage is enough.",
      "aliases": [
        "venture",
        "project",
        "company",
        "idea"
      ]
    },
    {
      "key": "decision",
      "label": "What you need",
      "prompt": "What decision or deliverable would make this useful for you?",
      "hint": "For example, finding a first buyer or deciding whether to approach a licensee.",
      "aliases": [
        "decision",
        "goal",
        "ask",
        "deliverable",
        "help"
      ]
    },
    {
      "key": "evidence",
      "label": "What you’ve tried",
      "prompt": "What have you tried so far, and what did you learn?",
      "hint": "Customer conversations, a trial or an alternative you’ve considered.",
      "aliases": [
        "evidence",
        "tried",
        "progress",
        "traction"
      ]
    },
    {
      "key": "constraints",
      "label": "Timing & budget",
      "prompt": "Is there a deadline or budget Chris should allow for?",
      "hint": "An indication is fine. You can leave this open.",
      "aliases": [
        "constraints",
        "timing",
        "budget",
        "deadline"
      ]
    }
  ],
  "topics": [
    {
      "id": "services",
      "label": "What does TF do?",
      "patterns": [
        "service",
        "what does",
        "what do you do",
        "how can you help",
        "what can",
        "consultancy",
        "consulting",
        "what is taking flight"
      ],
      "answer": "Taking Flight works with founders and inventors on business strategy, business development, founder advisory, go-to-market support, creative development, and innovation & IP. Tell me the decision you’re facing and I’ll help you brief Chris."
    },
    {
      "id": "price",
      "label": "How do quotes work?",
      "patterns": [
        "cost",
        "price",
        "pricing",
        "quote",
        "rate",
        "charge",
        "fee"
      ],
      "answer": "Chris quotes against the work you need. You can ask for a quote after reviewing your brief. Include the outcome and any budget you have in mind. Chris reviews the scope and price before any work is agreed."
    },
    {
      "id": "copy",
      "label": "Can I keep a copy?",
      "patterns": [
        "copy",
        "transcript",
        "export",
        "download",
        "save",
        "email me"
      ],
      "answer": "Yes. In Review brief, you can download your brief or chat transcript immediately. You can also request an emailed copy from Taking Flight, with or without requesting a quote."
    },
    {
      "id": "ip",
      "label": "Licensing & IP",
      "patterns": [
        "patent",
        "licens",
        "intellectual property",
        "invention",
        "ownership"
      ],
      "answer": "TF can help explore a commercial route for an invention, including licensing and potential partners. Start with the problem, who has tested it and the help you need. Keep unpublished technical details out of this enquiry."
    },
    {
      "id": "gtm",
      "label": "Finding buyers",
      "patterns": [
        "customer",
        "go-to-market",
        "market entry",
        "launch",
        "first buyer",
        "distribution",
        "sales"
      ],
      "answer": "TF’s go-to-market and business development services cover customer segments, launch plans and distribution or partner conversations. A useful starting point is one buyer group, what they do today and what they have already agreed to try."
    },
    {
      "id": "strategy",
      "label": "Business strategy",
      "patterns": [
        "strategy",
        "business model",
        "position",
        "priorit",
        "roadmap"
      ],
      "answer": "Chris can help compare commercial options, prioritise the next decision and design a useful test. Include the options you’re weighing and the evidence you already have."
    },
    {
      "id": "founder",
      "label": "Founder advisory",
      "patterns": [
        "mentor",
        "founder advisory",
        "sounding board",
        "founder support"
      ],
      "answer": "Founder advisory gives you a sounding board for a decision. Tell Chris the choice, the constraints and what a good outcome would look like."
    },
    {
      "id": "creative",
      "label": "Creative development",
      "patterns": [
        "brand",
        "storytelling",
        "creative",
        "narrative"
      ],
      "answer": "TF helps founders articulate their venture’s story and brand foundations. Include who needs to understand it, what they see today and what you want them to do."
    },
    {
      "id": "partner",
      "label": "Partnerships",
      "patterns": [
        "partner",
        "business development",
        "introduc",
        "network"
      ],
      "answer": "TF can assess a partnership or licensing approach. Chris reviews fit before agreeing to any introduction. A useful brief says who you want to reach and what is in it for them."
    },
    {
      "id": "person",
      "label": "About Chris",
      "patterns": [
        "who is",
        "who are",
        "where",
        "location",
        "talk to chris",
        "human",
        "contact",
        "little bird",
        "response time",
        "how long"
      ],
      "answer": "Chris Bird founded Taking Flight in 2013 and works from the Northern Rivers of NSW. I’m the website’s intake guide. Chris reviews enquiries. The contact page gives a usual response time of two business days."
    },
    {
      "id": "agent",
      "label": "Using your agent",
      "patterns": [
        "my agent",
        "founder’s agent",
        "a2a",
        "on behalf",
        "my assistant"
      ],
      "answer": "An authorised agent can fill out the same Q&A on your behalf. Share only an approved non-confidential brief. A request for a quote is an enquiry. Chris and the founder still need to agree to any engagement."
    }
  ]
};
