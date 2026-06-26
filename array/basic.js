const arr = [1, 2, 3];
arr.push(4); // 尾部添加，原数组变更 → [1,2,3,4]
console.log(arr);

arr.unshift(8); // 头部添加，原数组变更 → [8,1,2,3,4]
console.log(arr);

arr.shift(); // 删除头部第一项，原数组变更 → [1,2,3,4]
console.log(arr);

arr.pop(); // 删除尾部最后一项，原数组变更 → [1,2,3]
console.log(arr);

arr.slice(0, 2); // 重点：slice**只返回新数组，不会改动arr本身**
console.log(arr); // 原数组依旧是 [1,2,3]

arr.splice(1); //删除下标1后面所有元素
console.log(arr);

//去重reduce、map、filter、set
