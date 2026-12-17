/* Iron Front visual core: presentation only, no damage calculation. */
window.IronVisual={combat(g,e,a,b,z,t,visibleA,visibleB){
 const burst=[0,17,18,2,7,8].includes(e.k), bomb=[4,9,10].includes(e.k), arc=e.k===3||e.k===12;
 const dx=b.X-a.X,dy=b.Y-a.Y,L=Math.hypot(dx,dy)||1, ux=dx/L,uy=dy/L;
 function glow(x,y,r,alpha){g.save();g.translate(x,y);g.scale(1/z,1/z);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(255,250,195,${alpha})`);q.addColorStop(.35,`rgba(255,160,50,${alpha*.8})`);q.addColorStop(1,'rgba(255,100,20,0)');g.fillStyle=q;g.fillRect(-r,-r,r*2,r*2);g.restore()}
 for(let i=0;i<(burst?3:1);i++){let p=t-i*.12,flight=burst?.25:.48;if(p<0)continue;let sx=a.X+ux*12/z,sy=a.Y+uy*12/z;if(bomb){sx=b.X;sy=b.Y-35/z}if(visibleA&&!bomb&&p<.1)glow(sx,sy,burst?7:13,1-p/.1);
 if(p<flight&&visibleA&&visibleB){let f=p/flight,x=sx+(b.X-sx)*f,y=sy+(b.Y-sy)*f-(arc?Math.sin(f*Math.PI)*24/z:0);g.save();g.strokeStyle=bomb?'#514c40':'#ffe6a0';g.lineWidth=(burst?1.2:2.5)/z;g.beginPath();g.moveTo(x,y);g.lineTo(x-(bomb?0:ux*8/z),y-(bomb?7/z:uy*8/z));g.stroke();g.restore()}
 let hit=p-flight;if(visibleB&&hit>=0&&hit<.75){glow(b.X,b.Y,(burst?8:23)*(0.4+hit),Math.max(0,1-hit*2));g.save();g.fillStyle=`rgba(65,59,48,${.35*(1-hit/.75)})`;for(let j=0;j<4;j++){g.beginPath();g.arc(b.X+Math.cos(j*2.4)*hit*13/z,b.Y+(Math.sin(j*2.4)-1)*hit*10/z,(2+hit*7)/z,0,7);g.fill()}g.restore()}}
}};
