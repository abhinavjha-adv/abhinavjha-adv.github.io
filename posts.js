/* The list of blog posts. To add a post: add one entry at the top. */
const POSTS=[
 {url:"post-dpdp-may-2027.html",date:"2 December 2026",cat:"Technology law",
  title:"The DPDP Act's main obligations begin on 13 May 2027: what a small business must have ready",
  sum:"Notice, security, breach reporting and erasure duties under the Digital Personal Data Protection Rules, 2025 take effect in May 2027. A plain checklist for clinics, coaching centres and shops."},
 {url:"post-mutation-appeals-bihar.html",date:"2 December 2026",cat:"Land & revenue",
  title:"Wrong mutation or jamabandi in Bihar? Where to go, and within how many days",
  sum:"The appeal and revision route under the Bihar Land Mutation Act, 2011, from the Circle Officer to the Divisional Commissioner, and why a writ petition is usually the wrong first step."},
 {url:"post-daughters-coparcenary.html",date:"2 December 2026",cat:"Civil · Family property",
  title:"Daughters as coparceners: what Vineeta Sharma settled for partition suits",
  sum:"A daughter is a coparcener by birth, whether or not her father was alive in 2005. What that means for pending partition suits and for pleas of an old oral partition."}
];
{
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const row=p=>`<li><div><time>${esc(p.date)}</time><span class="cat">${esc(p.cat)}</span></div><div><h3><a href="${esc(p.url)}">${esc(p.title)}</a></h3><p>${esc(p.sum)}</p></div></li>`;
 const latest=document.getElementById('latest'),all=document.getElementById('all');
 if(latest)latest.innerHTML=POSTS.slice(0,3).map(row).join('');
 if(all)all.innerHTML=POSTS.map(row).join('');
 const pager=document.getElementById('pager');
 if(pager){
  const here=location.pathname.split('/').pop(),i=POSTS.findIndex(p=>p.url===here);
  const prev=POSTS[i+1],next=POSTS[i-1];
  pager.innerHTML=(next?`<a href="${esc(next.url)}">← Newer: ${esc(next.title.split(':')[0])}</a>`:'<a href="blog.html">← All posts</a>')+(prev?`<a href="${esc(prev.url)}">Older: ${esc(prev.title.split(':')[0])} →</a>`:'<a href="blog.html">All posts →</a>');
 }
}
