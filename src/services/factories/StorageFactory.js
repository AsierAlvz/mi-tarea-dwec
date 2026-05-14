import { LocalStorageService, JsonService } from '../storage/DataService';

export class StorageFactory {
  static getStorage(type) {
    if (type === 'LOCAL') return new LocalStorageService();
    if (type === 'JSON') return new JsonService();
    return null;
  }
}