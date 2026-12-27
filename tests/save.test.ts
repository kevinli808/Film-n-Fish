import { describe, expect, it } from "vitest";
import {
  BACKUP_SAVE_KEY,
  DEFAULT_SETTINGS,
  LEGACY_SAVE_KEYS,
  SAVE_KEY,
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
};

describe("versioned save storage", () => {
  it("writes a versioned save and loads all settings", () => {
    const storage = new MemoryStorage();

    expect(writeSavedGame(storage, savedGame).ok).toBe(true);
    const stored = JSON.parse(storage.getItem(SAVE_KEY) ?? "null");
    expect(stored.version).toBe(2);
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
      ...savedGame,
      photos: [legacyPhoto],
      fishCoins: 875,
      settings: oldSettings,
    };
    storage.seed(LEGACY_SAVE_KEYS[0], JSON.stringify(legacyGame));

    const result = loadSavedGame(storage);

    expect(result.status).toBe("migrated");
    expect(result.game?.fishCoins).toBe(875);
    expect(result.game?.settings.fogRange).toBe(0.42);
    expect(result.game?.ownedItems).toEqual(["lucky_lure"]);
    expect(result.game?.photos).toEqual([legacyPhoto]);

    if (!result.game) throw new Error("Legacy save was not migrated.");
    const v2Storage = new MemoryStorage();
    expect(writeSavedGame(v2Storage, result.game).ok).toBe(true);
    const v2Save = JSON.parse(v2Storage.getItem(SAVE_KEY) ?? "null");
    expect(v2Save.version).toBe(2);
    expect(v2Save.data.photos).toEqual([legacyPhoto]);
  });

  it("recovers from a corrupt current save using the backup", () => {
    const storage = new MemoryStorage();
    const backup = JSON.stringify({ version: 2, savedAt: Date.now(), data: savedGame });
    storage.seed(SAVE_KEY, "{broken");
    storage.seed(BACKUP_SAVE_KEY, backup);

    expect(loadSavedGame(storage)).toMatchObject({ status: "recovered", game: savedGame });
  });

  it("keeps saving when photo data exceeds the storage quota", () => {
    const storage = new MemoryStorage(1200);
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

    const result = writeSavedGame(storage, { ...savedGame, photos: [{ ...photo, id: 123 }, { ...photo, id: 456 }] });

    expect(result.ok).toBe(true);
    expect(result.degraded).toBe(true);
    expect(result.photosKept).toBeLessThan(2);
    expect(loadSavedGame(storage).game?.fishCoins).toBe(savedGame.fishCoins);
  });
});
