import { Profile } from './App';
import { Translation } from './localization/en';


export const getSystemInstruction = (profile: Profile, t: Translation): string => {
    const profileKey = profile as keyof typeof t.prompts.profiles;
    const profileInstruction = t.prompts.profiles[profileKey] || t.prompts.profiles.artist;
    return `${t.prompts.base}\n${profileInstruction}`;
}