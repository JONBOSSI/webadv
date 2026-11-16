var cars=["volsvagen","bmw","mercides"]
var i;
var text="";
for(var i=0;i< cars.length;i++){
    text+= cars[i] +"  ";
}



console.log(text)

var j;
var text2="vlera e j eshte ";
for(var j=1;j<=6;j++){
    text2+= [j] +"  ";
}

console.log(text2)


var person ={
    Name: "jon" ,
    lastName: "Reci" ,
    age:  12
}






var text3="";
var x;
for(x in person){
    text3 +=person[x]+""
}
console.log(text3)


var names=["Jon","Omer","Diar"]
var o;
for(o of names ){

document.write(o +"<br>") 
}
var text=["a","v","q","s","c","r","f","p","t",]
var l;
for(l of text)
    document.write(l +"<br>")

let n=0;

do{

    n+=1;
     console.log(n)
}while(n<5)

   let e=0;
   let r=0;
while(e<3){
e++;
r+=e;
console.log(e)
}
var laptops =['Apple','Lenovo','Dell',"Thinkpad"]
var z;
for( x=0;z<laptops.length;x++){
console.log(laptops[z])
}