(() => {
  "use strict";
  const KEY = "documeds.v1.";
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
  const read = (name, fallback) => { try { const v=localStorage.getItem(KEY+name); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
  const write = (name, value) => { try { localStorage.setItem(KEY+name, JSON.stringify(value)); return true; } catch { return false; } };
  function recordActivity(){
    const day=today(); const days=read("activityDays",[]);
    if(!days.includes(day)){days.push(day);days.sort();write("activityDays",days);}
    write("lastActivity",day);
  }
  const topicId=new URLSearchParams(window.location.search).get("topic") || document.body.dataset.topicId || "";
  const completeBtn=document.querySelector("[data-mark-complete]");
  const bookmarkBtn=document.querySelector("[data-bookmark]");
  const status=document.querySelector("[data-progress-status]");
  function renderSavedState(){
    const completed=read("completed",[]), bookmarks=read("bookmarks",[]);
    if(completeBtn){const done=completed.includes(topicId);completeBtn.textContent=done?"✓ Sudah dipelajari":"Tandai sudah dipelajari";completeBtn.setAttribute("aria-pressed",String(done));}
    if(bookmarkBtn){const saved=bookmarks.includes(topicId);bookmarkBtn.textContent=saved?"★ Tersimpan":"☆ Simpan materi";bookmarkBtn.setAttribute("aria-pressed",String(saved));}
    if(status) status.textContent=completed.includes(topicId)?"Progress tersimpan di browser ini. Keren, satu langkah sudah tercatat! 💚":"Progress akan tersimpan di browser ini saat kamu menandai materi selesai.";
  }
  completeBtn?.addEventListener("click",()=>{
    const completed=read("completed",[]); const index=completed.indexOf(topicId);
    if(index>=0) completed.splice(index,1); else completed.push(topicId);
    write("completed",completed); recordActivity(); renderSavedState();
    if(status) status.textContent=index>=0?"Tanda belajar dibatalkan.":"Yeay! Materi ini tercatat sudah dipelajari. 💚";
  });
  bookmarkBtn?.addEventListener("click",()=>{
    const bookmarks=read("bookmarks",[]); const index=bookmarks.indexOf(topicId);
    if(index>=0) bookmarks.splice(index,1); else bookmarks.push(topicId);
    write("bookmarks",bookmarks); renderSavedState();
  });
  document.querySelectorAll("[data-layer-tab]").forEach(tab=>tab.addEventListener("click",()=>{
    const target=tab.dataset.layerTab;
    document.querySelectorAll("[data-layer-tab]").forEach(t=>t.setAttribute("aria-selected",String(t===tab)));
    document.querySelectorAll("[data-layer-panel]").forEach(panel=>panel.hidden=panel.dataset.layerPanel!==target);
    const firstHeading=document.querySelector(`[data-layer-panel="${target}"] h2`); if(firstHeading) firstHeading.setAttribute("tabindex","-1");
  }));
  document.querySelectorAll("form[data-quiz]").forEach(form=>{
    const submit=form.querySelector("[data-submit-quiz]");
    const result=form.querySelector("[data-quiz-result]");
    submit?.addEventListener("click",()=>{
      const questions=[...form.querySelectorAll("[data-question]")];
      let answered=0, correct=0;
      const selectedAnswers=questions.map(q=>q.querySelector('input[type="radio"]:checked'));
      answered=selectedAnswers.filter(Boolean).length;
      if(answered!==questions.length){
        questions.forEach((q,index)=>{const feedback=q.querySelector("[data-feedback]");if(!selectedAnswers[index] && feedback){feedback.className="question-feedback show incorrect";feedback.textContent="Pilih satu jawaban dulu, ya.";}});
        if(result){result.className="quiz-result show";result.textContent=`Kamu sudah menjawab ${answered} dari ${questions.length} soal. Lengkapi dulu semuanya, ya.`;}
        return;
      }
      questions.forEach((q,index)=>{
        const selected=selectedAnswers[index];
        const feedback=q.querySelector("[data-feedback]");
        const ok=selected.dataset.correct==="true";
        if(ok) correct++;
        if(feedback){feedback.className="question-feedback show "+(ok?"correct":"incorrect");feedback.textContent=(ok?"Betul! ":"Belum tepat. ")+(selected.dataset.explanation||"");}
        q.querySelectorAll('input[type="radio"]').forEach(input=>input.disabled=true);
      });
      const score=Math.round(correct/questions.length*100);
      write("lastQuiz",{score,date:today(),topic:topicId});
      recordActivity();
      if(result){result.className="quiz-result show";result.innerHTML=`<strong>Skor kamu: ${score}% (${correct}/${questions.length})</strong><br>${score>=80?"Wah, pemahamanmu sudah bagus! Coba jelaskan kembali konsepnya tanpa melihat catatan. 🎉":score>=60?"Lumayan! Tandai bagian yang masih ragu, lalu ulangi sekali lagi. 💚":"Nggak apa-apa. Baca pembahasan satu per satu, lalu coba lagi nanti. DOKI temani kamu. 💜"}`;}
      submit.disabled=true; submit.textContent="Selesai · Skor tersimpan";
    });
  });
  renderSavedState();
})();
