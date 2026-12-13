// Comprehension questions for the dialogues in the content bank. Three per
// dialogue, answered after listening. The transcript and the answers stay
// locked until all three are answered.

export type LQ = { q: string; options: string[]; answer: number; why: string };

export const LISTEN_QUESTIONS: Record<string, LQ[]> = {
    D1: [
        {
            q: "Where is the man at the conference from?",
            options: ["Italy", "Egypt", "Milan", "the city"],
            answer: 0,
            why: "\"I'm from Italy. My name is Marco.\"",
        },
        {
            q: "Where does the man at the conference work?",
            options: ["in a company in Milan", "in Italy", "in a hotel", "at the conference"],
            answer: 0,
            why: "\"I work for a company in Milan.\"",
        },
        {
            q: "How does the man at the conference describe the city?",
            options: ["beautiful", "expensive", "small", "far"],
            answer: 0,
            why: "\"The city is beautiful.\"",
        },
    ],
    D2: [
        {
            q: "What do you drink?",
            options: ["a coffee", "a tea", "water", "juice"],
            answer: 0,
            why: "\"A coffee, please.\"",
        },
        {
            q: "What size?",
            options: ["large", "small", "medium", "a piece"],
            answer: 0,
            why: "\"Large, please.\"",
        },
        {
            q: "How much is it?",
            options: ["nine dollars thirty", "nine dollars", "thirty dollars", "ninety dollars"],
            answer: 0,
            why: "\"Nine dollars thirty.\"",
        },
    ],
    D3: [
        {
            q: "What are you looking for?",
            options: ["a jacket", "a mirror", "a card", "a size"],
            answer: 0,
            why: "\"I'm looking for a jacket.\"",
        },
        {
            q: "What size do you wear?",
            options: ["medium", "small", "large", "black"],
            answer: 0,
            why: "\"Medium.\"",
        },
        {
            q: "Which one do you take?",
            options: ["the cheaper one", "the black one", "the expensive one", "the medium one"],
            answer: 0,
            why: "\"That's a bit expensive. Have you got a cheaper one?\" then \"I'll take it.\"",
        },
    ],
    D4: [
        {
            q: "What are you looking for?",
            options: ["a bank", "a bus", "a shop", "a hotel"],
            answer: 0,
            why: "\"Is there a bank near here?\"",
        },
        {
            q: "How far is it?",
            options: ["five minutes on foot", "five hours", "ten minutes", "far"],
            answer: 0,
            why: "\"about five minutes on foot.\"",
        },
        {
            q: "What time does it close?",
            options: ["five", "six", "seven", "nine"],
            answer: 0,
            why: "\"it closes at five.\"",
        },
    ],
    D5: [
        {
            q: "What is the problem?",
            options: ["a headache and a sore throat", "a stomach ache", "a cold", "a temperature"],
            answer: 0,
            why: "\"I have a headache and a sore throat.\"",
        },
        {
            q: "When did it start?",
            options: ["two days ago", "today", "a week ago", "yesterday"],
            answer: 0,
            why: "\"Two days ago.\"",
        },
        {
            q: "How often is the medicine?",
            options: ["twice a day", "three times a day", "once a day", "every night"],
            answer: 0,
            why: "\"Take this medicine twice a day.\"",
        },
    ],
    D6: [
        {
            q: "What is the syrup for?",
            options: ["a cough", "a headache", "a temperature", "children"],
            answer: 0,
            why: "\"Do you have something for a cough?\" — \"This syrup is good.\"",
        },
        {
            q: "How often?",
            options: ["three times a day", "twice a day", "once a day", "after food"],
            answer: 0,
            why: "\"Three times a day after food.\"",
        },
        {
            q: "How much is it?",
            options: ["twelve dollars", "twenty dollars", "two dollars", "a hundred dollars"],
            answer: 0,
            why: "\"Twelve dollars.\"",
        },
    ],
    D7: [
        {
            q: "Which counter?",
            options: ["twelve", "two", "six", "ten"],
            answer: 0,
            why: "\"Counter twelve.\"",
        },
        {
            q: "How many bags?",
            options: ["one", "two", "three", "none"],
            answer: 0,
            why: "\"One bag.\"",
        },
        {
            q: "What time does boarding start?",
            options: ["ten thirty", "ten", "six", "twelve"],
            answer: 0,
            why: "\"At ten thirty, at gate six.\"",
        },
    ],
    D8: [
        {
            q: "Why are you here?",
            options: ["on holiday", "on business", "to study", "to work"],
            answer: 0,
            why: "\"I'm here on holiday for two weeks.\"",
        },
        {
            q: "How long?",
            options: ["two weeks", "two days", "two months", "a week"],
            answer: 0,
            why: "\"for two weeks.\"",
        },
        {
            q: "Where will you stay?",
            options: ["in a hotel", "with friends", "at home", "in a school"],
            answer: 0,
            why: "\"At a hotel in the city centre.\"",
        },
    ],
    D9: [
        {
            q: "How many nights?",
            options: ["three", "two", "four", "seven"],
            answer: 0,
            why: "\"I have a reservation for three nights.\"",
        },
        {
            q: "What time is breakfast?",
            options: ["from seven to ten", "from six to nine", "from ten to seven", "no breakfast"],
            answer: 0,
            why: "\"Yes, from seven to ten.\"",
        },
        {
            q: "Which floor?",
            options: ["the third", "the first", "the fourth", "the tenth"],
            answer: 0,
            why: "\"on the third floor.\"",
        },
    ],
    D10: [
        {
            q: "What do you want to do?",
            options: ["open an account", "close an account", "pay a bill", "buy a house"],
            answer: 0,
            why: "\"I'd like to open an account.\"",
        },
        {
            q: "What do you need to bring?",
            options: ["a bill with the address", "a passport photo", "a card", "money"],
            answer: 0,
            why: "\"You need your passport and a bill with your address.\"",
        },
        {
            q: "What time does the bank open?",
            options: ["nine", "ten", "eight", "seven"],
            answer: 0,
            why: "\"At nine.\"",
        },
    ],
    D11: [
        {
            q: "How many tickets?",
            options: ["two", "one", "three", "four"],
            answer: 0,
            why: "\"Two tickets to Alexandria, please.\"",
        },
        {
            q: "Which class?",
            options: ["second", "first", "third", "no class"],
            answer: 0,
            why: "\"Second class, please.\"",
        },
        {
            q: "What time is the next train?",
            options: ["two fifteen", "two", "four", "twelve"],
            answer: 0,
            why: "\"At two fifteen, from platform four.\"",
        },
    ],
    D12: [
        {
            q: "Where does the bus go?",
            options: ["the university", "the square", "the bridge", "the stop"],
            answer: 0,
            why: "\"Does this bus go to the university?\"",
        },
        {
            q: "Where do you have to change?",
            options: ["at the square", "at the bridge", "at the university", "at the stop"],
            answer: 0,
            why: "\"you have to change at the square.\"",
        },
        {
            q: "How much is the ticket?",
            options: ["one dollar", "seven dollars", "forty dollars", "ten dollars"],
            answer: 0,
            why: "\"One dollar. Pay the driver.\"",
        },
    ],
    D13: [
        {
            q: "How much are the tomatoes?",
            options: ["three dollars a kilo", "two dollars a kilo", "four dollars", "five dollars"],
            answer: 0,
            why: "\"Three dollars a kilo.\"",
        },
        {
            q: "How many cucumbers?",
            options: ["half a kilo", "a kilo", "two kilos", "none"],
            answer: 0,
            why: "\"half a kilo of cucumbers.\"",
        },
        {
            q: "How much in total?",
            options: ["four dollars", "three dollars", "two dollars", "twenty-five dollars"],
            answer: 0,
            why: "\"Four dollars.\"",
        },
    ],
    D14: [
        {
            q: "What is the main dish?",
            options: ["the grilled chicken", "a green salad", "the bread", "the water"],
            answer: 0,
            why: "\"I'd like the grilled chicken, please.\"",
        },
        {
            q: "Rice or chips?",
            options: ["rice", "chips", "both", "neither"],
            answer: 0,
            why: "\"Rice, please.\"",
        },
        {
            q: "What does the waiter bring now?",
            options: ["the bread", "the rice", "the water", "the salad"],
            answer: 0,
            why: "\"I'll bring the bread now.\"",
        },
    ],
    D15: [
        {
            q: "What is the problem?",
            options: ["the phone does not charge", "the phone is old", "the battery is new", "the phone is lost"],
            answer: 0,
            why: "\"My phone stopped charging yesterday.\"",
        },
        {
            q: "When was it bought?",
            options: ["in March", "in May", "yesterday", "two years ago"],
            answer: 0,
            why: "\"I bought it here in March.\"",
        },
        {
            q: "What time do you come back?",
            options: ["four", "one", "five", "ten"],
            answer: 0,
            why: "\"I'll come back at four.\"",
        },
    ],
    D16: [
        {
            q: "When did you move in?",
            options: ["on Saturday", "on Sunday", "yesterday", "today"],
            answer: 0,
            why: "\"I moved in on Saturday.\"",
        },
        {
            q: "What is the neighbour's name?",
            options: ["Samir", "Sami", "Adel", "Marco"],
            answer: 0,
            why: "\"I'm Samir, from the flat next door.\"",
        },
        {
            q: "What time does the bakery open?",
            options: ["six", "seven", "five", "ten"],
            answer: 0,
            why: "\"it opens at six.\"",
        },
    ],
    D17: [
        {
            q: "What is the problem?",
            options: ["the file does not open", "the computer is old", "the phone is lost", "the password is new"],
            answer: 0,
            why: "\"I can't open this file.\"",
        },
        {
            q: "What do you ask for?",
            options: ["the password again", "a new file", "an hour", "a computer"],
            answer: 0,
            why: "\"Can you send it to me again?\"",
        },
        {
            q: "How much time does it save?",
            options: ["an hour", "a minute", "a day", "a week"],
            answer: 0,
            why: "\"That saves me an hour.\"",
        },
    ],
    D18: [
        {
            q: "Where did you work?",
            options: ["in a hotel", "in a school", "in a bank", "in a shop"],
            answer: 0,
            why: "\"I worked in a hotel for three years.\"",
        },
        {
            q: "How long?",
            options: ["three years", "two years", "three months", "a week"],
            answer: 0,
            why: "\"for three years.\"",
        },
        {
            q: "What do you speak a little of?",
            options: ["French", "English", "Italian", "Arabic"],
            answer: 0,
            why: "\"A little French.\"",
        },
    ],
    D19: [
        {
            q: "How much is a month?",
            options: ["fifty dollars", "thirty dollars", "fifteen dollars", "a hundred dollars"],
            answer: 0,
            why: "\"Fifty dollars, and there is a student price.\"",
        },
        {
            q: "How much is the student price?",
            options: ["thirty dollars", "fifty dollars", "thirteen dollars", "a hundred"],
            answer: 0,
            why: "\"Thirty dollars.\"",
        },
        {
            q: "What time does the gym open?",
            options: ["six in the morning", "six in the evening", "seven", "ten"],
            answer: 0,
            why: "\"At six in the morning.\"",
        },
    ],
    D20: [
        {
            q: "What time is it?",
            options: ["ten past four", "four", "ten", "four thirty"],
            answer: 0,
            why: "\"It's ten past four.\"",
        },
        {
            q: "When does the next bus come?",
            options: ["in about ten minutes", "in about four minutes", "in an hour", "now"],
            answer: 0,
            why: "\"In about ten minutes.\"",
        },
        {
            q: "What do you ask about after the time?",
            options: ["the next bus", "the next train", "the platform", "the ticket"],
            answer: 0,
            why: "\"Do you know when the next bus comes?\"",
        },
    ],
    D21: [
        {
            q: "Which doctor?",
            options: ["Dr. Adel", "Dr. Samir", "Dr. Hany", "Dr. Marco"],
            answer: 0,
            why: "\"I'd like an appointment with Dr. Adel.\"",
        },
        {
            q: "What time is the appointment?",
            options: ["three o'clock", "five thirty", "four", "ten"],
            answer: 0,
            why: "\"Three o'clock is fine.\"",
        },
        {
            q: "What does the clinic ask for?",
            options: ["a phone number", "an address", "an ID", "a name"],
            answer: 0,
            why: "\"Your phone number, please.\"",
        },
    ],
    D22: [
        {
            q: "What did you lose?",
            options: ["a bag", "a passport", "a phone", "a ticket"],
            answer: 0,
            why: "\"I lost my bag on the train.\"",
        },
        {
            q: "Where were you sitting?",
            options: ["in the second carriage, near the window", "in the first carriage", "near the door", "on the platform"],
            answer: 0,
            why: "\"In the second carriage, near the window.\"",
        },
        {
            q: "What is inside the bag?",
            options: ["a passport", "a phone", "a book", "money"],
            answer: 0,
            why: "\"with my passport inside.\"",
        },
    ],
    D23: [
        {
            q: "When is the flat free?",
            options: ["from next month", "from today", "next week", "next year"],
            answer: 0,
            why: "\"it's free from next month.\"",
        },
        {
            q: "How much is the rent?",
            options: ["five hundred a month", "fifty a month", "five thousand a month", "five hundred a year"],
            answer: 0,
            why: "\"Five hundred a month, plus the bills.\"",
        },
        {
            q: "What is in the flat?",
            options: ["a washing machine", "a garden", "a lift", "a phone"],
            answer: 0,
            why: "\"there's a washing machine.\"",
        },
    ],
    D24: [
        {
            q: "Where is the parcel going?",
            options: ["London", "Egypt", "Cairo", "Italy"],
            answer: 0,
            why: "\"I want to send this parcel to London.\"",
        },
        {
            q: "How long does it take?",
            options: ["about a week", "about a month", "two days", "a year"],
            answer: 0,
            why: "\"About a week.\"",
        },
        {
            q: "How much is it?",
            options: ["forty dollars", "fourteen dollars", "four hundred dollars", "four dollars"],
            answer: 0,
            why: "\"Forty dollars.\"",
        },
    ],
    D25: [
        {
            q: "How do you want the sides?",
            options: ["short", "long", "not short", "a little"],
            answer: 0,
            why: "\"Short on the sides, please.\"",
        },
        {
            q: "Do you want the beard trimmed?",
            options: ["yes, a little", "no", "yes, very short", "not said"],
            answer: 0,
            why: "\"Yes, please. Just a little.\"",
        },
        {
            q: "Do you want anything for the hair?",
            options: ["no", "yes", "a little", "a lot"],
            answer: 0,
            why: "\"No, thank you.\"",
        },
    ],
    D26: [
        {
            q: "Which floor?",
            options: ["the second", "the first", "the third", "the fourth"],
            answer: 0,
            why: "\"To the second floor.\"",
        },
        {
            q: "What is in the bag?",
            options: ["books", "clothes", "food", "a passport"],
            answer: 0,
            why: "\"Is it books?\" — \"Yes, all of them.\"",
        },
        {
            q: "Who carries the bag?",
            options: ["the man who helps you", "you", "nobody", "the neighbour"],
            answer: 0,
            why: "\"I'll take it.\"",
        },
    ],
    D27: [
        {
            q: "What is the weather like today?",
            options: ["very hot", "cold", "rainy", "windy"],
            answer: 0,
            why: "\"It's very hot today.\"",
        },
        {
            q: "What is the news for tomorrow?",
            options: ["rain", "sun", "wind", "snow"],
            answer: 0,
            why: "\"Rain tomorrow.\"",
        },
        {
            q: "What is good for the plants?",
            options: ["the rain", "the heat", "the news", "the day"],
            answer: 0,
            why: "\"That's good for the plants.\"",
        },
    ],
    D28: [
        {
            q: "Which day is free?",
            options: ["Friday", "Saturday", "Sunday", "Monday"],
            answer: 0,
            why: "\"Are you free on Friday?\"",
        },
        {
            q: "Where is the new restaurant?",
            options: ["near the river", "near the school", "in the city centre", "at the market"],
            answer: 0,
            why: "\"the new restaurant near the river.\"",
        },
        {
            q: "What time?",
            options: ["seven", "six", "eight", "ten"],
            answer: 0,
            why: "\"Seven, if that's OK.\"",
        },
    ],
    D29: [
        {
            q: "Why are you late?",
            options: ["the traffic", "the bus", "the coffee", "the time"],
            answer: 0,
            why: "\"The traffic was terrible.\"",
        },
        {
            q: "How long did your friend wait?",
            options: ["ten minutes", "ten hours", "five minutes", "an hour"],
            answer: 0,
            why: "\"Ten minutes.\"",
        },
        {
            q: "What did your friend order?",
            options: ["a coffee", "a tea", "a cake", "nothing"],
            answer: 0,
            why: "\"I ordered a coffee.\"",
        },
    ],
    D30: [
        {
            q: "Which course?",
            options: ["the English course", "the French course", "a short test", "A2"],
            answer: 0,
            why: "\"I'd like to register for the English course.\"",
        },
        {
            q: "When is the test?",
            options: ["on Sunday", "on Saturday", "today", "next month"],
            answer: 0,
            why: "\"You can take a short test on Sunday.\"",
        },
        {
            q: "What do you have to bring?",
            options: ["an ID", "a passport", "a photo", "a book"],
            answer: 0,
            why: "\"Bring your ID.\"",
        },
    ],
    D31: [
        {
            q: "How do you know the family?",
            options: ["you work with the bride", "you are a neighbour", "you are a friend", "you are from the family"],
            answer: 0,
            why: "\"I work with the bride.\"",
        },
        {
            q: "What should you try?",
            options: ["the food", "the photos", "the garden", "the left"],
            answer: 0,
            why: "\"you must try the food.\"",
        },
        {
            q: "Where are the photos?",
            options: ["in the garden, on the left", "in the garden, on the right", "in the hall", "outside"],
            answer: 0,
            why: "\"In the garden, on the left.\"",
        },
    ],
    D32: [
        {
            q: "How many bags?",
            options: ["two", "one", "three", "none"],
            answer: 0,
            why: "\"Yes, please. Two.\"",
        },
        {
            q: "How do you pay?",
            options: ["by card", "in cash", "by phone", "nothing"],
            answer: 0,
            why: "\"Card.\"",
        },
        {
            q: "What do you ask for?",
            options: ["the receipt", "a bag", "the change", "a card"],
            answer: 0,
            why: "\"Can I have the receipt?\"",
        },
    ],
    D33: [
        {
            q: "Where are you going?",
            options: ["the airport", "the station", "a hotel", "the city centre"],
            answer: 0,
            why: "\"To the airport, please.\"",
        },
        {
            q: "Which terminal?",
            options: ["two", "one", "three", "ten"],
            answer: 0,
            why: "\"Terminal two.\"",
        },
        {
            q: "How long does it take?",
            options: ["about forty minutes", "about ten minutes", "an hour", "two hours"],
            answer: 0,
            why: "\"About forty minutes at this time.\"",
        },
    ],
    D34: [
        {
            q: "What is too small?",
            options: ["the shirt", "the receipt", "the money", "the room"],
            answer: 0,
            why: "\"I bought this shirt here yesterday, but it's too small.\"",
        },
        {
            q: "What does the customer ask for?",
            options: ["another size", "the money back", "a receipt", "a bag"],
            answer: 0,
            why: "\"Another size, please.\"",
        },
        {
            q: "What does the customer want to do at the end?",
            options: ["try it on", "pay", "go home", "ask for money"],
            answer: 0,
            why: "\"Can I try it on?\"",
        },
    ],
    D35: [
        {
            q: "How much is the bill?",
            options: ["a hundred dollars", "fifty dollars", "ten dollars", "five hundred dollars"],
            answer: 0,
            why: "\"It's a hundred dollars.\"",
        },
        {
            q: "How many people are there?",
            options: ["five", "ten", "two", "four"],
            answer: 0,
            why: "\"There are five of us.\"",
        },
        {
            q: "How is your part paid?",
            options: ["by card", "in cash", "with fifty", "not paid"],
            answer: 0,
            why: "\"I'll pay my twenty by card.\"",
        },
    ],
    D36: [
        {
            q: "What is missing?",
            options: ["keys", "a bag", "a newspaper", "a jacket"],
            answer: 0,
            why: "\"I can't find my keys.\"",
        },
        {
            q: "Where are the keys?",
            options: ["in the jacket", "in the bag", "on the table", "in the office"],
            answer: 0,
            why: "\"Oh wait, they're in my jacket.\"",
        },
        {
            q: "Where did the other person say to look?",
            options: ["on the table", "in the bag", "in the jacket", "in the office"],
            answer: 0,
            why: "\"Maybe they're on the table, under the newspaper.\"",
        },
    ],
    D37: [
        {
            q: "What does the other person always check?",
            options: ["the stove", "the door", "the window", "the lights"],
            answer: 0,
            why: "\"I always check the stove.\"",
        },
        {
            q: "What was closed?",
            options: ["the window", "the door", "the stove", "the bag"],
            answer: 0,
            why: "\"Did you close the window?\" — \"Yes.\"",
        },
        {
            q: "What will the other person do now?",
            options: ["lock the door", "turn off the lights", "open the window", "check the stove"],
            answer: 0,
            why: "\"I'll lock it now.\"",
        },
    ],
    D38: [
        {
            q: "Which job is done every day?",
            options: ["clean the kitchen", "clean the bathroom", "take out the rubbish", "lock the door"],
            answer: 0,
            why: "\"I clean the kitchen every day.\"",
        },
        {
            q: "What will the landlord clean?",
            options: ["the bathroom", "the kitchen", "the rubbish", "the window"],
            answer: 0,
            why: "\"I can clean the bathroom on Friday.\"",
        },
        {
            q: "When will the landlord take out the rubbish?",
            options: ["every night", "on Friday", "every day", "in the morning"],
            answer: 0,
            why: "\"I'll take it out every night.\"",
        },
    ],
    D39: [
        {
            q: "What is wrong?",
            options: ["a headache", "a cough", "a temperature", "a sore throat"],
            answer: 0,
            why: "\"I have a headache and I'm very tired.\"",
        },
        {
            q: "What is needed most?",
            options: ["sleep", "tea", "food", "water"],
            answer: 0,
            why: "\"I just need to sleep.\"",
        },
        {
            q: "What will the other person do?",
            options: ["be quiet", "make tea", "go out", "call a doctor"],
            answer: 0,
            why: "\"I'll be quiet.\"",
        },
    ],
    D40: [
        {
            q: "Why do you say sorry?",
            options: ["nothing was heard", "the train is late", "the time is wrong", "the platform is closed"],
            answer: 0,
            why: "\"I didn't catch that.\"",
        },
        {
            q: "When does the train leave?",
            options: ["at eight", "at ten", "at three", "at nine"],
            answer: 0,
            why: "\"the train leaves at eight.\"",
        },
        {
            q: "Which platform?",
            options: ["three", "eight", "ten", "two"],
            answer: 0,
            why: "\"Platform three.\"",
        },
    ],
    D41: [
        {
            q: "What is borrowed?",
            options: ["a charger", "a phone", "a bag", "a cable"],
            answer: 0,
            why: "\"Do you have a phone charger I can borrow?\"",
        },
        {
            q: "Where is it?",
            options: ["in the bag", "on the table", "in the car", "at home"],
            answer: 0,
            why: "\"I have one in my bag.\"",
        },
        {
            q: "When is it given back?",
            options: ["in an hour", "tomorrow", "in a minute", "tonight"],
            answer: 0,
            why: "\"I'll give it back in an hour.\"",
        },
    ],
    D42: [
        {
            q: "Which one is cheaper?",
            options: ["the black one", "the brown one", "both", "neither"],
            answer: 0,
            why: "\"The black one is cheaper.\"",
        },
        {
            q: "What is the brown one made of?",
            options: ["leather", "plastic", "cotton", "wood"],
            answer: 0,
            why: "\"it's made of leather.\"",
        },
        {
            q: "Which one does the shop assistant say is better?",
            options: ["the brown one", "the black one", "the cheaper one", "neither"],
            answer: 0,
            why: "\"I'd take the brown one.\"",
        },
    ],
    D43: [
        {
            q: "What does the visitor have?",
            options: ["a parcel", "a letter", "a bag", "a ticket"],
            answer: 0,
            why: "\"I have a parcel for him.\"",
        },
        {
            q: "What does the visitor ask for?",
            options: ["a signature", "money", "a bag", "a parcel"],
            answer: 0,
            why: "\"Can you sign here?\"",
        },
        {
            q: "Does anyone have to pay?",
            options: ["no", "yes", "fifty dollars", "at the door"],
            answer: 0,
            why: "\"No, it's paid.\"",
        },
    ],
};

export const LISTEN_ROLES: Record<string, { a: string; b: string }> = {
    D1: { a: 'أنت', b: 'الشخص في المؤتمر' },
    D2: { a: 'أنت', b: 'النادل' },
    D3: { a: 'أنت', b: 'البائع' },
    D4: { a: 'أنت', b: 'رجل في الشارع' },
    D5: { a: 'أنت', b: 'الطبيب' },
    D6: { a: 'أنت', b: 'الصيدلي' },
    D7: { a: 'أنت', b: 'موظف التسجيل' },
    D8: { a: 'أنت', b: 'ضابط الجوازات' },
    D9: { a: 'أنت', b: 'موظف الاستقبال' },
    D10: { a: 'أنت', b: 'موظف البنك' },
    D11: { a: 'أنت', b: 'موظف التذاكر' },
    D12: { a: 'أنت', b: 'السائق' },
    D13: { a: 'أنت', b: 'البائع' },
    D14: { a: 'أنت', b: 'النادل' },
    D15: { a: 'أنت', b: 'الفني' },
    D16: { a: 'أنت', b: 'الجار' },
    D17: { a: 'أنت', b: 'زميلك' },
    D18: { a: 'أنت', b: 'من يجري المقابلة' },
    D19: { a: 'أنت', b: 'الموظف على المكتب' },
    D20: { a: 'أنت', b: 'الشخص الذي سألته' },
    D21: { a: 'أنت', b: 'موظف الاستقبال' },
    D22: { a: 'أنت', b: 'الموظف' },
    D23: { a: 'أنت', b: 'صاحب الشقة' },
    D24: { a: 'أنت', b: 'موظف البريد' },
    D25: { a: 'أنت', b: 'الحلاق' },
    D26: { a: 'أنت', b: 'الرجل الذي ساعدك' },
    D27: { a: 'أنت', b: 'الشخص الآخر' },
    D28: { a: 'أنت', b: 'صديقك' },
    D29: { a: 'أنت', b: 'صديقك' },
    D30: { a: 'أنت', b: 'موظف الاستقبال' },
    D31: { a: 'أنت', b: 'صاحب الحفل' },
    D32: { a: 'أنت', b: 'البائع' },
    D33: { a: 'أنت', b: 'السائق' },
    D34: { a: 'أنت', b: 'البائع' },
    D35: { a: 'أنت', b: 'صديقك' },
    D36: { a: 'أنت', b: 'الشخص الآخر' },
    D37: { a: 'أنت', b: 'الشخص الآخر' },
    D38: { a: 'أنت', b: 'صاحب الشقة' },
    D39: { a: 'أنت', b: 'الشخص الآخر' },
    D40: { a: 'أنت', b: 'الشخص الآخر' },
    D41: { a: 'أنت', b: 'صديقك' },
    D42: { a: 'أنت', b: 'البائع' },
    D43: { a: 'أنت', b: 'الزائر' },
    D44: [
        {
            q: "Where did the other man go yesterday?",
            options: ["to the market with his sister", "to the cafe alone", "to work", "to his sister's house"],
            answer: 0,
            why: "\"I went to the market with my sister.\"",
        },
        {
            q: "What news did the sister tell him?",
            options: ["she has a new job", "she is moving house", "she was ill", "she is getting married"],
            answer: 0,
            why: "\"She told me a lot. She has a new job.\"",
        },
        {
            q: "Did the speaker write back to her?",
            options: ["No, he didn't.", "Yes, he did.", "Yes, he wrote last week.", "He didn't know about it."],
            answer: 0,
            why: "\"No, I didn't. I didn't have time.\"",
        },
    ],
};
