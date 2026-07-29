/*
强制转换（显示转换）
自动转换（隐式转换）
*/

console.log(Number(123));
console.log(Number("123"));
console.log(Number("123abc"));
console.log(Number(""));
console.log(Number("[]"));
console.log(Number(true));
console.log(Number(false));

//Number转换的时候是很严格的，只要有一个字符无法转成数值，整个字符串就会被转为NaN

//parseInt与number相比就没有那么严格，parseInt函数逐个解析字符，遇到不能转换的字符就停下来
console.log(parseInt("123abc"));

console.log(String("123"));
console.log(String(1));
console.log(String(true));

console.log(typeof NaN);

/*
加（特殊）
为什么加法要区别对待，因为JS里+还可以用来拼接字符串
规则：
1.当一侧为String类型，被识别为字符串拼接，并会优先将另一侧转换为字符串类型
2.当一侧为number类型，另一侧为原始类型，则将原始类型转换为number类型
3.当一侧为number类型，另一侧为引用类型，将引用类型和number类型转换成字符串后拼接
*/

console.log(
  1900 + true + 21.2 + null + undefined + "hello" + [] + null + 9 + false,
);
//NaNhellonull9false

//隐式转换表;
//原始对象     转为boolean       转为number      转为String
undefined;      
null;
true;
false;
0 / -0 / On;
NaN;
