import { authorType } from "@/sanity/schemaTypes/authorType";
import { noteType } from "@/sanity/schemaTypes/noteType";
import { postType } from "@/sanity/schemaTypes/postType";
import { siteSettingsType } from "@/sanity/schemaTypes/siteSettingsType";

export const schemaTypes = [postType, noteType, authorType, siteSettingsType];
