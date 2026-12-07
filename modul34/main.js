function printNames(){
document.write("John");
document.write("<br>");
setTimeout(function(){document.write("Ana")},3000)
document.write("Elsa")

}
printNames()


var colors=["Black","Green","Black","Purple"]
function changeBgColor(){
 document.querySelector('body').style.background=  colors[Math.floor(Math.random()*colors.length)]   
}

var names=["Jon","Diar","Tana","Elsa"]
function changeNames(){
    document.querySelector('p').innerHTML=names[Math.floor(Math.random()*names.length)]
}


setInterval(changeBgColor(),1000)

setInterval(changeNames(),1000)

var circle= document.getElementById("circle")
function showCircle(){
circle.style.display='block'
}
circle.onclick=function(){
    circle.style.display='none'
    setTimeout(showCircle,1000)
}







