//string类型可以用cancat、+、${}拼接
//字符串常用的操作方法归纳为增、删、改、查，需要知道字符串的特点是一旦创建了，就不可变
//这里增的意思并不是说直接增添内容，而是创建字符串的一个副本，再进行操作
/*
所有 “增 / 删 / 改” 操作，都不会碰原来的字符串，流程是：
复制原字符串完整内容，生成一份全新副本
在副本上做拼接、截取、替换
返回新副本，原来的字符串完全不变
*/
let init = "nihao";
let result = init.concat("ya");
let result2 = init + "wa";
let result3 = `${init}wa`;

console.log(result);
console.log(result2);
console.log(result3);

//删：「截取返回新字符串」，原字符串不会变
/*
slice (start, end) 【最推荐，数组也能用】
语法：str.slice(起始下标, 结束下标)
截取范围：[start, end) 包含 start，不包含 end
end 省略：截取到末尾
支持负数：倒数计数
*/
const res1 = "abcdef";
res1.slice(0, 1); // 'a'
res1.slice(2); // 'cdef'
res1.slice(-3); // 'def'
res1.slice(-4, -1); // 'cde'
res1.slice(0, -2); // 'abcd'

//改：不是改变原字符串，而是创建字符串的一个副本，再进行操作
/*
常见的有：

trim()、trimLeft()、trimRight()  删除前、后或前后所有空格符，再返回新的字符串

repeat()接收一个整数参数，表示要将字符串复制多少次，然后返回拼接所有副本后的结果

padStart()、padEnd()复制字符串，如果小于指定长度，则在相应一边填充字符，直至满足长度条件

toLowerCase()、 toUpperCase()大小写转化

*/

let stringValue = " hello world ";
let trimmedStringValue = stringValue.trim();
console.log(stringValue); // " hello world "
console.log(trimmedStringValue); // "hello world"
//————————————————————————————————————————————————————————————————

let stringValue = "na ";
let copyResult = stringValue.repeat(2); // na na
//————————————————————————————————————————————————————————————————

let stringValue = "foo";
console.log(stringValue.padStart(6)); // " foo"
console.log(stringValue.padStart(9, ".")); // "......foo"
//————————————————————————————————————————————————————————————————
let stringValue = "hello world";
console.log(stringValue.toUpperCase()); // "HELLO WORLD"
console.log(stringValue.toLowerCase()); // "hello world"

//查
let check = "abcdefg";
console.log(typeof check);
console.log(check.indexOf("a"));

//转换方法   split
let str = "12+23+34";
let arr = str.split("+"); // [12,23,34]

/*
模板匹配方法
 */
let s = "nihaoya";
let res = s.replace("nihao", "");
console.log(res);
