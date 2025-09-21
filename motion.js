const btnEl = document.getElementById("btn");
const appEl = document.getElementById("app");

getNotes().forEach(note => {
  const noteEl = createNoteEl(note.id, note.content)
  appEl.insertBefore(noteEl, btnEl);
});

function createNoteEl(id, content){ //1
  const element = document.createElement("textarea")
  element.classList.add("note")
  element.placeholder = "Empty Note"
  element.value = content
  
    element.addEventListener("dblclick", () => {
          const warning = confirm("Do you want to delete this note?")
          if(warning){
              deleteNote(id, element)
          }
    })  

    element.addEventListener("input", () =>{
      updateNote(id, element.value)
    })    

  return element;
}

function deleteNote(id, element){
    const notes = getNotes().filter(note => note.id != id);
    saveNote(notes);
    appEl.removeChild(element)
}

function updateNote(id, content){
  const notes = getNotes()
  const target = notes.filter(note => note.id ==id)[0];
  target.content = content;
  saveNote(notes)

}

function addNote() {  //the start
    const notes = getNotes();
    const noteObj = {   //1
      id:Math.floor(Math.random() * 100000),
      content: ""
    };
    const noteEl = createNoteEl(noteObj.id, noteObj.content)
    appEl.insertBefore(noteEl, btnEl);

    notes.push(noteObj)

    saveNote(notes); //localStorage => when refreash data will stay 
}
function saveNote(notes){
  localStorage.setItem("noteKey", JSON.stringify(notes)) //JSON.stringify(notes) => local storage do not accept arrays
}
 
function getNotes(){
 return JSON.parse(localStorage.getItem("noteKey") || "[]");
}

btnEl.addEventListener("click", addNote);
