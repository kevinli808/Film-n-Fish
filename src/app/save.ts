export type Rarity = "common" | "rare" | "legendary";

export interface Creature {
  id: string;
  name: string;
  rarity: Rarity;
  flavor: string;
  weight: number;
}

export interface GameSettings {
  master: number;
  music: number;
  sfx: number;
  ambience: number;
  waterSounds: boolean;
  firstPerson: boolean;
  invertLook: boolean;
  resolution: string;
  qualityPreset: "Low" | "Medium" | "High" | "Ultra";
  shadows: boolean;
  muted: boolean;
  fogRange: number;
  fov: number;
  compassScale: number;
  cameraSensitivity: number;
  fishingAssist: boolean;
  bobberIndicator: boolean;
  defaultCastStrength: number;
  autoSave: boolean;
  tutorialHints: boolean;
  vibration: boolean;
  holdToReel: boolean;
}

export interface JournalPhoto {
  creature: Creature;
  sizeCm: number;
  photoUrl: string;
  id: number;
  slot: number | null;
  stickers: Array<{ emoji: string; x: number; y: number; angle: number }>;
}

export interface SavedGame {
  photos: JournalPhoto[];
  fishCoins: number;
  ownedItems: string[];
  settings: GameSettings;
}

export const SAVE_VERSION = 2;
export const SAVE_KEY = `film-n-fish-save-v${SAVE_VERSION}`;
export const BACKUP_SAVE_KEY = `${SAVE_KEY}-backup`;
export const LEGACY_SAVE_KEYS = ["shutter-pond-save-v1"] as const;

export const DEFAULT_SETTINGS: GameSettings = {
  master: 0.72,
  music: 0.6,
  sfx: 0.78,
  ambience: 0.34,
  waterSounds: true,
  firstPerson: false,
  invertLook: false,
  resolution: "1920x1080",
  qualityPreset: "High",
  shadows: true,
  muted: false,
  fogRange: 0.7,
  fov: 70,
  compassScale: 0.8,
  cameraSensitivity: 0.5,
  fishingAssist: true,
  bobberIndicator: true,
  defaultCastStrength: 0.65,
  autoSave: true,
  tutorialHints: true,
  vibration: true,
  holdToReel: true,
};

export interface SaveStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export type SaveLoadResult = {
  game: SavedGame | null;
  status: "empty" | "loaded" | "migrated" | "recovered" | "invalid" | "unavailable";
  message?: string;
};

export type SaveWriteResult = {
  ok: boolean;
  degraded: boolean;
  photosKept: number;
  error?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isRarity(value: unknown): value is Rarity {
  return value === "common" || value === "rare" || value === "legendary";
}

function readCreature(value: unknown): Creature | null {
  if (!isRecord(value)) return null;
  if (
    typeof value.id !== "string" ||
    typeof value.name !== "string" ||
    typeof value.flavor !== "string" ||
    !isRarity(value.rarity) ||
    typeof value.weight !== "number" ||
    !Number.isFinite(value.weight) ||
    value.weight <= 0
  ) {
    return null;
  }
  return {
    id: value.id,
    name: value.name,
    flavor: value.flavor,
    rarity: value.rarity,
    weight: value.weight,
  };
}

function readPhoto(value: unknown): JournalPhoto | null {
  if (!isRecord(value)) return null;
  const creature = readCreature(value.creature);
  if (
    !creature ||
    typeof value.sizeCm !== "number" ||
    !Number.isFinite(value.sizeCm) ||
    value.sizeCm <= 0 ||
    value.sizeCm > 200 ||
    typeof value.photoUrl !== "string" ||
    !/^data:image\/(?:png|jpeg|webp);base64,/i.test(value.photoUrl) ||
    typeof value.id !== "number" ||
    !Number.isSafeInteger(value.id)
  ) {
    return null;
  }
  const slot = value.slot;
  if (slot !== null && (typeof slot !== "number" || !Number.isInteger(slot) || slot < 0 || slot > 5)) {
    return null;
  }
  if (!Array.isArray(value.stickers)) return null;
  const stickers: JournalPhoto["stickers"] = [];
  for (const sticker of value.stickers) {
    if (!isRecord(sticker)) continue;
    if (
      typeof sticker.emoji !== "string" ||
      sticker.emoji.length > 32 ||
      typeof sticker.x !== "number" ||
      !Number.isFinite(sticker.x) ||
      sticker.x < 0 ||
      sticker.x > 100 ||
      typeof sticker.y !== "number" ||
      !Number.isFinite(sticker.y) ||
      sticker.y < 0 ||
      sticker.y > 100 ||
      typeof sticker.angle !== "number" ||
      !Number.isFinite(sticker.angle) ||
      Math.abs(sticker.angle) > 360
    ) {
      continue;
    }
    stickers.push({ emoji: sticker.emoji, x: sticker.x, y: sticker.y, angle: sticker.angle });
  }
  return {
    creature,
    sizeCm: value.sizeCm,
    photoUrl: value.photoUrl,
    id: value.id,
    slot,
    stickers,
  };
}

function readSettings(value: unknown): { settings: GameSettings; repaired: boolean } | null {
  if (!isRecord(value)) return null;
  const settings: GameSettings = { ...DEFAULT_SETTINGS };
  let repaired = false;
  for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof GameSettings)[]) {
    const saved = key === "fogRange" ? value.fogRange ?? value.viewDistance : value[key];
    const fallback = DEFAULT_SETTINGS[key];
    if (typeof fallback === "boolean") {
      if (typeof saved === "boolean") Object.assign(settings, { [key]: saved });
      else repaired = true;
    } else if (key === "resolution") {
      if (saved === "1280x720" || saved === "1920x1080") settings.resolution = saved;
      else repaired = true;
    } else if (key === "qualityPreset") {
      if (saved === "Low" || saved === "Medium" || saved === "High" || saved === "Ultra") {
        settings.qualityPreset = saved;
      } else {
        repaired = true;
      }
    } else if (typeof saved === "number" && Number.isFinite(saved)) {
      const ranges: Partial<Record<keyof GameSettings, [number, number]>> = {
        master: [0, 1],
        music: [0, 1],
        sfx: [0, 1],
        ambience: [0, 1],
        fogRange: [0, 1],
        fov: [50, 90],
        compassScale: [0.6, 1.2],
        cameraSensitivity: [0, 1],
        defaultCastStrength: [0, 1],
      };
      const range = ranges[key] ?? [0, 1];
      if (saved >= range[0] && saved <= range[1]) Object.assign(settings, { [key]: saved });
      else repaired = true;
    } else {
      repaired = true;
    }
  }
  return { settings, repaired };
}

function readGame(value: unknown): { game: SavedGame; repaired: boolean } | null {
  if (!isRecord(value) || !Array.isArray(value.photos) || !Array.isArray(value.ownedItems)) return null;
  if (
    typeof value.fishCoins !== "number" ||
    !Number.isFinite(value.fishCoins) ||
    value.fishCoins < 0 ||
    value.fishCoins > Number.MAX_SAFE_INTEGER
  ) {
    return null;
  }
  const settingsResult = readSettings(value.settings);
  if (!settingsResult) return null;
  const photos = value.photos.map(readPhoto);
  const ownedItems = value.ownedItems.filter(
    (item): item is string => typeof item === "string" && item.length > 0 && item.length <= 64,
  );
  let repaired =
    settingsResult.repaired ||
    photos.some((photo) => photo === null) ||
    ownedItems.length !== value.ownedItems.length ||
    value.fishCoins !== Math.floor(value.fishCoins);
  const validPhotos = photos.filter((photo): photo is JournalPhoto => photo !== null);
  const usedSlots = new Set<number>();
  for (const photo of validPhotos) {
    if (photo.slot !== null && usedSlots.has(photo.slot)) {
      photo.slot = null;
      repaired = true;
    } else if (photo.slot !== null) {
      usedSlots.add(photo.slot);
    }
  }
  return {
    game: {
      photos: validPhotos,
      fishCoins: Math.floor(value.fishCoins),
      ownedItems: [...new Set(ownedItems)],
      settings: settingsResult.settings,
    },
    repaired,
  };
}

function parseStoredSave(raw: string): { game: SavedGame; migrated: boolean; repaired: boolean } | null {
  const parsed: unknown = JSON.parse(raw);
  if (!isRecord(parsed)) return null;
  if ("version" in parsed) {
    if (parsed.version !== SAVE_VERSION) return null;
    const result = readGame(parsed.data);
    return result ? { ...result, migrated: false } : null;
  }
  const result = readGame(parsed);
  return result ? { ...result, migrated: true } : null;
}

function envelope(game: SavedGame): string {
  return JSON.stringify({ version: SAVE_VERSION, savedAt: Date.now(), data: game });
}

export function loadSavedGame(storage: SaveStorage): SaveLoadResult {
  let current: string | null;
  try {
    current = storage.getItem(SAVE_KEY);
  } catch (error) {
    return { game: null, status: "unavailable", message: errorMessage(error) };
  }
  const hadCurrent = current !== null;
  if (current) {
    try {
      const parsed = parseStoredSave(current);
      if (parsed) {
        return {
          game: parsed.game,
          status: parsed.migrated ? "migrated" : "loaded",
          message: parsed.repaired ? "Some invalid saved entries were skipped." : undefined,
        };
      }
    } catch {
      current = null;
    }
  }

  try {
    const backup = storage.getItem(BACKUP_SAVE_KEY);
    if (backup) {
      const parsed = parseStoredSave(backup);
      if (parsed) {
        return { game: parsed.game, status: "recovered", message: "Recovered your last valid backup save." };
      }
    }
    for (const key of LEGACY_SAVE_KEYS) {
      const legacy = storage.getItem(key);
      if (!legacy) continue;
      const parsed = parseStoredSave(legacy);
      if (parsed) {
        return {
          game: parsed.game,
          status: "migrated",
          message: "Loaded and upgraded an older save.",
        };
      }
    }
  } catch (error) {
    return { game: null, status: "unavailable", message: errorMessage(error) };
  }
  if (hadCurrent) {
    return { game: null, status: "invalid", message: "The save could not be read. A new save was not written over it." };
  }
  return { game: null, status: "empty" };
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Browser storage is unavailable.";
}

function isQuotaError(error: unknown): boolean {
  return isRecord(error) &&
    (error.name === "QuotaExceededError" || error.code === 22 || error.code === 1014);
}

export function writeSavedGame(storage: SaveStorage, game: SavedGame): SaveWriteResult {
  let previous: string | null;
  try {
    previous = storage.getItem(SAVE_KEY);
  } catch (error) {
    return { ok: false, degraded: false, photosKept: game.photos.length, error: errorMessage(error) };
  }

  let serialized = envelope(game);
  let photosKept = game.photos.length;
  let degraded = false;
  try {
    storage.setItem(SAVE_KEY, serialized);
  } catch (error) {
    if (!isQuotaError(error)) {
      return { ok: false, degraded: false, photosKept, error: errorMessage(error) };
    }
    let photos = game.photos;
    while (photos.length > 0) {
      photos = photos.slice(0, Math.floor(photos.length / 2));
      const fallback = { ...game, photos };
      serialized = envelope(fallback);
      try {
        storage.setItem(SAVE_KEY, serialized);
        photosKept = photos.length;
        degraded = true;
        break;
      } catch (fallbackError) {
        if (!isQuotaError(fallbackError)) {
          return { ok: false, degraded: false, photosKept, error: errorMessage(fallbackError) };
        }
      }
    }
    if (!degraded) {
      return {
        ok: false,
        degraded: false,
        photosKept: 0,
        error: "Browser storage is full; free space before saving again.",
      };
    }
  }

  if (previous && previous !== serialized) {
    try {
      storage.setItem(BACKUP_SAVE_KEY, previous);
    } catch {
      // Keeping the new save is more important than refreshing a full-storage backup.
    }
  }
  return { ok: true, degraded, photosKept };
}
