import React, { useState , useRef,useEffect} from 'react'
import "./Main.css";

function Main({note,onUpdatedNote}) {


  // const onEdit = (state,value) => {//編集内容を反映するロジック
  //     onUpdatedNote({...note,[state]: value,date: Date.now()})
  // }


  //ローカル下書き
 const [title,setTitle] = useState("");
 const [content,setContent] = useState("");


 const isComposingRef = useRef(false);//入力の状態を管理
 const saveTimerRef = useRef(null);//


 useEffect(() => {//選択されたノートのオブジェクト内容を読みこむ処理
  setTitle(note?.title ?? "");
  setContent(note?.content ?? "");
  if(saveTimerRef.current) clearTimeout(saveTimerRef.current); //ここがよくわからない
 },[note?.id]);

 //５００ｍｓでバウンス
const scheduleSave = (next) => {
  if(!note) return;
  if(isComposingRef.current) return;
  if(saveTimerRef.current) clearTimeout(saveTimerRef.current);
  saveTimerRef.current = setTimeout(() => {
    onUpdatedNote({
      ...note,
      title: next.title,
      content: next.content,
    })
  },500);
}




//タイトル用のハンドラ
const handleTitleChange = (e) => {
    const v = e.target.value;
    setTitle(v);
    scheduleSave({ title: v, content });
  };
  const handleTitleCompStart = () => {
    isComposingRef.current = true;
  };
  const handleTitleCompEnd = (e) => {
    isComposingRef.current = false;
    handleTitleChange(e); // 確定文字で1回保存
  };

  // ---- 本文用ハンドラ
  const handleContentChange = (e) => {
    const v = e.target.value;
    setContent(v);
    scheduleSave({ title, content: v });
  };
  const handleContentCompStart = () => {
    isComposingRef.current = true;
  };
  const handleContentCompEnd = (e) => {
    isComposingRef.current = false;
    handleContentChange(e);
  };





  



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
          <input  id='title' value={title} 
            onChange={handleTitleChange}
            onCompositionStart={handleTitleCompStart}
            onCompositionEnd={handleTitleCompEnd}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off">
        </input>
        </div>
        <div className='main-content'>
          <h1>内容</h1>
          <textarea id="content"
            placeholder="内容"
            value={content}
            onChange={handleContentChange}
            onCompositionStart={handleContentCompStart}
            onCompositionEnd={handleContentCompEnd}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            rows={12}></textarea>
        </div>
       
        
        </>
      }
    </div>
  )
}

export default Main