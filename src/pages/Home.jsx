import { useState } from "react";

import SearchBar from "../components/SearchBar";
import WordCard from "../components/WordCard";
import Loader from "../components/Loader";
import Favorites from "../components/Favorites";

import { searchWord } from "../services/dictionaryApi";

function Home() {

const [word, setWord] = useState("");

const [data, setData] = useState(null);

const [loading, setLoading] = useState(false);

const [error, setError] = useState("");

const [dark, setDark] = useState(false);

const [correctedWord, setCorrectedWord] =
useState("");

const [suggestions, setSuggestions] =
useState([]);

const [history, setHistory] =
useState(
JSON.parse(
localStorage.getItem("history")
) || []
);

const [fav, setFav] =
useState(
JSON.parse(
localStorage.getItem("fav")
) || []
);

const randomWords = [
"apple",
"future",
"beautiful",
"computer",
"nature",
"dream",
"energy",
"explore"
];

const saveHistory = (w) => {

const updated = [

w,

...history.filter(
i => i !== w
)

].slice(0, 10);

setHistory(updated);

localStorage.setItem(
"history",
JSON.stringify(updated)
);

};

const search =
async (
selected = word
) => {

if (!selected.trim())
return;

try {

setLoading(true);

setError("");

setData(null);

setSuggestions([]);

setCorrectedWord("");

let result =
await searchWord(
selected
);

let finalWord =
selected;

// Word not found
if (
!Array.isArray(
result
)
) {

const response =
await fetch(
`https://api.datamuse.com/sug?s=${selected}`
);

const words =
await response.json();

setSuggestions(
words
);

if (
words.length > 0
) {

finalWord =
words[0].word;

// Auto correct
setWord(
finalWord
);

setCorrectedWord(
finalWord
);

result =
await searchWord(
finalWord
);

}

}

if (
Array.isArray(
result
)
) {

setData(
result
);

saveHistory(
finalWord
);

}

else {

setError(
"Word not found"
);

}

}

catch {

setError(
"Word not found"
);

}

finally {

setLoading(false);

}

};

const saveFav =
(word) => {

if (
fav.includes(
word
)
) {

alert(
"Already saved"
);

return;

}

const updated = [
...fav,
word
];

setFav(
updated
);

localStorage.setItem(
"fav",
JSON.stringify(
updated
)
);

alert(
"Added ❤️"
);

};

const removeFav =
(word) => {

const updated =
fav.filter(
f =>
f !== word
);

setFav(
updated
);

localStorage.setItem(
"fav",
JSON.stringify(
updated
)
);

};

const randomSearch =
() => {

const random =

randomWords[

Math.floor(
Math.random()
*
randomWords.length
)

];

search(
random
);

};

const clearHistory =
() => {

setHistory(
[]
);

localStorage.removeItem(
"history"
);

};

return (

<div
className={
dark
?
"gradient min-h-screen text-white"
:
"bg-slate-100 min-h-screen"
}
>

<div
className="
max-w-6xl
mx-auto
px-5
py-12
"
>

<div
className="
flex
justify-between
mb-10
"
>

<button
onClick={
() =>
setDark(
!dark
)
}
className="
bg-black
text-white
px-5
py-3
rounded-xl
"
>

{
dark
?
"☀ Light"
:
"🌙 Dark"
}

</button>

<button
onClick={
randomSearch
}
className="
bg-purple-600
text-white
px-5
rounded-xl
"
>

🎲 Random

</button>

</div>

<h1
className="
text-center
text-7xl
font-black
mb-5
"
>

📖 Dictionary

</h1>

<p
className="
text-center
mb-12
"
>

Discover meanings instantly

</p>

<SearchBar
word={word}
setWord={setWord}
handleSearch={search}
/>

{

correctedWord &&

<p
className="
text-center
mt-4
text-green-500
"
>

Auto corrected to:

<b>

{" "}
{correctedWord}

</b>

</p>

}

{

suggestions.length >

0 && (

<div
className="
text-center
mt-5
"
>

<p>
Suggestions:
</p>

<div
className="
flex
justify-center
gap-3
flex-wrap
mt-3
"
>

{

suggestions
.slice(0,5)
.map(
s => (

<button

key={
s.word
}

onClick={
() =>
search(
s.word
)
}

className="
bg-blue-500
text-white
px-4
py-2
rounded-full
"
>

{s.word}

</button>

)

)

}

</div>

</div>

)

}

<div
className="
mt-10
"
>

{
loading &&
<Loader/>
}

{
error &&

<div
className="
glass
p-5
rounded-2xl
text-red-400
"
>

❌ {error}

</div>

}

{
data &&

<WordCard
data={data}
saveFav={saveFav}
/>

}

</div>

{

history.length >

0 && (

<div
className="
mt-12
"
>

<div
className="
flex
justify-between
"
>

<h2
className="
text-3xl
font-bold
"
>

Recent Searches

</h2>

<button
onClick={
clearHistory
}
>

Clear

</button>

</div>

<div
className="
flex
gap-3
flex-wrap
mt-4
"
>

{
history.map(
h => (

<button

key={h}

onClick={
() =>
search(
h
)
}

className="
bg-blue-500
text-white
px-4
py-2
rounded-full
"
>

{h}

</button>

)

)

}

</div>

</div>

)

}

<Favorites
fav={fav}
searchAgain={search}
removeFav={removeFav}
/>

</div>

</div>

);

}

export default Home;