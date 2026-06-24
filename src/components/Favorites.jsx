function Favorites({
fav,
searchAgain,
removeFav
}) {

if (!fav?.length)
return null;

return (

<div className="mt-10">

<h2 className="text-3xl mb-5">
❤️ Favourite Words
</h2>

<div className="flex gap-3 flex-wrap">

{
fav.map(
word => (

<button

key={word}

className="
bg-pink-500
px-4
py-2
rounded-full
text-white
"

onClick={()=>
searchAgain(word)
}

>

{word}

</button>

)
)
}

</div>

</div>

);

}

export default Favorites;