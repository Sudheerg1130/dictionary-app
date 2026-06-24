

import { FaSearch } from "react-icons/fa";

function SearchBar({
word,
setWord,
handleSearch
}) {

return (

<div
className="
glass
rounded-3xl
p-3
flex
gap-3
"
>

<input
type="text"

value={word}

onChange={(e)=>
setWord(
e.target.value
)
}

onKeyDown={(e)=>
e.key==="Enter"
&& handleSearch()
}

placeholder=
"Search any word..."

className="
flex-1
bg-transparent
outline-none
text-white
text-lg
px-4
"
/>

<button

onClick={handleSearch}

className="
bg-blue-600
hover:bg-blue-700
px-8
py-3
rounded-2xl
text-white
"

>

<FaSearch/>

</button>

</div>

);

}

export default SearchBar;