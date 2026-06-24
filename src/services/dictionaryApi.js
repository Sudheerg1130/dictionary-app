const API =
"https://api.dictionaryapi.dev/api/v2/entries/en";

export const searchWord =
async (word) => {

try {

const response =
await fetch(
`${API}/${word}`
);

const data =
await response.json();

return data;

}

catch {

return null;

}

};