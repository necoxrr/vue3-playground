import { inject, reactive } from "vue";
const STORE_KEY = '__store__';//标记数据键---用于区分
// 获取Store的实例
function useStore() {
    return inject(STORE_KEY);
}
// 创建Store的实例
function createStore(option) {
    return new Store(option)
}
// 
class Store {
    constructor(option) {
        this.$option = option
        this._state = reactive({
            data: option.state()
        })
        this._mutations = option.mutations;

    }
    get state() {
        return this._state.data;
    }
    commit = (type, payload) => { 
        const entry = this._mutations[type]
        entry && entry(this.state, payload) 
    }
    install(app) {
 
        app.provided(STORE_KEY, this)
    }
}



export { createStore, useStore }
