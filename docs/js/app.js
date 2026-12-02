window.NOIR_START=function(CAT,ST){
var NUM=String((ST&&ST.whatsapp)||'').replace(/\D/g,'')||'218921528894';
var base='مرحبًا NOIR Perfumes، ';
function link(msg){return 'https://wa.me/'+NUM+'?text='+encodeURIComponent(base+msg)}
// ===== DATA (from your Fragrantica screenshots; edit prices in P: p=[50ml,100ml]) =====
var P=CAT,ICO={"vanilla":"images/notes/vanilla.jpg","osmanthus":"images/notes/osmanthus.jpg","tuscan iris":"images/notes/tuscan-iris.jpg","bulgarian rose":"images/notes/bulgarian-rose.jpg","gardenia":"images/notes/gardenia.jpg","ambrarome":"images/notes/ambrarome.jpg","blackberry":"images/notes/blackberry.jpg","tunisian neroli":"images/notes/tunisian-neroli.jpg","tuberose":"images/notes/tuberose.jpg","turkish rose":"images/notes/turkish-rose.jpg","blood orange":"images/notes/blood-orange.jpg","blood mandarin":"images/notes/blood-mandarin.jpg","bergamot":"images/notes/bergamot.jpg","watery notes":"images/notes/watery-notes.jpg","sea water":"images/notes/sea-water.jpg","oakmoss":"images/notes/oakmoss.jpg","vervain":"images/notes/vervain.jpg","apricot":"images/notes/apricot.jpg","agarwood (oud)":"images/notes/agarwood-oud.jpg","leather":"images/notes/leather.jpg","styrax":"images/notes/styrax.jpg","sage":"images/notes/sage.jpg","virginia cedar":"images/notes/virginia-cedar.jpg","basil":"images/notes/basil.jpg","sea notes":"images/notes/sea-notes.jpg","amberwood":"images/notes/amberwood.jpg","haitian vetiver":"images/notes/haitian-vetiver.jpg","benzoin":"images/notes/benzoin.jpg","coumarin":"images/notes/coumarin.jpg","artemisia":"images/notes/artemisia.jpg","frankincense":"images/notes/frankincense.jpg","apple":"images/notes/apple.jpg","chinese black tea":"images/notes/chinese-black-tea.jpg","atlas cedar":"images/notes/atlas-cedar.jpg","petalia":"images/notes/petalia.jpg","pepper":"images/notes/pepper.jpg","praline":"images/notes/praline.jpg","elemi resin":"images/notes/elemi-resin.jpg","rose water":"images/notes/rose-water.jpg","tiare flower":"images/notes/tiare-flower.jpg","cypress leaf":"images/notes/cypress-leaf.jpg","black leather":"images/notes/black-leather.jpg","petitgrain":"images/notes/petitgrain.jpg","herbal notes":"images/notes/herbal-notes.jpg","cypriol oil or nagarmotha":"images/notes/cypriol-oil-or-nagarmotha.jpg","sicilian orange":"images/notes/sicilian-orange.jpg","green notes":"images/notes/green-notes.jpg","nympheal":"images/notes/nympheal.jpg","cacao":"images/notes/cacao.jpg","patchouli":"images/notes/patchouli.jpg","woody notes":"images/notes/woody-notes.jpg","freesia":"images/notes/freesia.jpg","red pepper":"images/notes/red-pepper.jpg","tolu balsam":"images/notes/tolu-balsam.jpg","evernyl":"images/notes/evernyl.jpg","pink pepper":"images/notes/pink-pepper.jpg","lavender":"images/notes/lavender.jpg","candied almond":"images/notes/candied-almond.jpg","french labdanum":"images/notes/french-labdanum.jpg","lemon":"images/notes/lemon.jpg","jasmine":"images/notes/jasmine.jpg","orange blossom":"images/notes/orange-blossom.jpg","ylang ylang":"images/notes/ylang-ylang.jpg","cinnamon":"images/notes/cinnamon.jpg","moss":"images/notes/moss.jpg","orchid":"images/notes/orchid.jpg","tarragon":"images/notes/tarragon.jpg","chestnut":"images/notes/chestnut.jpg","bitter orange":"images/notes/bitter-orange.jpg","mint":"images/notes/mint.jpg","cypress":"images/notes/cypress.jpg","akigalawood":"images/notes/akigalawood.jpg","candied lemon":"images/notes/candied-lemon.jpg","mexican chocolate":"images/notes/mexican-chocolate.jpg","powdery notes":"images/notes/powdery-notes.jpg","dates":"images/notes/dates.jpg","salt":"images/notes/salt.jpg","panacotta":"images/notes/panacotta.jpg","wolfwood":"images/notes/wolfwood.jpg","honey":"images/notes/honey.jpg","cherry liqueur":"images/notes/cherry-liqueur.jpg","vetiver":"images/notes/vetiver.jpg","litchi":"images/notes/litchi.jpg","davana":"images/notes/davana.jpg","star anise":"images/notes/star-anise.jpg","litsea cubeba":"images/notes/litsea-cubeba.jpg","ginger":"images/notes/ginger.jpg","amalfi lemon":"images/notes/amalfi-lemon.jpg","pine":"images/notes/pine.jpg","toffee":"images/notes/toffee.jpg","fig":"images/notes/fig.jpg","magnolia":"images/notes/magnolia.jpg","orris":"images/notes/orris.jpg","raspberry":"images/notes/raspberry.jpg","pear":"images/notes/pear.jpg","incense":"images/notes/incense.jpg","madagascar vanilla":"images/notes/madagascar-vanilla.jpg","violet":"images/notes/violet.jpg","rosemary":"images/notes/rosemary.jpg","white musk":"images/notes/white-musk.jpg","citron":"images/notes/citron.jpg","cardamom":"images/notes/cardamom.jpg","guaiac wood":"images/notes/guaiac-wood.jpg","cedar":"images/notes/cedar.jpg","ambermax":"images/notes/ambermax.jpg","geranium":"images/notes/geranium.jpg","rum":"images/notes/rum.jpg","amaretto":"images/notes/amaretto.jpg","cloves":"images/notes/cloves.jpg","may rose":"images/notes/may-rose.jpg","ambroxan":"images/notes/ambroxan.jpg","moroccan jasmine":"images/notes/moroccan-jasmine.jpg","juniper berries":"images/notes/juniper-berries.jpg","nigerian ginger":"images/notes/nigerian-ginger.jpg","cypriol":"images/notes/cypriol.jpg","spices":"images/notes/spices.jpg","peru balsam":"images/notes/peru-balsam.jpg","thyme":"images/notes/thyme.jpg","calabrian bergamot":"images/notes/calabrian-bergamot.jpg","birch":"images/notes/birch.jpg","cashmeran":"images/notes/cashmeran.jpg","cherry":"images/notes/cherry.jpg","orange":"images/notes/orange.jpg","smoke":"images/notes/smoke.jpg","sandalwood":"images/notes/sandalwood.jpg","red apple":"images/notes/red-apple.jpg","bourbon geranium":"images/notes/bourbon-geranium.jpg","black pepper":"images/notes/black-pepper.jpg","clary sage":"images/notes/clary-sage.jpg","mastic or lentisque":"images/notes/mastic-or-lentisque.jpg","hazelnut":"images/notes/hazelnut.jpg","saffron":"images/notes/saffron.jpg","palo santo":"images/notes/palo-santo.jpg","licorice":"images/notes/licorice.jpg","ambergris":"images/notes/ambergris.jpg","melon":"images/notes/melon.jpg","ambrette":"images/notes/ambrette.jpg","mandarin orange":"images/notes/mandarin-orange.jpg","georgywood":"images/notes/georgywood.jpg","tonka bean":"images/notes/tonka-bean.jpg","tobacco":"images/notes/tobacco.jpg","black currant":"images/notes/black-currant.jpg","lime":"images/notes/lime.jpg","green mandarin":"images/notes/green-mandarin.jpg","spicy notes":"images/notes/spicy-notes.jpg","musk":"images/notes/musk.jpg","jasmine sambac":"images/notes/jasmine-sambac.jpg","oolong tea":"images/notes/oolong-tea.jpg","coconut":"images/notes/coconut.jpg","tobacco leaf":"images/notes/tobacco-leaf.jpg","peach":"images/notes/peach.jpg","white peach":"images/notes/white-peach.jpg","red fruits":"images/notes/red-fruits.jpg","orris root":"images/notes/orris-root.jpg","oriental notes":"images/notes/oriental-notes.jpg","palisander rosewood":"images/notes/palisander-rosewood.jpg","fruity notes":"images/notes/fruity-notes.jpg","mandarin":"images/notes/mandarin.jpg","coriander":"images/notes/coriander.jpg","iris":"images/notes/iris.jpg","suede":"images/notes/suede.jpg","truffle":"images/notes/truffle.jpg","siam benzoin":"images/notes/siam-benzoin.jpg","pineapple":"images/notes/pineapple.jpg","grapefruit":"images/notes/grapefruit.jpg","amber":"images/notes/amber.jpg","labdanum":"images/notes/labdanum.jpg","kulfi":"images/notes/kulfi.jpg","aldehydes":"images/notes/aldehydes.jpg","amyris":"images/notes/amyris.jpg","lily of the valley":"images/notes/lily-of-the-valley.jpg","rose":"images/notes/rose.jpg","black cherry":"images/notes/black-cherry.jpg","ceylon cinnamon":"images/notes/ceylon-cinnamon.jpg","juniper":"images/notes/juniper.jpg","balsam fir":"images/notes/balsam-fir.jpg","wild lavender":"images/notes/wild-lavender.jpg","galanga":"images/notes/galanga.jpg","galbanum":"images/notes/galbanum.jpg","bitter almond":"images/notes/bitter-almond.jpg","neroli":"images/notes/neroli.jpg","elemi":"images/notes/elemi.jpg","olibanum":"images/notes/olibanum.jpg","pomarose":"images/notes/pomarose.jpg","bourbon vanilla":"images/notes/bourbon-vanilla.jpg","myrrh":"images/notes/myrrh.jpg","lotus":"images/notes/lotus.jpg","nutmeg":"images/notes/nutmeg.jpg","mahonia":"images/notes/mahonia.jpg","green apple":"images/notes/green-apple.jpg","carrot seeds":"images/notes/carrot-seeds.jpg","plum":"images/notes/plum.jpg","cedarwood":"images/notes/cedarwood.jpg"},AR={"patchouli":"الباتشولي","bergamot":"البرغموت","vanilla":"الفانيليا","sandalwood":"خشب الصندل","musk":"المسك","amber":"العنبر","lavender":"اللافندر","cedar":"الأرز","cardamom":"الهيل","tonka bean":"فول التونكا","vetiver":"الفيتيفر","mandarin orange":"اليوسفي","ginger":"الزنجبيل","woody notes":"نوتات خشبية","pink pepper":"الفلفل الوردي","jasmine":"الياسمين","cinnamon":"القرفة","rose":"الورد","grapefruit":"الجريب فروت","black currant":"الكشمش الأسود","lemon":"الليمون","benzoin":"البنزوين (الجاوي)","ambergris":"العنبر الرمادي","orange blossom":"زهر البرتقال","nutmeg":"جوزة الطيب","mint":"النعناع","amberwood":"خشب العنبر","apple":"التفاح","bourbon vanilla":"فانيليا بوربون","ambroxan":"الأمبروكسان","oakmoss":"طحلب السنديان","cedarwood":"خشب الأرز","incense":"البخور","labdanum":"اللبدن","leather":"الجلد","rum":"الرم","orange":"البرتقال","pepper":"الفلفل","turkish rose":"الورد التركي","pineapple":"الأناناس","myrrh":"المر","pear":"الكمثرى","violet":"البنفسج","saffron":"الزعفران","jasmine sambac":"ياسمين سامباك","fig":"التين","green notes":"نوتات خضراء","lily of the valley":"زنبق الوادي","agarwood (oud)":"العود","aldehydes":"الألدهيدات","neroli":"النيرولي","citron":"الأترج","coriander":"الكزبرة","juniper berries":"توت العرعر","ambrette":"العنبرت","calabrian bergamot":"برغموت كالابريا","petitgrain":"بيتيغرين","magnolia":"المانوليا","geranium":"الجيرانيوم","juniper":"العرعر","tobacco leaf":"أوراق التبغ","basil":"الريحان","salt":"الملح","sea water":"ماء البحر","elemi":"الإيليمي","davana":"الدافانا","chestnut":"الكستناء","sicilian orange":"برتقال صقلية","blood mandarin":"اليوسفي الدموي","white musk":"المسك الأبيض","guaiac wood":"خشب الغاياك","cloves":"القرنفل","evernyl":"الإيفرنيل","birch":"البتولا","ylang ylang":"الإيلانغ يلانغ","orchid":"الأوركيد","spices":"توابل","fruity notes":"نوتات فاكهية","melon":"الشمام","powdery notes":"نوتات بودرية","frankincense":"اللبان","raspberry":"توت العليق","clary sage":"المريمية الصافية","cashmeran":"الكاشميران","bitter almond":"اللوز المر","osmanthus":"الأوسمانثوس","akigalawood":"الأكيغالاوود","olibanum":"اللبان (أوليبانوم)","peach":"الخوخ","plum":"البرقوق","black pepper":"الفلفل الأسود","moss":"الطحلب","honey":"العسل","thyme":"الزعتر","cypress":"السرو","cherry":"الكرز","rosemary":"إكليل الجبل","orris":"جذر السوسن","haitian vetiver":"فيتيفر هايتي","spicy notes":"نوتات توابل","sage":"المريمية","iris":"السوسن","coconut":"جوز الهند","madagascar vanilla":"فانيليا مدغشقر","palisander rosewood":"خشب بالساندر","sea notes":"نوتات بحرية","elemi resin":"راتنج الإيليمي","praline":"البرالين","candied almond":"اللوز المسكّر","moroccan jasmine":"ياسمين مغربي","truffle":"الكمأة","gardenia":"الغاردينيا","amalfi lemon":"ليمون أمالفي","lotus":"اللوتس","mexican chocolate":"شوكولاتة مكسيكية","red pepper":"الفلفل الأحمر","black leather":"الجلد الأسود","smoke":"الدخان","amyris":"الأميريس","cypriol oil or nagarmotha":"زيت السيبريول","blood orange":"البرتقال الدموي","lime":"الليمون الأخضر","tiare flower":"زهرة التياريه","litchi":"الليتشي","candied lemon":"الليمون المسكّر","panacotta":"بانا كوتا","tuscan iris":"سوسن توسكاني","virginia cedar":"أرز فرجينيا","green mandarin":"اليوسفي الأخضر","wolfwood":"ولفوود","green apple":"التفاح الأخضر","pomarose":"بوماروز","rose water":"ماء الورد","hazelnut":"البندق","georgywood":"جورجيوود","cypriol":"السيبريول","tunisian neroli":"نيرولي تونسي","nigerian ginger":"زنجبيل نيجيري","ceylon cinnamon":"قرفة سيلان","chinese black tea":"شاي أسود صيني","tuberose":"التيوبروز","freesia":"الفريزيا","blackberry":"التوت الأسود","ambermax":"أمبرماكس","coumarin":"الكومارين","black cherry":"الكرز الأسود","cherry liqueur":"مشروب الكرز","peru balsam":"بلسم بيرو","bitter orange":"البرتقال المر","balsam fir":"التنوب البلسمي","mandarin":"اليوسفي","tarragon":"الطرخون","kulfi":"الكولفي","mastic or lentisque":"المستكة","artemisia":"الشيح","star anise":"اليانسون النجمي","galanga":"الخولنجان","tolu balsam":"بلسم تولو","atlas cedar":"أرز الأطلس","apricot":"المشمش","may rose":"ورد مايو","carrot seeds":"بذور الجزر","dates":"التمر","pine":"الصنوبر","palo santo":"بالو سانتو","bulgarian rose":"الورد البلغاري","red fruits":"الفواكه الحمراء","licorice":"عرق السوس","galbanum":"القنّة","tobacco":"التبغ","vervain":"الفيرفين","white peach":"الخوخ الأبيض","petalia":"بيتاليا","nympheal":"نيمفيال","mahonia":"الماهونيا","red apple":"التفاح الأحمر","bourbon geranium":"جيرانيوم بوربون","wild lavender":"لافندر بري","cacao":"الكاكاو","herbal notes":"نوتات عشبية","litsea cubeba":"ليتسيا كوبيبا","oolong tea":"شاي الأولونغ","amaretto":"الأمارتو","siam benzoin":"بنزوين سيام","oriental notes":"نوتات شرقية","watery notes":"نوتات مائية","toffee":"التوفي","suede":"الشمواه","anise":"اليانسون","french labdanum":"لبدن فرنسي","dried fruits":"فواكه مجففة","tobacco blossom":"زهرة التبغ","sichuan pepper":"فلفل سيتشوان","wormwood":"الأفسنتين","opoponax":"الأوبوبوناكس","maltol":"المالتول","ambrarome":"أمبراروم","styrax":"الستيراكس","cumin":"الكمون","oud":"العود","white amber":"العنبر الأبيض","cypress leaf":"أوراق السرو","orris root":"جذر السوسن"},ACC={"woody":"خشبي","warm spicy":"توابل دافئة","fresh spicy":"توابل منعشة","soft spicy":"توابل ناعمة","amber":"عنبري","vanilla":"فانيليا","powdery":"بودري","sweet":"حلو","musky":"مسكي","floral":"زهري","white floral":"أزهار بيضاء","yellow floral":"أزهار صفراء","rose":"وردي","fruity":"فاكهي","leather":"جلدي","tobacco":"تبغ","patchouli":"باتشولي","balsamic":"بلسمي","earthy":"ترابي","lavender":"لافندر","animalic":"حيواني","smoky":"مدخّن","oud":"عود","iris":"سوسن","aquatic":"مائي","fresh":"منعش","herbal":"عشبي","green":"أخضر","citrus":"حمضي","aromatic":"عطري","marine":"بحري","salty":"مالح","ozonic":"أوزوني","soapy":"صابوني","cinnamon":"قرفة","coffee":"قهوة","cacao":"كاكاو","chocolate":"شوكولاتة","caramel":"كراميل","honey":"عسلي","coconut":"جوز الهند","tropical":"استوائي","anis":"يانسون","mossy":"طحلبي","metallic":"معدني","mineral":"معدني","rum":"رم","sour":"حامض","almond":"لوزي","nutty":"مكسرات","aldehydic":"ألدهيدي","cherry":"كرزي","conifer":"صنوبري","coniferous":"صنوبري","lactonic":"كريمي","violet":"بنفسجي","tuberose":"تيوبروز","wine":"نبيذي","sand":"رملي","cedar":"أرزي","sage":"مريمية","tea":"شاي"};
var ACE={"woody":"🪵","warm spicy":"🌶️","fresh spicy":"🍃","soft spicy":"🧂","amber":"🟠","vanilla":"🍦","powdery":"☁️","sweet":"🍬","musky":"🤍","floral":"🌸","white floral":"💮","yellow floral":"🌼","rose":"🌹","fruity":"🍓","leather":"👜","tobacco":"🚬","patchouli":"🪴","balsamic":"🧴","earthy":"🟤","lavender":"💜","animalic":"🐾","smoky":"💨","oud":"🏺","iris":"⚜️","aquatic":"💧","fresh":"🌬️","herbal":"🌾","green":"🍀","citrus":"🍋","aromatic":"🌿","marine":"🌊","salty":"🧂","ozonic":"🌀","soapy":"🧼","cinnamon":"🍂","coffee":"☕","cacao":"🍫","chocolate":"🍫","caramel":"🍮","honey":"🍯","coconut":"🥥","tropical":"🍍","anis":"🌟","mossy":"🌱","metallic":"🔩","mineral":"💎","rum":"🥃","sour":"🍏","almond":"🌰","nutty":"🥜","aldehydic":"🧪","cherry":"🍒","conifer":"🌲","coniferous":"🌲","lactonic":"🥛","violet":"🟣","tuberose":"🌺","wine":"🍷","sand":"🏖️","cedar":"🌲","sage":"🌿","tea":"🍵"};
var UL=['نهارًا','ليلًا','الربيع','الصيف','الخريف','الشتاء'],UE=['☀️','🌙','🌸','🏖️','🍂','❄️'],UT=['لا ننصح به','مقبول','مناسب جدًا'];
var WM={amber:1,vanilla:1,woody:.6,'warm spicy':1,leather:1,tobacco:1,balsamic:1,sweet:.7,powdery:.5,smoky:1,oud:1,animalic:.8,cinnamon:1,coffee:1,cacao:1,chocolate:1,caramel:1,honey:.8,nutty:.7,rum:.8,almond:.6,patchouli:.7,mossy:.3,earthy:.4,'soft spicy':.7,lactonic:.5,anis:.5};
var FM={citrus:1,aquatic:1,marine:1,fresh:1,green:.8,'fresh spicy':.7,ozonic:1,salty:1,herbal:.8,fruity:.5,aromatic:.5,tropical:.7,'white floral':.3,floral:.3,coconut:.4,lavender:.4,mineral:.8,soapy:.7,aldehydic:.6,tea:.6,sage:.5};
function usage(a){var w=0,f=0;a.forEach(function(t){w+=t[1]*(WM[t[0]]||0);f+=t[1]*(FM[t[0]]||0)});var r=w+f?w/(w+f):.5;
 return [r<.42?2:r<.65?1:0,r>=.5?2:r>=.25?1:0,r>=.2&&r<.55?2:1,r<.35?2:r<.55?1:0,r>=.42&&r<.78?2:1,r>.62?2:r>.42?1:0]}
function nm(k){return AR[k]||k}
function en(k){return k.replace(/\b[a-z]/g,function(c){return c.toUpperCase()})}
var FB='<path d="M16 3l11 6v14l-11 6-11-6V9z"/><path d="M5 9l11 6 11-6M16 15v14"/>';
function ic(k){return '<span class="ic">'+(ICO[k]?'<img alt="" src="'+ICO[k]+'">':'<svg viewBox="0 0 32 32" aria-hidden="true">'+FB+'</svg>')+'</span>'}
function sec(t,a){return a&&a.length?'<div class="ns"><h3 class="heading-5">'+t+'</h3><div class="notes">'+a.map(function(k){return '<div class="nt">'+ic(k)+'<span class="caption-1">'+nm(k)+'</span><span class="caption-3 meta">'+en(k)+'</span></div>'}).join('')+'</div></div>':''}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function noteLayer(el,x){
 function row(l,a){return a&&a.length?'<div class="nr"><b>'+l+'</b><span>'+a.slice(0,4).map(function(t){return '<i>'+esc(t)+'</i>'}).join('')+'</span></div>':''}
 var acc=(x.a||[]).slice(0,3).map(function(t){return '<div class="ac"><em>'+esc(t[0])+'</em><u style="--w:'+Math.max(0,Math.min(100,+t[1]||0))+'%"></u></div>'}).join('');
 var h=row('القمة',x.t)+row('القلب',x.m)+row('القاعدة',x.s)+(acc?'<div class="acs">'+acc+'</div>':'');
 if(!h)return;
 var ph=el.querySelector('.ph'),d=document.createElement('div');d.className='nv';d.innerHTML='<p class="nh">هرم العطر</p>'+h;ph.appendChild(d);
 ph.tabIndex=0;ph.setAttribute('role','button');ph.setAttribute('aria-expanded','false');ph.setAttribute('aria-label','عرض مكونات '+x.n);
 function tg(){var on=!el.classList.contains('open');document.querySelectorAll('.prod.open').forEach(function(o){o.classList.remove('open');var q=o.querySelector('.ph');q&&q.setAttribute('aria-expanded','false')});if(on){el.classList.add('open');ph.setAttribute('aria-expanded','true')}}
 ph.addEventListener('click',tg);ph.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})}
function money(v,lp){return v?(lp&&lp>v?'<s class="was">'+lp+'</s> ':'')+'<b class="now">'+v+'</b> د.ل':'اسأل عن توفره عبر واتساب'}
function pFrom(x){var b=0,sale=0,any=0;[0,1,2,3,4].forEach(function(i){if(!x.has[i])return;var v=x.p[i];if(v>0){any=1;if(x.st[i]!==0&&(!b||v<b)){b=v;sale=x.lp[i]>v}}});return b?'من '+b+' د.ل'+(sale?' · تخفيض':''):(any?'نفد المخزون':'اسأل عن توفره عبر واتساب')}
function tags(x){var t=[];if(x.g)t.push(x.g);if(x.nc)t.push('نيش');return t.map(function(s){return '<span class="chip caption-1">'+s+'</span>'}).join('')}
function desc(x){if(x.d)return esc(x.d);var s='عطر'+(x.g?' '+x.g:'')+' من '+x.b+'.';if(x.a.length)s+=' أبرز ملامحه: '+x.a.slice(0,3).map(function(t){return ACC[t[0]]||t[0]}).join('، ')+'.';return s}
/* === إعدادات قاعدة البيانات (Supabase): ضع الرابط والمفتاح هنا === */
var SB_URL=(window.NOIR_CONFIG||{}).SUPABASE_URL||'',SB_KEY=(window.NOIR_CONFIG||{}).SUPABASE_KEY||'';
var RK='noir-reviews-v1',RT=['','ضعيف','مقبول','جيد','جيد جدًا','ممتاز'],SP='M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4L2.8 9.5l6.4-.8z';
function rvLoad(){try{var o=JSON.parse(localStorage.getItem(RK));return o&&typeof o==='object'?o:{}}catch(e){return {}}}
function rvSave(o){try{localStorage.setItem(RK,JSON.stringify(o));return true}catch(e){return false}}
var SBON=!!(SB_URL&&SB_KEY),RL={},RV=SBON?{}:rvLoad();
function sbH(){var h={apikey:SB_KEY,'Content-Type':'application/json'};if(SB_KEY.indexOf('eyJ')===0)h.Authorization='Bearer '+SB_KEY;return h}
function sbU(){return SB_URL.replace(/\/$/,'')+'/rest/v1/reviews'}
function rvFetch(key){
 if(!SBON)return Promise.resolve();
 return fetch(sbU()+'?select=name,rating,message,created_at&target=eq.'+encodeURIComponent(key)+'&order=created_at.desc&limit=200',{headers:sbH()})
 .then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(a){RV[key]=a.map(function(x){return {n:x.name,r:x.rating,m:x.message,t:Date.parse(x.created_at)||0}});RL[key]=1})
 .catch(function(){RL[key]=RL[key]||'err'});
}
function rvPost(key,c){
 if(!SBON){(RV[key]=RV[key]||[]).push(c);return Promise.resolve(rvSave(RV))}
 return fetch(sbU(),{method:'POST',headers:Object.assign(sbH(),{Prefer:'return=minimal'}),body:JSON.stringify({target:key,name:c.n,rating:c.r,message:c.m})})
 .then(function(r){if(!r.ok)throw 0;(RV[key]=RV[key]||[]).push(c);return true});
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function sx(n){var h='';for(var i=1;i<=5;i++)h+='<svg viewBox="0 0 24 24" aria-hidden="true"'+(i<=n?' class="on"':'')+'><path d="'+SP+'"/></svg>';return '<span class="sx">'+h+'</span>'}
function rvHTML(o){
 var b='';for(var i=1;i<=5;i++)b+='<button type="button" role="radio" aria-checked="false" aria-label="'+i+' من 5" data-v="'+i+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SP+'"/></svg></button>';
 var form='<div class="card rvf"><h3 class="heading-5">شاركنا تجربتك</h3><p class="body-3 meta">'+o.intro+'</p><form class="rvform" novalidate><label class="caption-1" for="rvn-'+o.u+'">اسمك</label><input id="rvn-'+o.u+'" class="rvin rvn" type="text" maxlength="40" autocomplete="name" placeholder="مثال: أحمد"><span class="caption-1 rvlab" id="rvsl-'+o.u+'">تقييمك</span><div class="rvst" role="radiogroup" aria-labelledby="rvsl-'+o.u+'" data-sel="0">'+b+'</div><span class="caption-1 rvtxt" aria-live="polite"></span><label class="caption-1" for="rvm-'+o.u+'">رأيك</label><textarea id="rvm-'+o.u+'" class="rvin rvmsg" rows="4" maxlength="600" placeholder="'+o.ph+'"></textarea><p class="caption-1 rverr" role="alert"></p><button class="btn button-md" type="submit">إرسال التعليق</button><p class="caption-1 rvok" role="status"></p></form></div>';
 var inner=o.nolist?'<div class="rvgrid one"><div class="rvsum"></div>'+form+'</div>':'<div class="rvgrid">'+form+'<div><div class="rvsum"></div><div class="rvlist"></div></div></div>';
 return '<div class="rvw'+(o.top?' top':'')+(o.nolist?' one':'')+'" data-key="'+esc(o.key)+'"><h2 class="'+o.h+'">'+o.title+'</h2>'+inner+'</div>';
}
function mqRender(){
 var L=(RV.__site||[]).slice().sort(function(a,b){return b.t-a.t}),sets=document.querySelectorAll('#proof .mq-set');
 if(!sets.length){
  var g=document.querySelector('#proof .cards');if(!g)return;
  g.querySelectorAll('[data-rv]').forEach(function(e){e.remove()});
  g.insertAdjacentHTML('afterbegin',L.map(function(c){return '<figure class="card" data-rv="1"><span role="img" aria-label="'+c.r+' من 5">'+sx(c.r)+'</span><blockquote class="title-1">'+esc(c.m)+'</blockquote><figcaption class="caption-1 meta">'+esc(c.n)+'</figcaption></figure>'}).join(''));
  return;
 }
 sets.forEach(function(st){
  st.querySelectorAll('[data-rv]').forEach(function(e){e.remove()});
  var hid=st.classList.contains('mq-dup')?' aria-hidden="true"':'';
  st.insertAdjacentHTML('afterbegin',L.map(function(c){return '<figure class="mqc" data-rv="1"'+hid+'><div class="mqh"><span class="mqa" aria-hidden="true">'+esc(Array.from(c.n)[0]||'؟')+'</span><div><p class="title-1">'+esc(c.n)+'</p><p class="body-3 meta">زبون NOIR Perfumes</p></div></div><span role="img" aria-label="'+c.r+' من 5">'+sx(c.r)+'</span><blockquote class="body-3">'+esc(c.m)+'</blockquote></figure>'}).join(''));
 });
 var tr=document.querySelector('#proof .mq-track');if(tr)tr.style.animationDuration=(sets[0].children.length*10)+'s';
}
function rvDate(t){var d=new Date(t),p=function(n){return n<10?'0'+n:n};return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()}
function rvRender(root,newT){
 if(!root)return;
 var key=root.dataset.key,s=root.querySelector('.rvsum'),l=root.querySelector('.rvlist');if(key==='__site')mqRender();
 var L=(RV[key]||[]).slice().sort(function(a,b){return b.t-a.t});
 if(SBON&&!RL[key]){s.innerHTML='<p class="body-3 meta">جارٍ تحميل التعليقات…</p>';if(l)l.innerHTML='';return}
 if(RL[key]==='err'&&!L.length){s.innerHTML='<p class="body-3 meta">تعذّر تحميل التعليقات الآن.</p>';if(l)l.innerHTML='';return}
 if(!L.length){s.innerHTML='<p class="body-3 meta">لا توجد تعليقات بعد. كن أول من يشاركنا رأيه.</p>';if(l)l.innerHTML='';return}
 var sum=0;L.forEach(function(c){sum+=c.r});var avg=sum/L.length;
 s.innerHTML='<b>'+avg.toFixed(1)+'</b>'+sx(Math.round(avg))+'<span class="caption-1 meta">'+L.length+' '+(L.length===1?'تعليق':'تعليقات')+'</span>';
 if(l)l.innerHTML=L.map(function(c){return '<article class="rvc'+(c.t===newT?' pop':'')+'"><div class="rvh"><span class="rva" aria-hidden="true">'+esc(Array.from(c.n)[0]||'؟')+'</span><div><p class="title-2">'+esc(c.n)+'</p><p class="caption-1 meta">'+rvDate(c.t)+'</p></div><span role="img" aria-label="'+c.r+' من 5" style="margin-inline-start:auto">'+sx(c.r)+'</span></div><p class="body-3 rvm">'+esc(c.m)+'</p></article>'}).join('');
}
function rvPaint(root,n){var t=root.querySelector('.rvtxt');root.querySelectorAll('.rvst button').forEach(function(e,i){e.classList.toggle('on',i<n)});if(t)t.textContent=RT[n]||''}
function rvSel(root,n){root.querySelector('.rvst').dataset.sel=n;root.querySelectorAll('.rvst button').forEach(function(e){e.setAttribute('aria-checked',String(+e.dataset.v===n))});rvPaint(root,n)}
function view(x){
 var h='<div class="wrap"><a class="btn ghost sm button-sm" href="#collection">العودة إلى المجموعة</a><div class="pgrid"><div class="pfig"'+(x.bg?' style="background:'+x.bg+'"':'')+'><img id="pmain" alt="'+x.n+' من '+x.b+'" src="'+x.img+'">'+(x.imgs.length>1?'<div class="thumbs" role="group" aria-label="صور العطر">'+x.imgs.map(function(u,i){return '<button type="button" class="pthumb" data-src="'+u+'" aria-label="صورة '+(i+1)+'"'+(i?'':' aria-current="true"')+'><img alt="" src="'+u+'"></button>'}).join('')+'</div>':'')+'</div><div>';
 h+='<p class="caption-1 meta">'+x.b+'</p><h1 class="heading-2">'+x.n+'</h1><div class="chips">'+tags(x)+'</div><p class="body-3 lead">'+desc(x)+'</p>';
 if(x.a.length)h+='<div class="ns"><h3 class="heading-5">الأكوردات الرئيسية</h3><div class="acc">'+x.a.map(function(t,i){return '<div class="ar"><span class="caption-1 al"><span class="em2" aria-hidden="true">'+(ACE[t[0]]||'•')+'</span>'+(ACC[t[0]]||esc(t[0]))+'</span><span class="ab"><i class="'+(i?'':'top')+'" style="--w:'+t[1]+'%;animation-delay:'+(i*80)+'ms"></i></span></div>'}).join('')+'</div></div>';
 h+='<div class="card price"><h3 class="title-2">السعر</h3>';
 SZ.map(function(s,i){return [s,i]}).filter(function(z){return x.has[z[1]]}).forEach(function(z){var pr=x.p[z[1]],lp=x.lp[z[1]],st=x.st[z[1]],lw=x.lw[z[1]],mx=kMax(x.id,z[0]),out=pr>0&&st===0;h+='<div class="prow"><div><p class="title-1">'+z[0]+' مل</p><p class="body-4">'+(out?'نفد المخزون':money(pr,lp))+'</p>'+(pr>0&&st!=null&&st>0&&st<=lw?'<p class="caption-1 low">بقي '+st+(st===1?' فقط':' قطع فقط')+'</p>':'')+'</div>'+(pr>0&&!out?'<div class="pbuy" data-id="'+esc(x.id)+'" data-size="'+z[0]+'">'+kStep(1,false,mx)+'<button type="button" class="btn sm button-sm" data-a="add">أضف للسلة</button></div>':'<a class="btn sm button-sm" target="_blank" rel="noopener" href="'+link('أرغب في طلب عطر '+x.n+' من '+x.b+' حجم '+z[0]+' مل')+'">'+(out?'اسأل عن التوفر':'اسأل')+'</a>')+'</div>'});
 h+='<p class="addmsg caption-1" role="status" hidden></p><p class="caption-1 meta">الأسعار بالدينار الليبي، ونؤكد لك التوفر قبل التسليم أو الدفع.</p></div></div></div>';
 h+=sec('المكونات الافتتاحية',x.t)+sec('القلب',x.m)+sec('القاعدة',x.s)+sec('المكونات',x.f);
 if(x.a.length){var u=usage(x.a);h+='<div class="ns"><h3 class="heading-5">متى تستعمله؟</h3><div class="use">'+u.map(function(v,i){return '<button type="button" class="up u'+v+' t'+i+'"><span class="em" aria-hidden="true">'+UE[i]+'</span><span class="ut"><span class="caption-1">'+UL[i]+'</span><span class="caption-3">'+UT[v]+'</span></span></button>'}).join('')+'</div><p class="caption-1 meta">إرشاد عام محسوب من أكوردات العطر، وقد يختلف حسب بشرتك والطقس.</p></div>'}
 return h+rvHTML({key:String(x.id),u:'p',h:'heading-4',title:'آراء من جرّبوا هذا العطر',intro:'جرّبت '+esc(x.n)+'؟ اكتب رأيك وقيّمه.',ph:'كيف كانت التجربة؟ الثبات، الفوحان، المناسبة…'})+'</div>';
}
function railUpd(w){
 var r=w.querySelector('.rail'),max=r.scrollWidth-r.clientWidth,sl=r.scrollLeft,rtl=getComputedStyle(r).direction==='rtl',ov=max>2;
 var le=rtl?sl<=-max+1:sl<=1,re=rtl?sl>=-1:sl>=max-1;
 w.classList.toggle('ov',ov);w.querySelector('.rl').hidden=!ov||le;w.querySelector('.rr').hidden=!ov||re
}
function railInit(blk){
 var w=blk.querySelector('.rw'),r=w.querySelector('.rail'),tk=false;
 function upd(){tk=false;railUpd(w)}
 function sched(){if(!tk){tk=true;requestAnimationFrame(upd)}}
 r.addEventListener('scroll',sched,{passive:true});
 window.addEventListener('resize',sched);
 window.addEventListener('load',sched);
 if(typeof ResizeObserver==='function')new ResizeObserver(sched).observe(r);
 if(typeof MutationObserver==='function')new MutationObserver(function(){r.scrollLeft=0;sched()}).observe(r,{subtree:true,attributes:true,attributeFilter:['hidden']});
 w.addEventListener('click',function(e){
  var b=e.target.closest('.rbtn');if(!b||!w.contains(b))return;
  var step=Math.max(240,Math.round(r.clientWidth*.8))*(b.classList.contains('rl')?-1:1);
  r.scrollBy({left:step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 });
 sched()
}
var BO=['Jean Paul Gaultier','Yves Saint Laurent','Dior','Chanel','Giorgio Armani','Hugo Boss','Burberry','Dolce & Gabbana','Valentino','Azzaro','Creed','Tom Ford','Parfums de Marly','Xerjoff','Nishane','Sospiro','Amouage',"Penhaligon's",'Louis Vuitton'];
var g=document.getElementById('brands');
var BM={};P.forEach(function(x){BM[x.b]=1});var BL=BO.filter(function(b){return BM[b]}).concat(Object.keys(BM).filter(function(b){return BO.indexOf(b)<0}).sort());
BL.forEach(function(b){var L=P.filter(function(x){return x.b===b});if(!L.length)return;
 var d=document.createElement('div');d.className='brand-blk rv';d.innerHTML='<h3 class="heading-5">'+b+'</h3><div class="rw"><button type="button" class="rbtn rl" aria-label="تمرير لليسار" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="cards rail" role="region" tabindex="0" aria-label="عطور '+b+'"></div><button type="button" class="rbtn rr" aria-label="تمرير لليمين" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>';var c=d.querySelector('.rail');
 L.forEach(function(x){var el=document.createElement('article');el.className='card prod';el._x=x;
  el.innerHTML='<div class="ph"'+(x.bg?' style="background:'+x.bg+'"':'')+'><img alt="'+x.n+' من '+b+'" src="'+x.img+'"></div><div class="bd"><p class="caption-1 meta">'+[x.g,x.nc?'نيش':''].filter(Boolean).join(' · ')+'&nbsp;</p><h4 class="title-1">'+x.n+'</h4><p class="body-4">'+pFrom(x)+'</p><a class="btn ghost sm button-sm" href="#p-'+x.id+'">المكونات والتفاصيل</a></div>';
  noteLayer(el,x);c.appendChild(el)});
 g.appendChild(d);railInit(d)});
document.querySelectorAll('.wa').forEach(function(a){
 a.href=link(a.dataset.msg||'أرغب في طلب عطر، ممكن أعرف المتوفر والأسعار؟');
 a.target='_blank';a.rel='noopener';
});
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// tagline words
var t=document.getElementById('tag');
var words=t.textContent.trim().split(/\s+/);
t.textContent='';
words.forEach(function(w,i){var s=document.createElement('span');s.className='w'+(rm?' on':'');s.textContent=w;t.appendChild(s);if(i<words.length-1)t.appendChild(document.createTextNode(' '))});
if('IntersectionObserver' in window){
 if(!rm){
  var wo=new IntersectionObserver(function(es){
   var k=0;es.forEach(function(e){if(e.isIntersecting){e.target.style.transitionDelay=(k++*60)+'ms';e.target.classList.add('on');wo.unobserve(e.target)}});
  },{rootMargin:'0px 0px -35% 0px'});
  t.querySelectorAll('.w').forEach(function(w){wo.observe(w)});
 }
 var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('.rv').forEach(function(r){ro.observe(r)});
}else{
 document.querySelectorAll('.rv').forEach(function(r){r.classList.add('in')});
 t.querySelectorAll('.w').forEach(function(w){w.classList.add('on')});
}

// ===== interactive layer =====
var fine=matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
var bar=document.getElementById('bar'),nv=document.querySelector('nav'),ly=0,tk=false;
function onScroll(){var y=scrollY,m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?y/m:0)+')';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){nv.classList.toggle('away',y>ly&&y>160)}ly=y;tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});
// filters + search
var fl=document.createElement('div');fl.className='filters';fl.setAttribute('role','group');fl.setAttribute('aria-label','تصفية العطور');
var q=document.createElement('input');q.type='search';q.className='search body-3';q.placeholder='ابحث عن عطر أو شركة';q.setAttribute('aria-label','ابحث عن عطر أو شركة');fl.appendChild(q);
var cur=0,FL=[{t:'الكل'}],chips=[];
ST.cats.forEach(function(c){if(P.some(function(x){return x.g===c}))FL.push({t:c,g:c})});if(P.some(function(x){return x.nc}))FL.push({t:'نيش',nc:1});
function apply(){var s=q.value.trim().toLowerCase();
 g.querySelectorAll('.prod').forEach(function(p){var x=p._x,ok=(!FL[cur].g&&!FL[cur].nc||(FL[cur].nc?x.nc:x.g===FL[cur].g))&&(!s||(x.n+' '+x.b).toLowerCase().indexOf(s)>-1),was=!p.hidden;p.hidden=!ok;if(ok&&!was){p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop')}});
 g.querySelectorAll('.brand-blk').forEach(function(b){b.hidden=!b.querySelector('.prod:not([hidden])')})}
FL.forEach(function(f,i){var c=document.createElement('button');c.type='button';c.className='fchip button-sm';c.textContent=f.t;c.setAttribute('aria-pressed',i==0);c.onclick=function(){cur=i;chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});apply()};chips.push(c);fl.appendChild(c)});
q.addEventListener('input',apply);
g.parentNode.insertBefore(fl,g);
if(fine){
 // 3D tilt on perfume cards
 g.querySelectorAll('.prod').forEach(function(p){
  p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.transform='perspective(900px) rotateX('+(-y*6)+'deg) rotateY('+(x*6)+'deg) translateY(-4px)'});
  p.addEventListener('pointerleave',function(){p.style.transform=''})});
 // hero image follows the pointer
 var hf=document.querySelector('.hero figure img');
 document.querySelector('.hero').addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;hf.style.transform='scale(1.08) translate('+(-x*16)+'px,'+(-y*16)+'px)'});
 // magnetic main buttons
 document.querySelectorAll('.hero .btn,#final .btn').forEach(function(b){
  b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.12)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'});
  b.addEventListener('pointerleave',function(){b.style.transform=''})});
}
var home=document.getElementById('home'),pv=document.getElementById('pv'),T0=document.title;
function route(){
 var h=location.hash.slice(1),f=null;
 P.forEach(function(x){if('p-'+x.id===h)f=x});
 if(f){home.hidden=true;pv.hidden=false;pv.innerHTML=view(f);var rr=pv.querySelector('.rvw');rvRender(rr);rvFetch(rr.dataset.key).then(function(){if(rr.isConnected)rvRender(rr)});document.title=f.n+' | NOIR Perfumes';window.scrollTo(0,0)}
 else{var was=pv.hidden;pv.hidden=true;home.hidden=false;document.title=T0;if(!was){var t=h&&document.getElementById(h);if(t)t.scrollIntoView();else window.scrollTo(0,0)}}
}
pv.addEventListener('click',function(e){var t=e.target.closest('.up');if(!t)return;var was=t.classList.contains('on');pv.querySelectorAll('.up.on').forEach(function(x){x.classList.remove('on')});if(!was)t.classList.add('on')});
var RM=document.getElementById('main');
RM.addEventListener('mouseover',function(e){var b=e.target.closest('.rvst button');if(b)rvPaint(b.closest('.rvw'),+b.dataset.v)});
RM.addEventListener('mouseout',function(e){var g=e.target.closest('.rvst');if(g&&!g.contains(e.relatedTarget))rvPaint(g.closest('.rvw'),+g.dataset.sel||0)});
RM.addEventListener('focusin',function(e){var b=e.target.closest('.rvst button');if(b)rvPaint(b.closest('.rvw'),+b.dataset.v)});
RM.addEventListener('focusout',function(e){var g=e.target.closest('.rvst');if(g&&!g.contains(e.relatedTarget))rvPaint(g.closest('.rvw'),+g.dataset.sel||0)});
RM.addEventListener('click',function(e){var b=e.target.closest('.rvst button');if(!b)return;var r=b.closest('.rvw');rvSel(r,+b.dataset.v);r.querySelector('.rverr').textContent=''});
RM.addEventListener('input',function(e){var f=e.target.closest('.rvform');if(f){var r=f.closest('.rvw');r.querySelector('.rverr').textContent='';r.querySelector('.rvok').textContent=''}});
RM.addEventListener('submit',function(e){
 var f=e.target.closest('.rvform');if(!f)return;e.preventDefault();
 var root=f.closest('.rvw'),key=root.dataset.key,nI=root.querySelector('.rvn'),mI=root.querySelector('.rvmsg'),er=root.querySelector('.rverr'),ok=root.querySelector('.rvok'),r=+root.querySelector('.rvst').dataset.sel||0,n=nI.value.trim(),m=mI.value.trim();
 ok.textContent='';
 if(!n){er.textContent='اكتب اسمك أول.';nI.focus();return}
 if(!r){er.textContent='اختر تقييمك من 1 إلى 5 نجوم.';root.querySelector('.rvst button').focus();return}
 if(!m){er.textContent='اكتب رأيك.';mI.focus();return}
 er.textContent='';
 var c={n:n,r:r,m:m,t:Date.now()},btn=f.querySelector('button[type=submit]');
 btn.disabled=true;ok.textContent='جارٍ الإرسال…';
 rvPost(key,c).then(function(saved){
  nI.value='';mI.value='';rvSel(root,0);rvRender(root,c.t);
  ok.textContent=saved?(key==='__site'?'شكرًا لك، تمت إضافة تعليقك إلى آراء العملاء.':'شكرًا لك، تم نشر تعليقك.'):'تم نشر تعليقك، لكن المتصفح ما سمح بحفظه لزيارة جاية.';
 }).catch(function(){ok.textContent='';er.textContent='ما قدرنا نرسل تعليقك، جرّب مرة ثانية.'}).then(function(){btn.disabled=false});
});
var SR=document.getElementById('sitereviews');
if(SR){SR.innerHTML='<div class="wrap">'+rvHTML({key:'__site',u:'s',top:1,nolist:1,h:'heading-2',title:'قيّم تجربتك مع NOIR',intro:'اشتريت منا أو تواصلت معنا؟ شاركنا رأيك في الموقع والخدمة.',ph:'كيف كانت تجربتك مع الموقع والخدمة؟'})+'</div>';rvRender(SR.querySelector('.rvw'));rvFetch('__site').then(function(){rvRender(SR.querySelector('.rvw'))})}
/* ===== السلة وتأكيد الطلب ===== */
/* اختياري: إشعار واتساب تلقائي لطلبات الكاش عبر CallMeBot. اتركهما فارغين لتعطيله. */
var CK='noir-cart-v1',LK='noir-last-order-v1',MAXQ=20,PAYL={cash:'كاش (عند الاستلام)',transfer:'حوالة مصرفية'};
function gid(i){return document.getElementById(i)}
function kfmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function kP(id){for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i];return null}
var SZ=[50,75,100,125,200];
function kPrice(x,sz){var v=x&&x.p?x.p[SZ.indexOf(sz)]:0;return v>0?v:0}
function kMax(id,sz){var x=kP(id),s=x&&x.st?x.st[SZ.indexOf(sz)]:null;return s==null?MAXQ:Math.max(0,Math.min(MAXQ,s))}
function kLoad(){try{var a=JSON.parse(localStorage.getItem(CK));if(!Array.isArray(a))return [];var o=[];a.forEach(function(l){if(!l)return;var x=kP(l.id),q=Math.floor(+l.qty);if(x&&SZ.indexOf(l.size)>-1&&q>=1&&kPrice(x,l.size)&&kMax(l.id,l.size)>=1)o.push({id:l.id,size:l.size,qty:Math.min(kMax(l.id,l.size),q)})});return o}catch(e){return []}}
var CART=kLoad(),FD={},PEND=null,RCO=null,RFRESH=false,UNDO=null;
var cbtn=gid('cartbtn'),cbadge=gid('cartbadge'),cdlg=gid('cartdlg'),cw=gid('cartw');
function kSave(){try{localStorage.setItem(CK,JSON.stringify(CART))}catch(e){}}
function kTotal(){return CART.reduce(function(s,l){return s+kPrice(kP(l.id),l.size)*l.qty},0)}
function kLine(id,sz){for(var i=0;i<CART.length;i++)if(CART[i].id===id&&CART[i].size===sz)return CART[i];return null}
function kAdd(id,sz,q){var l=kLine(id,sz);if(l)l.qty=Math.min(kMax(id,sz),l.qty+q);else CART.push({id:id,size:sz,qty:Math.min(kMax(id,sz),q)});kSave();kBadge(true)}
function kSet(id,sz,q){var l=kLine(id,sz);if(!l)return;if(q<1)CART.splice(CART.indexOf(l),1);else l.qty=Math.min(kMax(id,sz),q);kSave();kBadge(false)}
function kBadge(bump){var n=CART.length;cbadge.hidden=!n;cbadge.textContent=n;cbtn.setAttribute('aria-label',n?'السلة، '+n+(n===1?' صنف':' أصناف'):'السلة، فارغة');if(bump&&!rm){cbtn.classList.remove('bump');void cbtn.offsetWidth;cbtn.classList.add('bump')}}
function kStep(q,del,mx){mx=mx||MAXQ;return '<div class="qt" data-max="'+mx+'" role="group" aria-label="الكمية">'+(del&&q<=1?'<button type="button" class="qd" data-a="rm" aria-label="حذف من السلة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1.5 1.5 0 0 0 1.5 1.4h7A1.5 1.5 0 0 0 17 19l1-12M9 7V4.5h6V7"/></svg></button>':'<button type="button" data-a="dec" aria-label="إنقاص الكمية"'+(q<=1?' aria-disabled="true"':'')+'>−</button>')+'<span class="qv">'+q+'</span><button type="button" data-a="inc" aria-label="زيادة الكمية"'+(q>=mx?' aria-disabled="true"':'')+'>+</button></div>'}
function kSync(box,q){var mx=+(box.matches('.qt')?box:box.querySelector('.qt')).dataset.max||MAXQ;box.querySelector('.qv').textContent=q;box.querySelector('[data-a=dec]').setAttribute('aria-disabled',String(q<=1));box.querySelector('[data-a=inc]').setAttribute('aria-disabled',String(q>=mx))}
function kUndoBar(){return UNDO?'<p class="cundo body-3" role="status"><span>تم حذف '+esc(UNDO.n)+' ('+UNDO.size+' مل) من السلة.</span><button type="button" class="lk" data-a="undo">تراجع</button></p>':''}
function kHead(t){return '<div class="mh"><h2 class="heading-4" id="cartttl" tabindex="-1">'+t+'</h2><button type="button" class="cx" data-a="close" aria-label="إغلاق">×</button></div>'}
function kLast(){try{var o=JSON.parse(localStorage.getItem(LK));return o&&o.id&&Array.isArray(o.items)&&o.items.length&&PAYL[o.pay]?o:null}catch(e){return null}}
function kDate(t){var d=new Date(t),p=function(n){return n<10?'0'+n:n};return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()+' '+p(d.getHours())+':'+p(d.getMinutes())}

/* --- views --- */
function feeNote(){var t=ST.feeT,o=ST.feeO;return 'داخل طرابلس '+(t!=null?kfmt(t)+' د.ل':'تُؤكَّد معك')+(o!=null?'، وخارجها '+kfmt(o)+' د.ل':'، وخارجها تُؤكَّد معك')}
function vCart(){
 if(!CART.length){var last=kLast();return kHead('سلة المشتريات')+kUndoBar()+'<p class="body-3 ce">سلتك فارغة. اختر عطرًا من المجموعة وأضفه هنا.</p><div class="cacts"><button type="button" class="btn button-md" data-a="browse">تصفح المجموعة</button>'+(last?'<button type="button" class="btn ghost button-md" data-a="last">عرض آخر إيصال</button>':'')+'</div>'}
 var rows=CART.map(function(l){var x=kP(l.id),u=kPrice(x,l.size);return '<li class="cl" data-id="'+esc(l.id)+'" data-size="'+l.size+'"><img alt="" src="'+x.img+'"><div><p class="title-2">'+esc(x.n)+'</p><p class="caption-1 meta">'+esc(x.b)+' · '+l.size+' مل</p><p class="caption-1">'+kfmt(u)+' د.ل للقطعة</p></div><div class="cq">'+kStep(l.qty,true,kMax(l.id,l.size))+'<p class="title-2 lt">'+kfmt(u*l.qty)+' د.ل</p><button type="button" class="rmb" data-a="rm" aria-label="حذف '+esc(x.n)+' '+l.size+' مل من السلة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1.5 1.5 0 0 0 1.5 1.4h7A1.5 1.5 0 0 0 17 19l1-12M9 7V4.5h6V7"/></svg>حذف</button></div></li>'}).join('');
 return kHead('سلة المشتريات')+kUndoBar()+'<ul class="cls">'+rows+'</ul><div class="ctot"><span class="title-1">مجموع الأصناف</span><span class="title-1" id="csub">'+kfmt(kTotal())+' د.ل</span></div><p class="caption-1 meta">رسوم التوصيل تُضاف عند تأكيد الطلب ('+feeNote()+').</p><div class="cacts"><button type="button" class="btn button-md" data-a="checkout">إتمام الطلب</button><button type="button" class="btn ghost button-md" data-a="close">متابعة التسوق</button></div>'
}
function kFld(id,lab,ctl){return '<div class="fg"><label class="caption-1" for="'+id+'">'+lab+' <span class="req" aria-hidden="true">*</span></label>'+ctl+'<p class="caption-1 fe" id="'+id+'-e" role="alert"></p></div>'}
function vForm(){
 var d=FD,del=d.method==='delivery';
 return kHead('تأكيد الطلب')+'<button type="button" class="btn ghost sm button-sm" data-a="tocart">← رجوع للسلة</button><p class="body-3 meta cs">'+CART.length+(CART.length===1?' صنف':' أصناف')+' · مجموع الأصناف '+kfmt(kTotal())+' د.ل</p><p class="caption-1 meta">كل الخانات مطلوبة.</p><form id="ckform" novalidate>'
 +kFld('ckn','الاسم الكامل','<input id="ckn" class="rvin" name="name" type="text" maxlength="60" autocomplete="name" value="'+esc(d.name||'')+'" placeholder="مثال: أحمد محمد علي" aria-describedby="ckn-e">')
 +kFld('ckt','رقم الهاتف','<input id="ckt" class="rvin" name="phone" type="tel" inputmode="tel" dir="ltr" maxlength="20" autocomplete="tel" value="'+esc(d.phone||'')+'" placeholder="09XXXXXXXX" aria-describedby="ckt-e">')
 +'<fieldset class="fg" id="ckm"><legend class="caption-1">طريقة الاستلام <span class="req" aria-hidden="true">*</span></legend><div class="rd"><label class="rdo"><input type="radio" name="method" value="pickup"'+(d.method==='pickup'?' checked':'')+'><span>استلام من المحل</span></label><label class="rdo"><input type="radio" name="method" value="delivery"'+(del?' checked':'')+'><span>توصيل</span></label></div><p class="caption-1 fe" id="ckm-e" role="alert"></p></fieldset>'
 +'<div id="ckag"'+(del?'':' hidden')+'>'+kFld('ckz','المدينة','<select id="ckz" class="rvin" name="zone" aria-describedby="ckz-e ckfee"><option value="">اختر</option><option value="tripoli"'+(d.zone==='tripoli'?' selected':'')+'>داخل طرابلس</option><option value="other"'+(d.zone==='other'?' selected':'')+'>خارج طرابلس</option></select><p class="caption-1 meta" id="ckfee"></p>')+kFld('ckar','المنطقة','<input id="ckar" class="rvin" name="area" type="text" maxlength="60" autocomplete="address-level2" value="'+esc(d.area||'')+'" placeholder="مثال: عين زارة" aria-describedby="ckar-e">')+'</div>'
 +kFld('ckp','طريقة الدفع','<select id="ckp" class="rvin" name="pay" aria-describedby="ckp-e ckph"><option value="">اختر طريقة الدفع</option><option value="cash"'+(d.pay==='cash'?' selected':'')+'>كاش</option><option value="transfer"'+(d.pay==='transfer'?' selected':'')+'>حوالة مصرفية</option></select><p class="caption-1 meta" id="ckph"></p>')
 +'<button type="submit" class="btn button-md cks" id="cksub">تأكيد الطلب</button><p class="caption-1 fe" id="ckerr" role="alert"></p></form>'
}
function kFeeTxt(o){return o.method==='delivery'?(o.feeP?'تُؤكَّد معك':kfmt(o.fee||0)+' د.ل'):'بدون (استلام من المحل)'}
function kRc(o){
 var rows=o.items.map(function(i){return '<tr><td>'+esc(i.n)+'<br><span class="rcs">'+esc(i.b)+'</span></td><td class="n">'+i.size+' مل</td><td class="n">'+i.qty+'</td><td class="n">'+kfmt(i.price)+'</td><td class="n">'+kfmt(i.price*i.qty)+'</td></tr>'}).join('');
 var sub=o.sub!=null?o.sub:o.total;
 return '<div class="rc"><div class="rch"><div><p class="rcb">NOIR Perfumes</p><p class="rcs">'+esc((ST.address)||'النوفليين، طرابلس')+'</p></div><div><p class="rcs">إيصال طلب إلكتروني</p><p class="rci"><bdi dir="ltr">'+esc(o.id)+'</bdi></p><p class="rcs"><bdi dir="ltr">'+kDate(o.t)+'</bdi></p></div></div>'
 +'<dl class="rcd"><dt>الاسم</dt><dd>'+esc(o.name)+'</dd><dt>الهاتف</dt><dd><bdi dir="ltr">'+esc(o.phone)+'</bdi></dd><dt>الاستلام</dt><dd>'+(o.method==='delivery'?'توصيل':'استلام من المحل')+'</dd>'+(o.method==='delivery'?'<dt>المنطقة</dt><dd>'+(o.zone==='tripoli'?'طرابلس - ':o.zone==='other'?'خارج طرابلس - ':'')+esc(o.area)+'</dd>':'')+'<dt>الدفع</dt><dd>'+PAYL[o.pay]+'</dd></dl>'
 +'<div class="rcw"><table class="rct"><thead><tr><th>الصنف</th><th class="n">الحجم</th><th class="n">الكمية</th><th class="n">السعر (د.ل)</th><th class="n">الإجمالي (د.ل)</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
 +'<p class="rcln"><span>مجموع الأصناف</span><span>'+kfmt(sub)+' د.ل</span></p><p class="rcln"><span>رسوم التوصيل</span><span>'+kFeeTxt(o)+'</span></p>'
 +'<p class="rctot"><span>'+(o.feeP?'الإجمالي (بدون التوصيل)':'الإجمالي')+'</span><span>'+kfmt(o.total)+' د.ل</span></p>'
 +'<p class="rcnote">الأسعار محسوبة من قائمة الأسعار وقت الطلب، ويُؤكَّد التوفر معك قبل التسليم.'+(o.pay==='transfer'?' سنزوّدك ببيانات الحساب لإتمام الحوالة عبر واتساب.':'')+'</p></div>'
}
function kWaText(o){
 var L=['*طلب جديد من الموقع - NOIR Perfumes*','رقم الطلب: '+o.id,'التاريخ: '+kDate(o.t),'','*بيانات الزبون*','الاسم: '+o.name,'الهاتف: '+o.phone,'الاستلام: '+(o.method==='delivery'?'توصيل - '+(o.zone==='tripoli'?'طرابلس':o.zone==='other'?'خارج طرابلس':'')+' - المنطقة: '+o.area:'استلام من المحل'),'الدفع: '+PAYL[o.pay],'','*الأصناف*'];
 o.items.forEach(function(i,n){L.push((n+1)+') '+i.n+' ('+i.b+') - '+i.size+' مل × '+i.qty+' = '+kfmt(i.price*i.qty)+' د.ل')});
 L.push('','مجموع الأصناف: '+kfmt(o.sub!=null?o.sub:o.total)+' د.ل','رسوم التوصيل: '+kFeeTxt(o),'*الإجمالي: '+kfmt(o.total)+' د.ل*'+(o.feeP?' (بدون رسوم التوصيل)':''));
 return L.join('\n')
}
function kWaUrl(o){return 'https://wa.me/'+NUM+'?text='+encodeURIComponent(kWaText(o))}
function vReceipt(o){
 var b=RFRESH?(o.pay==='transfer'?'فتحنا لك واتساب لإرسال طلبك. إن لم يُفتح اضغط «فتح واتساب» أدناه. احتفظ بهذا الإيصال.':'وصلنا طلبك وسنتواصل معك لتأكيده. احتفظ بهذا الإيصال.'):'هذا آخر إيصال محفوظ على جهازك.';
 return kHead(RFRESH?'تم تأكيد طلبك':'آخر إيصال')+'<p class="cok body-3" role="status">'+b+'</p>'+kRc(o)+'<div class="cacts"><button type="button" class="btn button-md" data-a="print">حفظ الإيصال PDF</button>'+(o.pay==='transfer'?'<a class="btn ghost button-md" target="_blank" rel="noopener" href="'+kWaUrl(o)+'">فتح واتساب</a>':'')+'<button type="button" class="btn ghost button-md" data-a="close">إغلاق</button></div>'
}
function kHint(){var p=gid('ckp'),h=gid('ckph'),fz=gid('ckz'),fe=gid('ckfee');if(fz&&fe){var fv=fz.value==='tripoli'?ST.feeT:fz.value==='other'?ST.feeO:undefined;fe.textContent=!fz.value?'':fv!=null?'رسوم التوصيل: '+kfmt(fv)+' د.ل.':'رسوم التوصيل لهذه المنطقة نؤكدها معك بعد الطلب.'}
 if(!p||!h)return;var m=document.querySelector('#ckform input[name=method]:checked');m=m?m.value:'';h.textContent=p.value==='cash'?(m==='delivery'?'تدفع نقدًا عند استلام الطلب.':m==='pickup'?'تدفع نقدًا عند الاستلام من المحل.':'تدفع نقدًا عند الاستلام.'):p.value==='transfer'?'بعد التأكيد يُفتح واتساب لإرسال طلبك، ونزوّدك ببيانات الحساب.':''}

/* --- open / close / render --- */
function kView(n,o,keep){
 cw.innerHTML=n==='form'?vForm():n==='receipt'?vReceipt(o):vCart();
 if(n==='form')kHint();
 if(!keep){cdlg.scrollTop=0;var t=gid('cartttl');if(t)t.focus()}
}
function kOpen(n,o){if(!cdlg.open){if(cdlg.showModal)cdlg.showModal();else cdlg.setAttribute('open','');document.body.classList.add('lock')}kView(n,o)}
function kClose(){if(cdlg.close&&cdlg.open)cdlg.close();else cdlg.removeAttribute('open');document.body.classList.remove('lock')}
cdlg.addEventListener('close',function(){document.body.classList.remove('lock')});
cdlg.addEventListener('click',function(e){if(e.target===cdlg)kClose()});
cbtn.addEventListener('click',function(){kOpen('cart')});

/* --- form logic --- */
function normPhone(v){v=String(v).replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[۰-۹]/g,function(c){return c.charCodeAt(0)-1776}).replace(/[\s\-().]/g,'');var m=v.match(/^(?:\+|00)?218(9\d{8})$/)||v.match(/^0(9\d{8})$/);return m?'0'+m[1]:''}
function kVals(){var f=gid('ckform'),m=f.querySelector('input[name=method]:checked');return {name:gid('ckn').value,phone:gid('ckt').value,method:m?m.value:'',area:gid('ckar').value,zone:gid('ckz').value,pay:gid('ckp').value}}
function kSaveFD(){if(gid('ckform'))FD=kVals()}
function kErr(id,msg){var i=gid(id),e=gid(id+'-e');if(e)e.textContent=msg||'';if(i&&i.tagName!=='FIELDSET'){if(msg)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')}}
function kValidate(){
 var f=gid('ckform'),bad=null,v=kVals();
 function fail(id,msg,sel){kErr(id,msg);if(!bad)bad=sel?f.querySelector(sel):gid(id)}
 ['ckn','ckt','ckm','ckz','ckar','ckp'].forEach(function(i){kErr(i,'')});
 var nm=v.name.replace(/\s+/g,' ').trim();
 if(nm.split(' ').length<2||nm.length<5||/\d/.test(nm))fail('ckn','اكتب اسمك الكامل (الاسم واللقب).');
 var ph=normPhone(v.phone);if(!ph)fail('ckt','اكتب رقم هاتف ليبي صحيحًا، مثال: 0912345678.');
 if(!v.method)fail('ckm','اختر استلام من المحل أو توصيل.','input[name=method]');
 var ar=v.area.replace(/\s+/g,' ').trim();if(v.method==='delivery'&&!v.zone)fail('ckz','اختر داخل طرابلس أو خارجها.');
 if(v.method==='delivery'&&ar.length<2)fail('ckar','اكتب المنطقة التي سنوصل إليها.');
 if(!v.pay)fail('ckp','اختر طريقة الدفع.');
 return bad?{bad:bad}:{ok:{name:nm,phone:ph,method:v.method,area:v.method==='delivery'?ar:'',zone:v.method==='delivery'?v.zone:'',pay:v.pay}}
}
function kKey(){var a='abcdefghjkmnpqrstuvwxyz23456789',s='',r=new Uint8Array(16);try{crypto.getRandomValues(r)}catch(e){for(var i=0;i<16;i++)r[i]=Math.floor(Math.random()*256)}for(var j=0;j<16;j++)s+=a.charAt(r[j]%a.length);return 'k-'+Date.now().toString(36)+'-'+s}
function fromServer(r){return {id:r.number,t:Date.parse(r.created_at)||Date.now(),name:r.name,phone:r.phone,method:r.method,zone:r.zone,area:r.area||'',pay:r.payment,
 items:(r.items||[]).map(function(i){return {n:i.name,b:i.brand,size:i.size,qty:i.qty,price:+i.price}}),sub:+r.subtotal,fee:+r.delivery_fee,feeP:!!r.delivery_fee_pending,total:+r.total}}
function oSubmit(v,key){
 var body={p:{key:key,name:v.name,phone:v.phone,method:v.method,zone:v.zone||null,area:v.area,payment:v.pay,items:CART.map(function(l){return {id:l.id,size:l.size,qty:l.qty}})}};
 return SB.rpc('place_order',body).then(fromServer)
}
var EM={ORDERS_CLOSED:'الطلبات متوقفة مؤقتًا. تواصل معنا عبر واتساب.',BAD_NAME:'تحقق من الاسم.',BAD_PHONE:'تحقق من رقم الهاتف.',BAD_METHOD:'اختر طريقة الاستلام.',BAD_PAYMENT:'اختر طريقة الدفع.',BAD_ZONE:'اختر المدينة.',BAD_AREA:'تحقق من المنطقة.',EMPTY_CART:'السلة فارغة.',TOO_MANY_ITEMS:'عدد الأصناف كبير جدًا.',BAD_ITEM:'في السلة صنف غير صالح.',RATE_LIMIT:'أرسلت طلبات كثيرة خلال وقت قصير. حاول بعد قليل أو تواصل معنا عبر واتساب.',QTY_LIMIT:'الكمية المطلوبة أكبر من الحد المسموح.'};
function kErrMsg(err){var m=String(err&&err.message||''),c=m.split(':')[0],n=m.slice(c.length+1).trim();
 if(c==='OUT_OF_STOCK')return {t:'الكمية المطلوبة من «'+esc(n)+'» لم تعد متوفرة. حدّثنا سلتك، راجعها ثم أعد المحاولة.',sync:1};
 if(c==='ITEM_UNAVAILABLE')return {t:'أحد الأصناف في سلتك لم يعد متاحًا بهذا الحجم. حدّثنا سلتك، راجعها ثم أعد المحاولة.',sync:1};
 if(EM[c])return {t:EM[c]};
 if(!err||!err.status)return {t:'تعذّر الاتصال بالخادم. تحقق من الإنترنت ثم أعد المحاولة.'};
 return {t:'تعذّر إرسال طلبك الآن (رمز الخطأ '+err.status+')، جرّب مرة ثانية أو تواصل معنا عبر واتساب.'}}
function kRefresh(){return typeof window.NOIR_FETCH==='function'?window.NOIR_FETCH().then(function(d){P.length=0;d.cat.forEach(function(x){P.push(x)});CART=kLoad();kSave();kBadge(false)}).catch(function(){}):Promise.resolve()}
function kDone(o){PEND=null;UNDO=null;CART=[];kSave();kBadge(false);try{localStorage.setItem(LK,JSON.stringify(o))}catch(e){}RCO=o;RFRESH=true;kView('receipt',o)}
function kPrint(o){
 if(!o)return;var pr=gid('printrcpt'),t0=document.title;pr.innerHTML=kRc(o);document.title='NOIR-Receipt-'+o.id;
 var back=function(){document.title=t0;pr.innerHTML=''};
 window.addEventListener('afterprint',back,{once:true});if(!('onafterprint' in window))setTimeout(back,4000);
 window.print()
}

/* --- events inside the cart dialog --- */
cw.addEventListener('click',function(e){
 var b=e.target.closest('[data-a]');if(!b||!cw.contains(b))return;var a=b.dataset.a;
 if(a==='undo'){if(UNDO){if(!kLine(UNDO.id,UNDO.size)){CART.splice(Math.min(UNDO.idx,CART.length),0,{id:UNDO.id,size:UNDO.size,qty:UNDO.qty});kSave();kBadge(true)}UNDO=null;kView('cart')}return}
 if(a==='close'){UNDO=null;kClose();return}
 if(a==='browse'){kClose();if(location.hash==='#collection'){var c=gid('collection');if(c)c.scrollIntoView()}else location.hash='#collection';return}
 if(a==='checkout'){UNDO=null;kView('form');return}
 if(a==='tocart'){kSaveFD();kView('cart');return}
 if(a==='last'){var o=kLast();if(o){RFRESH=false;RCO=o;kView('receipt',o)}return}
 if(a==='print'){kPrint(RCO);return}
 var li=b.closest('.cl');if(!li)return;var id=li.dataset.id,sz=+li.dataset.size,l=kLine(id,sz);if(!l)return;
 if(a==='rm'){UNDO={id:id,size:sz,qty:l.qty,idx:CART.indexOf(l),n:kP(id).n};kSet(id,sz,0);kView('cart');return}
 if(a==='inc'||a==='dec'){if(b.getAttribute('aria-disabled')==='true')return;UNDO=null;var sc=cdlg.scrollTop;kSet(id,sz,l.qty+(a==='inc'?1:-1));kView('cart',null,true);cdlg.scrollTop=sc;var nl=cw.querySelector('.cl[data-id="'+id+'"][data-size="'+sz+'"]');if(nl){var nb=nl.querySelector('.qt button:'+(a==='inc'?'last':'first')+'-child');if(nb)nb.focus()}}
});
cw.addEventListener('input',function(e){var t=e.target;if(!t.closest('#ckform'))return;kSaveFD();if(t.id)kErr(t.id,'');gid('ckerr').textContent=''});
cw.addEventListener('change',function(e){var t=e.target;if(!t.closest('#ckform'))return;kSaveFD();if(t.name==='method'){gid('ckag').hidden=t.value!=='delivery';kErr('ckm','');if(t.value!=='delivery')kErr('ckar','')}if(t.name==='pay')kErr('ckp','');if(t.name==='zone')kErr('ckz','');kHint()});
cw.addEventListener('submit',function(e){
 var f=e.target.closest('#ckform');if(!f)return;e.preventDefault();
 var er=gid('ckerr'),btn=gid('cksub');er.textContent='';kSaveFD();
 var r=kValidate();if(r.bad){r.bad.focus();return}
 if(!CART.length){kView('cart');return}
 if(btn.disabled)return;
 var v=r.ok,sig=JSON.stringify([v,CART]);
 if(!PEND||PEND.sig!==sig)PEND={sig:sig,key:kKey()};
 btn.disabled=true;btn.textContent='جارٍ إرسال الطلب…';
 var wnd=null;if(v.pay==='transfer'){try{wnd=window.open('about:blank','_blank');if(wnd)wnd.opener=null}catch(x){wnd=null}}
 oSubmit(v,PEND.key).then(function(o){
  if(wnd&&!wnd.closed){try{wnd.location.href=kWaUrl(o)}catch(x){}}
  kDone(o)
 }).catch(function(err){
  if(wnd){try{wnd.close()}catch(x){}}
  var m=kErrMsg(err);console.error('order failed',err&&err.status,err&&err.message);
  btn.disabled=false;btn.textContent='تأكيد الطلب';
  er.innerHTML=m.t+(m.sync?'':' <a class="lk" target="_blank" rel="noopener" href="'+link('أرغب في إرسال طلبي عبر واتساب')+'">واتساب</a>');
  if(m.sync){PEND=null;kRefresh().then(function(){if(!CART.length)kView('cart');else{er=gid('ckerr');if(er)er.innerHTML=m.t}})}
 });
});

/* --- product page: add to cart --- */
pv.addEventListener('click',function(e){
 var th=e.target.closest('.pthumb');if(th){var m=gid('pmain');if(m)m.src=th.dataset.src;pv.querySelectorAll('.pthumb').forEach(function(t){t.removeAttribute('aria-current')});th.setAttribute('aria-current','true');return}
 if(e.target.closest('[data-a=opencart]')){kOpen('cart');return}
 var b=e.target.closest('.pbuy [data-a]');if(!b)return;
 var box=b.closest('.pbuy'),q=+box.querySelector('.qv').textContent||1,a=b.dataset.a;
 if(a==='inc'||a==='dec'){if(b.getAttribute('aria-disabled')==='true')return;kSync(box,Math.max(1,Math.min(+box.querySelector('.qt').dataset.max||MAXQ,q+(a==='inc'?1:-1))));return}
 if(a==='add'){
  var x=kP(box.dataset.id),sz=+box.dataset.size;if(!x||!kPrice(x,sz))return;
  kAdd(x.id,sz,q);kSync(box,1);
  var m=pv.querySelector('.addmsg');if(m){m.hidden=false;m.innerHTML='أُضيف إلى السلة: '+esc(x.n)+' · '+sz+' مل × '+q+'. <button type="button" class="lk" data-a="opencart">عرض السلة</button>'}
  b.textContent='تمت الإضافة ✓';b.classList.add('added');setTimeout(function(){b.textContent='أضف للسلة';b.classList.remove('added')},1600)
 }
});
kBadge(false);

document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+NUM)});
document.querySelectorAll('[data-s]').forEach(function(el){var v=ST.raw[el.dataset.s];if(v)el.textContent=v});
document.querySelectorAll('[data-h]').forEach(function(el){var v=ST.raw[el.dataset.h];if(v&&/^https:\/\//.test(v))el.href=v});
var an=gid('annc');if(an&&ST.raw.announcement){an.textContent=ST.raw.announcement;an.hidden=false}
if(an&&!an.hidden)window.addEventListener('scroll',function(){document.body.classList.toggle('annc-off',window.scrollY>40)},{passive:true});
window.addEventListener('hashchange',route);route();
};
