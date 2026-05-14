<script setup>
defineProps(['items']);
defineEmits(['borrar']);
</script>

<template>
  <TransitionGroup name="list" tag="ul" class="listado">
    <li v-for="item in items" :key="item.id" class="item-card">
      <div class="info">
        <strong>{{ item.nombre }}</strong>
        <span>{{ item.tipo }} — <span class="badge">{{ item.rareza }}</span></span>
      </div>
      <button @click="$emit('borrar', item.id)" class="btn-delete">Eliminar</button>
    </li>
  </TransitionGroup>
</template>

<style scoped>
.list-enter-active, .list-leave-active { transition: all 0.5s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateX(30px); }

.item-card {
  background: #f9f9f9;
  margin: 10px 0;
  padding: 15px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.badge { font-size: 0.7rem; background: #e0e0e0; padding: 2px 6px; border-radius: 4px; }
.btn-delete { background: #ff4d4d; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; }
</style>