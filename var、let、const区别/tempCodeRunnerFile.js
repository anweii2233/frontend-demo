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