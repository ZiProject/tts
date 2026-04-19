import { getEdgeTTS, getEdgeTTSVoices } from "./dist/index.js";
import { writeFileSync } from "fs";

const audio = await getEdgeTTS("こんにちは！", {
	voice: "ja-JP-NanamiNeural",
	rate: "+10%",
	pitch: "+0Hz",
});

writeFileSync("output.mp3", audio);

const voices = await getEdgeTTSVoices();

// Filter by locale
const japanese = voices.filter((v) => v.Locale.startsWith("ja-"));
const female = voices.filter((v) => v.Gender === "Female");

console.log(voices[0]);
// {
//   Name: "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
//   ShortName: "en-US-AriaNeural",
//   Gender: "Female",
//   Locale: "en-US",
//   FriendlyName: "Microsoft Aria Online (Natural) - English (United States)",
//   ...
// }
