
export interface ParanoiaItem {
  id: string;
  text: string;
  level: 'casual' | 'adult';
}

export const PARANOIA_DATA: ParanoiaItem[] = [
  // Casual
  { id: 'p-1', level: 'casual', text: "Who in this room would be the first to die in a horror movie?" },
  { id: 'p-2', level: 'casual', text: "Who here has the best fashion sense?" },
  { id: 'p-3', level: 'casual', text: "Who is the most likely to become a cat person?" },
  { id: 'p-4', level: 'casual', text: "Who here is the best cook?" },
  { id: 'p-5', level: 'casual', text: "Who is most likely to win a reality TV show?" },
  { id: 'p-6', level: 'casual', text: "Who here has the cleanest room?" },
  { id: 'p-7', level: 'casual', text: "Who is most likely to forget their own birthday?" },
  { id: 'p-8', level: 'casual', text: "Who here is the funniest?" },

  // Adult
  { id: 'pa-1', level: 'adult', text: "Who in this room is the best in bed?" },
  { id: 'pa-2', level: 'adult', text: "Who here is the most likely to have a secret fetish?" },
  { id: 'pa-3', level: 'adult', text: "Who is the biggest flirt in the group?" },
  { id: 'pa-4', level: 'adult', text: "Who here has the most 'active' dating life?" },
  { id: 'pa-5', level: 'adult', text: "Who is most likely to fall in love with a stranger?" },
  { id: 'pa-6', level: 'adult', text: "Who here is the most likely to send a n*de?" },
  { id: 'pa-7', level: 'adult', text: "Who has the highest body count?" },
  { id: 'pa-8', level: 'adult', text: "Who is the most likely to ghost someone?" },
];
