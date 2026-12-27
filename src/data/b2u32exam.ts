// The 13-item unit exam for B2U32: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U32_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ about the time cost them two months of silence.",
        "options": [
            "misunderstanding",
            "kindness",
            "dignity",
            "warmth"
        ],
        "answer": 0,
        "why": "A misunderstanding is the moment two people heard different sentences."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her apology was ___: she said what she had done and did not ask for anything.",
        "options": [
            "sincere",
            "distant",
            "selfish",
            "upset"
        ],
        "answer": 0,
        "why": "Sincere means said because you mean it, and an apology like that names what it is for."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He felt ___ for weeks after the meeting, though nobody mentioned it.",
        "options": [
            "shame",
            "dignity",
            "space",
            "joke"
        ],
        "answer": 0,
        "why": "Shame is the feeling of having done something wrong, and he carried it for weeks."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He never doubted that she was ___ : she defended him in rooms he was not in.",
        "options": [
            "guilty",
            "loyal",
            "distant",
            "sympathetic"
        ],
        "answer": 1,
        "why": "Standing up for someone in the rooms he is not in is being loyal. Guilty is about doing wrong, distant is the opposite of close, and sympathetic is about feeling sorry for someone rather than standing by them."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He could repeat her argument back to her word for word, and that is what ___ looks like.",
        "options": [
            "Gossip",
            "Reaction",
            "Understanding",
            "Sincerity"
        ],
        "answer": 2,
        "why": "Understanding is being able to state their side so well that they do not correct you, which is what repeating the argument back shows."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She let him keep his ___ and never mentioned the money again.",
        "options": [
            "joke",
            "guilt",
            "dignity",
            "friendship"
        ],
        "answer": 2,
        "why": "Dignity is what you leave the other person, whatever they did."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence regrets something that has already happened?",
        "options": [
            "I wish I knew what she meant by the second message.",
            "I hope she will read the second message and answer it.",
            "I wish I had called before I wrote that message.",
            "I wish we were better at saying it early, before all this."
        ],
        "answer": 2,
        "why": "wish + past perfect regrets an action already done."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“I wish we were better at saying it early.” What does this mean?",
        "options": [
            "We were better at it in the past, and we regret nothing.",
            "We will be better at it soon, and I am sure of that.",
            "We are not good at it now, and I regret that.",
            "We said it early and it went badly for everyone."
        ],
        "answer": 2,
        "why": "wish + past simple is about something untrue now, and the regret is about the present."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "They ended their relationship in June and have not spoken since. Which sentence says this?",
        "options": [
            "They broke up in June.",
            "They broke up it in June.",
            "They broke them up in June.",
            "They broke up to in June."
        ],
        "answer": 0,
        "why": "Break up takes no object when a couple ends: the couple is the subject.",
        "target": "break up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The tone of the email annoyed her. Which sentence says this?",
        "options": [
            "She was put out by the tone of the email.",
            "She was put out of the tone of the email.",
            "She put out by the tone of the email.",
            "She was put out on the tone of the email."
        ],
        "answer": 0,
        "why": "Put out takes by in the passive: you are put out by the thing that annoys you.",
        "target": "put out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what did the man actually tell the group?",
        "options": [
            "That the woman had got the job.",
            "That the woman had an interview.",
            "That the woman had told her mother.",
            "That the woman wanted space."
        ],
        "answer": 1,
        "why": "\"I told them you had an interview. Not that you got it.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the man reject the first apology?",
        "options": [
            "It is a report about his feelings, not an apology.",
            "It is too late to count as an apology at all.",
            "It does not mention the drawings he lost.",
            "It is said in front of the whole room, not to him."
        ],
        "answer": 0,
        "why": "\"That is not an apology, that is a report about my feelings.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what is the third thing the woman asks for?",
        "options": [
            "That the other speaker stops telling her news.",
            "That the other speaker stops sending messages after eleven.",
            "That space comes with a date.",
            "That the other speaker apologises for the gossip."
        ],
        "answer": 2,
        "why": "\"When I ask for space, it is not leaving. I will give you a date.\"",
        "listenIndex": 3
    }
];
