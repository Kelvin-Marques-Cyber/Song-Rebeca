/** Data contracts shared by the build pipeline (public/data/*.json) and the app. */

/** One entry of public/data/tracks.json (the album index, loaded at start). */
export interface TrackInfo {
  n: number;               // 0..42, also the file number
  title: string;
  artist: string;
  duration: number;        // seconds
  audio: string;           // path relative to the site base
  cover: string | null;    // embedded cover art (webp) when the file had one
  accent: string;          // the song's light colour (strip, ui accents)
  colors: [string, string, string]; // deep, shallow, accent: painted sleeves
  lyrics: "oficial" | "transcrita" | "parcial" | "nenhuma";
}

export type Word = [string, number, number];                 // text, start, end

export interface LyricLine {
  s: number; e: number;
  text: string;
  w?: Word[];              // word timings when aligned
  stanza: number;
  approx?: boolean;        // timing interpolated (no audio match for this line)
}

export interface Verse {
  ref: string;             // "Romanos 7:24"
  text: string;            // Almeida 1911 (public domain), spelling modernised
  at: number;              // seconds: when the tv shows it
  line?: number;           // the lyric line it answers
}

export type Weather = "calma" | "chuva" | "tempestade" | "neve" | "brasas" | "petalas" | "nevoa" | "poeira" | "estrelas" | "faiscas" | "cinzas";

export interface Palette {
  deep: string; shallow: string; foam: string; abyss: string; scatter: string; bio: string;
  skyTop: string; skyHorizon: string; lamp: string; accent: string;
}

export interface SceneEvent {
  at: number;              // seconds (resolved from a lyric line by the pipeline)
  dur?: number;
  kind: "flash" | "calm" | "surge" | "rain" | "snow" | "embers" | "petals" | "bio" | "scarlet" | "white" | "mirror" | "symbol" | "lamp" | "ascii" | "dawn" | "dark" | "sparks" | "doors" | "clock" | "act";
  value?: number;          // for "act": which actor of the stage (-1 = the swimmer) takes its next beat
  symbol?: string;
}

/** What lives on a song's stage: [kind, options] (kinds in scene/actors). */
export type StageActor = [string, Record<string, number | string>?];
export type SwimMode = "nado" | "espiral" | "afunda" | "contra" | "lento" | "ausente";

export interface Composition {
  concept: string;         // one sentence: what this song's picture means
  palette: Palette;
  waves: { amp: number; freq: number; chop: number; speed: number; swirl: number };
  weather: Weather;
  intensity: number;       // 0..1 base weather amount
  lamp: number;            // lamp brightness 0.4..1.2
  bio: number;             // bioluminescence 0..1
  symbols: string[];       // centrepieces on the island / deep layers
  deep: string[];          // motifs drawn on the four parallax layers of the abyss
  swim: { speed: number; cycle: number; mode?: SwimMode };
  stage?: StageActor[];    // the song's own animated things
  mirror?: boolean;        // the inner twin swimmer
  transition: "mare" | "glifos" | "relampago" | "aurora" | "cinza" | "sangue";
  events: SceneEvent[];
}

/** public/data/tracks/NN.json, loaded when a song starts. */
export interface TrackDetail {
  n: number;
  lyricsNote: string;      // shown under the lyrics (source / honesty note)
  lines: LyricLine[];
  verses: Verse[];
  comp: Composition;
}
