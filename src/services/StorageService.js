// Clase abstracta (Base)
class StorageProvider {
  save(data) { throw new Error("Método no implementado"); }
  load() { throw new Error("Método no implementado"); }
}

// Implementación 1: LocalStorage (Requisito 2.1.4)
export class LocalStorageProvider extends StorageProvider {
  save(data) {
    localStorage.setItem('mis_datos', JSON.stringify(data));
  }
  load() {
    const data = localStorage.getItem('mis_datos');
    return data ? JSON.parse(data) : [];
  }
}

// Implementación 2: Memoria/JSON (Simulación)
export class JsonProvider extends StorageProvider {
  save(data) { console.log("Simulando guardado en JSON...", data); }
  load() {
    return [
      { id: 1, nombre: "Ejemplo Base", tipo: "Test", rareza: "Común" }
    ];
  }
}