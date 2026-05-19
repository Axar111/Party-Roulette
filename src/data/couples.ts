
export interface CouplesQuestion {
  id: string;
  text: string;
  level: 'casual' | 'adult';
}

export const COUPLES_DATA: CouplesQuestion[] = [
  // Casual - Relationship Growth
  { id: 'c-1', level: 'casual', text: "What was your very first impression of me?" },
  { id: 'c-2', level: 'casual', text: "What is one thing I do that always makes you smile?" },
  { id: 'c-3', level: 'casual', text: "What does our 'perfect Sunday' look like to you?" },
  { id: 'c-4', level: 'casual', text: "What is the most thoughtful gift you've ever received from me?" },
  { id: 'c-5', level: 'casual', text: "Where do you see us in five years?" },
  { id: 'c-6', level: 'casual', text: "What is your favorite memory of us together?" },
  { id: 'c-7', level: 'casual', text: "What's one hobby you'd love for us to start together?" },
  { id: 'c-8', level: 'casual', text: "What do you think is our biggest strength as a couple?" },
  { id: 'c-9', level: 'casual', text: "What's the best piece of advice you've ever gotten about relationships?" },
  { id: 'c-10', level: 'casual', text: "What's your favorite way for us to spend an evening at home?" },
  { id: 'c-11', level: 'casual', text: "If we could travel anywhere in the world together tomorrow, where would it be?" },
  { id: 'c-12', level: 'casual', text: "What's something I do that makes you feel most loved?" },
  { id: 'c-13', level: 'casual', text: "What's one thing you'd never want to change about our relationship?" },
  { id: 'c-14', level: 'casual', text: "What's a song that always reminds you of us?" },
  { id: 'c-15', level: 'casual', text: "What's the funniest thing we've ever done together?" },
  { id: 'c-16', level: 'casual', text: "What's your favorite thing about my personality?" },
  { id: 'c-17', level: 'casual', text: "What's your favorite physical feature of mine?" },
  { id: 'c-18', level: 'casual', text: "What's the most romantic thing I've ever done for you?" },
  { id: 'c-19', level: 'casual', text: "If we could move to any city in the world, where would we go?" },
  { id: 'c-20', level: 'casual', text: "What's a tradition you'd like us to start?" },
  { id: 'c-21', level: 'casual', text: "What's the best compliment you've ever received from me?" },
  { id: 'c-22', level: 'casual', text: "What's your favorite memory of our first date?" },
  { id: 'c-23', level: 'casual', text: "What's a goal you have for us this year?" },
  { id: 'c-24', level: 'casual', text: "How do you think we've both changed since we met?" },
  { id: 'c-25', level: 'casual', text: "What's the most important thing you've learned from our relationship?" },

  // Adult - Intimacy & Passion
  { id: 'ca-1', level: 'adult', text: "What is your favorite part of my body?" },
  { id: 'ca-2', level: 'adult', text: "What is one thing we haven't tried in the bedroom that you're curious about?" },
  { id: 'ca-3', level: 'adult', text: "Describe a time you found me particularly irresistible." },
  { id: 'ca-4', level: 'adult', text: "What is your favorite place to be kissed?" },
  { id: 'ca-5', level: 'adult', text: "What's a fantasy of yours that involves just the two of us?" },
  { id: 'ca-6', level: 'adult', text: "What piece of clothing do you like seeing me in the most?" },
  { id: 'ca-7', level: 'adult', text: "What's the most 'adventurous' place you'd want to be intimate?" },
  { id: 'ca-8', level: 'adult', text: "What do I do that turns you on the most?" },
  { id: 'ca-9', level: 'adult', text: "How would you describe my 'kissing style' in three words?" },
  { id: 'ca-10', level: 'adult', text: "What's something 'dirty' you've always wanted to say to me but haven't?" },
  { id: 'ca-11', level: 'adult', text: "What's the best time of day for us to get intimate?" },
  { id: 'ca-12', level: 'adult', text: "Describe your favorite sexual memory of us." },
  { id: 'ca-13', level: 'adult', text: "What was the first thing that physically attracted you to me?" },
  { id: 'ca-14', level: 'adult', text: "How do you feel about public displays of affection?" },
  { id: 'ca-15', level: 'adult', text: "What's your favorite 'romantic' movie scene that you'd want to recreate?" },
  { id: 'ca-16', level: 'adult', text: "What's the most 'turned on' you've ever been by just a look from me?" },
];
