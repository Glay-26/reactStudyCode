import { combineReducers } from "redux"
function findGoods(arr, newGoods) {
    let _index = -1;
    arr.forEach((item, index) => {
        if (item.name == newGoods.name) {
            _index = index;
        }
    })
    return _index;
}
function reducer(state = [], action) {
    let _index = findGoods(state, action.goods)
    let _arr = [];
    switch (action.type) {
        case "addGoods":
            if (_index == -1) {
                _arr = [...state];
                _arr.push(action.goods);
            }
            return _arr;
        case "removeGoods":
            _arr = [...state];
            _arr.splice(_index, 1);
            return _arr;
        default:
            return [...state];
    }
}
function reducer2(state = 0, action) {
    switch (action.type) {
        case "add":

            return state++;
        case "minus":

            return state--;
        default:
            return state;
    }
}

export default combineReducers({ reducer, reducer2 })