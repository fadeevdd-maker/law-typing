// Формулировки преподавателя, 1 курс, 1 семестр.
const ENGLISH_EXAM = {
  "id": "english-1",
  "name": "Английский язык — зачёт, 1 семестр",
  "lang": "en",
  "date": "",
  "answers": true,
  "modules": {
    "m1": "I. Право и профессия юриста",
    "m2": "II. Законодательство",
    "m3": "III. Государственное устройство",
    "m4": "IV. Правовые системы",
    "m5": "V. Судебные системы",
    "m6": "VI. ООН"
  },
  "questions": [
    {
      "n": 1,
      "q": "Why do we need law?",
      "m": "m1",
      "plan": [
        "Legal rules and social commitments",
        "Limits on public power and a fair trial",
        "Evidence and settlement in a dispute over goods"
      ],
      "norms": [
        "Rules",
        "Limits",
        "Settlement"
      ],
      "cards": [
        {
          "q": "защищать права",
          "a": "protect rights"
        },
        {
          "q": "справедливое судебное разбирательство",
          "a": "fair trial"
        },
        {
          "q": "урегулировать спор по соглашению",
          "a": "reach a settlement"
        }
      ]
    },
    {
      "n": 2,
      "q": "Legal profession in the UK.",
      "m": "m1",
      "plan": [
        "Solicitors advise clients and draft contracts",
        "Barristers specialise in advocacy and question witnesses",
        "Negotiating a settlement or presenting a case at trial"
      ],
      "norms": [
        "Solicitors",
        "Barristers",
        "Dispute"
      ],
      "cards": [
        {
          "q": "солиситор",
          "a": "solicitor"
        },
        {
          "q": "барристер",
          "a": "barrister"
        },
        {
          "q": "представлять клиентов в суде",
          "a": "represent clients in court"
        }
      ]
    },
    {
      "n": 3,
      "q": "Legislation in the Russian Federation.",
      "m": "m2",
      "plan": [
        "The Constitution and federal constitutional laws",
        "State Duma, Federation Council and President",
        "Government and the draft federal budget"
      ],
      "norms": [
        "Hierarchy",
        "Bills",
        "Budget"
      ],
      "cards": [
        {
          "q": "высшая юридическая сила",
          "a": "highest legal force"
        },
        {
          "q": "внести законопроект",
          "a": "introduce a bill"
        },
        {
          "q": "федеральный конституционный закон",
          "a": "federal constitutional law"
        }
      ]
    },
    {
      "n": 4,
      "q": "Legislation in the UK.",
      "m": "m2",
      "plan": [
        "Primary legislation and devolved legislatures",
        "Readings, committee, report and Royal Assent",
        "Secondary legislation and ministerial regulations"
      ],
      "norms": [
        "Acts",
        "Readings",
        "Regulations"
      ],
      "cards": [
        {
          "q": "первичное законодательство",
          "a": "primary legislation"
        },
        {
          "q": "королевская санкция",
          "a": "Royal Assent"
        },
        {
          "q": "делегированное законодательство",
          "a": "delegated legislation/secondary legislation"
        }
      ]
    },
    {
      "n": 5,
      "q": "Legislation in the USA.",
      "m": "m2",
      "plan": [
        "Introducing a bill and committee review",
        "Both chambers must pass the same text",
        "Presidential veto and a two-thirds majority in each chamber"
      ],
      "norms": [
        "Bills",
        "Votes",
        "Veto"
      ],
      "cards": [
        {
          "q": "Палата представителей США",
          "a": "House of Representatives"
        },
        {
          "q": "преодолеть вето",
          "a": "override a veto"
        },
        {
          "q": "большинство в две трети",
          "a": "two-thirds majority"
        }
      ]
    },
    {
      "n": 6,
      "q": "State and political system in the Russian Federation.",
      "m": "m3",
      "plan": [
        "Federal and regional powers over defence and education",
        "President, Federal Assembly, Government and courts",
        "Elections, referendum and political parties"
      ],
      "norms": [
        "Federalism",
        "Institutions",
        "Elections"
      ],
      "cards": [
        {
          "q": "глава государства",
          "a": "head of state"
        },
        {
          "q": "Федеральное Собрание",
          "a": "Federal Assembly"
        },
        {
          "q": "разделение властей",
          "a": "separation of powers"
        }
      ]
    },
    {
      "n": 7,
      "q": "The UK system of state and government.",
      "m": "m3",
      "plan": [
        "Uncodified constitution and conventions",
        "Prime Minister, Cabinet and confidence of the Commons",
        "Parliament holds the government to account"
      ],
      "norms": [
        "Constitution",
        "Government",
        "Questions"
      ],
      "cards": [
        {
          "q": "конституционная монархия",
          "a": "constitutional monarchy"
        },
        {
          "q": "Палата общин",
          "a": "House of Commons"
        },
        {
          "q": "Палата лордов",
          "a": "House of Lords"
        }
      ]
    },
    {
      "n": 8,
      "q": "The US system of state and government.",
      "m": "m3",
      "plan": [
        "Federalism and the powers of the states",
        "Congress, President and federal courts",
        "Checks and balances in Supreme Court appointments"
      ],
      "norms": [
        "States",
        "Branches",
        "Checks"
      ],
      "cards": [
        {
          "q": "федерализм",
          "a": "federalism"
        },
        {
          "q": "сдержки и противовесы",
          "a": "checks and balances"
        },
        {
          "q": "судебный контроль за конституционностью",
          "a": "judicial review"
        }
      ]
    },
    {
      "n": 9,
      "q": "Common law and Civil law systems.",
      "m": "m4",
      "plan": [
        "Judicial precedent in England and Wales",
        "Codes and interpretation by judges",
        "Canada, Quebec and Ontario"
      ],
      "norms": [
        "Precedent",
        "Codes",
        "Canada"
      ],
      "cards": [
        {
          "q": "судебный прецедент",
          "a": "judicial precedent"
        },
        {
          "q": "общее право",
          "a": "common law"
        },
        {
          "q": "романо-германское право",
          "a": "civil law"
        }
      ]
    },
    {
      "n": 10,
      "q": "The court system in the Russian Federation.",
      "m": "m5",
      "plan": [
        "General jurisdiction and justices of the peace",
        "Constitutional Court and Supreme Court",
        "Commercial courts and disputes between companies"
      ],
      "norms": [
        "Jurisdiction",
        "Review",
        "Contracts"
      ],
      "cards": [
        {
          "q": "осуществлять правосудие",
          "a": "administer justice"
        },
        {
          "q": "суды общей юрисдикции",
          "a": "courts of general jurisdiction"
        },
        {
          "q": "мировой судья",
          "a": "justice of the peace"
        }
      ]
    },
    {
      "n": 11,
      "q": "The UK court system.",
      "m": "m5",
      "plan": [
        "Three jurisdictions and criminal cases in England and Wales",
        "Civil claims in the County Court and High Court",
        "Court of Appeal and UK Supreme Court"
      ],
      "norms": [
        "Crime",
        "Claims",
        "Appeals"
      ],
      "cards": [
        {
          "q": "Суд Короны",
          "a": "Crown Court"
        },
        {
          "q": "Высокий суд Англии и Уэльса",
          "a": "High Court"
        },
        {
          "q": "Апелляционный суд",
          "a": "Court of Appeal"
        }
      ]
    },
    {
      "n": 12,
      "q": "The US court system.",
      "m": "m5",
      "plan": [
        "Federal and state jurisdiction",
        "District courts, appeals and Supreme Court review",
        "Divorce and bankruptcy cases"
      ],
      "norms": [
        "Jurisdiction",
        "Appeals",
        "Bankruptcy"
      ],
      "cards": [
        {
          "q": "юрисдикция",
          "a": "jurisdiction"
        },
        {
          "q": "федеральный окружной суд США первой инстанции",
          "a": "federal district court/district court"
        },
        {
          "q": "суд по делам о банкротстве",
          "a": "bankruptcy court"
        }
      ]
    },
    {
      "n": 13,
      "q": "History of the UN.",
      "m": "m6",
      "plan": [
        "League of Nations and international security",
        "San Francisco, 26 June 1945 and 51 founding members",
        "Ratification and entry into force on 24 October 1945"
      ],
      "norms": [
        "League",
        "Charter",
        "October"
      ],
      "cards": [
        {
          "q": "Лига Наций",
          "a": "League of Nations"
        },
        {
          "q": "Устав ООН (сокращённо)",
          "a": "UN Charter"
        },
        {
          "q": "вступить в силу",
          "a": "enter into force"
        }
      ]
    },
    {
      "n": 14,
      "q": "The UN General Assembly.",
      "m": "m6",
      "plan": [
        "193 member states, one vote each and general debate",
        "Two-thirds majority or simple majority",
        "Recommendations, budget and elections"
      ],
      "norms": [
        "Voice",
        "Votes",
        "Budget"
      ],
      "cards": [
        {
          "q": "государство-член",
          "a": "member state"
        },
        {
          "q": "простое большинство",
          "a": "simple majority"
        },
        {
          "q": "утверждать бюджет",
          "a": "approve the budget"
        }
      ]
    },
    {
      "n": 15,
      "q": "The UN Security Council.",
      "m": "m6",
      "plan": [
        "Five permanent members and ten elected members",
        "Nine votes, veto and abstention",
        "Ceasefire, sanctions and arms embargo"
      ],
      "norms": [
        "Members",
        "Veto",
        "Sanctions"
      ],
      "cards": [
        {
          "q": "постоянный член",
          "a": "permanent member"
        },
        {
          "q": "прекращение огня",
          "a": "ceasefire"
        },
        {
          "q": "вводить санкции",
          "a": "impose sanctions"
        }
      ]
    }
  ]
};
