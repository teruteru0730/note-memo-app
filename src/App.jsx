import { useEffect, useState } from 'react'
import { nanoid } from 'nanoid'
import './App.css'
import Main from './compornent/Main'
import Side from './compornent/Side'


//これからやる事、選択したノートを編集可能にする

function App() {
  const [notes,setNotes] = useState(JSON.parse(localStorage.getItem("note"))  || []);//ノートの配列
  const [activeId,setActiveId] = useState(false);//編集中のノートid

 
  useEffect(() => {
    localStorage.setItem("note",JSON.stringify(notes));
  },[notes]);

  
  
  const hanldleCreateNote = () => { //ノートの作成ロジック
    const newnote = {
      id: nanoid(),
      title: "新しいノート",
      content: "コンテンツ",
      date: Date.now(),
    };

    
    
    setNotes([newnote,...notes]);
    setActiveId(newnote.id);
  }

  const activeNote = notes.find((note) => (note.id === activeId));//編集中のノート
  
  const onDeletedNote = (deleatedId) => {
    const noteArrey = notes.filter((note) => {
    return  note.id !== deleatedId;
    })
    setNotes(noteArrey);
    
  }
 


 const onUpdatedNote = (updateNote) => {
    const noteArrey = notes.map((note) =>{
      if(note.id === updateNote.id)
        return updateNote;
      else return note;
    })
    
    setNotes(noteArrey);
 }



  return (
    <div className='App'>
     <Side hanldleCreateNote={hanldleCreateNote} notes={notes} setActiveId={setActiveId} activeId={activeId} onDeletedNote={onDeletedNote}/>
     <Main note={activeNote} onUpdatedNote={onUpdatedNote} aciveId={activeId}/>
    </div>
  )
}

export default App
