import { useEffect, useState } from 'react'
import './App.css'
import Main from './compornent/Main'
import Side from './compornent/Side'
import {auth} from "./firebase";
import { onAuthStateChanged } from 'firebase/auth';

import { db } from "./firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore"




function App() {
  const [notes,setNotes] = useState([]);//ノートの配列
  const [activeId,setActiveId] = useState(null);//編集中のノートid
  const [authed,setAuthed] = useState(false);//ログインの否
  
  useEffect(() => {
    const stop = onAuthStateChanged(auth,() => setAuthed(true));
    return () => stop();
  },[]);
 
 

  useEffect(() => {
    if(!authed) return;
    // localStorage.setItem("note",JSON.stringify(notes));
    const q = query(collection(db,"notes"),orderBy("updatedAt","desc"));//db内のnotesを取得し、createdArを基準に並び替える関数。
    const unsub = onSnapshot(q,(snap) => {//snapはdbのオブジェクトの中身。onsnapshotはあるクエリを監視してデータが追加、削除、更新のたびにコールバックが走る。
    // 要は変化が起これば関数を実行。
      const data = snap.docs.map((d) => ({//db内のdocs(配列)要素を取り出している。notesのオブジェクトとほぼ同じ。
        //firebaseのデータをreact内で処理しやすいオブジェクトに変換している。
        id: d.id,
        ...d.data(),//関数のdataとは別者でfirestoreのメソッド
        //data: d.data()とすると一段階深くなるのでスプレッド構文しよう
      }));
      setNotes(data);

      // if(!activeId && data.length > 0 ){
      //   setActiveId(data[0].id);
      // }
    });
    return () => unsub();
  },[authed]);

  
  
  const hanldleCreateNote = async () => { //ノートの作成ロジック
    const docRef = await addDoc(collection(db,"notes"),{

      title: "新しいノート",
      content: "",
      updatedAt: serverTimestamp(),
    });
    setActiveId(docRef.id);
  }

  const activeNote = notes.find((note) => (note.id === activeId));//編集中のノート
  
  const onDeletedNote = async (deleatedId) => {
   

    try {
      await deleteDoc(doc(db,"notes",deleatedId));
      console.log("削除完了");
    } catch(err){
      console.log("削除エラー ：",err);
      alert("削除に失敗しました。")
    }
    
  }
 


 const onUpdatedNote = async (updateNote) => {
    await updateDoc(doc(db,"notes",updateNote.id),{
      title: updateNote.title,
      content: updateNote.content,
      updatedAt: serverTimestamp(),
    })
 }



  return (
    <div className='App'>
     <Side hanldleCreateNote={hanldleCreateNote} notes={notes} setActiveId={setActiveId} activeId={activeId} onDeletedNote={onDeletedNote}/>
     <Main note={activeNote} onUpdatedNote={onUpdatedNote} aciveId={activeId}/>
    </div>
  )
}

export default App
