import { useEffect, useRef } from "react";
import { shellCount, type TrailProgress, type Visitor } from "./exploration";
import { paperButton, primary } from "./duels/duelMaterials";

export default function TrailDialogue({ visitor, progress, close, complete }: {
  visitor:Visitor; progress:TrailProgress; close:()=>void; complete:()=>void;
}) {
  const node=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=node.current;
    dialog?.showModal();
    return ()=>dialog?.close();
  },[]);
  const done=progress.completed.includes(visitor.id);
  const ready=visitor.id==="pip"?shellCount(progress)>=2:progress.collected.includes("lost-hat");
  const action=visitor.id==="pip"?"Trade 2 shells":"Return the hat";
  return <dialog ref={node} aria-labelledby="trail-dialogue-title" onCancel={e=>{e.preventDefault();close();}}
    onPointerDown={e=>e.stopPropagation()} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(29rem,calc(100%-2rem))] overflow-auto border-0 bg-transparent p-0 backdrop:bg-[#1a1814]/75">
    <article className="duel-page font-pond">
      <header className="duel-plank px-4 py-3">
        <p className="text-sm tracking-widest text-[#f0cd97]">ALPINE TRAIL / {visitor.role.toUpperCase()}</p>
        <h2 id="trail-dialogue-title" className="duel-title">{visitor.name}</h2>
      </header>
      <div className="grid gap-3 p-4 text-lg leading-tight">
        <blockquote className="duel-scrap px-3 py-2 font-[Caveat] text-2xl">“{done?visitor.done:visitor.intro}”</blockquote>
        {!done&&<p>{visitor.asking}</p>}
        <p role="status" className="duel-note px-2 py-1">{done?"Field note: favor complete.":visitor.id==="pip"?`Shells in your pocket: ${shellCount(progress)} / 2`:`Lost hat: ${ready?"found":"not yet found"}`}</p>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" autoFocus className={paperButton} onClick={close}>{done?"Back to the trail":"See you around"}</button>
          {!done&&ready&&<button type="button" className={primary} onClick={complete}>{action}</button>}
        </div>
      </div>
    </article>
  </dialog>;
}
