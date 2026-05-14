// Clase base que define qué debe hacer cualquier servicio de datos
export class DataService {
  getData() { throw new Error("Método no implementado"); }
  saveData(data) { throw new Error("Método no implementado"); }
}

// Implementación para LocalStorage
export class LocalStorageService extends DataService {
  getData() {
    const data = localStorage.getItem('coleccion');
    return data ? JSON.parse(data) : [];
  }
  saveData(data) {
    localStorage.setItem('coleccion', JSON.stringify(data));
  }
}

// Implementación para JSON/Memoria (Simulado)
export class JsonService extends DataService {
  getData() {
    return [
      { id: 1, nombre: 'Item Base', categoria: 'General', cantidad: 1 }
    ];
  }
  saveData(data) { console.log("Guardado en JSON simulado", data); }
}