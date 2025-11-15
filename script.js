var button=document.querySelector("button")
var span1=document.querySelector("h1 span")
var span2=document.querySelector("h2 span")
var main=document.querySelector("main")

var arr=[
    {
        name:"IRON MAN",image:"https://i.pinimg.com/736x/cc/1b/e9/cc1be940386ef939e7be90f40f0d9cb0.jpg",attribute:'KNOWLEDGE'
    },
    {
        name:"THOR",image:"https://i.pinimg.com/1200x/1b/f5/ed/1bf5edfee752c9f392bab58b3c715dbc.jpg",attribute:'THUNDER GOD'
    },
    {
        name:"HULK",image:"https://i.pinimg.com/1200x/6d/5b/9f/6d5b9ffce5dc6b427ef8e66ea08acfb5.jpg",attribute:'POWER'
    }
]
let index=0
span1.textContent=arr[index].name
span2.textContent=arr[index].attribute
main.style.background=`url(${arr[index].image})`
main.style.backgroundSize='cover'
index++

document.querySelector("button").addEventListener("click",()=>{
    index=index%arr.length
    span1.textContent=arr[index].name
    span2.textContent=arr[index].attribute
    main.style.background=`url(${arr[index].image})`
    main.style.backgroundSize='cover'
    index++
})