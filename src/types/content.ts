export interface IrishSaying {
  id: string;
  irish: string;
  english: string;
  meaning: string;
}

export interface InvestingTip {
  id: string;
  title: string;
  tip: string;
  category: string;
}

export interface WellnessTip {
  id: string;
  title: string;
  tip: string;
  category: string;
}

export interface PlaceToVisit {
  id: string;
  name: string;
  region: string;
  description: string;
  bestTime: string;
}

export interface DailyContent {
  date: string;
  saying: IrishSaying;
  investingTip: InvestingTip;
  wellnessTip: WellnessTip;
  place: PlaceToVisit;
}
