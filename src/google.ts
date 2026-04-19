import { stringify } from "querystring";
import type { GoogleTTSOptions } from "./types.js";

const GOOGLE_TTS_URL = "https://translate.google.com/translate_tts";
const MAX_CHARS = 200;

/**
 * Splits text into chunks that don't exceed `maxLength` characters,
 * preferring to break on sentence boundaries, then word boundaries.
 */
function splitText(text: string, maxLength: number): string[] {
	const sentences = text.match(/[^.!?;:]+[.!?;:]*/g) ?? [text];
	const parts: string[] = [];
	let currentPart = "";

	for (let sentence of sentences) {
		// Sentence itself exceeds limit – break on word boundaries
		while (sentence.length > maxLength) {
			let splitIndex = sentence.lastIndexOf(" ", maxLength);
			if (splitIndex === -1) splitIndex = maxLength;
			parts.push(sentence.slice(0, splitIndex).trim());
			sentence = sentence.slice(splitIndex).trim();
		}

		if ((currentPart + " " + sentence).trim().length > maxLength) {
			parts.push(currentPart.trim());
			currentPart = sentence;
		} else {
			currentPart += " " + sentence;
		}
	}

	if (currentPart.trim()) parts.push(currentPart.trim());

	return parts;
}

/**
 * Converts text into a list of Google Translate TTS audio URLs.
 *
 * @param text    - The text to synthesise
 * @param options - Language / speed options
 * @returns Array of audio-file URLs (one per chunk ≤ 200 chars)
 *
 * @example
 * ```ts
 * const urls = getTTSUrls("Hello world!", { lang: "en" });
 * ```
 */
export function getTTSUrls(text: string, { lang = "en", slow = false }: GoogleTTSOptions = {}): string[] {
	if (!text?.trim()) throw new Error("Text cannot be empty");

	return splitText(text, MAX_CHARS).map((part) => {
		const params = {
			ie: "UTF-8",
			q: part,
			tl: lang,
			total: 1,
			idx: 0,
			textlen: part.length,
			client: "tw-ob",
			prev: "input",
			ttsspeed: slow ? 0.3 : 1,
		};
		return `${GOOGLE_TTS_URL}?${stringify(params)}`;
	});
}
