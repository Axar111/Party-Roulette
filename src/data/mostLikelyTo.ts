
export interface MostLikelyToItem {
  id: string;
  text: string;
  level: 'casual' | 'adult';
}

export const MOST_LIKELY_TO_DATA: MostLikelyToItem[] = [
  // Casual
  { id: 'ml-1', level: 'casual', text: "Most likely to win the lottery and lose the ticket?" },
  { id: 'ml-2', level: 'casual', text: "Most likely to become a billionaire?" },
  { id: 'ml-3', level: 'casual', text: "Most likely to get into an argument with a stranger?" },
  { id: 'ml-4', level: 'casual', text: "Most likely to trip in a flat surface?" },
  { id: 'ml-5', level: 'casual', text: "Most likely to cry at a wedding?" },
  { id: 'ml-6', level: 'casual', text: "Most likely to spend all their money on something stupid?" },
  { id: 'ml-7', level: 'casual', text: "Most likely to become a famous influencer?" },
  { id: 'ml-8', level: 'casual', text: "Most likely to forget someone's birthday?" },
  { id: 'ml-9', level: 'casual', text: "Most likely to survive a zombie apocalypse?" },
  { id: 'ml-10', level: 'casual', text: "Most likely to go to the wrong house?" },

  // 18+ / Adult
  { id: 'mla-1', level: 'adult', text: "Most likely to have a one-night stand tonight?" },
  { id: 'mla-2', level: 'adult', text: "Most likely to accidentally send a 'spicy' text to their boss?" },
  { id: 'mla-3', level: 'adult', text: "Most likely to get arrested for something silly?" },
  { id: 'mla-4', level: 'adult', text: "Most likely to have the highest body count?" },
  { id: 'mla-5', level: 'adult', text: "Most likely to start an OnlyFans?" },
  { id: 'mla-6', level: 'adult', text: "Most likely to drink too much and tell everyone their secrets?" },
  { id: 'mla-7', level: 'adult', text: "Most likely to ghost someone after a good first date?" },
  { id: 'mla-8', level: 'adult', text: "Most likely to be the loudest in the bedroom?" },
  { id: 'mla-9', level: 'adult', text: "Most likely to have a secret second family?" },
  { id: 'mla-10', level: 'adult', text: "Most likely to fall in love with a stripper?" },
];
