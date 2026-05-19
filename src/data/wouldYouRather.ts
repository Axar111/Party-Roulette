
export interface WouldYouRatherItem {
  id: string;
  optionA: string;
  optionB: string;
  level: 'casual' | 'adult';
}

export const WOULD_YOU_RATHER_DATA: WouldYouRatherItem[] = [
  // Casual
  { id: 'wyr-1', level: 'casual', optionA: "Travel 100 years into the past", optionB: "Travel 100 years into the future" },
  { id: 'wyr-2', level: 'casual', optionA: "Always have to sing instead of speaking", optionB: "Always have to dance instead of walking" },
  { id: 'wyr-3', level: 'casual', optionA: "Be able to talk to animals", optionB: "Be able to speak every human language" },
  { id: 'wyr-4', level: 'casual', optionA: "Live in a world with magic", optionB: "Live in a world with advanced space travel" },
  { id: 'wyr-5', level: 'casual', optionA: "Only be able to whisper", optionB: "Only be able to shout" },
  { id: 'wyr-6', level: 'casual', optionA: "Have a tiny dragon as a pet", optionB: "Have a giant owl as a mount" },
  { id: 'wyr-7', level: 'casual', optionA: "Never have to sleep", optionB: "Never have to eat" },
  { id: 'wyr-8', level: 'casual', optionA: "Always be 10 minutes late", optionB: "Always be 20 minutes early" },

  // Adult
  { id: 'wyra-1', level: 'adult', optionA: "Date someone 10 years older", optionB: "Date someone 10 years younger" },
  { id: 'wyra-2', level: 'adult', optionA: "Have your partner see your entire browser history", optionB: "Have your partner see every text you've ever sent" },
  { id: 'wyra-3', level: 'adult', optionA: "Be caught in the act by your parents", optionB: "Catch your parents in the act" },
  { id: 'wyra-4', level: 'adult', optionA: "Always be slightly too hot", optionB: "Always be slightly too cold" },
  { id: 'wyra-5', level: 'adult', optionA: "Have a one-night stand with a celebrity", optionB: "A week-long vacation with your soulmate" },
  { id: 'wyra-6', level: 'adult', optionA: "Only have sex in the dark", optionB: "Only have sex with the lights fully on" },
  { id: 'wyra-7', level: 'adult', optionA: "Be famous but hated", optionB: "Be anonymous but loved" },
  { id: 'wyra-8', level: 'adult', optionA: "Tell your partner every sexual fantasy", optionB: "Hear every one of theirs" },
];
