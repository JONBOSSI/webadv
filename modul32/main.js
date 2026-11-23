var text ="the best shcool in prishtina digital school 88";
var result= text.search(/digital school/);
document.getElementById("result2").innerHTML=result;


var result3= text.replace(/digital school/,"Mitrush Kuteli");

document.getElementById("result3").innerHTML=result3;

var text2="abcdef";
var regex=new RegExp('abc')
document.getElementById("result4").innerHTML=regex.test(text);


var regex2= /school/g;
document.getElementById("result5").innerHTML=text.match(regex2);

var regex3= /[0-9]/g;
document.getElementById("result6").innerHTML=text.match(regex3)

var regex4= /(top|best|school)/g;
document.getElementById("result7").innerHTML=text.match(regex4)

var regex5= /\s/g;
document.getElementById("result8").innerHTML=text.match(regex5)

var regex6= /\d/g;
document.getElementById("result9").innerHTML=text.match(regex6)

var regex7= /e+/g;
document.getElementById("result10").innerHTML=text.match(regex7)