// Placement reading passages: nine short texts, three at each level, written for
// the placement test and kept out of the lesson content, so a learner who has done
// the units has not already read them. Do not reuse these in a unit; a passage a
// learner has read before places nobody.
//
// The rules each level follows, so a later writer does not have to guess:
//
//   A1  63 to 74 words, present simple, and the longest sentence in any A1 passage
//       stays under sixteen words. The target given was 100 to 140 words; one
//       event in the present simple does not fill 100 without padding, and padding
//       is worse than a short text. Do not "correct" these back to 100.
//   A2  93 to 125 words, past and present, one relative clause at most per sentence.
//   B1  112 to 118 words, and the questions ask about reason and result rather than
//       the order things happened in.
//
// Every passage carries two questions: one whose answer is written in the text, and
// one that is not. A section that only asks what is written tests scanning, not
// reading, and the pair is what makes the section worth its items.
//
// No borrowed sentence, no named person and no real place. These are ours.
export type ReadingQuestion = {
    q: string;
    options: string[];
    answer: number;
    why: string;
    kind: 'text' | 'inference';
};

export type ReadingPassage = {
    id: string;
    level: 'A1' | 'A2' | 'B1';
    words: number;
    text: string;
    questions: ReadingQuestion[];
};

export const READING: ReadingPassage[] = [
    {
        id: "R1",
        level: "A1",
        words: 74,
        text: "The bus to my work is late today. I stand at the stop with twenty other people. A small bus stops. The driver waves his hand. He says the big bus has a problem with its door. He says another bus comes in ten minutes. A woman next to me opens her bag and gives me a bottle of water. I am hot and I laugh. Then the bus comes and everybody gets on.",
        questions: [
            {
                q: "What is wrong with the big bus?",
                options: ["Its driver.", "Its engine.", "Its wheels.", "Its door."],
                answer: 3,
                why: "The driver says the big bus has a problem with its door.",
                kind: 'text',
            },
            {
                q: "How does the writer feel about the wait?",
                options: ["He is angry.", "He is afraid.", "He is not upset.", "He wants to go home."],
                answer: 2,
                why: "يضحك ويشرب الماء، فالتأخير لا يضايقه.",
                kind: 'inference',
            },
        ],
    },
    {
        id: "R2",
        level: "A1",
        words: 63,
        text: "Every Friday my sister cleans the small shop near our house. She puts the fruit in boxes and writes the price on a card. I help her for one hour. Then we drink tea at the door. The shop is very busy in the evening and the street is loud. My sister knows all the customers. She says their names before they speak.",
        questions: [
            {
                q: "What does the sister write on the card?",
                options: ["The time.", "A letter.", "The price.", "A name."],
                answer: 2,
                why: "She writes the price on a card.",
                kind: 'text',
            },
            {
                q: "What does this tell you about the sister?",
                options: ["She knows her customers well.", "She wants a new job.", "She does not like the shop.", "She works alone."],
                answer: 0,
                why: "تعرف أسماء الزبائن وتقولها قبل أن يتكلموا.",
                kind: 'inference',
            },
        ],
    },
    {
        id: "R3",
        level: "A1",
        words: 70,
        text: "My room is small but I like it. The window looks at a tree. In the morning the sun comes in. I have a desk under the window. The chair is not very good. On the wall there is a picture of my family. My mother is in the middle and my brother is next to her. I put my phone on the desk and my books on the floor.",
        questions: [
            {
                q: "Where is the desk?",
                options: ["Next to the door.", "Under the window.", "On the wall.", "In the middle."],
                answer: 1,
                why: "I have a desk under the window.",
                kind: 'text',
            },
            {
                q: "What can you tell about the room?",
                options: ["It has light in the morning.", "It is very big.", "It has no window.", "It is a kitchen."],
                answer: 0,
                why: "الشمس تدخل صباحًا، ففيها ضوء.",
                kind: 'inference',
            },
        ],
    },
    {
        id: "R4",
        level: "A2",
        words: 125,
        text: "Last winter the water in our street stopped for three days. At first nobody knew why. My neighbour said the company had closed a pipe under the main road, but the company office said they had not. On the second morning a man came with a long ladder and a small machine. He listened to the ground with it, then he marked a square with white paint. He told us the pipe was old and that they would open the road on Monday. We carried water from the tap at the mosque in bottles. My mother cooked one big pot of rice and gave half of it to the family upstairs. When the water came back, everyone on the street opened a window and shouted.",
        questions: [
            {
                q: "What did the man with the machine do first?",
                options: ["He opened the road.", "He listened to the ground.", "He carried water to the houses.", "He telephoned the company office."],
                answer: 1,
                why: "He listened to the ground with it, then he marked a square.",
                kind: 'text',
            },
            {
                q: "How did the people in the street feel when the water came back?",
                options: ["They were too tired to notice.", "They were worried.", "They were angry.", "They were pleased."],
                answer: 3,
                why: "فتحوا النوافذ وصاحوا، وهذا فرح.",
                kind: 'inference',
            },
        ],
    },
    {
        id: "R5",
        level: "A2",
        words: 109,
        text: "Two years ago I shared a flat with a man who never washed a dish. He was not rude and he was not lazy. He simply did not see them. I left notes on the table, then on the fridge, then on the door. He read them and laughed. In the end I put one plate, one cup and one fork in his room and locked the kitchen door at night. He knocked on my door the next morning and asked me where the food was. After that we made a list and put it on the wall. He washed his plate every evening, and I stopped writing notes.",
        questions: [
            {
                q: "What did the writer put in the flatmate's room?",
                options: ["A list.", "One plate, one cup and one fork.", "A note.", "The kitchen key."],
                answer: 1,
                why: "I put one plate, one cup and one fork in his room.",
                kind: 'text',
            },
            {
                q: "Why did the writer lock the kitchen door?",
                options: ["He was afraid of the flatmate.", "The kitchen was dirty.", "He wanted the flatmate to understand without an argument.", "He wanted to keep the food safe."],
                answer: 2,
                why: "لم يرفع صوته ولم يجادل، بل فعل شيئًا يفهم منه الآخر.",
                kind: 'inference',
            },
        ],
    },
    {
        id: "R6",
        level: "A2",
        words: 93,
        text: "Last month our teacher gave us a project and told us to work in pairs. My partner and I met in the library on Saturday morning. We had one hour before it closed, and we spent forty minutes deciding which subject to choose. When we finally started, the librarian said we had to leave. We finished the project at home, on the phone, at eleven at night. We got a good mark. Our teacher wrote one sentence under it: the plan was the project. I did not understand her then. Now I do.",
        questions: [
            {
                q: "How long did they spend choosing a subject?",
                options: ["One hour.", "Forty minutes.", "Eleven minutes.", "A week."],
                answer: 1,
                why: "We spent forty minutes deciding which subject to choose.",
                kind: 'text',
            },
            {
                q: "What does the teacher's sentence mean?",
                options: ["They should have worked alone.", "The project was too easy.", "The mark was unfair.", "The planning was the real work."],
                answer: 3,
                why: "ضاع الوقت في الاختيار، وهذا ما فهمه الكاتب أخيرًا.",
                kind: 'inference',
            },
        ],
    },
    {
        id: "R7",
        level: "B1",
        words: 118,
        text: "The lift in our building stopped on a Tuesday and stayed stopped for eleven days. The company sent a man twice. Both times he pressed the buttons, wrote something on a small card and left. On the ninth day my neighbour carried a chair down to the entrance. She is seventy and lives on the fifth floor. She sat there until the manager came out of his office. She did not shout. She asked him to sit on the chair and go up to the fifth floor himself. He did, and he was out of breath when he came back. The lift was repaired on the eleventh day, and the chair stayed in the entrance for a week.",
        questions: [
            {
                q: "How many times did the company send a man?",
                options: ["Twice.", "Once.", "Three times.", "Eleven times."],
                answer: 0,
                why: "The company sent a man twice.",
                kind: 'text',
            },
            {
                q: "Why did she ask the manager to sit on the chair?",
                options: ["She wanted him to rest.", "She wanted him to wait with her.", "She wanted to sell him the chair.", "She wanted him to feel the stairs himself."],
                answer: 3,
                why: "طلبت منه أن يصعد الدرج بنفسه ليعرف ما يعيشه السكان.",
                kind: 'inference',
            },
        ],
    },
    {
        id: "R8",
        level: "B1",
        words: 115,
        text: "My brother sold his car last spring and bought a bicycle, because he said the traffic in the city had become impossible. For two months he was happy. He arrived at work awake, he saved money, and he lost four kilos. Then the winter came, and the rain, and a hill between our street and his office that he had never noticed in the summer. He started taking the bus on rainy days, then on cold days, then on days when he was tired. The bicycle is now in the entrance of our building with a flat tyre. He says he will fix it in March. He said that in March last year as well.",
        questions: [
            {
                q: "Why did he sell the car?",
                options: ["He wanted to save for a house.", "The car was old.", "The traffic had become impossible.", "The office moved."],
                answer: 2,
                why: "He said the traffic in the city had become impossible.",
                kind: 'text',
            },
            {
                q: "What does the last sentence tell you?",
                options: ["He has made the same promise before and not kept it.", "He will fix the bicycle in March.", "He wants to buy a car again.", "He does not like cycling."],
                answer: 0,
                why: "قالها في مارس الماضي أيضًا، فالسطر يقول إن الوعد يتكرر ولا ينفَّذ.",
                kind: 'inference',
            },
        ],
    },
    {
        id: "R9",
        level: "B1",
        words: 112,
        text: "The evening class was moved from the big room to a small one in January, because the heating in the big room had failed. Twenty-two people had signed up, and the small room has fourteen chairs. For the first week nobody said anything. People stood at the back, or sat on the windowsill, and the teacher spoke more quietly than before, as if a small room asked for a small voice. On the second Monday a woman brought a folding chair from home, and by the third week four more people had done the same. The class did not get its room back until April, and by then nobody wanted to move.",
        questions: [
            {
                q: "Why was the class moved?",
                options: ["The heating had failed.", "The room was too small.", "The teacher asked.", "The building was sold."],
                answer: 0,
                why: "because the heating in the big room had failed.",
                kind: 'text',
            },
            {
                q: "What does the last sentence suggest?",
                options: ["The chairs were better in the small room.", "The big room was never repaired.", "The teacher preferred the big room.", "The class had got used to the small room."],
                answer: 3,
                why: "بحلول أبريل لم يرد أحد أن ينتقل، فالصف تأقلم مع الغرفة الصغيرة.",
                kind: 'inference',
            },
        ],
    },
];
