import { type DummyProfile, type InsertDummyProfile } from "@shared/schema";

export interface IStorage {
  getProfiles(): Promise<DummyProfile[]>;
}

export class MemStorage implements IStorage {
  private profiles: DummyProfile[];

  constructor() {
    this.profiles = [];
  }

  async getProfiles(): Promise<DummyProfile[]> {
    return this.profiles;
  }
}

export const storage = new MemStorage();