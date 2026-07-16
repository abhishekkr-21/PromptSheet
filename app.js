// -------------------------------------------------------------
// DATA: yahan apni images/prompts add ya edit karein
// -------------------------------------------------------------
const ITEMS = [
  { id:1, title:"Golden Hour Portrait, Woman", category:"portrait", model:"Midjourney v6", ratio:"3:4", style:"Editorial", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
    prompt:"Elegant woman with flowing hair, golden hour sunlight, soft rim light, rooftop city background bokeh, fashion editorial photography, shot on 85mm f/1.4, warm tones --ar 3:4" },
  { id:2, title:"Urban Street Style, Man", category:"portrait", model:"Stable Diffusion XL", ratio:"3:4", style:"Streetwear", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80",
    prompt:"Handsome man in tailored streetwear, confident pose, neon-lit city street background at night, cinematic color grade, sharp jawline detail, fashion photography --ar 3:4" },
  { id:3, title:"Studio Beauty, Amber Light", category:"portrait", model:"Midjourney v6", ratio:"4:5", style:"Studio", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80",
    prompt:"Professional studio beauty portrait of a woman, amber rim lighting, dark gradient background, glowing skin, soft shadow, high-end fashion editorial style" },
  { id:4, title:"Beachside Model, Sunset", category:"portrait", model:"DALL-E 3", ratio:"3:4", style:"Lifestyle", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
    prompt:"Attractive woman walking along the beach at sunset, warm orange sky, gentle ocean waves, flowing summer dress, candid lifestyle photography, golden light" },
  { id:5, title:"Rooftop City Lights, Man", category:"cinematic", model:"Midjourney v6", ratio:"3:4", style:"Cinematic", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    prompt:"Confident man in a tailored suit standing on a rooftop, city skyline glowing behind him at dusk, cinematic lighting, sharp focus, GQ magazine style portrait --ar 3:4" },
  { id:6, title:"Garden Portrait, Soft Light", category:"portrait", model:"Stable Diffusion XL", ratio:"4:5", style:"Natural", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80",
    prompt:"Beautiful woman surrounded by blooming flowers in a garden, soft natural diffused light, pastel color palette, dreamy bokeh background, romantic portrait photography" },
  { id:7, title:"Downtown Portrait, Golden Tone", category:"portrait", model:"Midjourney v6", ratio:"3:4", style:"Editorial", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80",
    prompt:"Stylish man leaning against a brick wall in downtown, warm golden tone grading, denim jacket, relaxed confident expression, street fashion editorial shot" },
  { id:8, title:"Evening Glow Portrait, Woman", category:"cinematic", model:"DALL-E 3", ratio:"4:5", style:"Cinematic", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80",
    prompt:"Elegant woman with soft curls, evening city lights blurred in background, warm cinematic glow, silk dress, dramatic yet soft lighting, high fashion portrait" },
  { id:9, title:"Mountain Backdrop, Man", category:"landscape", model:"Midjourney v6", ratio:"3:4", style:"Outdoor", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80",
    prompt:"Rugged handsome man standing against a scenic mountain backdrop, adventure clothing, golden hour rim light, crisp outdoor photography, national geographic style" },
  { id:10, title:"City Bokeh Portrait, Woman", category:"portrait", model:"Stable Diffusion XL", ratio:"3:4", style:"Editorial", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=600&q=80",
    prompt:"Fashionable woman with striking eyes, blurred city bokeh lights background at night, glamorous makeup, studio-quality portrait lighting, vogue style photography" },
  { id:11, title:"Classic Portrait, Warm Studio", category:"portrait", model:"Midjourney v6", ratio:"4:5", style:"Studio", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80",
    prompt:"Charismatic man in a crisp white shirt, warm studio background, soft key light with subtle shadow, classic magazine cover style portrait, sharp detail" },
  { id:12, title:"Sunlit Terrace Portrait, Woman", category:"portrait", model:"DALL-E 3", ratio:"3:4", style:"Lifestyle", creatorName:"PromptSheet",
    image:"https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80",
    prompt:"Elegant woman relaxing on a sunlit terrace overlooking the sea, breezy hair, warm summer tones, lifestyle editorial photography, soft natural light" },
];

const CATEGORY_OPTIONS = ["Portrait","Cinematic","Fantasy","Landscape","Sci-fi","Anime","Abstract","Streetwear","Studio","Nature"];

const categories = ["all", ...new Set(ITEMS.map(i => i.category))];
const toolbar = document.getElementById('toolbar');
const grid = document.getElementById('grid');

categories.forEach(cat => {
  const b = document.createElement('button');
  b.className = 'tag-btn' + (cat === 'all' ? ' active' : '');
  b.textContent = cat === 'all' ? 'All' : cat[0].toUpperCase() + cat.slice(1);
  b.dataset.cat = cat;
  b.onclick = () => {
    document.querySelectorAll('.tag-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    render(cat);
  };
  toolbar.appendChild(b);
});

function addCategoryTagIfMissing(cat){
  if(!document.querySelector(`.tag-btn[data-cat="${cat}"]`)){
    const b = document.createElement('button');
    b.className = 'tag-btn';
    b.textContent = cat[0].toUpperCase() + cat.slice(1);
    b.dataset.cat = cat;
    b.onclick = () => {
      document.querySelectorAll('.tag-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      render(cat);
    };
    toolbar.appendChild(b);
  }
}

function itemKey(item){
  return item.firestoreId || ('static-' + item.id);
}

function render(filter='all'){
  grid.innerHTML = '';
  ITEMS.filter(i => filter==='all' || i.category===filter).forEach(item => {
    const fig = document.createElement('figure');
    fig.onclick = (e) => { if(!e.target.closest('.card-download')) openModal(item); };
    fig.innerHTML = `
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="frame-tag">#${String(item.id).padStart(3,'0')}</div>
      <button class="card-download" title="Download" data-url="${item.image}" data-name="${item.title}">⬇</button>
      <div class="hover-hint">
        <span class="card-meta-row"><span class="card-creator">${item.creatorName || item.style}</span></span>
        <span class="click-lbl">Click for prompt →</span>
      </div>
    `;
    fig.querySelector('.card-download').onclick = (e) => {
      e.stopPropagation();
      downloadImage(item.image, item.title);
    };
    grid.appendChild(fig);
  });
}
render();

function downloadImage(url, name){
  const filename = (name || 'promptsheet-image').replace(/[^a-z0-9-_]+/gi,'_').slice(0,50) + '.jpg';
  fetch(url, { mode:'cors' })
    .then(res => res.blob())
    .then(blob => {
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(blobUrl);
    })
    .catch(() => {
      // fallback if CORS blocks fetch — open in new tab so user can save manually
      window.open(url, '_blank');
    });
}

// Modal logic
const overlay = document.getElementById('overlay');
const lbImg = document.getElementById('lbImg');
const lbTitle = document.getElementById('lbTitle');
const lbFrame = document.getElementById('lbFrame');
const lbPrompt = document.getElementById('lbPrompt');
const lbModel = document.getElementById('lbModel');
const lbRatio = document.getElementById('lbRatio');
const lbStyle = document.getElementById('lbStyle');
const copiedMsg = document.getElementById('copiedMsg');
const lbCreator = document.getElementById('lbCreator');
const lbActions = document.querySelector('.lb-actions');
const lbSocial = document.getElementById('lbSocial');
const likeBtn = document.getElementById('likeBtn');
const likeCount = document.getElementById('likeCount');
const commentToggleBtn = document.getElementById('commentToggleBtn');
const commentCount = document.getElementById('commentCount');
const commentSection = document.getElementById('commentSection');
const commentList = document.getElementById('commentList');
const commentInput = document.getElementById('commentInput');
const commentSubmit = document.getElementById('commentSubmit');
const commentLoginHint = document.getElementById('commentLoginHint');
const lbDownloadBtn = document.getElementById('lbDownloadBtn');
const lbDeleteBtn = document.getElementById('lbDeleteBtn');

let currentItem = null;
let engagementUnsub = null;
const localEngagement = {}; // fallback store when firebase isn't configured

function openModal(item){
  currentItem = item;
  lbImg.src = item.image;
  lbTitle.textContent = item.title;
  lbFrame.textContent = `Frame ${String(item.id).padStart(3,'0')}`;
  lbPrompt.textContent = item.prompt;
  lbModel.textContent = item.model;
  lbRatio.textContent = item.ratio;
  lbStyle.textContent = item.style;
  lbCreator.innerHTML = item.creatorName ? `Banaya gaya by <b>${item.creatorName}</b>` : '';
  copiedMsg.classList.remove('show');
  lbDownloadBtn.onclick = () => downloadImage(item.image, item.title);

  const canDelete = fbReady && auth.currentUser && item.firestoreId && item.uploaderId === auth.currentUser.uid;
  lbDeleteBtn.style.display = canDelete ? 'inline-block' : 'none';
  lbDeleteBtn.onclick = () => {
    if(!canDelete) return;
    if(!confirm('Ye image permanently delete kar dein?')) return;
    lbDeleteBtn.disabled = true;
    lbDeleteBtn.textContent = 'Deleting…';
    const cleanup = [ db.collection('images').doc(item.firestoreId).delete() ];
    if(item.storagePath){
      cleanup.push(storage.ref().child(item.storagePath).delete().catch(()=>{}));
    }
    Promise.all(cleanup)
      .then(() => { closeModal(); })
      .catch(err => {
        alert('Delete nahi ho paya: ' + err.message);
        lbDeleteBtn.disabled = false;
        lbDeleteBtn.textContent = 'Delete Image';
      });
  };

  commentSection.style.display = 'none';
  commentList.innerHTML = '';
  commentInput.value = '';

  loadEngagement(item);
  overlay.classList.add('open');
}
function closeModal(){
  overlay.classList.remove('open');
  if(engagementUnsub){ engagementUnsub(); engagementUnsub = null; }
}

document.getElementById('closeBtn').onclick = closeModal;
document.getElementById('closeBtn2').onclick = closeModal;
overlay.addEventListener('click', e => { if(e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ closeModal(); } });

document.getElementById('copyBtn').onclick = () => {
  navigator.clipboard.writeText(lbPrompt.textContent).then(() => {
    copiedMsg.classList.add('show');
    setTimeout(() => copiedMsg.classList.remove('show'), 2000);
  });
};

commentToggleBtn.onclick = () => {
  commentSection.style.display = commentSection.style.display === 'none' ? 'block' : 'none';
};

// -------------------------------------------------------------
// Real AI image generation (Pollinations — free, no API key)
// -------------------------------------------------------------
let nextId = ITEMS.length + 1;
const genBtn = document.getElementById('genBtn');
const genPromptEl = document.getElementById('genPrompt');
const genRatioEl = document.getElementById('genRatio');

genBtn.onclick = () => {
  const promptText = genPromptEl.value.trim();
  if(!promptText){
    genPromptEl.focus();
    genPromptEl.style.borderColor = '#b5352f';
    setTimeout(() => genPromptEl.style.borderColor = '', 900);
    return;
  }

  genBtn.disabled = true;
  genBtn.textContent = 'Generating…';

  const [w, h] = genRatioEl.value.split('x').map(Number);
  const seed = Math.floor(Math.random() * 1000000);
  const apiUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(promptText)}?width=${w}&height=${h}&seed=${seed}&nologo=true`;

  const fig = document.createElement('figure');
  fig.innerHTML = `
    <div class="gen-card">
      <div class="spinner"></div>
      <div class="gen-status">Generating image…</div>
    </div>
  `;
  grid.prepend(fig);

  const img = new Image();
  img.onload = () => {
    const creatorName = (fbReady && auth.currentUser) ? (auth.currentUser.displayName || auth.currentUser.email) : 'Guest';
    const item = {
      id: nextId++,
      title: promptText.length > 40 ? promptText.slice(0,40) + '…' : promptText,
      category: 'generated',
      model: 'Pollinations AI',
      ratio: `${w}:${h}`,
      style: 'Generated',
      image: apiUrl,
      prompt: promptText,
      creatorName
    };
    ITEMS.unshift(item);

    fig.onclick = (e) => { if(!e.target.closest('.card-download')) openModal(item); };
    fig.innerHTML = `
      <img src="${apiUrl}" alt="${item.title}">
      <div class="frame-tag">#${String(item.id).padStart(3,'0')}</div>
      <button class="card-download" title="Download" data-url="${apiUrl}" data-name="${item.title}">⬇</button>
      <div class="hover-hint">
        <span class="card-meta-row"><span class="card-creator">${item.creatorName}</span></span>
        <span class="click-lbl">Click for prompt →</span>
      </div>
    `;
    fig.querySelector('.card-download').onclick = (e) => { e.stopPropagation(); downloadImage(apiUrl, item.title); };

    addCategoryTagIfMissing('generated');

    genBtn.disabled = false;
    genBtn.textContent = 'Generate';
    genPromptEl.value = '';
  };
  img.onerror = () => {
    fig.innerHTML = `
      <div class="gen-card">
        <div class="gen-status" style="color:#e07a6f;">Generation fail ho gayi — dobara try karein</div>
      </div>
    `;
    genBtn.disabled = false;
    genBtn.textContent = 'Generate';
  };
  img.src = apiUrl;
};

// -------------------------------------------------------------
// FIREBASE SETUP — apni config yahan paste karein
// (Firebase Console → Project Settings → General → Your apps → SDK config)
// -------------------------------------------------------------
const firebaseConfig = {
  apiKey: "AIzaSyAjWOo_v5cGi95Qp0bt_VVVVYYClz4ac6w",
  authDomain: "promt-ed40a.firebaseapp.com",
  projectId: "promt-ed40a",
  storageBucket: "promt-ed40a.firebasestorage.app",
  messagingSenderId: "643199546223",
  appId: "1:643199546223:web:6edbf7742076ee06f42e9a",
  measurementId: "G-8L73955PJG"
};
let fbReady = false;
try{
  if(firebaseConfig.apiKey !== "YOUR_API_KEY"){
    firebase.initializeApp(firebaseConfig);
    fbReady = true;
  }
}catch(e){ console.warn("Firebase config missing/invalid", e); }

const auth = fbReady ? firebase.auth() : null;
const db = fbReady ? firebase.firestore() : null;
const storage = fbReady ? firebase.storage() : null;

// ---------- UI refs ----------
const userChip = document.getElementById('userChip');
const userAvatar = document.getElementById('userAvatar');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');
const uploadFromChipBtn = document.getElementById('uploadFromChipBtn');
const appContent = document.getElementById('appContent');
const authConfigWarning = document.getElementById('authConfigWarning');

const authOverlay = document.getElementById('authOverlay');
const authBoxMain = document.getElementById('authBoxMain');
const authTitle = document.getElementById('authTitle');
const tabLogin = document.getElementById('tabLogin');
const tabSignup = document.getElementById('tabSignup');
const authEmail = document.getElementById('authEmail');
const authPass = document.getElementById('authPass');
const authError = document.getElementById('authError');
const authSubmit = document.getElementById('authSubmit');
const googleBtn = document.getElementById('googleBtn');
const authHint = document.getElementById('authHint');

const verifyBanner = document.getElementById('verifyBanner');
const resendVerifyBtn = document.getElementById('resendVerifyBtn');
const verifyLogoutBtn = document.getElementById('verifyLogoutBtn');

const uploadOverlay = document.getElementById('uploadOverlay');
const uploadClose = document.getElementById('uploadClose');
const uploadDrop = document.getElementById('uploadDrop');
const uploadDropText = document.getElementById('uploadDropText');
const uploadFile = document.getElementById('uploadFile');
const uploadPreview = document.getElementById('uploadPreview');
const uploadCategory = document.getElementById('uploadCategory');
const uploadPromptInput = document.getElementById('uploadPromptInput');
const uploadError = document.getElementById('uploadError');
const uploadSubmit = document.getElementById('uploadSubmit');
const autoPromptStatus = document.getElementById('autoPromptStatus');

// populate category dropdown
CATEGORY_OPTIONS.forEach(c => {
  const opt = document.createElement('option');
  opt.value = c.toLowerCase();
  opt.textContent = c;
  uploadCategory.appendChild(opt);
});

let authMode = 'login';
let selectedFile = null;

if(!fbReady){
  authConfigWarning.textContent = 'Firebase config abhi set nahi hai — login kaam nahi karega jab tak config add na ho.';
  authSubmit.disabled = true;
  googleBtn.disabled = true;
}

tabLogin.onclick = () => {
  authMode='login'; tabLogin.classList.add('active'); tabSignup.classList.remove('active');
  authTitle.textContent='PromptSheet me login karein'; authSubmit.textContent='Login'; authError.textContent='';
  authHint.textContent = '';
};
tabSignup.onclick = () => {
  authMode='signup'; tabSignup.classList.add('active'); tabLogin.classList.remove('active');
  authTitle.textContent='Naya account banayein'; authSubmit.textContent='Sign up'; authError.textContent='';
  authHint.textContent = 'Sirf valid Gmail address (@gmail.com) se signup ho sakta hai. Signup ke baad verification email aayega.';
};

function isValidEmailFormat(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function isGmailAddress(email){
  return /^[^\s@]+@gmail\.com$/i.test(email);
}

authSubmit.onclick = () => {
  if(!fbReady){ authError.textContent='Firebase config set nahi hai — pehle setup karein.'; return; }
  const email = authEmail.value.trim();
  const pass = authPass.value;
  if(!email || !pass){ authError.textContent='Email aur password dono bharein.'; return; }
  if(!isValidEmailFormat(email)){ authError.textContent='Ye ek valid email address nahi hai.'; return; }

  authError.textContent='';

  if(authMode === 'signup'){
    if(!isGmailAddress(email)){
      authError.textContent = 'Signup ke liye sirf @gmail.com email allowed hai (Google se bana hua account).';
      return;
    }
    auth.createUserWithEmailAndPassword(email, pass)
      .then(cred => cred.user.sendEmailVerification())
      .then(() => { authEmail.value=''; authPass.value=''; })
      .catch(err => { authError.textContent = err.message; });
  } else {
    auth.signInWithEmailAndPassword(email, pass)
      .then(() => { authEmail.value=''; authPass.value=''; })
      .catch(err => { authError.textContent = err.message; });
  }
};

googleBtn.onclick = () => {
  if(!fbReady){ authError.textContent='Firebase config set nahi hai — pehle setup karein.'; return; }
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider)
    .catch(err => { authError.textContent = err.message; });
};

logoutBtn.onclick = () => { if(fbReady) auth.signOut(); };
verifyLogoutBtn.onclick = () => { if(fbReady) auth.signOut(); };

resendVerifyBtn.onclick = () => {
  if(fbReady && auth.currentUser){
    auth.currentUser.sendEmailVerification().then(() => {
      resendVerifyBtn.textContent = 'Verification email dobara bhej diya ✓';
      setTimeout(() => resendVerifyBtn.textContent = 'Verification email dobara bhejein', 3000);
    });
  }
};

function isEmailVerifiedOrGoogle(user){
  // Google sign-in emails are already verified by Google.
  const isGoogleUser = user.providerData.some(p => p.providerId === 'google.com');
  return isGoogleUser || user.emailVerified;
}

if(fbReady){
  auth.onAuthStateChanged(user => {
    if(user && isEmailVerifiedOrGoogle(user)){
      // Unlock the site
      authOverlay.classList.remove('open');
      verifyBanner.classList.remove('show');
      appContent.classList.add('show');
      userChip.style.display='flex';
      const label = user.displayName || user.email || 'User';
      userName.textContent = label.length>16 ? label.slice(0,16)+'…' : label;
      userAvatar.textContent = label[0].toUpperCase();
    } else if(user && !isEmailVerifiedOrGoogle(user)){
      // Logged in but email not verified yet — keep locked, show verify screen
      appContent.classList.remove('show');
      authOverlay.classList.add('open');
      authBoxMain.style.display = 'none';
      verifyBanner.classList.add('show');
      userChip.style.display='none';
    } else {
      // Logged out — force login
      appContent.classList.remove('show');
      authOverlay.classList.add('open');
      authBoxMain.style.display = 'block';
      verifyBanner.classList.remove('show');
      userChip.style.display='none';
      uploadOverlay.classList.remove('open');
    }
  });
}

// ---------- Upload flow ----------
function openUpload(){
  if(!fbReady || !auth.currentUser){ authOverlay.classList.add('open'); return; }
  selectedFile = null;
  uploadFile.value=''; uploadPreview.style.display='none';
  uploadDropText.textContent='Click karke image chunein';
  uploadDrop.classList.remove('has-file');
  uploadPromptInput.value=''; uploadError.textContent=''; autoPromptStatus.textContent='';
  uploadCategory.selectedIndex = 0;
  uploadOverlay.classList.add('open');
}
uploadFromChipBtn.onclick = openUpload;
uploadClose.onclick = () => uploadOverlay.classList.remove('open');
uploadOverlay.addEventListener('click', e => { if(e.target===uploadOverlay) uploadOverlay.classList.remove('open'); });

uploadDrop.onclick = () => uploadFile.click();
uploadFile.onchange = () => {
  const f = uploadFile.files[0];
  if(!f) return;
  selectedFile = f;
  uploadDropText.textContent = f.name;
  uploadDrop.classList.add('has-file');
  const reader = new FileReader();
  reader.onload = e => {
    uploadPreview.src = e.target.result;
    uploadPreview.style.display='block';
    autoGeneratePrompt(e.target.result);
  };
  reader.readAsDataURL(f);
};

// -------------------------------------------------------------
// Auto-prompt generation — image select karte hi caption ban jata hai
// (transformers.js, browser me hi chalta hai, koi API key nahi chahiye)
// Caption + real color/lighting analysis se ek bada, detailed prompt
// banaya jata hai jisme background/color-grading copy ho sake,
// lekin face/identity preserve karne ki clear instruction bhi ho.
// -------------------------------------------------------------
let captionPipelinePromise = null;
async function getCaptionPipeline(){
  if(!captionPipelinePromise){
    const { pipeline } = await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2');
    captionPipelinePromise = pipeline('image-to-text', 'Xenova/vit-gpt2-image-captioning');
  }
  return captionPipelinePromise;
}

function loadImageElement(src){
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function analyzeImageColors(imgEl){
  const size = 48;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(imgEl, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;
  let r=0, g=0, b=0, count=0;
  for(let i=0; i<data.length; i+=4){
    r += data[i]; g += data[i+1]; b += data[i+2]; count++;
  }
  r/=count; g/=count; b/=count;
  const brightness = (r+g+b)/3;
  const max = Math.max(r,g,b), min = Math.min(r,g,b);
  const saturation = max===0 ? 0 : (max-min)/max;
  const warmth = r - b; // positive = warm tones, negative = cool tones
  return { brightness, saturation, warmth };
}

function describeColorGrading({ brightness, saturation, warmth }){
  let tone;
  if(warmth > 18) tone = 'warm golden-amber color grading';
  else if(warmth < -18) tone = 'cool blue-toned cinematic color grading';
  else tone = 'balanced, neutral color grading';

  let light;
  if(brightness > 175) light = 'bright, airy high-key lighting';
  else if(brightness < 85) light = 'moody, dramatic low-key lighting with deep shadows';
  else light = 'soft, evenly diffused natural lighting';

  let sat;
  if(saturation > 0.32) sat = 'rich, vibrant color saturation';
  else sat = 'gently muted, desaturated tones';

  return `${tone}, ${light}, ${sat}`;
}

function buildRichPrompt(caption, colorDesc){
  const cleanCaption = caption
    ? caption.charAt(0).toUpperCase() + caption.slice(1).replace(/\.$/, '')
    : 'Portrait of a person';

  return `${cleanCaption}. Background, environment, ${colorDesc}, cinematic composition with shallow depth of field, subtle film grain, editorial photography style, shot on 50mm lens with professional color grading. IMPORTANT — identity lock: keep the subject's exact face, facial features, skin tone and expression completely unchanged; only recreate this background, lighting, mood and color grading style when this prompt is used with a different person's own photo. High detail, ultra realistic --ar 3:4`;
}

async function autoGeneratePrompt(dataUrl){
  autoPromptStatus.textContent = 'Image dekh ke detailed prompt generate ho raha hai… (pehli baar thoda time lagega)';
  try{
    const [captioner, imgEl] = await Promise.all([
      getCaptionPipeline(),
      loadImageElement(dataUrl)
    ]);
    const result = await captioner(dataUrl);
    const baseCaption = (result && result[0] && result[0].generated_text) ? result[0].generated_text.trim() : '';
    const colorDesc = describeColorGrading(analyzeImageColors(imgEl));
    const finalPrompt = buildRichPrompt(baseCaption, colorDesc);

    uploadPromptInput.value = finalPrompt;
    autoPromptStatus.textContent = '✓ Detailed prompt generate ho gaya — chahen to edit kar sakte hain';
  }catch(err){
    console.warn('Auto-caption failed', err);
    autoPromptStatus.textContent = 'Prompt automatic generate nahi ho paya — khud likh dein.';
  }
}

uploadSubmit.onclick = () => {
  if(!fbReady){ uploadError.textContent='Firebase config set nahi hai.'; return; }
  if(!auth.currentUser){ uploadError.textContent='Pehle login karein.'; return; }
  if(!selectedFile){ uploadError.textContent='Pehle ek image chunein.'; return; }
  const promptText = uploadPromptInput.value.trim();
  if(!promptText){ uploadError.textContent='Prompt likhna zaroori hai.'; return; }
  const chosenCategory = uploadCategory.value;

  uploadError.textContent=''; uploadSubmit.disabled=true; uploadSubmit.textContent='Uploading…';

  const uid = auth.currentUser.uid;
  const creatorName = auth.currentUser.displayName || auth.currentUser.email;
  const path = `uploads/${uid}/${Date.now()}_${selectedFile.name}`;
  const ref = storage.ref().child(path);

  ref.put(selectedFile).then(snap => snap.ref.getDownloadURL())
    .then(url => db.collection('images').add({
        title: promptText.length>40 ? promptText.slice(0,40)+'…' : promptText,
        prompt: promptText,
        image: url,
        storagePath: path,
        category: chosenCategory,
        model: 'User Upload',
        ratio: '—',
        style: chosenCategory[0].toUpperCase() + chosenCategory.slice(1),
        creatorName,
        uploaderId: uid,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }))
    .then(() => {
      uploadOverlay.classList.remove('open');
      uploadSubmit.disabled=false; uploadSubmit.textContent='Upload karein';
    })
    .catch(err => {
      uploadError.textContent = err.message;
      uploadSubmit.disabled=false; uploadSubmit.textContent='Upload karein';
    });
};

// ---------- Live sync: community uploads into gallery ----------
if(fbReady){
  db.collection('images').orderBy('createdAt','desc').onSnapshot(snapshot => {
    let changed = false;
    snapshot.docChanges().forEach(change => {
      if(change.type === 'added'){
        const d = change.doc.data();
        if(!ITEMS.some(i => i.firestoreId === change.doc.id)){
          ITEMS.unshift({
            id: nextId++,
            firestoreId: change.doc.id,
            title: d.title, category: d.category, model: d.model,
            ratio: d.ratio, style: d.style, image: d.image, prompt: d.prompt,
            creatorName: d.creatorName, uploaderId: d.uploaderId, storagePath: d.storagePath
          });
          changed = true;
        }
      } else if(change.type === 'removed'){
        const idx = ITEMS.findIndex(i => i.firestoreId === change.doc.id);
        if(idx !== -1){
          ITEMS.splice(idx, 1);
          changed = true;
          if(currentItem && currentItem.firestoreId === change.doc.id){
            closeModal();
          }
        }
      }
    });
    if(changed){
      addCategoryTagIfMissing('community');
      const activeTab = document.querySelector('.tag-btn.active');
      render(activeTab ? activeTab.dataset.cat : 'all');
    }
  });
}

// -------------------------------------------------------------
// Likes & Comments (Firestore-backed with local fallback)
// -------------------------------------------------------------
function renderComments(comments){
  commentList.innerHTML = '';
  if(!comments || comments.length === 0){
    commentList.innerHTML = `<div class="comment-empty">Abhi koi comment nahi — sabse pehle likhein</div>`;
    return;
  }
  comments.slice().reverse().forEach(c => {
    const div = document.createElement('div');
    div.className = 'comment-item';
    div.innerHTML = `<b>${c.name}</b>: ${c.text}`;
    commentList.appendChild(div);
  });
}

function setSocialUI(likes, likedByMe, comments){
  likeCount.textContent = likes || 0;
  commentCount.textContent = (comments || []).length;
  likeBtn.classList.toggle('liked', !!likedByMe);
  renderComments(comments);
}

function loadEngagement(item){
  const key = itemKey(item);

  if(!fbReady){
    const data = localEngagement[key] || { likes:0, likedBy:[], comments:[] };
    localEngagement[key] = data;
    const uidPlaceholder = 'guest';
    setSocialUI(data.likes, data.likedBy.includes(uidPlaceholder), data.comments);

    likeBtn.onclick = () => {
      const liked = data.likedBy.includes(uidPlaceholder);
      if(liked){ data.likedBy = data.likedBy.filter(x=>x!==uidPlaceholder); data.likes--; }
      else { data.likedBy.push(uidPlaceholder); data.likes++; }
      setSocialUI(data.likes, !liked, data.comments);
    };
    commentSubmit.onclick = () => {
      const text = commentInput.value.trim();
      if(!text) return;
      data.comments.push({ name:'Guest', text });
      commentInput.value='';
      setSocialUI(data.likes, data.likedBy.includes(uidPlaceholder), data.comments);
    };
    commentLoginHint.style.display = 'none';
    return;
  }

  const ref = db.collection('engagement').doc(key);
  engagementUnsub = ref.onSnapshot(doc => {
    const data = doc.exists ? doc.data() : { likes:0, likedBy:[], comments:[] };
    const uid = auth.currentUser ? auth.currentUser.uid : null;
    const likedByMe = uid ? (data.likedBy||[]).includes(uid) : false;
    setSocialUI(data.likes||0, likedByMe, data.comments||[]);
  });

  likeBtn.onclick = () => {
    if(!auth.currentUser) return;
    const uid = auth.currentUser.uid;
    ref.get().then(doc => {
      const data = doc.exists ? doc.data() : { likes:0, likedBy:[], comments:[] };
      const likedBy = data.likedBy || [];
      const liked = likedBy.includes(uid);
      const update = liked
        ? { likedBy: firebase.firestore.FieldValue.arrayRemove(uid), likes: (data.likes||0) - 1 }
        : { likedBy: firebase.firestore.FieldValue.arrayUnion(uid), likes: (data.likes||0) + 1 };
      ref.set(update, { merge:true });
    });
  };

  if(auth.currentUser){
    commentLoginHint.style.display = 'none';
    commentSubmit.onclick = () => {
      const text = commentInput.value.trim();
      if(!text || !auth.currentUser) return;
      const name = auth.currentUser.displayName || auth.currentUser.email;
      ref.set({
        comments: firebase.firestore.FieldValue.arrayUnion({ name, text, uid: auth.currentUser.uid })
      }, { merge:true }).then(() => { commentInput.value=''; });
    };
  } else {
    commentLoginHint.style.display = 'block';
  }
}
