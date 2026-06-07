async function saveNote(){

let note =
document.getElementById(
"noteInput"
).value;

await fetch("/save_note",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
note:note
})

});

document.getElementById(
"noteInput"
).value="";

loadNotes();

}


async function loadNotes(){

let response =
await fetch("/get_notes");

let notes =
await response.json();

let list =
document.getElementById(
"notesList"
);

list.innerHTML="";

notes.forEach(note=>{

list.innerHTML +=
`<li>${note[1]}</li>`;

});

}

loadNotes();