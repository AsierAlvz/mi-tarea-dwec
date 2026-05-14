import { LocalStorageProvider, JsonProvider } from './StorageService';

export class StorageFactory {
  static createStorage(type) {
    switch (type) {
      case 'LOCAL': return new LocalStorageProvider();
      case 'JSON': return new JsonProvider();
      default: throw new Error("Tipo de factoría no soportada");
    }
  }
}