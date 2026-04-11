<template>
    <button @click="add">{{count}}</button>
</template>
<script setup>
import { computed } from 'vue';
import {useStore} from '../store/gvuex'
let store=useStore();
let count=computed(()=>store.state.count)
function add(){
    store.commit('add')
}
</script>
<style>
button{
    width: 100px;
    height: 50px;
}
</style>