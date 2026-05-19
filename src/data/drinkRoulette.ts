
export interface DrinkRule {
  id: string;
  text: string;
  sips: number;
}

export const DRINK_ROULETTE_DATA: DrinkRule[] = [
  { id: 'dr-1', text: "Everyone who is wearing black takes a sip.", sips: 1 },
  { id: 'dr-2', text: "The person with the shortest hair drinks.", sips: 2 },
  { id: 'dr-3', text: "Waterfall! Everyone starts drinking. You can't stop until the person to your right stops.", sips: 0 },
  { id: 'dr-4', text: "Categories: Name brands of beer. First person to fail drinks.", sips: 2 },
  { id: 'dr-5', text: "Rhyme Time: Pick a word. Everyone must rhyme with it. First to fail drinks.", sips: 1 },
  { id: 'dr-6', text: "The person who most recently went to the bathroom drinks.", sips: 1 },
  { id: 'dr-7', text: "Thumb Master: At any point, the thumb master puts their thumb on the table. The last person to do the same drinks.", sips: 2 },
  { id: 'dr-8', text: "Question Master: If the question master asks you a question and you answer it, you drink. If you answer with another question, they drink.", sips: 1 },
  { id: 'dr-9', text: "All single people drink.", sips: 2 },
  { id: 'dr-10', text: "Pick a drinking buddy. Every time you drink, they drink (and vice versa).", sips: 1 },
  { id: 'dr-11', text: "The person to your left chooses someone to take 3 sips.", sips: 3 },
  { id: 'dr-12', text: "Viking: You are the Viking. When you put your hands to your head like horns, everyone must 'row' their boat. Last to row drinks.", sips: 2 },
  { id: 'dr-13', text: "Name 3 famous Tom's in 5 seconds or take 3 sips.", sips: 3 },
  { id: 'dr-14', text: "The person with the most unread emails drinks.", sips: 2 },
  { id: 'dr-15', text: "If you've ever lied in this game session, take 2 sips.", sips: 2 },
];
