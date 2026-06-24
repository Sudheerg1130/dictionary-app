function History({
history,
searchAgain
}) {

return(

<div>

<h2
className="
font-bold
mt-10
"
>

Recent Searches

</h2>

<div
className="
flex
gap-2
flex-wrap
"
>

{

history.map(
(
h,
i
)=>(

<button

key={i}

onClick={()=>
searchAgain(
h
)
}

className="
bg-gray-200
px-3
py-2
rounded
"

>

{h}

</button>

)

)

}

</div>

</div>

);

}

export default History;