<script setup>
import { ref, onMounted, computed } from 'vue'; // Añadimos computed para los filtros
import { StorageFactory } from './services/StorageFactory';
import { Coleccionable } from './models/Coleccionable';
import ListaItems from './components/ListaItems.vue'; // Importamos el nuevo componente

// Instanciamos la factoría
const storage = StorageFactory.createStorage('LOCAL');

// --- ESTADO ---
const items = ref([]);
const nuevoNombre = ref('');
const nuevoTipo = ref('Figura'); // Nuevo: Selector de tipo
const nuevaRareza = ref('Común'); // Nuevo: Selector de rareza

// --- LÓGICA ---
onMounted(() => {
  items.value = storage.load();
});

const agregarItem = () => {
  if (!nuevoNombre.value) return;
  
  // Usamos los valores de los selectores dinámicos
  const nuevo = new Coleccionable(null, nuevoNombre.value, nuevoTipo.value, nuevaRareza.value);
  
  items.value.push(nuevo);
  storage.save(items.value);
  
  // Resetear formulario
  nuevoNombre.value = '';
  nuevoTipo.value = 'Figura';
  nuevaRareza.value = 'Común';
};

const borrarItem = (id) => {
  items.value = items.value.filter(i => i.id !== id);
  storage.save(items.value);
};

// Retoque extra: Contador dinámico
const totalItems = computed(() => items.value.length);
</script>

<template>
  <main class="app-container">
    <header>
      <h1>🏆 Mi Colección Pro</h1>
      <p v-if="totalItems > 0">Tienes <strong>{{ totalItems }}</strong> objetos en tu inventario.</p>
      <p v-else>Tu colección está vacía. ¡Empieza ahora!</p>
    </header>
    
    <section class="form-box">
      <input 
        v-model="nuevoNombre" 
        placeholder="Nombre del objeto..." 
        @keyup.enter="agregarItem" 
      />
      
      <select v-model="nuevoTipo">
        <option value="Figura">Figura</option>
        <option value="Carta">Carta</option>
        <option value="Videojuego">Videojuego</option>
        <option value="Comic">Cómic</option>
      </select>

      <select v-model="nuevaRareza">
        <option value="Común">Común</option>
        <option value="Raro">Raro</option>
        <option value="Épico">Épico</option>
        <option value="Legendario">Legendario</option>
      </select>

      <button @click="agregarItem" :disabled="!nuevoNombre">Añadir</button>
    </section>

    <ListaItems :items="items" @borrar="borrarItem" />
    
  </main>
</template>

<style scoped>
.app-container { 
  padding: 2rem; 
  max-width: 650px; 
  margin: 0 auto; 
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

header {
  margin-bottom: 2rem;
  border-bottom: 2px solid #42b883;
  padding-bottom: 1rem;
}

.form-box { 
  display: flex; 
  flex-wrap: wrap;
  gap: 10px; 
  margin-bottom: 30px; 
  background: #f4f4f4;
  padding: 15px;
  border-radius: 12px;
}

input { flex: 2; min-width: 150px; }
select { flex: 1; min-width: 100px; }

button {
  background-color: #42b883;
  color: white;
  border: none;
  font-weight: bold;
  transition: all 0.3s ease;
}

button:hover:not(:disabled) {
  background-color: #33a06f;
  transform: translateY(-2px);
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>