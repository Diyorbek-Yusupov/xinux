import en from "@/dictionaries/en.json";
import ru from "@/dictionaries/ru.json";
import uz from "@/dictionaries/uz.json";

export type Dictionary = typeof uz;

const dictionaries: Record<string, Dictionary> = { uz, ru, en };

export const getDictionary = (lang: string) => dictionaries[lang] ?? uz;
