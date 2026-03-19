<template>
    <p>1.css动画</p>
    <div class="changeWidth" :style="{ width: width + 'px' }"></div>
    <button @click="change">click</button>
    <p>2.vue3动画</p>
    <button @click="xianshi">click</button>
    <transition name="move">
        <h2 v-if="xian">你好,vue3</h2>
    </transition>


</template>
<script setup>
import { ref } from 'vue'
let xian = ref(true);
// let width = ref(100);
function change() {
    width.value += 100;
}
function xianshi() {
    xian.value = !xian.value;
}
</script>
<style>
.changeWidth {
    background-color: aqua;
    width: 30px;
    height: 30px;
    /* transition: width 1s linear; */
    position: relative;
    animation: move 1s linear infinite;
}

@keyframes move {
    0% {
        left: 0px;
    }

    50% {
        left: 200px
    }

    ;

    100% {
        left: 0px
    }
}
/* vue3动画过渡 */
.move-enter-active,
.move-leave-active{
    transition: opacity 0.5s linear;
}
.fade-enter-from,
.fade-leave-to{
    opacity: 0;
}
</style>