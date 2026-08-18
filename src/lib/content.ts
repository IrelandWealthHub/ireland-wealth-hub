import { format } from "date-fns";

import investingTips from "@/content/investing-tips.json";
import places from "@/content/places.json";
import sayings from "@/content/sayings.json";
import wellnessTips from "@/content/wellness-tips.json";
import type {
  DailyContent,
  InvestingTip,
  IrishSaying,
  PlaceToVisit,
  WellnessTip,
} from "@/types/content";

export function getSayings(): IrishSaying[] {
  return sayings as IrishSaying[];
}

export function getInvestingTips(): InvestingTip[] {
  return investingTips as InvestingTip[];
}

export function getWellnessTips(): WellnessTip[] {
  return wellnessTips as WellnessTip[];
}

export function getPlaces(): PlaceToVisit[] {
  return places as PlaceToVisit[];
}

function pickByDate<T extends { id: string }>(items: T[], date: Date): T {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24),
  );
  return items[dayOfYear % items.length];
}

export function getDailyContent(date: Date = new Date()): DailyContent {
  return {
    date: format(date, "yyyy-MM-dd"),
    saying: pickByDate(getSayings(), date),
    investingTip: pickByDate(getInvestingTips(), date),
    wellnessTip: pickByDate(getWellnessTips(), date),
    place: pickByDate(getPlaces(), date),
  };
}

export function buildDailyCaption(content: DailyContent): string {
  return [
    `🍀 ${content.saying.english}`,
    "",
    `💰 ${content.investingTip.title}: ${content.investingTip.tip}`,
    "",
    `🌿 ${content.wellnessTip.title}`,
    "",
    `📍 ${content.place.name}, ${content.place.region}`,
    "",
    "#IrelandWealthHub #IrishWisdom #Investing #Wellness #Ireland",
  ].join("\n");
}
