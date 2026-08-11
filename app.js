const sites = {
  ocean: { name:'오션뷰 A · 프리미엄', meta:'바다 정면 / 115평', eyebrow:'WAVE AT YOUR DOORSTEP', title:'눈을 뜨면<br>바다가 반겨주는 자리', desc:'가장 먼저 햇살을 맞고, 가장 오래 파도 소리를 듣는 펫핑타운의 시그니처 사이트입니다. 넉넉한 데크와 독립된 마당으로 온전한 프라이버시를 누려보세요.', list:['바다 조망 메인 데크','전용 주차 2대','반려동물 안전 펜스'], image:"url('https://images.pexels.com/photos/16562895/pexels-photo-16562895.jpeg?auto=compress&cs=tinysrgb&w=1800') center/cover" },
  forest: { name:'포레스트 B · 힐링', meta:'송림 조망 / 98평', eyebrow:'A PRIVATE FOREST REST', title:'솔향기 가득한<br>조용한 나만의 쉼터', desc:'바다와 가까우면서도 고요한 숲의 품에 머무는 자리입니다. 여유로운 잔디 마당에서 반려동물과 가장 편안한 휴식을 즐겨보세요.', list:['송림 산책로 연결','넓은 잔디 마당','프라이빗 파이어존'], image:"url('https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1200&q=85') center/cover" },
  corner: { name:'코너 C · 패밀리', meta:'바다 측면 / 125평', eyebrow:'ROOM FOR EVERY MEMORY', title:'가족의 웃음이<br>가장 넉넉하게 머무는 곳', desc:'펫핑타운에서 가장 넓은 마당을 가진 코너 사이트입니다. 캠핑 장비와 카라반, 아이들의 놀이 공간까지 여유롭게 채울 수 있습니다.', list:['125평 넉넉한 대지','카바나 설치 가능','독립 진입 동선'], image:"url('https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1200&q=85') center/cover" }
};
document.querySelectorAll('[data-scroll]').forEach(btn=>btn.addEventListener('click',()=>document.querySelector(btn.dataset.scroll).scrollIntoView({behavior:'smooth'})));
const siteKeys=Object.keys(sites);
const siteTrack=document.querySelector('.site-slider-track');
let activeSiteIndex=0, siteTimer;
const setSite=(key)=>{const s=sites[key];activeSiteIndex=siteKeys.indexOf(key);document.querySelectorAll('.site-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.site===key));siteTrack.style.transform=`translateX(-${activeSiteIndex * 33.333}%)`;document.querySelector('#siteName').textContent=s.name;document.querySelector('#siteMeta').textContent=s.meta;document.querySelector('#siteEyebrow').textContent=s.eyebrow;document.querySelector('#siteTitle').innerHTML=s.title;document.querySelector('#siteDescription').textContent=s.desc;document.querySelector('#siteList').innerHTML=s.list.map(x=>`<li>${x}</li>`).join('');};
const startSiteTimer=()=>{clearInterval(siteTimer);siteTimer=setInterval(()=>setSite(siteKeys[(activeSiteIndex+1)%siteKeys.length]),3000)};
document.querySelectorAll('.site-tabs button').forEach(btn=>btn.addEventListener('click',()=>{setSite(btn.dataset.site);startSiteTimer();}));
document.querySelector('.site-photo').addEventListener('mouseenter',()=>clearInterval(siteTimer));
document.querySelector('.site-photo').addEventListener('mouseleave',startSiteTimer);
setSite('ocean');startSiteTimer();
const toast=document.querySelector('#toast');
const showToast=(message)=>{toast.firstChild.textContent=message+' ';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),5000)};
document.querySelector('#inquiryForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target, button=form.querySelector('button[type="submit"]');
  const data=Object.fromEntries(new FormData(form));
  button.disabled=true; button.textContent='신청을 보내는 중...';
  try {
    const response=await fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error);
    form.reset(); showToast('상담 신청이 접수되었습니다. 곧 연락드릴게요!');
  } catch(error) { showToast(error.message || '잠시 후 다시 시도해주세요.'); }
  finally { button.disabled=false; button.innerHTML='상담 신청 보내기 <span>→</span>'; }
});
toast.querySelector('button').onclick=()=>toast.classList.remove('show');
