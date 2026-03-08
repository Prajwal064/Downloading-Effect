let btn = document.querySelector("button")
let grow = 0
let h2 = document.querySelector("h2")



let inner = document.querySelector(".inner")
btn.addEventListener("click",function(){
     btn.style.pointerEvents= "none"
    let num =50 +  Math.floor(Math.random()*50)
    console.log(num)
  let a =  setInterval(function(){
        grow++
        h2.innerHTML = grow+'%'
        inner.style.width = grow + '%'
    },num)



    setTimeout(function(){
        clearInterval(a)
        btn.innerHTML = 'Downloaded'
       
        btn.style.opacity = 0.5

    },num*100)
    console.log("Downloaded in", num/10 ,"seconds")
})

