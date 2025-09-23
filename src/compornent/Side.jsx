import React from 'react'
import "./Side.css";


function Side({notes,hanldleCreateNote,setActiveId,activeId,onDeletedNote}){
  return (
    <div className='side-main'>
      <div className='side-top'>
        <h1>ノート一覧</h1>
        <button onClick={hanldleCreateNote}>作成</button>
        
      </div>
      <div className='side-tabs'>
       {notes.map((note) => (
          <div className={`side-tab ${ note.id === activeId ? 'active' :''}`} onClick={() => setActiveId(note.id)} key={note.id}>
            <div className='side-tab-content'>
              <h2>{note.title}</h2>
              <button onClick={() => onDeletedNote(note.id) }>削除</button>
            </div>  
            <small>{new Date(note.date).toLocaleDateString("ja-JP",{
              hour:"2-digit",
              minute:"2-digit",
            })}</small>
          </div>
        ))
       }   
      </div>
    </div>
  )
}

export default Side