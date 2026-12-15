/* RISE IELTS – bản chốt. Thành phần dùng chung cho mọi trang.
   Mỗi trang nạp: chung/quy-dinh.js (con số quy định) → chung/logo.js → chung/rise.js.
   <body data-role="hv|gv" data-nav="B05">, nội dung trong <main class="main" id="main">.
   Trạng thái của trang (đang tải, trống, lỗi...) khai báo trong <script type="application/json" id="mock">.
   Thanh chuyển trạng thái chỉ hiện ở chế độ IT: thêm ?it vào địa chỉ (tắt bằng ?it=0). */
{
const IC={
grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M8 7h8M8 11h5"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
library:'<rect x="3" y="4" width="5" height="16"/><rect x="10" y="4" width="5" height="16"/><path d="m17 5 3.5-.8 3 15.4-3.4.8z"/>',
send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
lang:'<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"/>',
logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
alert:'<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4M12 17h.01"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
err:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
ok:'<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
chr:'<path d="m9 18 6-6-6-6"/>',chl:'<path d="m15 18-6-6 6-6"/>',chd:'<path d="m6 9 6 6 6-6"/>',
more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12"/><circle cx="12" cy="12" r="3"/>',
edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
ar:'<path d="M5 12h14M12 5l7 7-7 7"/>',al:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
unlock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.2 1.6 1.2 2.8 2.5 2.8z"/>',
video:'<path d="m16 13 5 3V8l-5 3z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M16 9l-3 3 3 3"/>',
grip:'<circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/>',
font:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
cols:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18"/>',
hl:'<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
undo:'<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
ext:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
sort:'<path d="m3 16 4 4 4-4M7 20V4M21 8l-4-4-4 4M17 4v16"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/><path d="m9 14 2 2 4-4"/>',
bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
up:'<path d="m18 15-6-6-6 6"/>',
};
const ic=(n,c='')=>`<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem('rise-'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('rise-'+k,v)}catch(e){}}};

const Q=window.QUY_DINH||{nguongDat:70,donNopMuon:{luotMoiThang:3,toiDaNgay:7,chiBaiHomNay:true,tuDuyet:true,baoGiaoVien:false,lyDoToiThieu:10},diemPhat:{moiBaiQuaHan:1,emailGiaoVien:true},giaoBai:{gioMo:'06:00',gioHan:'06:00',khongGiaoNgayCoBuoiHoc:true},ngheChep:{goiYMoiLanNghe:10,toiDaLanNghe:50,tuPhatMacDinh:1,tuPhatToiDa:5}};
const qv=path=>path.split('.').reduce((o,k)=>o==null?o:o[k],Q);
const can=n=>Math.ceil(n*Q.nguongDat/100);
const F={A:'A-sua-chung',B01:'B01-dang-nhap',B02:'B02-tong-quan',B03:'B03-lich-hoc',B05:'B05-bai-tap',B06:'B06-chi-tiet-bai-tap',B07:'B07-luyen-thi',B08:'B08-chi-tiet-de',B09:'B09-phong-thi',B10:'B10-ket-qua-thi',B11:'B11-so-tu-vung',B14:'B14-thong-bao',B15:'B15-gop-y-an-danh',B16:'B16-ho-so',B17:'B17-nghe-chep',
C01:'C01-tong-quan',C02:'C02-lich-day',C03:'C03-hoc-vien',C04:'C04-chi-tiet-hoc-vien',C05:'C05-khoa-hoc',C06:'C06-hoc-vien-lop',C07:'C07-kho-de',C08:'C08-tao-sua-de',C09:'C09-xem-truoc-de',C10:'C10-ghep-full-test',C11:'C11-giao-bai',C12:'C12-bai-tap-da-giao',C13:'C13-cham-bai-dich',C15:'C15-thong-bao',C16:'C16-ho-so',C17:'C17-soan-nghe-chep'};
const go=(code,hash='')=>{const [c,h]=String(code).split('#');hash=hash||h||'';return `../${F[c]}/index.html${hash?'#'+hash:''}`};

const ROLE={
hv:{name:'Lê Minh Anh',portal:'Cổng học viên',
  nav:[[null,[['B02','Tổng quan','grid'],['B05','Bài tập','clip',1],['B07','Luyện thi','target'],['B03','Lịch học','cal'],['B11','Sổ từ vựng','book']]]],
  menu:[['B16','Hồ sơ','user'],['B15','Góp ý ẩn danh','msg']],
  bell:[['B06','Bài tập sắp hết hạn: Reading 01 · Rooftop farming',`Hạn 06:00 16/12. Bạn đang có 4/8 câu, cần ${can(8)}/8 để hoàn thành.`,'Hôm nay, 10:00','clock',1],
        ['B05#diemphat','Grammar 01 · Tenses đã quá hạn','Bạn bị 1 điểm phạt. Bài vẫn phải làm cho đạt.','Hôm nay, 00:00','alert',1],
        ['B03','Lịch học khóa IR221226','Buổi đầu tiên: Thứ 3, 22/12 lúc 21:00.','Hôm qua, 09:15','cal',0]],
  bellAll:'B14',
  cmd:[['Trang',[['B02','Tổng quan','grid'],['B05','Bài tập','clip'],['B07','Luyện thi','target'],['B03','Lịch học','cal'],['B11','Sổ từ vựng','book'],['B14','Thông báo','bell'],['B05#diemphat','Điểm phạt','shield'],['B05#giahan','Xin nộp muộn','clock'],['B16','Hồ sơ','user'],['B15','Góp ý ẩn danh','msg']]],
       ['Bài tập',[['B06','Reading 01 · Rooftop farming','clip','Cần làm lại · hạn 16/12'],['B06','Reading 02 · Coral reefs','clip','Chưa làm · hạn 18/12'],['B17','Nghe chép · Campus tour','clip','Chưa làm · hạn 17/12'],['B05','Listening 01 · Campus tour','clip','Sắp mở 19/12']]],
       ['Đề luyện thi',[['B08','Reading 03 · Urban heat islands','target','Độ khó: band 6.5'],['B08','Reading 04 · Sleep and memory','target','Độ khó: band 7.0'],['B08','Reading Full Test 01','target','3 passage · 40 câu']]]]},
gv:{name:'Trần Thu Hà',portal:'Cổng giảng viên',
  nav:[['Lớp học',[['C01','Tổng quan','grid'],['C02','Lịch dạy','cal'],['C03','Học viên','users'],['C05','Khóa học','layers']]],
       ['Đề thi và bài tập',[['C07','Kho đề','library'],['C12','Bài tập đã giao','send'],['C13','Chấm bài dịch','lang',2]]]],
  menu:[['C16','Hồ sơ','user']],
  bell:[['C12#ketqua','Đã email: 3 học viên bị điểm phạt','Reading 01 · Rooftop farming quá hạn chưa đạt: Thảo Vy, Gia Huy, Đức Long.','Hôm nay, 06:00','alert',1],
        ['C04#diemphat','Đã email: Lê Minh Anh bị 1 điểm phạt','Grammar 01 · Tenses (bài ngày 10/12) quá hạn chưa đạt, không có đơn.','11/12, 06:00','alert',0],
        ['C13','2 bản dịch chờ chấm','Reading 01 · Rooftop farming, đoạn B và C.','Hôm nay, 09:40','lang',1],
        ['C11','Còn 4 ngày chưa giao bài: 18/12 – 21/12','Khóa IR221226. Ngày 22/12 có buổi học online nên không giao.','Hôm nay, 06:00','send',1]],
  bellAll:'C15',
  cmd:[['Trang',[['C01','Tổng quan','grid'],['C02','Lịch dạy','cal'],['C03','Học viên','users'],['C05','Khóa học','layers'],['C07','Kho đề','library'],['C08','Tạo đề mới','plus'],['C17','Soạn bài nghe chép','plus'],['C10','Ghép Full Test','layers'],['C11','Giao bài tập','send'],['C12','Bài tập đã giao','send'],['C13','Chấm bài dịch','lang'],['C15','Thông báo','bell'],['C16','Hồ sơ','user']]],
       ['Học viên',[['C04','Lê Minh Anh','user','IR221226 · 4/8 lượt gần nhất'],['C04','Phạm Quốc Bảo','user','IR221226'],['C04','Nguyễn Thảo Vy','user','IR221226']]],
       ['Đề',[['C08','Reading 01 · Rooftop farming','library','Đã xuất bản · phiên bản 6'],['C08','Reading 03 · Urban heat islands','library','Nháp · phiên bản 2'],['C17','Nghe chép · Campus tour','library','8 câu · 1 phút 12 giây']]],
       ['Bài tập đã giao',[['C12','Reading 01 · Rooftop farming (14/12)','send','5/6 đã nộp'],['C12','Reading 02 · Coral reefs (15/12)','send','1/6 đã nộp']]]]}
};

const R={ic,esc,go,F,store,Q,qv,can};
window.RISE=R;

/* ---------- Toast (A-7) ---------- */
let toastBox;
R.toast=(msg,o={})=>{
  if(!toastBox){toastBox=document.createElement('div');toastBox.className='toasts';toastBox.setAttribute('role','status');toastBox.setAttribute('aria-live','polite');document.body.append(toastBox)}
  const t=document.createElement('div');t.className='toast';
  t.innerHTML=`${ic(o.icon||'ok')}<span class="grow">${esc(msg)}</span>${o.href?`<a href="${o.href}">${esc(o.linkText||'Xem')}</a>`:''}${o.undo?'<button type="button" data-u>Hoàn tác</button>':''}<button type="button" data-c aria-label="Đóng thông báo">${ic('x','s')}</button>`;
  const kill=()=>t.remove();
  t.querySelector('[data-c]').onclick=kill;
  const u=t.querySelector('[data-u]'); if(u)u.onclick=()=>{kill();o.undo();R.toast(o.undoMsg||'Đã hoàn tác',{icon:'undo'})};
  toastBox.append(t); setTimeout(kill,o.ms||6000);
};

/* ---------- Ngày giờ: luôn theo giờ Việt Nam, dạng HH:mm dd/MM/yyyy (A-1, A-2) ---------- */
const p2=n=>String(n).padStart(2,'0');
const DOW=['Chủ nhật','Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'];
R.fmt=d=>`${p2(d.getHours())}:${p2(d.getMinutes())} ${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()}`;
R.fmtD=d=>`${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()}`;
R.dow=d=>DOW[d.getDay()];
const parseISO=s=>{const m=/(\d{4})-(\d\d)-(\d\d)(?:[T ](\d\d):(\d\d))?/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3],+(m[4]||0),+(m[5]||0)):null};
const parseVN=s=>{const m=/^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?\s*$/.exec(s||'');if(!m)return null;const d=new Date(+m[3],m[2]-1,+m[1],+(m[4]||0),+(m[5]||0));return d.getDate()==+m[1]?d:null};
R.parseVN=parseVN;

/* ---------- Bộ chọn ngày giờ (A-3): dd/mm/yyyy, giờ 24h, tuần bắt đầu thứ 2 ---------- */
function datePicker(box){
  if(box.nextElementSibling&&box.nextElementSibling.classList.contains('quick'))box.nextElementSibling.remove();
  const id=box.dataset.id, time=box.dataset.time!=='0';
  let val=parseISO(box.dataset.value), view=new Date((val||parseISO(box.dataset.base)||new Date(2026,11,15)).getTime());
  const min=parseISO(box.dataset.min), max=parseISO(box.dataset.max);
  const text=d=>d?(time?`${R.fmtD(d)} ${p2(d.getHours())}:${p2(d.getMinutes())}`:R.fmtD(d)):'';
  box.innerHTML=`<div class="inline-inp"><input class="inp" id="${id}" name="${id}" autocomplete="off" inputmode="numeric" placeholder="${time?'dd/mm/yyyy hh:mm':'dd/mm/yyyy'}" value="${text(val)}" ${box.dataset.req?'required':''} data-kind="date"><button type="button" class="btn icon" aria-label="Mở lịch chọn ngày" aria-expanded="false">${ic('cal')}</button></div><div class="dp-pop" hidden role="dialog" aria-label="Chọn ngày"></div>`;
  const inp=$('input',box), btn=$('button',box), pop=$('.dp-pop',box);
  if(min)inp.dataset.min=box.dataset.min; if(max)inp.dataset.max=box.dataset.max;
  const block=(box.dataset.block||'').split(',').filter(Boolean);if(block.length){inp.dataset.block=box.dataset.block;inp.dataset.blockMsg=box.dataset.blockMsg||'Không chọn được ngày này'}
  const ymd=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
  const draw=()=>{
    const y=view.getFullYear(),m=view.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate();
    let cells='';for(let i=0;i<first;i++)cells+='<span></span>';
    for(let d=1;d<=days;d++){const dt=new Date(y,m,d),sel=val&&dt.toDateString()==val.toDateString(),dis=(min&&dt<new Date(min.getFullYear(),min.getMonth(),min.getDate()))||(max&&dt>max)||block.includes(ymd(dt));
      cells+=`<button type="button" data-d="${d}" aria-pressed="${!!sel}" ${dis?'disabled':''} class="${dt.toDateString()==new Date(2026,11,15).toDateString()?'today':''}" aria-label="${R.dow(dt)}, ${R.fmtD(dt)}">${d}</button>`}
    const h=val?val.getHours():21, mi=val?val.getMinutes():0;
    pop.innerHTML=`<div class="spread"><button type="button" class="btn icon" data-nav="-1" aria-label="Tháng trước">${ic('chl')}</button><strong>Tháng ${m+1}, ${y}</strong><button type="button" class="btn icon" data-nav="1" aria-label="Tháng sau">${ic('chr')}</button></div>
    <div class="cal">${['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<b>${x}</b>`).join('')}${cells}</div>
    ${time?`<div class="time"><label class="small muted" for="${id}-h">Giờ</label><select id="${id}-h">${[...Array(24)].map((_,i)=>`<option ${i==h?'selected':''}>${p2(i)}</option>`).join('')}</select>:<label class="sr" for="${id}-m">Phút</label><select id="${id}-m">${[...new Set([...Array(12)].map((_,i)=>i*5).concat(mi))].sort((a,b)=>a-b).map(i=>`<option ${i==mi?'selected':''}>${p2(i)}</option>`).join('')}</select><span class="small muted">(giờ 24h)</span></div>`:''}
    <div class="row end"><button type="button" class="btn s" data-done>Xong</button></div>`;
  };
  const set=d=>{val=d;inp.value=text(d);inp.dispatchEvent(new Event('input',{bubbles:true}));box.dispatchEvent(new CustomEvent('change',{detail:d,bubbles:true}))};
  const open=o=>{pop.hidden=!o;btn.setAttribute('aria-expanded',o);if(o){draw();($('[aria-pressed=true]',pop)||$('.cal button:not(:disabled)',pop)).focus()}};
  btn.onclick=()=>open(pop.hidden);
  pop.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.nav){view=new Date(view.getFullYear(),view.getMonth()+ +b.dataset.nav,1);draw();return}
    if(b.dataset.d){const h=time?+$(`#${id}-h`).value:0,mi=time?+$(`#${id}-m`).value:0;set(new Date(view.getFullYear(),view.getMonth(),+b.dataset.d,h,mi));draw();$(`[data-d="${b.dataset.d}"]`,pop).focus();return}
    if(b.hasAttribute('data-done')){if(val&&time){val.setHours(+$(`#${id}-h`).value,+$(`#${id}-m`).value);set(val)}open(false);inp.focus()}});
  pop.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();open(false);btn.focus()}});
  inp.addEventListener('change',()=>{const d=parseVN(inp.value);if(d){val=d;view=new Date(d)}});
  document.addEventListener('click',e=>{if(!box.contains(e.target))open(false)});
  if(box.dataset.quick){const base=parseISO(box.dataset.base);const q=document.createElement('div');q.className='quick';q.setAttribute('aria-label','Chọn nhanh');
    q.innerHTML=box.dataset.quick.split(',').map(n=>{const d=new Date(base);d.setDate(d.getDate()+ +n);return `<button type="button" data-n="${n}">+${n} ngày · ${R.dow(d)} ${p2(d.getDate())}/${p2(d.getMonth()+1)}</button>`}).join('');
    q.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=new Date(base);d.setDate(d.getDate()+ +b.dataset.n);view=new Date(d);set(d)};box.after(q)}
}

/* ---------- Kiểm tra form (A-4, A-5, A-6) ---------- */
const labelOf=el=>{if(el.dataset.label)return el.dataset.label;const l=el.id&&$(`label[for="${el.id}"]`);return l?l.textContent.replace('*','').trim():(el.getAttribute('aria-label')||'ô này')};
const PW=[['8 ký tự trở lên',v=>v.length>=8],['Có chữ hoa',v=>/[A-ZÀ-Ỹ]/.test(v)],['Có chữ số',v=>/\d/.test(v)],['Có ký tự đặc biệt (!@#…)',v=>/[^\p{L}\p{N}\s]/u.test(v)]];
R.PW=PW;
function check(el){
  const v=(el.value||'').trim(), L=labelOf(el).toLowerCase();
  if(el.type==='checkbox'&&el.required&&!el.checked)return el.dataset.msg||`Đánh dấu ${L}`;
  if(el.dataset.group){const g=$$(`[name="${el.dataset.group}"]`);if(!g.some(x=>x.checked))return el.dataset.msg||'Chọn ít nhất một mục'; return ''}
  if(el.required&&!v)return el.dataset.msg||(el.tagName==='SELECT'?`Chọn ${L}`:`Nhập ${L}`);
  if(!v)return '';
  if(el.dataset.min&&el.dataset.kind!=='date'&&v.length<+el.dataset.min)return `Cần ít nhất ${el.dataset.min} ký tự, bạn đã nhập ${v.length}`;
  if(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(v))return 'Email chưa đúng dạng, ví dụ ten@gmail.com';
  if(el.dataset.kind==='date'){const d=parseVN(v);if(!d)return 'Ngày chưa đúng dạng dd/mm/yyyy hh:mm';
    if(el.dataset.block&&el.dataset.block.split(',').includes(`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`))return el.dataset.blockMsg;
    const mn=parseISO(el.dataset.min),mx=parseISO(el.dataset.max);if(mn&&d<mn)return `Chọn sau ${R.fmt(mn)}`;if(mx&&d>mx)return el.dataset.maxMsg||`Chọn trước ${R.fmt(mx)}`}
  if(el.dataset.rule==='pw'){const miss=PW.filter(([,f])=>!f(v));if(miss.length)return 'Mật khẩu mới còn thiếu: '+miss.map(x=>x[0].toLowerCase()).join(', ')}
  if(el.dataset.match){const o=$(el.dataset.match);if(o&&o.value!==el.value)return el.dataset.matchMsg||'Không khớp'}
  if(el.dataset.wrong&&v===el.dataset.wrong)return el.dataset.wrongMsg;
  return '';
}
R.showErr=(el,msg)=>{
  const f=el.closest('.field')||el.parentElement, eid=(el.id||el.name)+'-err';
  let e=$('#'+CSS.escape(eid));
  if(msg){if(!e){e=document.createElement('p');e.className='err-msg';e.id=eid;f.append(e)}e.innerHTML=ic('err','s')+'<span>'+esc(msg)+'</span>';el.setAttribute('aria-invalid','true')}
  else{if(e)e.remove();el.removeAttribute('aria-invalid')}
  const d=(el.getAttribute('aria-describedby')||'').split(' ').filter(x=>x&&x!==eid);if(msg)d.push(eid);
  d.length?el.setAttribute('aria-describedby',d.join(' ')):el.removeAttribute('aria-describedby');
};
R.validate=(form,{focus=true}={})=>{
  const els=$$('input,select,textarea',form).filter(x=>!x.disabled&&!x.closest('[hidden]')&&(x.required||x.dataset.min||x.dataset.kind||x.dataset.rule||x.dataset.match||x.dataset.group||x.type==='email'||x.dataset.wrong));
  const seen=new Set(),bad=[];
  els.forEach(el=>{if(el.dataset.group){if(seen.has(el.dataset.group))return;seen.add(el.dataset.group)}const m=check(el);R.showErr(el,m);if(m)bad.push([el,m])});
  $('.form-sum',form)?.remove();
  if(bad.length>=3){const s=document.createElement('div');s.className='form-sum';s.setAttribute('role','alert');
    s.innerHTML=`<strong>Còn ${bad.length} ô cần sửa</strong><ul>${bad.map(([el,m])=>`<li><a href="#${el.id}">${esc(labelOf(el))}: ${esc(m)}</a></li>`).join('')}</ul>`;const slot=$('[data-sum]',form);slot?slot.append(s):form.prepend(s)}
  if(bad.length&&focus){bad[0][0].focus();bad[0][0].scrollIntoView({block:'center',behavior:'smooth'})}
  return !bad.length;
};
function initForm(form){
  form.noValidate=true;
  form.addEventListener('focusout',e=>{const el=e.target;if(!el.matches('input,select,textarea'))return;if(el.getAttribute('aria-invalid')||(el.value&&el.value.trim()))R.showErr(el,check(el))});
  form.addEventListener('input',e=>{const el=e.target;if(el.getAttribute('aria-invalid'))R.showErr(el,check(el))});
  form.addEventListener('submit',e=>{e.preventDefault();if(!R.validate(form))return;
    const fn=form.dataset.ok&&window[form.dataset.ok];
    if(fn)fn(form);else R.toast(form.dataset.okMsg||'Đã lưu thay đổi')});
}

/* ---------- Tab, menu nổi, sắp xếp bảng ---------- */
function initTabs(list){
  const tabs=$$('[role=tab]',list);
  const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=$('#'+x.getAttribute('aria-controls'));if(p)p.hidden=!on});list.dispatchEvent(new CustomEvent('tab',{detail:t.id,bubbles:true}))};
  tabs.forEach(t=>{t.onclick=()=>sel(t);t.onkeydown=e=>{const i=tabs.indexOf(t);const n=e.key==='ArrowRight'?tabs[(i+1)%tabs.length]:e.key==='ArrowLeft'?tabs[(i-1+tabs.length)%tabs.length]:null;if(n){n.focus();sel(n)}}});
  list.select=id=>{const t=$('#'+id);if(t)sel(t)};
}
let openPop=null;
const closePop=(back)=>{if(!openPop)return;const [b,p]=openPop;p.hidden=true;b.setAttribute('aria-expanded','false');if(back)b.focus();openPop=null};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-pop]');
  if(b){const p=$('#'+b.dataset.pop);const was=openPop&&openPop[1]===p;closePop();if(!was){p.hidden=false;b.setAttribute('aria-expanded','true');openPop=[b,p];$('a,button',p)?.focus()}return}
  if(openPop&&!openPop[1].contains(e.target))closePop();
  const r=e.target.closest('tr[data-href]');if(r&&!e.target.closest('a,button,input,label'))location.href=r.dataset.href;
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openPop)closePop(true)});
function initSort(th){
  const b=document.createElement('button');b.type='button';b.innerHTML=th.innerHTML+ic('sort','s');th.innerHTML='';th.append(b);
  b.onclick=()=>{const t=th.closest('table'),i=[...th.parentNode.children].indexOf(th),dir=th.getAttribute('aria-sort')==='ascending'?'descending':'ascending';
    $$('th',t).forEach(x=>x.removeAttribute('aria-sort'));th.setAttribute('aria-sort',dir);
    const rows=$$('tbody tr',t),val=r=>{const c=r.children[i];return c.dataset.v!==undefined?+c.dataset.v:c.textContent.trim()};
    rows.sort((a,b)=>{const x=val(a),y=val(b);const c=typeof x==='number'?x-y:String(x).localeCompare(String(y),'vi');return dir==='ascending'?c:-c}).forEach(r=>r.parentNode.append(r))};
}

/* ---------- Khung trang: thanh trên, menu trái (A-12, A-13, H1–H8) ---------- */
function shell(){
  const role=document.body.dataset.role, C=ROLE[role]; if(!C)return;
  const cur=document.body.dataset.nav, bellN=C.bell.filter(x=>x[5]).length;
  const top=document.createElement('header');top.className='top';
  top.innerHTML=`<a class="sr" href="#main">Bỏ qua, tới nội dung chính</a>
  <a class="logo" href="${go(role==='hv'?'B02':'C01')}" aria-label="RISE IELTS, về trang tổng quan">${window.RISE_LOGO||'RISE'}</a><span class="portal">${C.portal}</span><span class="sp"></span>
  <button class="tbtn hide-s" type="button" data-cmdk>${ic('search')}<span>Tìm nhanh</span><kbd>Ctrl K</kbd></button>
  <span class="anchor"><button class="tbtn" type="button" data-pop="pop-bell" aria-expanded="false" aria-label="Thông báo, ${bellN} chưa đọc">${ic('bell')}<span class="badge">${bellN}</span></button>
   <div class="pop" id="pop-bell" hidden style="width:380px"><div class="spread" style="padding:8px 12px"><strong>Thông báo</strong><button class="link small" type="button" data-readall>Đánh dấu tất cả đã đọc</button></div>
   ${C.bell.map(n=>`<a class="ntf ${n[5]?'unread':''}" href="${go(n[0])}" style="grid-template-columns:32px minmax(0,1fr);padding:10px 12px"><span class="ic" style="width:32px;height:32px">${ic(n[4],'s')}</span><span><span class="t" style="font-size:14px;display:block">${n[1]}</span><time class="small">${n[3]}</time></span></a>`).join('')}
   <a href="${go(C.bellAll)}" style="justify-content:center;font-weight:600;color:var(--iris)">Xem tất cả thông báo</a></div></span>
  <span class="anchor"><button class="tbtn" type="button" data-pop="pop-user" aria-expanded="false">${ic('user')}<span>${C.name}</span>${ic('chd','s')}</button>
   <div class="pop" id="pop-user" hidden><div class="who"><strong>${C.name}</strong><div class="small muted">email@example.com</div></div><hr>
   ${C.menu.map(m=>`<a href="${go(m[0])}">${ic(m[2])}${m[1]}</a>`).join('')}
   <button class="mi" type="button" data-dark aria-pressed="false">${ic('moon')}Chế độ tối<span class="grow"></span><span class="small muted" data-dark-l>Tắt</span></button><hr>
   <a href="${go('B01')}">${ic('logout')}Đăng xuất</a></div></span>`;
  const side=document.createElement('nav');side.className='side';side.setAttribute('aria-label','Menu chính');
  side.innerHTML=C.nav.map(([g,items])=>`${g?`<div class="grp">${g}</div>`:''}${items.map(([c,l,i,b])=>`<a class="nav" href="${go(c)}" data-tip="${l}" ${c===cur?'aria-current="page"':''}>${ic(i)}<span class="lbl">${l}</span>${b?`<span class="badge" aria-label="${b} mục mới">${b}</span>`:''}</a>`).join('')}`).join('')+
  `<div class="foot"><button class="nav" type="button" data-collapse aria-pressed="false" data-tip="Mở rộng menu">${ic('panel')}<span class="lbl">Thu gọn menu</span></button></div>`;
  document.body.prepend(top,side);
  const setC=on=>{document.body.classList.toggle('collapsed',on);$('[data-collapse]').setAttribute('aria-pressed',on);store.set('col',on?1:0)};
  $('[data-collapse]').onclick=()=>setC(!document.body.classList.contains('collapsed'));
  if(store.get('col')==='1')setC(true);
  $('[data-readall]').onclick=()=>{$$('#pop-bell .unread').forEach(x=>x.classList.remove('unread'));$('#pop-bell').previousElementSibling.querySelector('.badge').hidden=true;R.toast('Đã đánh dấu tất cả là đã đọc')};
  cmdk(C);
}
function darkInit(){
  const set=on=>{document.documentElement.dataset.theme=on?'dark':'light';store.set('dark',on?1:0);$$('[data-dark]').forEach(b=>b.setAttribute('aria-pressed',on));$$('[data-dark-l]').forEach(s=>s.textContent=on?'Bật':'Tắt')};
  document.addEventListener('click',e=>{if(e.target.closest('[data-dark]'))set(document.documentElement.dataset.theme!=='dark')});
  if(store.get('dark')==='1')set(true);
  R.setDark=set;
}

/* ---------- Tìm nhanh Ctrl K (A-14): trang và nội dung, chia nhóm ---------- */
function cmdk(C){
  const d=document.createElement('dialog');d.className='cmdk';d.setAttribute('aria-label','Tìm nhanh');
  d.innerHTML=`<div class="q">${ic('search')}<input type="text" placeholder="Tìm trang, bài tập, đề${C===ROLE.gv?', học viên':''}" aria-label="Từ khóa" role="combobox" aria-expanded="true" aria-controls="cmdk-res"><kbd class="small muted">Esc</kbd></div><div class="res" id="cmdk-res" role="listbox"></div>`;
  document.body.append(d);
  const inp=$('input',d),res=$('.res',d),norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
  let idx=0;
  const draw=()=>{const q=norm(inp.value.trim());let n=0;
    const html=C.cmd.map(([g,items])=>{const f=items.filter(x=>!q||norm(x[1]+' '+(x[3]||'')).includes(q));if(!f.length)return '';
      return `<div class="g">${g}</div>`+f.map(x=>`<a role="option" id="ck-${n}" data-i="${n++}" href="${go(x[0])}">${ic(x[2])}<span>${esc(x[1])}</span>${x[3]?`<span class="muted">${esc(x[3])}</span>`:''}</a>`).join('')}).join('');
    res.innerHTML=html||`<p class="none">Không tìm thấy "${esc(inp.value)}". Thử tên bài hoặc tên đề.</p>`;idx=0;mark()};
  const mark=()=>{$$('a',res).forEach(a=>a.setAttribute('aria-selected',a.dataset.i==idx));const a=$(`[data-i="${idx}"]`,res);if(a){a.scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant',a.id)}};
  inp.oninput=draw;
  inp.onkeydown=e=>{const n=$$('a',res).length;if(e.key==='ArrowDown'){idx=(idx+1)%n;mark();e.preventDefault()}if(e.key==='ArrowUp'){idx=(idx-1+n)%n;mark();e.preventDefault()}if(e.key==='Enter'){const a=$(`[data-i="${idx}"]`,res);if(a)location.href=a.href}};
  const open=()=>{inp.value='';draw();d.showModal();inp.focus()};
  R.cmdk=open;
  document.addEventListener('click',e=>{if(e.target.closest('[data-cmdk]'))open()});
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();d.open?d.close():open()}});
}

/* ---------- Trạng thái trang và thanh IT (chỉ hiện khi địa chỉ có ?it) ---------- */
const itMode=()=>{const m=/[?&]it(=([^&]*))?/.exec(location.search);if(m)store.set('it',m[2]==='0'?0:1);return store.get('it')==='1'};
function mock(){
  const cfgEl=$('#mock'); if(!cfgEl)return;
  const showBar=itMode();
  const M=JSON.parse(cfgEl.textContent), states=M.states||[['ready','Mặc định']], ids=states.map(s=>s[0]);
  const bar=document.createElement('aside');bar.className='mock';bar.setAttribute('aria-label','Thanh trạng thái cho IT');
  const ap=M.applied||[],sk=M.skipped||[];
  bar.innerHTML=`<div class="bar-in"><b class="keep">IT · ${esc(M.code)}</b><span>${esc(M.name)}</span>
   ${states.length>1?`<span>· Trạng thái:</span>${states.map(([id,l])=>`<button type="button" data-st="${id}" aria-pressed="false">${esc(l)}</button>`).join('')}`:''}
   ${ap.length?`<button type="button" data-codes aria-expanded="false">Ghi chú (${ap.length})</button>`:''}<a href="../index.html">Mục lục</a>
   <button type="button" class="keep" data-min aria-label="Thu nhỏ thanh IT" aria-pressed="false">–</button></div>
   <div class="codes" hidden>${ap.map(([c,t])=>`<p><b>${esc(c)}</b> ${esc(t)}</p>`).join('')}${sk.length?'<p><b>Bỏ qua hoặc làm khác:</b></p>'+sk.map(([c,t])=>`<p class="skip"><b>${esc(c)}</b> ${esc(t)}</p>`).join(''):''}${M.note?`<p>${esc(M.note)}</p>`:''}</div>`;
  if(showBar)document.body.append(bar);if($('.ex-nav')||$('.bottom'))bar.style.bottom='76px';
  if($('[data-codes]',bar))$('[data-codes]',bar).onclick=e=>{const c=$('.codes',bar);c.hidden=!c.hidden;e.currentTarget.setAttribute('aria-expanded',!c.hidden)};
  const minB=$('[data-min]',bar);const setMin=on=>{bar.classList.toggle('min',on);minB.textContent=on?'+':'–';minB.setAttribute('aria-pressed',on);minB.setAttribute('aria-label',on?'Mở thanh IT':'Thu nhỏ thanh IT');store.set('mockmin',on?1:0)};
  minB.onclick=()=>setMin(!bar.classList.contains('min'));if(store.get('mockmin')==='1')setMin(true);
  let cur=null;
  const set=(id,fromDlg)=>{if(!ids.includes(id))id=ids[0];cur=id;document.documentElement.dataset.state=id;
    $$('[data-show]').forEach(x=>x.hidden=!x.dataset.show.split(' ').includes(id));
    $$('[data-hide]').forEach(x=>x.hidden=x.dataset.hide.split(' ').includes(id));
    $$('[data-st]',bar).forEach(b=>b.setAttribute('aria-pressed',b.dataset.st===id));
    if(!fromDlg)$$('dialog[data-state]').forEach(d=>{const on=d.dataset.state.split(' ').includes(id);if(on&&!d.open)d.showModal();if(!on&&d.open)d.close()});
    try{history.replaceState(null,'',id===ids[0]?location.pathname:'#'+id)}catch(e){}
    window.onMockState&&window.onMockState(id)};
  R.state=set; R.cur=()=>cur;
  $$('dialog[data-state]').forEach(d=>d.addEventListener('close',()=>{if(d.dataset.state.split(' ').includes(cur))set(ids[0],true)}));
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(b)set(b.dataset.st)});
  window.addEventListener('hashchange',()=>set(location.hash.slice(1)));
  set(location.hash.slice(1));
}

/* ---------- Điền con số quy định vào chữ (chung/quy-dinh.js) ---------- */
R.fillQ=(root=document)=>{
  $$('[data-q]',root).forEach(x=>{const v=qv(x.dataset.q);if(v!=null)x.textContent=v});
  $$('[data-qmin]',root).forEach(x=>{const v=qv(x.dataset.qmin);if(v!=null)x.dataset.min=v});
  $$('[data-can]',root).forEach(x=>{const n=+x.dataset.can;x.textContent=`${can(n)}/${n}`});
};

/* ---------- Khởi động ---------- */
R.ic=ic;R.dp=datePicker;
const boot=()=>{
  R.fillQ();shell();darkInit();
  $$('[data-ic]').forEach(x=>x.insertAdjacentHTML('afterbegin',ic(x.dataset.ic,x.dataset.icc||'')));
  $$('.dp').forEach(datePicker);
  $$('form[data-check]').forEach(initForm);
  $$('[role=tablist]').forEach(initTabs);
  $$('th[data-sort]').forEach(initSort);
  $$('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
  $$('[data-open]').forEach(b=>b.addEventListener('click',()=>{const d=$('#'+b.dataset.open);if(d.dataset.state&&R.state)R.state(d.dataset.state.split(' ')[0]);else d.showModal()}));
  window.pageInit&&window.pageInit(R);
  mock();
};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
}
