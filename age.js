numx = document.getElementById("age")
button = document.getElementById("submitbutton")
result = document.getElementById("result")
button.addEventListener("click",function () {
    x = numx.value
    if (x <18)
        result.textContent="L u a child nerd"
    else if (x == 69)
        result.textContent="funny number"
    else if (x > 1000)
        result.textContent="ggs ur cooked"
    else if (x >=75)
        result.textContent="i hope your day sucks"
    else if (x <= 36)
        result.textContent="36 is a bad number"
    else
        result.textContent="haha imagine being " + x + " years old"
})
