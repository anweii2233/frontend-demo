/*
1.作用域：全局、函数、块级作用域
2.变量提升：声明被提升，初始化为underfined
3.重复声明：允许
4.可变性：可以重新赋值

ES6之前只有var

var的痛点
1.在声明前访问，不报错，值为underfined
2.违反编码直觉，容易导致bug 
3.缺乏块级作用域
if、for循环块内的变量会泄露到外部


let和const的区别只有可变性，就是let是可以重新赋值但是const不可变
注意点：const和引用类型引用对象，对象属性可以改变
比如:
const obj = {name:'react'}
const obj = 'vue';      //'vue'

obj = {};  //TypeError!

引用是恒定的，不能指向另外一个地址
*/

// var A = 10;
// console.log(A);


function test(){
    console.log(A);
    var A = 20;
    console.log(A);

    if(true){
        var A = 30;
        console.log(A);
    }

    console.log(A);
}

// test();


function letTest(){
    // console.log(A);   暂时性死区，TDZ  
    let A = 20;
    console.log(A);

    if(true){
        let A = 30;
        console.log(A);
    }

    console.log(A);

}
letTest();



暂时性死区：
适用于let和const，从作用域开始，到变量声明let和const...结束
在此区域内访问变量，抛出ReferenceError

在全局作用域表现不同
var在全局作用域声明，会成为window的属性
var globalVer = 'hello';
console.log(window.globalVer);//'hello'


let和const在全局作用域声明，不会成为window的属性


开发最佳实践：
1.使用let和const       const：增加代码可预见性
                       let：当变量需要重新赋值时，比如循环计数器、状态切换
2.告别var




面试回答：
1.作用域
var：函数作用域
let和const：块级作用域
解决了var在if、for循环中的变量泄露问题。让代码更健壮

2.变量提升
var存在变量提升，var变量会提升到作用域顶部，并且初始化为underfined
let和const：不存在变量提升，但是有存在暂时性死区，在声明前访问，直接抛出ReferenceError，更安全更符合预期

var可重新声明，可重新赋值
let不可作用域中声明，可重新赋值
const不能重新声明不能重新赋值
const对引用类型（（数组、对象））的属性可以重新赋值，但是如果obj要改变就会报TypeError
