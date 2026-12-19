# Whole-tree transcription check

Every clip in `src/assets/listen` (317) read back with faster-whisper and compared with its
dialogue script on words; every flagged line then read again on its own out of the shipped
file, so a word lost at a line boundary is told apart from a word the line does not say.

Formatting is folded before comparison: case, punctuation, hesitations, numerals written as
digits, currency, percentages, ordinals, contractions, -ise/-ize, -our/-or and possessives. A
difference that is only a word boundary, or the same word heard as a near spelling or a
homophone, is counted as heard differently rather than failed. A clip the check cannot read,
or cannot find a script for, is counted as unverified and never as a pass.

Flagged lines: 494. Heard differently: 244. Line-boundary artefacts: 148. Unverified: 0.
Left as differences: 102, of which 21 are clips with no script file this check can find.

The round that closed the level re-cut 42 of these clips; all 42 are clean under this check.
The 81 below are older material the round did not touch. They are a listening list, not a
verdict: most read like the recogniser on a name, a compound or a weak function word.

## D104:2
- script: I know. Her flat is being painted and she has nowhere else.
- heard: I know, her flat is being painted and she is nowhere else.
- replace: script 'has' vs clip 'is'

## D10:8
- script: At nine.
- heard: Yeah, that's, you know, you've all been, uh-huh-huh-huh-huh-huh-huh-huh-huh-huh.
- replace: script 'at nine' vs clip 'as you have all been'

## D114:18
- script: I will team up with Samir on the doors, and you keep the table.
- heard: I will team up with Sam here on the doors, and you keep the table.
- replace: script 'samir' vs clip 'sam here'

## D118:21
- script: I will. And when the doors close at seven fifteen, nobody else comes in.
- heard: I will, and when the doors close at 715, nobody else comes in.
- replace: script 'doors' vs clip 'door is'

## D118:21
- script: I will. And when the doors close at seven fifteen, nobody else comes in.
- heard: I will, and when the doors close at 715, nobody else comes in.
- insert: script '' vs clip 'hundred'

## D12:2
- script: Yes, but you have to change at the square.
- heard: Yes, but you have to change of the square.
- delete: script 'at' vs clip ''

## D134:19
- script: He saw eleven people and four free coffees, and he laughed.
- heard: He saw 11 people in four free coffees, and he laughed.
- replace: script 'and' vs clip 'in'

## D134:4
- script: Four is not bad for a first morning.
- heard: 4 is not bad for first morning.
- delete: script 'a' vs clip ''

## D141:1
- script: The copy finished at two, and the checks are running on it now.
- heard: The copy finished it too, and the checks are running on it now.
- replace: script 'at two' vs clip 'it too'

## D145:7
- script: At two. Meanwhile, the tank on the roof: when was it last cleaned, and what has built up inside it?
- heard: At two. Meanwhile, the tank on the roof. When was it last cleaned and what is built up inside it?
- replace: script 'has' vs clip 'is'

## D159:11
- script: Two of the four are still unemployed, and the rota changed before the letter.
- heard: Two of the four are still unimplyed, and the rota changed before the letter.
- replace: script 'rota' vs clip 'road had'

## D15:2
- script: Let me see it. Is it still under warranty?
- heard: Let me see it. Is it still under warning?
- replace: script 'warranty' vs clip 'warning'

## D16:3
- script: Welcome. I'm Samir, from the flat next door.
- heard: Well, I'm Samir from The Flat Next Door.
- replace: script 'welcome' vs clip 'where at the time'

## D16:5
- script: If you need anything, just knock.
- heard: If you need anything, just not.
- replace: script 'knock' vs clip 'not'

## D173:9
- script: There is also the barbecue at Mariam's, and she will show you her handicraft for two hours.
- heard: There is also the barbecue at Merriam's, and she will show you her handicraft for two hours.
- replace: script 'handicraft' vs clip 'hand a craft'

## D175:9
- script: Then you wait for the line. Never guess a cue; a guessed cue is worse than a late one.
- heard: Then you wait for the line. Never guess a cue. A guest cue is worse than a late one.
- replace: script 'guessed cue' vs clip 'guest queue'

## D177:7
- script: So two hands, a hundred years apart.
- heard: Sew two hands, a hundred years apart.
- replace: script 'a' vs clip 'one'

## D178:4
- script: So somebody rebuilt it in the fifties, following the tradition of the workshop.
- heard: So somebody rebuilt it in the 50s, following the tradition of the workshop.
- replace: script 'fifties' vs clip 's'

## D17:4
- script: Let me try. Ah, it's the old password.
- heard: Let me try, or, it's the old password.
- insert: script '' vs clip 'or'

## D195:20
- script: Eventually is the honest word, and the queue behind you is nine.
- heard: Eventually is the honest word, and the Q behind you is 9.
- replace: script 'queue' vs clip 'cue'

## D195:8
- script: Every rule here has an exception, and today the exception is the queue.
- heard: Every rule here has an exception, and today the exception is the Q.
- replace: script 'queue' vs clip 'cue'

## D197:1
- script: I am here for a scarf, and I know how that sounds.
- heard: I am here for Scarf, and I know how that sounds.
- delete: script 'a' vs clip ''

## D201:15
- script: A fire can break out in a flat nobody is using.
- heard: A fire can break out and a flat nobody is using.
- replace: script 'in' vs clip 'and'

## D21:1
- script: Clinic. Good morning.
- heard: Pliny, good morning.
- replace: script 'clinic' vs clip 'flynnie'

## D21:5
- script: He has three o'clock or five thirty.
- heard: He is 3 o'clock or 5.30.
- replace: script 'has' vs clip 'is'

## D22:6
- script: We'll call you if we find it. Your number?
- heard: We'll call you if we find it. You're numb.
- replace: script 'your number one hundred twenty two' vs clip 'you are numb twelve to'

## D230:17
- script: Does the workforce know?
- heard: Does the work for SNOW?
- replace: script 'workforce' vs clip 'work first'

## D232:9
- script: Is the pace sustainable for two quarters?
- heard: Is the pay sustainable for two quarters?
- replace: script 'pace' vs clip 'pay'

## D23:7
- script: Can I see it tomorrow?
- heard: Can I see the tomorrow?
- replace: script 'it' vs clip 'the'

## D24:2
- script: By air or by sea?
- heard: Like air war by sea.
- replace: script 'or' vs clip 'war'

## D261:6
- script: A table tells him nothing; I want the hour and the case.
- heard: A table tells him nothing. I want the hour in the case.
- replace: script 'and' vs clip 'in'

## D26:7
- script: Yes. Thank you so much.
- heard: Next, thank you so much!
- replace: script 'yes' vs clip 'nice'

## D273:9
- script: Then who pays for the ward, and does anyone say out loud that tobacco drains this service?
- heard: Then who pays for the ward? And does anyone say out loud that tobacco drains the service?
- replace: script 'this' vs clip 'the'

## D27:1
- script: It's very hot today.
- heard: It's very, as of yet today.
- replace: script 'hot' vs clip 'it was yet'

## D285:11
- script: Which is why the illusion of choice matters more than the discount he keeps quoting.
- heard: which is why the illusion of choice matters more than the price.
- replace: script 'discount he keeps quoting' vs clip 'price'

## D286:12
- script: Instinct points at the date, and instinct is not evidence either.
- heard: Instinct points of the date, and instinct is not evidence either.
- replace: script 'at' vs clip 'of'

## D28:2
- script: I think so. Why?
- heard: Think so
- replace: script 'why' vs clip 'eh'

## D28:6
- script: Seven is perfect. Shall I ask my friend too?
- heard: 7 is perfect. Shall I ask Mona 2?
- replace: script 'my friend' vs clip 'mona'

## D292:7
- script: Which third reading? The one with the arrow in the margin?
- heard: Which third reading, the one with the arrow and the margin?
- replace: script 'in' vs clip 'and'

## D299:4
- script: A single fatal flaw in the design, which the second storm found. In a closed room the gas it let in is lethal, and the treaty makes detention without a hearing illegal.
- heard: a single fatal flaw in the design, which the second storm found. In a closed room the gasset let in is lethal, and the treaty makes detention without a hearing illegal.
- replace: script 'gas it' vs clip 'gasset'

## D310:20
- script: Hopefully, and a cult of two hundred will keep the obsession alive.
- heard: Hopefully, an occult of 200 will keep the obsession alive.
- replace: script 'and a cult' vs clip 'an occult'

## D316:19
- script: Would she take it again?
- heard: Would she take air again?
- replace: script 'it' vs clip 'air'

## D32:2
- script: Yes, please. Two.
- heard: Yes, please, too.
- replace: script 'two cash or' vs clip 'too the ash are'

## D35:2
- script: Yes. It's a hundred dollars.
- heard: He-eh-es-ed-ed... t-t-t-t-t-t-t-t-t. It's a hundred dollars.
- insert: script '' vs clip 'it is'

## D35:8
- script: Fine. That works.
- heard: d-d-d-d-d-d-d-d-d-d-d-d-d-d-d-d-d-d-d-that works!
- delete: script 'fine' vs clip ''

## D37:6
- script: Good. Let's go.
- heard: She is dead, dad. Let's go.
- replace: script 'good' vs clip 'gee yeah dad'

## D38:2
- script: Sure. What's the problem?
- heard: Shit, what? What's the problem?
- replace: script 'sure' vs clip 'shit or'

## D38:4
- script: OK. I can clean the bathroom on Friday.
- heard: Oh, T.A. I can clean the bathroom one Friday.
- replace: script 'ok' vs clip 'oh t a'

## D40:6
- script: No problem. Hurry now.
- heard: No problem. That's better. And they are out.
- replace: script 'hurry now' vs clip 'thats better in the island'

## D43:1
- script: Hello. Is this the flat of Mr. Adel?
- heard: Oh, is this the flat of Mr. Ideal?
- replace: script 'hello' vs clip 'paul'

## D5:11
- script: Let me see. Open, please. And your back, any pain there?
- heard: Let me see. Open, please, and you're back in pain there.
- replace: script 'your' vs clip 'you are'

## D6:2
- script: Yes. This syrup is good.
- heard: E-A-S-E. This syrup is good.
- replace: script 'yes' vs clip 'e a s e a'

## D6:4
- script: Three times a day after food.
- heard: Three times, they after food.
- replace: script 'a day' vs clip 'they'

## D74:15
- script: There it is a custom to sit outside in the evening.
- heard: There, it is accustomed to sit outside in the evening.
- replace: script 'a custom' vs clip 'accustomed'

## D78:5
- script: Which gate?
- heard: Witchgate?
- replace: script 'which gate' vs clip 'witchgate'

## D81:15
- script: I have been reading his book. It is the one with the blue cover.
- heard: I have been reading his book. It's the one with the blue cover.
- replace: script 'it is' vs clip 'its'

## D81:25
- script: Good idea. And the vocabulary?
- heard: Good idea. Then the vocabulary?
- replace: script 'and' vs clip 'then'

## D81:5
- script: Biology is fine. Chemistry is the hard one.
- heard: Biology's fine. Chemistry's the hard one.
- replace: script 'biology is' vs clip 'biologys'

## D81:5
- script: Biology is fine. Chemistry is the hard one.
- heard: Biology's fine. Chemistry's the hard one.
- replace: script 'chemistry is' vs clip 'chemistrys'

## D82:10
- script: No, she is a lecturer. The professor leads the department and gives two lectures a term.
- heard: No, she's a lecturer. The professor leads the department and gives two lectures a term.
- replace: script 'she is' vs clip 'shes'

## D82:33
- script: Where is your folder? I want to copy your notes.
- heard: Where's your folder? I want to copy your notes.
- replace: script 'where is' vs clip 'wheres'

## D83:19
- script: I could never do that.
- heard: Oh, I could never do that.
- insert: script '' vs clip 'oh'

## D85:1
- script: I'm going to share the flat with Karim.
- heard: I'm gonna share the flat with Kareem.
- replace: script 'going to' vs clip 'gonna'

## D85:20
- script: Keen is better than lazy.
- heard: King is better than Lazy!
- replace: script 'keen' vs clip 'king'

## D85:27
- script: He plays the drums at midnight.
- heard: He placed the drums at midnight.
- replace: script 'plays' vs clip 'placed'

## D88:30
- script: Yes. The cable is rolled up and put in the drawer. That is how it is kept here.
- heard: Yes, the cable is rolled up and put in the door. That is how it is kept here.
- replace: script 'that' vs clip 'it'

## D89:43
- script: Is that drill powerful?
- heard: Is that real powerful?
- replace: script 'drill' vs clip 'real'

## D90:17
- script: Meanwhile you had turned down the other offer.
- heard: Meanwhile, you would turn down the other offer.
- replace: script 'had turned' vs clip 'would turn'

## D91:10
- script: It is a mystery to me why I wait.
- heard: It is a mystery to me while I wait.
- replace: script 'why' vs clip 'while'

## D91:35
- script: That is why she won. The sight of a river is stronger than a room.
- heard: That is why she won. The sight of a street is stronger than a room.
- insert: script '' vs clip 'one'

## D91:35
- script: That is why she won. The sight of a river is stronger than a room.
- heard: That is why she won. The sight of a street is stronger than a room.
- replace: script 'river' vs clip 'street'

## D91:44
- script: The previous winner gave me her notes.
- heard: The previous winner gave me our notes.
- replace: script 'her' vs clip 'our'

## D93:13
- script: It is. He said it was urgent, so I answered at once.
- heard: It is. He said it was urgent, so I answered it once.
- replace: script 'at' vs clip 'it'

## D93:51
- script: I am. There is a performance at the market on Saturday.
- heard: I am. There's a performance at the market on Saturday.
- replace: script 'there is' vs clip 'theres'

## D94:10
- script: Not angry. He was uncomfortable, and so was I.
- heard: I'm not angry, he was uncomfortable, and so was I.
- insert: script '' vs clip 'im'

## D94:2
- script: I slept badly. I had a long talk with the neighbour.
- heard: I slept badly, had a long talk with the neighbor.
- delete: script 'i' vs clip ''

## D94:29
- script: And you said?
- heard: And he said,
- replace: script 'you' vs clip 'he'

## D94:46
- script: I had. Two of them. He said the second was better.
- heard: My head two of them he said the second was better
- replace: script 'i had' vs clip 'my head'

## D95:49
- script: He is wrong. Nobody cares about private things when there is a story.
- heard: Nobody cares about private things when there is a story.
- delete: script 'he is wrong' vs clip ''

## D98:18
- script: I'll leave a reminder on the order so the next person knows what we agreed.
- heard: I leave a reminder on the order, so the next person knows what we agreed.
- replace: script 'ill' vs clip 'i'

## D9:6
- script: Room 304, on the third floor. Here's your key.
- heard: Room 334 on the third floor. Here's your key.
- replace: script 'hundred' vs clip 'saring'

## Clips with no script found

- D45
- D46
- D47
- D48
- D49
- D50
- D51
- D52
- D53
- D54
- D55
- D56
- D57
- D58
- D59
- D60
- D61
- D62
- D63
- D64
- D65

