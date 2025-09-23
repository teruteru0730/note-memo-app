import React, { useState } from 'react'
import "./Main.css";

function Main({note,onUpdatedNote}) {


  const onEdit = (state,value) => {//編集内容を反映するロジック
      onUpdatedNote({...note,[state]: value,date: Date.now()})
  }

  

  if(!note)return <div className='main-start'>
  <h2>ノートを選択してください</h2>
  <small>このアプリはyoutuberのプログラミングチュートリアルさんの動画をもとに勉強目的で作成しました。</small>
  </div>
  return (
    <div className='main-main'>
      {
        <>
        <div className='main-title' >
          <h1>タイトル</h1>
          <input type="text" id='title' value={note.title} onChange={(e) => onEdit("title",e.target.value)}/>
        </div>
        <div className='main-content'>
          <h1>内容</h1>
          <textarea name="" id="content" placeholder='内容' value={note.content} onChange={(e) => onEdit("content",e.target.value)}></textarea>
        </div>
       
        
        </>
      }
    </div>
  )
}

export default Main