export const timelineData = [
  {
    id: 1,
    title: "Delimitation & Electoral Rolls",
    description: "The Election Commission divides the country into constituencies and prepares the list of eligible voters (Electoral Roll).",
    icon: "Users"
  },
  {
    id: 2,
    title: "Announcement of Schedule",
    description: "The ECI announces election dates. The Model Code of Conduct comes into effect immediately to ensure fair campaigning.",
    icon: "Calendar"
  },
  {
    id: 3,
    title: "Nominations",
    description: "Candidates file their nomination papers, which are then scrutinized. Candidates have a window to withdraw if they wish.",
    icon: "FileText"
  },
  {
    id: 4,
    title: "Election Campaign",
    description: "Parties and candidates campaign to win voter support. Campaigning must stop 48 hours before voting begins.",
    icon: "Megaphone"
  },
  {
    id: 5,
    title: "Polling Day",
    description: "Voters cast their ballots using Electronic Voting Machines (EVMs) and VVPATs for verification.",
    icon: "CheckSquare"
  },
  {
    id: 6,
    title: "Counting & Results",
    description: "Votes are counted under strict security. The candidate with the highest votes in a constituency wins (First-Past-the-Post).",
    icon: "Trophy"
  }
];

export const flashcardsData = [
  {
    id: 1,
    term: "ECI",
    definition: "Election Commission of India. An autonomous constitutional authority responsible for administering election processes in India."
  },
  {
    id: 2,
    term: "EVM",
    definition: "Electronic Voting Machine. Used in Indian elections since 1999 to securely cast and record votes, replacing paper ballots."
  },
  {
    id: 3,
    term: "VVPAT",
    definition: "Voter Verified Paper Audit Trail. A machine attached to the EVM that prints a paper slip of the cast vote for verification."
  },
  {
    id: 4,
    term: "Model Code of Conduct",
    definition: "A set of guidelines issued by the ECI for candidates and political parties to ensure free and fair elections."
  },
  {
    id: 5,
    term: "NOTA",
    definition: "None of the Above. An option that allows voters to officially reject all candidates running in a constituency."
  },
  {
    id: 6,
    term: "Delimitation",
    definition: "The act of redrawing the boundaries of an assembly or Lok Sabha seat to represent changes in population over time."
  }
];

export const quizData = [
  {
    id: 1,
    question: "Who is responsible for conducting elections in India?",
    options: ["Supreme Court", "Parliament", "Election Commission of India", "President of India"],
    answer: 2,
    explanation: "The Election Commission of India (ECI) is an autonomous constitutional authority responsible for administering election processes in India."
  },
  {
    id: 2,
    question: "What does VVPAT stand for?",
    options: [
      "Voter Voting Paper Audit Trail",
      "Voter Verified Paper Audit Trail",
      "Valid Voting Paper Audit Trail",
      "Verified Voting Print Audit Trail"
    ],
    answer: 1,
    explanation: "VVPAT stands for Voter Verified Paper Audit Trail. It provides feedback to voters using a ballotless voting system."
  },
  {
    id: 3,
    question: "When does the Model Code of Conduct come into effect?",
    options: [
      "When voting begins",
      "When nominations are filed",
      "Immediately after the announcement of election dates",
      "One month before voting"
    ],
    answer: 2,
    explanation: "The Model Code of Conduct comes into force immediately after the Election Commission announces the schedule of elections."
  },
  {
    id: 4,
    question: "What voting system is used for Lok Sabha elections in India?",
    options: [
      "Proportional Representation",
      "Ranked Choice Voting",
      "First-Past-the-Post",
      "Two-Round System"
    ],
    answer: 2,
    explanation: "India uses the 'First-Past-the-Post' (FPTP) system, where the candidate with the highest number of votes in a constituency is declared the winner."
  }
];

export const assistantQA = [
  {
    keywords: ["who", "conduct", "manage", "organize", "eci", "election commission"],
    response: "The Election Commission of India (ECI) is the autonomous constitutional authority responsible for administering election processes in India at national and state levels."
  },
  {
    keywords: ["evm", "machine", "how to vote", "button", "electronic"],
    response: "EVM stands for Electronic Voting Machine. You press the blue button next to your preferred candidate's symbol. A beep sound confirms your vote, and the VVPAT machine will print a slip showing your choice for 7 seconds."
  },
  {
    keywords: ["age", "eligible", "eligibility", "who can vote", "voter", "18", "can i vote"],
    response: "Any Indian citizen who is 18 years of age or older on the qualifying date (usually January 1st of the year) and is enrolled in the electoral roll can vote."
  },
  {
    keywords: ["nota", "none", "reject", "button"],
    response: "NOTA stands for 'None of the Above'. It's an option on the EVM that allows a voter to officially register a vote of rejection for all candidates contesting."
  },
  {
    keywords: ["mcc", "code", "conduct", "rules", "guidelines"],
    response: "The Model Code of Conduct (MCC) is a set of guidelines issued by the ECI. It regulates the behavior of political parties and candidates to ensure free and fair elections, preventing the ruling party from misusing its position."
  },
  {
    keywords: ["hello", "hi", "hey", "help"],
    response: "Hello! I am your Indian Election Assistant. You can ask me questions about EVMs, voter eligibility, the Election Commission, or the voting process."
  }
];
