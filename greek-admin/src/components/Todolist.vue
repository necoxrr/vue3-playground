<template>
    <span class="dustin">🗑</span>
    <div class="animation-wrap">
        <transition @before-enter="beforeEnter" @enter="enter" @after-enter="afterEnter">
            <div class="animate" v-show="animate.show">📋</div>
        </transition>
    </div>
    <div>
        <input type="text" v-model="title" @keydown.enter="addTodo" />
        <button v-if="active < all" @click="clear">清理</button>

        <ul v-if="todos.length">
            <transition-group name="fs-ne" tag="ul">
                <li v-for="(todo, i) in todos" :key="todo.title">
                    <input type="checkbox" v-model="todo.done" />
                    <span :class="{ done: todo.done }"> {{ todo.title }}</span>
                    <span class="remove-btn" @click="removeTodo($event, i)">❌</span>
                </li>
            </transition-group>
        </ul>
        <div v-else>暂无数据</div>

        <div>
            全选<input type="checkbox" v-model="allDone" />
            <span> {{ active }} / {{ all }} </span>
        </div>
    </div>
    <transition name="mode">
        <div class="info-wrapper" v-if="showModal">
            <div class="info">
                你还什么都没有输入呢！
            </div>
        </div>
    </transition>
</template>

<script setup>
import { ref, computed, watchEffect, reactive ,watch} from "vue";
let showModal = ref(false);
let title = ref("");

function useStorage(name, value = []) {
    let data = ref(JSON.parse(localStorage.getItem(name)) || value)
    watchEffect(() => {
        localStorage.setItem(name, JSON.stringify(data.value))
    })
    return data;
}

// let todos = ref(JSON.parse(localStorage.getItem('todos')||'[]'))
let todos = useStorage('todos', [])
function addTodo() {
    if (!title.value) {
        showModal.value = true;
        setTimeout(() => {
            showModal.value = false;
        }, 1500)
        return;
    }
    todos.value.push({
        title: title.value,
        done: false,
    })
    title.value = '';
}
// 状态
let animate = reactive({
    show: false,
    el: null
})
// 单项移除
function removeTodo(e, i) {
    animate.el = e.currentTarget;
    animate.show = true;
    todos.value.splice(i, 1)
}
// 动画开始之前---获取位置->计算位移->笔记图标到达这个位置
function beforeEnter(el) {
    let dom = animate.el;
    let rect = dom.getBoundingClientRect();
    console.log(rect.left,rect.top);

    let x = window.innerWidth - rect.left - 60;
    let y = rect.top - 10;

    el.style.transform = `translate(-${x}px,${y}px)`
}
// 开始
function enter(el, done) {
    document.body.offsetHeight;//强制浏览器刷新
    el.style.transform = `translate(0,0)`;
    el.addEventListener('transitionend', done)
}
// 动画结束
function afterEnter(e) {
    animate.show = false;
    e.style.display = 'none';
}
function clear() {
    todos.value = todos.value.filter((v) => !v.done);
}
let active = computed(() => {
    return todos.value.filter((v) => !v.done).length;
});
let all = computed(() => todos.value.length);
let allDone = computed({
    get: function () {
        return active.value === 0;
    },
    set: function (value) {
        todos.value.forEach((todo) => {
            todo.done = value;
        });
    },
});
watch(() => animate.show, (val) => {
  console.log('show变化:', val)
})

</script>
<style >
.info-wrapper {
    position: fixed;
    top: 20px;
    width: 200px;
}

.info {
    padding: 20px;
    color: white;
    background: #d88986;
}

/* 提示没有输入任何任务 */
.mode-enter-from {
    opacity: 0;
    transform: translateY(-60px);
}

.mode-enter-active {
    transition: all 0.3s ease;
}

.mode-leave-to {
    opacity: 0;
    transform: translateY(-60px);
}

.mode-leave-active {
    transition: all 0.3s ease;
}

/* 多项列表的动画 */
.fs-ne-move {
    transition: transform 0.8s ease;
}

.fs-ne-enter-active,
.fs-ne-leave-active {
    transition: all 1s ease;
}

.fs-ne-enter-from,
.fs-ne-leave-to {
    opacity: 0;
    transform: translateX(30px);
}

/* 删除的选项飞向垃圾桶*/
.dustin {
    position: fixed;  
    right: 10px;            
    font-size: 50px;   
    z-index: 100;    
    cursor: pointer; 
}

.animation-wrap .animate {
    position: fixed;
    font-size: 20px;   /* 图标大小，可调 */
    right: 10px;
    z-index: 100;
    transition: all 1s ease;

}
</style>