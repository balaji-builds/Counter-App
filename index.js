const decreaseBtn=document.getElementById("decreaseBtn")
const increaseBtn=document.getElementById("increaseBtn")
const resetBtn=document.getElementById("resetBtn")
const counts=document.getElementById("counts")
let count=0
increaseBtn.onclick=function()
{
    count=count+1
    counts.textContent=count
}
decreaseBtn.onclick=function()
{
    if(count>0)
    {
        count=count-1
    }
    counts.textContent=count
}
resetBtn.onclick=function()
{
    count=0
    counts.textContent=count
}