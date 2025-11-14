var inc=document.querySelector('#inc')
var res=document.querySelector('#res')
var dec=document.querySelector('#dec')
var p=document.querySelector('p')

var a=0

inc.addEventListener('click',function(){
    a++
    p.innerHTML=a
})
res.addEventListener('click',function(){
    a=0
    p.innerHTML=a
})
dec.addEventListener("click",function(){
    if(a>0)  a--

   
    p.innerHTML=a
})
