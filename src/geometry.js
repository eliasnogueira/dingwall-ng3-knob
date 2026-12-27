/* NG3 v2 • Dimensions in mm. Visible face at z=0. Socket opens upward. */
function ngModel(){
 const {cos,sin,PI,hypot,sqrt,atan2,abs,min,max}=Math;
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const normal=(a,b,c)=>{const u=cross(sub(b,a),sub(c,a)),l=hypot(...u);return u.map(v=>v/l)};
 const cfg={reach:20.5,teeth:18,delta:0,mark:true};
 const minor=(num,opt=cfg)=>6-.2*num+opt.delta;
 const names=['','1_loose','2_medium','3_tight'];
 function outer(ang,reach){
   // Tangent blend from the round body to the tip.
   let t=abs(ang),r=9,R=2.65,A=.835,B=.16,X=reach-R,p=[r*cos(A),r*sin(A)],q=[X+R*sin(B),R*cos(B)];
   if(t>=A)return r;
   if(t<=atan2(q[1],q[0]))return X*cos(t)+sqrt(max(0,R*R-X*X*sin(t)**2));
   let P=[p[0]+sin(A)*3.25,p[1]-cos(A)*3.25],d=.32*(q[0]-p[0]),Q=[q[0]-cos(B)*d,q[1]+sin(B)*d];
   let u=0,v=1,x,y;
   for(let j=0;j<35;j++){
     let f=(u+v)/2,g=1-f;
     const val=i=>p[i]*g**3+3*P[i]*g*g*f+3*Q[i]*f*f*g+q[i]*f**3;
     x=val(0);y=val(1);if(atan2(y,x)>t)u=f;else v=f;
   }
   return hypot(x,y);
 }
 function mesh(num,test=false,options={}){
   const o={...cfg,...options},h=test?14.2:16.7,n=o.teeth*20;
   const lo=minor(num,o),rad=lo/2;
   const a=Array.from({length:n},(_,i)=>(i>n/2?i-n:i)*2*PI/n);
   const poly=(fn,z)=>a.map((t,i)=>{const r=typeof fn==='function'?fn(t,i):fn;return [r*cos(t),r*sin(t),z]});
   const outerR=a.map(t=>{
     if(!test)return outer(t,o.reach);
     let dr=0;for(let i=0;i<num;i++)dr=max(dr,.78*max(0,1-abs(t-PI/2-(i-(num-1)/2)*PI/9)/.135));
     return 9-dr;
   });
   const rim=(depth,bevel=0,weight=1)=>poly((t,i)=>9+(outerR[i]-9)*weight-bevel,depth);
   const faces=[];
   function band(b,t){for(let i=0;i<n;i++){let j=(i+1)%n;faces.push([b[i],b[j],t[j]],[b[i],t[j],t[i]])}}
   function disk(r,p,down=false){for(let i=0;i<n;i++){let j=(i+1)%n; faces.push(down?[p,r[j],r[i]]:[p,r[i],r[j]])}}
   let base=rim(0,.40);
   if(!test&&o.mark){
      const offset=4.7;
      function stripe(R,z){
       return base.map(([x,y])=>{
         const dx=x-offset,l=hypot(dx,y),u=dx/l,v=y/l,F=4;
         const z0=abs(v)>1e-10?R/abs(v):Infinity;
         const k=(abs(u)*z0<=F)?z0:abs(u)*F+sqrt(max(0,R*R-F*F*v*v));
         return [offset+k*u,k*v,z];
       });
      }
      const lip=stripe(.78,0),wall=stripe(.68,.1),floor=stripe(.68,.52);
      band(lip,base);band(wall,lip);band(floor,wall);disk(floor,[offset,0,.52],true);
   }else disk(base,[0,0,0],true);
   let last=base;
   const step=next=>{band(last,next);last=next};
   step(rim(.40));
   if(!test){
     for(let i=0;i<=22;i++)step(rim(7.7+4.4*i/22,0,(1+cos(PI*i/22))/2));
   }
   step(rim(h-.38,0,test?1:0));step(rim(h,.38,test?1:0));
   // Socket profile shared by the test pieces and the knob.
   step(poly(7.1,h));step(poly(6.8,h-.30));step(poly(6.8,h-5.40));
   step(poly(3.80,h-5.40));step(poly(3.50,h-5.70));step(poly(3.50,h-6.25));
   const rib=t=>rad+.125*(1-cos(o.teeth*t));
   step(poly(rib,h-7.05));step(poly(rib,h-12.20));
   disk(last,[0,0,h-12.20]);
   return faces;
 }
 function plate(o=cfg){
   return [1,2,3].flatMap(k=>mesh(k,true,o).map(f=>f.map(([x,y,z])=>[x+24*(k-2),y,z])));
 }
 function installed(F){
   const map=new Map();
   return F.map(f=>f.map(v=>{if(!map.has(v))map.set(v,[v[0],-v[1],16.7-v[2]]);return map.get(v)}))
 }
 function binary(faces,name='NG3 selector'){
   const buf=new ArrayBuffer(84+50*faces.length),dv=new DataView(buf);
   const header=(name+' | mm | prototype v2.0').slice(0,80);
   for(let i=0;i<header.length;i++)dv.setUint8(i,header.charCodeAt(i));
   dv.setUint32(80,faces.length,true);
   let pos=84;
   for(const f of faces){
     for(const vec of [normal(...f),...f]){
       for(const v of vec){if(!Number.isFinite(v))throw Error('Invalid vertex');dv.setFloat32(pos,Math.abs(v)<1e-9?0:v,true);pos+=4}
     }
     pos+=2;
   }
   return buf;
 }
 return {mesh,plate,installed,normal,binary,cfg,minor,names,outer}; }
function ngStudio(NG3){
 function prepare(faces) {
   const ids=new Map(),vertices=[],indices=[],normals=[];
   for(const f of faces)for(const p of f) {
     let i=ids.get(p);
     if(i===undefined){i=vertices.length;vertices.push(p);ids.set(p,i);}
     indices.push(i);
   }
   for(const f of faces)normals.push(...NG3.normal(...f));
   return {xyz:new Float32Array(vertices.flat()),ii:new Uint32Array(indices),nn:new Float32Array(normals)};
 }
 function paint(M,w,h,ang=-.52,elev=.63,quality=1,dark=false){
   const {xyz,ii,nn}=M,N=w*h,cs=Math.cos(ang),sn=Math.sin(ang),up=Math.sin(elev),away=Math.cos(elev);
   const screen=new Float32Array(xyz.length),zbuf=new Float32Array(N).fill(-1e6),light=new Float32Array(N);
   let xmin=1e6,xmax=-1e6,ymin=1e6,ymax=-1e6;
   for(let p=0;p<xyz.length;p+=3){
     const x=xyz[p], y=xyz[p+1], z=xyz[p+2], hor=sn*x-cs*y;
     const a=cs*x+sn*y,b=up*hor-away*z;
     screen[p]=a;screen[p+1]=b;screen[p+2]=away*hor+up*z;
     xmin=Math.min(xmin,a);xmax=Math.max(xmax,a);ymin=Math.min(ymin,b);ymax=Math.max(ymax,b);
   }
   const k=Math.min(w*.85/(xmax-xmin),h*.80/(ymax-ymin));
   const dx=(w-k*(xmax+xmin))/2,dy=(h-k*(ymax+ymin))/2;
   for(let p=0;p<screen.length;p+=3){
     screen[p]=screen[p]*k+dx;screen[p+1]=screen[p+1]*k+dy;screen[p+2]*=k;
   }
   for(let p=0;p<ii.length;p+=3){
     const nx=cs*nn[p]+sn*nn[p+1],hor=sn*nn[p]-cs*nn[p+1],
       ny=away*nn[p+2]-up*hor,nz=away*hor+up*nn[p+2];
     if(nz<=.000005)continue;
     const A=ii[p]*3,B=ii[p+1]*3,C=ii[p+2]*3, ax=screen[A],ay=screen[A+1],az=screen[A+2];
     const bx=screen[B],by=screen[B+1],bz=screen[B+2],cx=screen[C],cy=screen[C+1],cz=screen[C+2];
     const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))), x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
     const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))), y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
     if(x1<x0||y1<y0)continue;
     const div=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
     if(Math.abs(div)<1e-8)continue;
     const ia=(by-cy)/div, ib=(cx-bx)/div, ja=(cy-ay)/div, jb=(ax-cx)/div;
     const s1=Math.max(0,-.55*nx+.78*ny+.29*nz), s2=Math.max(0,.82*nx+.47*ny+.29*nz);
     const fresnel=Math.pow(1-nz,3),box=Math.max(0,-.45*nx+.53*ny+.718*nz), edge=Math.max(0,.60*nx+.73*ny+.323*nz);
     const L=25+37*s1+16*s2+25*Math.pow(box,14)+40*Math.pow(edge,15)+52*fresnel+10*ny;
     for(let y=y0;y<=y1;y++){
       let u=(x0-cx)*ia+(y-cy)*ib,v=(x0-cx)*ja+(y-cy)*jb;
       for(let x=x0;x<=x1;x++,u+=ia,v+=ja){
         if(u<-.00001||v<-.00001||u+v>1.00001)continue;
         const z=cz+u*(az-cz)+v*(bz-cz),id=y*w+x;
         if(z>zbuf[id]){light[id]=L;zbuf[id]=z;}
       }
     }
   }
   const pixels=new Uint8ClampedArray(N*4);
   const samples=quality>1?44:quality===1?17:0,AO=[];
   for(let j=0;j<samples;j++){
     const a=j*2.39996323,r=1.5+k*3.65*((j+.8)/samples)**1.85;
     AO.push([Math.round(Math.cos(a)*r),Math.round(Math.sin(a)*r),r]);
   }
   const hash=n=>{let num=Math.imul(n^(n>>>16),0x45d9f3b); num=Math.imul(num^(num>>>16),0x45d9f3b);return ((num^(num>>>16))>>>0)/4294967296;};
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const id=y*w+x,n=id*4;
     if(zbuf[id]<-1e5)continue;
     const z=zbuf[id],t=light[id];
     let ao=0;
     if(samples){
       for(let j=0;j<samples;j++){
         const ray=AO[j],i=x+ray[0],l=y+ray[1];
         if(i<0||i>=w||l<0||l>=h)continue;
         const dz=zbuf[l*w+i]-z;
         if(dz>ray[2]*.46)ao+=Math.min(1,dz/ray[2]-.46)/(1+dz/(10*k));
       }
       ao=Math.max(0,ao/samples-.08);
     }
     const v=(t-4*(x/w-.55)-8*(y/h-.5)+3.6*(hash(id)-.5))*Math.max(.26,1-1.42*ao)*(dark?1.5:1)+(dark?18:0);
     pixels[n]=v*.94;pixels[n+1]=v;pixels[n+2]=v*1.05+1.9;pixels[n+3]=255;
   }
   return {pixels,k,dx,dy};
 }
 return {prepare,paint};
}
