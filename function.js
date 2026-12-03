function student()
{
    console.log("yahiya");
}
student();

function add(a,b){
    return a+b;
}
 const result=add(10,20);
 console.log(result);

function sub(a,b){
    return a-b;
}
const result=sub(39,29);
console.log(result);

function multi(a,b){
        return "Even";
    }else{
        return "Odd";
    }
}
console.log(check(6));
console.log(check(3));

var a=[2,3,4,10,7,6,8]
function large(a){
    var max=a[0];
     for(var i=1;i<a.length;i++){
        if(a[i]>max){
            max=a[i];
        }
    }
    console.log("large no:",max)
}
large(a)

function result(mark)
{
    if(mark >= 35){
        console.log("pass");
}else{
      console.log("fail");
}
}
result(24)

function factorial(num){
  var result =1;
  for(var i=1;i<=num;i++){
    result=result*i;
  }
  console.log(result)
}
factorial(5)

function reverse(num) {

    var rev = 0;
    var original = num;

    while (num > 0) {
        var digit = num % 10;
        rev = rev * 10 + digit;
        num = Math.floor(num / 10);
    }

    console.log(rev);

     if (original === rev) {
        console.log("Palindrome Number");
    } else {
        console.log("Not a Palindrome Number");
    }
}

reverse(1234);
