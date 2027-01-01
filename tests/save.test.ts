import { describe, expect, it } from "vitest";
import {
  BACKUP_SAVE_KEY,
  DEFAULT_SETTINGS,
  EMPTY_DUELS,
  SAVE_KEY,
  SAVE_VERSION,
  type SaveStorage,
  loadSavedGame,
  writeSavedGame,
} from "../src/app/save";

class MemoryStorage implements SaveStorage {
  private readonly values = new Map<string, string>();

  constructor(private readonly limit = Number.POSITIVE_INFINITY) {}

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    const otherValueLength = [...this.values.entries()]
      .filter(([savedKey]) => savedKey !== key)
      .reduce((length, [, savedValue]) => length + savedValue.length, 0);
    if (otherValueLength + value.length > this.limit) {
      throw Object.assign(new Error("Storage full"), { name: "QuotaExceededError" });
    }
    this.values.set(key, value);
  }

  seed(key: string, value: string): void {
    this.values.set(key, value);
  }
}

const savedGame = {
  photos: [],
  fishCoins: 125,
  ownedItems: ["lucky_lure"],
  settings: { ...DEFAULT_SETTINGS },
  duels: EMPTY_DUELS,
};

describe("versioned save storage", () => {
  it("writes a versioned save and loads all settings", () => {
    const storage = new MemoryStorage();

    expect(writeSavedGame(storage, savedGame).ok).toBe(true);
    const stored = JSON.parse(storage.getItem(SAVE_KEY) ?? "null");
    expect(stored.version).toBe(SAVE_VERSION);
    expect(loadSavedGame(storage)).toMatchObject({ status: "loaded", game: savedGame });
  });

  it("migrates the existing flat v1 save without losing player progress", () => {
    const storage = new MemoryStorage();
    const oldSettings: Record<string, unknown> = { ...DEFAULT_SETTINGS, viewDistance: 0.42 };
    delete oldSettings.fogRange;
    const legacyPhoto = {
      creature: {
        id: "sunset_guppy",
        name: "Sunset Guppy",
        rarity: "common" as const,
        flavor: "Tiny and bright.",
        weight: 0.28,
      },
      sizeCm: 8.5,
      photoUrl: "data:image/png;base64,SGVsbG8=",
      id: 123,
      slot: 2,
      stickers: [{ emoji: "⭐", x: 50, y: 45, angle: -8 }],
    };
    const legacyGame = {
      photos: [legacyPhoto],
      fishCoins: 875,
      ownedItems: savedGame.ownedItems,
      settings: oldSettings,
    };
    storage.seed("shutter-pond-save-v1", JSON.stringify(legacyGame));

    const result = loadSavedGame(storage);

    expect(result.status).toBe("migrated");
    expect(result.game?.fishCoins).toBe(875);
    expect(result.game?.settings.fogRange).toBe(0.42);
    expect(result.game?.ownedItems).toEqual(["lucky_lure"]);
    expect(result.game?.photos).toEqual([legacyPhoto]);
    expect(result.game?.duels).toEqual(EMPTY_DUELS);

    if (!result.game) throw new Error("Legacy save was not migrated.");
    const upgradedStorage = new MemoryStorage();
    expect(writeSavedGame(upgradedStorage, result.game).ok).toBe(true);
    const upgradedSave = JSON.parse(upgradedStorage.getItem(SAVE_KEY) ?? "null");
    expect(upgradedSave.version).toBe(SAVE_VERSION);
    expect(upgradedSave.data.photos).toEqual([legacyPhoto]);
  });

  it("prefers the v2 save over an older v1 save", () => {
    const storage = new MemoryStorage();
    storage.seed("shutter-pond-save-v1", JSON.stringify(savedGame));
    storage.seed("film-n-fish-save-v2", JSON.stringify({ version: 2, data: {
      fishCoins: 42, ownedItems: ["cozy_blanket"], photos: [], settings: DEFAULT_SETTINGS,
    } }));
    expect(loadSavedGame(storage)).toMatchObject({ status: "migrated", game: {
      fishCoins: 42, ownedItems: ["cozy_blanket"], duels: EMPTY_DUELS,
    } });
  });

  it("reloads debt, bait, gear held by a species, and its record", () => {
    const storage = new MemoryStorage();
    const game = { ...savedGame, fishCoins: -18, duels: {
      bait: 2, stolenItems: { cozy_blanket: "mossy_turtle" },
      advantages: { extra_life: 1, slow_ai: 0, peek: 3 },
      records: { mossy_turtle: { wins: 0, losses: 1, draws: 2 } },
      lastGames: { mossy_turtle: "whack", soggy_frog: "memory" },
    } };
    expect(writeSavedGame(storage, game).ok).toBe(true);
    expect(loadSavedGame(storage)).toMatchObject({ status: "loaded", game });
  });

  it.each(["film-n-fish-save-v3", "film-n-fish-save-v3-backup"])("migrates %s with empty advantage stock", key => {
    const storage = new MemoryStorage();
    storage.seed(SAVE_KEY, "{broken");
    storage.seed(BACKUP_SAVE_KEY, "{broken");
    storage.seed(key, JSON.stringify({ version: 3, data: {
      ...savedGame, fishCoins: -15, duels: {
        bait: 2, stolenItems: { cozy_blanket: "mossy_turtle" },
        records: { mossy_turtle: { wins: 0, losses: 1, draws: 0 } }, lastGames: { mossy_turtle: "tug" },
      },
    } }));
    expect(loadSavedGame(storage)).toMatchObject({ status: "migrated", game: { fishCoins: -15, duels: {
      bait: 2, advantages: EMPTY_DUELS.advantages, stolenItems: { cozy_blanket: "mossy_turtle" },
      records: { mossy_turtle: { losses: 1 } }, lastGames: { mossy_turtle: "tug" },
    } } });
  });

  it("defaults missing or invalid stock and ignores unknown supplies", () => {
    const storage = new MemoryStorage();
    storage.seed(SAVE_KEY, JSON.stringify({ version: SAVE_VERSION, data: {
      ...savedGame, duels: { bait: 2, advantages: { extra_life: -1, slow_ai: 1.5, peek: 2, other: 20 } },
    } }));
    expect(loadSavedGame(storage).game?.duels).toEqual({ ...EMPTY_DUELS, bait: 2, advantages: { extra_life: 0, slow_ai: 0, peek: 2 } });
  });

  it("recovers from a corrupt current save using the backup", () => {
    const storage = new MemoryStorage();
    const backup = JSON.stringify({ version: 2, savedAt: Date.now(), data: savedGame });
    storage.seed(SAVE_KEY, "{broken");
    storage.seed(BACKUP_SAVE_KEY, backup);

    expect(loadSavedGame(storage)).toMatchObject({ status: "recovered", game: savedGame });
  });

  it("does not replace a valid backup with a corrupt main save", () => {
    const storage = new MemoryStorage();
    const backup = JSON.stringify({ version: SAVE_VERSION, savedAt: Date.now(), data: savedGame });
    storage.seed(SAVE_KEY, "{broken");
    storage.seed(BACKUP_SAVE_KEY, backup);

    expect(writeSavedGame(storage, { ...savedGame, fishCoins: 99 }).ok).toBe(true);
    expect(storage.getItem(BACKUP_SAVE_KEY)).toBe(backup);
  });

  it("clamps legacy fish sizes to the species range while loading", () => {
    const storage = new MemoryStorage();
    const photo = {
      creature: {
        id: "sunset_guppy",
        name: "Sunset Guppy",
        rarity: "common" as const,
        flavor: "Tiny and bright.",
        weight: 0.28,
      },
      sizeCm: 25.5,
      photoUrl: "data:image/png;base64,SGVsbG8=",
      id: 123,
      slot: null,
      stickers: [],
    };
    storage.seed(SAVE_KEY, JSON.stringify({ version: SAVE_VERSION, data: { ...savedGame, photos: [photo] } }));

    expect(loadSavedGame(storage)).toMatchObject({
      status: "loaded",
      message: "Some invalid saved entries were skipped.",
      game: { photos: [{ sizeCm: 13 }] },
    });
  });

  it("keeps saving when photo data exceeds the storage quota", () => {
    const storage = new MemoryStorage(1600);
    const creature = {
      id: "sunset_guppy",
      name: "Sunset Guppy",
      rarity: "common" as const,
      flavor: "Tiny and bright.",
      weight: 0.28,
    };
    const photo = {
      creature,
      sizeCm: 8,
      photoUrl: `data:image/png;base64,${"A".repeat(400)}`,
      id: 123,
      slot: null,
      stickers: [],
    };

    const result = writeSavedGame(storage, { ...savedGame, photos: [{ ...photo, id: 456 }, { ...photo, id: 123 }] });

    expect(result.ok).toBe(true);
    expect(result.degraded).toBe(true);
    expect(result.photosKept).toBe(1);
    expect(loadSavedGame(storage).game?.fishCoins).toBe(savedGame.fishCoins);
    expect(loadSavedGame(storage).game?.photos.map(savedPhoto => savedPhoto.id)).toEqual([456]);
  });
});
