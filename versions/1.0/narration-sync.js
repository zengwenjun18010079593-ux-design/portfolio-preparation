/* The chapter offsets come from the original audio assembly, not text estimates. */
(function(root){
  function chapterAt(chapters,time){let page=0;for(const c of chapters){if(time+0.001<c.seconds)break;page=c.page}return page}
  class Session{
    constructor(audio,chapters,duration,onChange){
      this.audio=audio;this.chapters=chapters;this.duration=duration;this.onChange=onChange;this.pending=null;this.error='';this.disposed=false;
      this.listeners={loadedmetadata:()=>{this.flushSeek();this.emit()},timeupdate:()=>this.emit(),seeked:()=>this.emit(),play:()=>this.emit(),pause:()=>this.emit(),ended:()=>this.emit(),ratechange:()=>this.emit(),error:()=>{this.error='音频加载失败，可重试或下载音频。';this.emit()}};
      for(const [name,fn] of Object.entries(this.listeners))audio.addEventListener(name,fn);
    }
    get time(){return this.pending===null?this.audio.currentTime:this.pending}
    flushSeek(){if(this.pending===null||this.audio.readyState<1)return;try{this.audio.currentTime=this.pending;this.pending=null}catch{}}
    emit(){if(!this.disposed)this.onChange({time:this.time,page:chapterAt(this.chapters,this.time),playing:!this.audio.paused&&!this.audio.ended,ended:this.audio.ended,error:this.error})}
    seekTime(time){if(this.disposed)return;this.error='';this.pending=Math.max(0,Math.min(Number(time)||0,this.duration));if(this.audio.readyState>=1)this.flushSeek();else this.audio.load();this.emit()}
    seekPage(page){const c=this.chapters.find(c=>c.page===page);if(c)this.seekTime(c.seconds)}
    play(){this.error='';if(this.audio.ended)this.seekTime(0);return this.audio.play().catch(()=>{if(!this.disposed){this.error='播放未开始，请再次点击播放。';this.emit()}})}
    pause(){this.audio.pause()}
    setRate(rate){if(![1,1.5].includes(rate))return;this.audio.defaultPlaybackRate=rate;this.audio.playbackRate=rate;this.audio.preservesPitch=true;if('webkitPreservesPitch'in this.audio)this.audio.webkitPreservesPitch=true}
    dispose(){this.disposed=true;this.audio.pause();for(const [name,fn]of Object.entries(this.listeners))this.audio.removeEventListener(name,fn)}
  }
  const api={chapterAt,Session};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.NarrationSync=api;
})(typeof window==='undefined'?globalThis:window);
