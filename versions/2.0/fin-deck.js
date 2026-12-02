/* The Fin deck uses the source presentation's own visual language. */
function finSlideHTML(p,s){
 const section=['项目定位','业务问题','设计推导','难点 01 / 任务组织','难点 02 / 进度判断','难点 03 / 人工接管','难点 03 / 异常恢复','难点 03 / 修改边界','完整任务走查','设计价值与证据'][s.number-1];
 const shot=s.image&&s.number!==1?`<figure class="shot"><button data-image="${s.shot}" aria-label="放大查看原稿P${s.shot}"><img src="${s.image}" alt="Fin Agent 原稿 P${s.shot} 的界面依据" decoding="async"></button><figcaption>原稿 P${s.shot} · 点击核对完整来源</figcaption></figure>`:'';
 const title=s.number===1?'让 AI 执行成为人可控的<br><span>协作工作</span>':E(s.title);
 return `<article class="slide fin-slide fin-page-${s.number} fin-${s.kind}"><div class="slide-top"><span class="eyebrow">${section}</span><span class="label ${/建议/.test(s.status)?'warn':''}">${E(s.status)}</span></div><h2>${title}</h2><p class="lead">${E(s.lead)}</p><div class="visual ${shot?'has-shot':''}"><div class="diagram">${diagram(s)}</div>${shot}</div><div class="takeaway">${E(s.take)}</div><footer class="fin-footer"><span class="fin-brand">FIN · Agent</span><span>${String(s.number).padStart(2,'0')} / ${p.length}</span></footer></article>`;
}
