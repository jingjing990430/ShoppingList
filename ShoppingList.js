// 1.数据与变量
let shoppingList=["milk","egg","bread"];
console.log(shoppingList);
// 2.数组应用
shoppingList.push("orange","apple");
console.log(shoppingList);
shoppingList.pop();
console.log(shoppingList);
// 3.条件与循环
shoppingList.push("veg","meat");
function checkCartFull(list){
    if(list.length>5){
        console.log("你的购物车满了");
    }
    let i=0;
    while(i<list.length){
        console.log(`${i+1}.${list[i]}`);
        i++;
    }
}
checkCartFull(shoppingList);
// 4.函数与对象
function isInshoppingList(list,item){
    return list.includes(item);
}
console.log("是否包含苹果",isInshoppingList(shoppingList,"apple"));
console.log("是否包含牛奶",isInshoppingList(shoppingList,"milk"));

let item={
    name:"apple",
    price:5,
    quantity:4
}
console.log(item);







