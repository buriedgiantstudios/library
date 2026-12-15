export interface ICardFAQEntry {
  q: string;
  a: string;
}

export interface ICardFAQ {
  cards: string[];
  cardDisplay?: string;
  faq: ICardFAQEntry[];
}
