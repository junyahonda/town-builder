// Each sheet/mode owns one browser-history entry. UI dismissal and Android Back
// traverse the same stack, including nested views and placement cancellation.
export class OverlayHistory {
  constructor(history,events,render){
    this.history=history;this.render=render;
    const saved=history.state?.pinehaven;
    this.root=saved?.root||`${Date.now()}-${Math.random()}`;
    this.depth=saved?.depth||0;this.view=saved?.view||null;
    this.write('replaceState',this.view,this.depth);
    events.addEventListener('popstate',event=>{
      const next=event.state?.pinehaven;
      this.depth=next?.root===this.root?next.depth:0;
      this.view=next?.root===this.root?next.view:null;
      this.render(this.view);
    });
  }
  write(method,view,depth){this.history[method]({...this.history.state,pinehaven:{root:this.root,depth,view}},'');this.view=view;this.depth=depth;}
  push(view){this.write('pushState',view,this.depth+1);this.render(view);}
  replace(view){this.write('replaceState',view,this.depth);this.render(view);}
  back(){if(this.depth>0)this.history.back();else this.replace(null);}
  home(){if(this.depth>0)this.history.go(-this.depth);else this.replace(null);}
}
