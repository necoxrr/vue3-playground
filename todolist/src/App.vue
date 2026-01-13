<template>
  <div id="app">
    <h1>todos</h1>
    <input type="text" v-model="title" @keydown.enter="addTodo">
    <button v-if="active<all" @click="clear">清理</button>
    <ul v-if="todos.length">
      <li v-for="todo in todos">
        <input type="checkbox" v-model="todo.done">
        <span :class="{ done: todo.done }">{{ todo.title }}</span>
      </li>
    </ul>
    <div v-else>
      暂无数据
    </div>
    <div>
      全选<input type="checkbox" v-model="allDone">
      <span>{{ active }}/{{ all }}</span>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
const title = ref('');
const todos = ref([
  { title: '吃饭', done: true },
  { title: '睡觉', done: false }
]);
const active = computed(() => todos.value.filter(v => !v.done).length);
const all = computed(() => todos.value.length);
const allDone = computed({
  get() {
    return active.value === 0;
  },
  set(val) {
    todos.value.forEach(todo => {
      todo.done = val
    })
  }

})
const clear=()=>{
  todos.value=todos.value.filter(v=>!v.done);
}
const addTodo = () => {
  todos.value.push({
    title: title.value,
    done: false
  });

  title.value = "";
}
</script>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* input{
 
} */
button{
  display: inline-block;
}
ul {
  width: 500px;
  height: 250px;
  border: 2px solid gray;
  box-shadow: 5px 0 10px rgb(161, 161, 161);
}

ul li {
  list-style: none;
}

.done {
  text-decoration: line-through;
  color: gray;
}
</style>
