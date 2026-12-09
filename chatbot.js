let lastResult = null;

const menu = {
  "chicken biriyani": 279,
  "veg biriyani": 199,
  "chicken burger": 149,
  "paneer tikka": 199,
  "choco lava cake": 129,
  "chicken fried rice": 199,
  "veg fried rice": 149,
  "butter chicken": 249,
  "paneer butter masala": 219
};

function createChatbotUI() {
  if (document.getElementById('chatBtn')) return;
  const btn = document.createElement('button');
  btn.id = 'chatBtn';
  btn.innerHTML = '🤖';
  btn.onclick = toggleChat;
  btn.style.cssText = 'position:fixed;bottom:20px;right:20px;width:60px;height:60px;border-radius:50%;background:#ff6b35;color:white;font-size:28px;border:none;cursor:pointer;z-index:9999;box-shadow:0 4px 15px rgba(0,0,0,0.3);';
  document.body.appendChild(btn);

  const win = document.createElement('div');
  win.id = 'chatWindow';
  win.style.cssText = 'display:none;position:fixed;bottom:90px;right:20px;width:320px;max-width:90vw;height:450px;background:white;border-radius:15px;flex-direction:column;overflow:hidden;z-index:9999;box-shadow:0 8px 25px rgba(0,0,0,0.3);';
  win.innerHTML = `
    <div style="background:#ff6b35;color:white;padding:12px;font-weight:bold;display:flex;justify-content:space-between;align-items:center;">
      <span>🤖 FOODORA Assistant</span><span onclick="toggleChat()" style="cursor:pointer;">✕</span>
    </div>
    <div style="padding:8px;display:flex;gap:5px;flex-wrap:wrap;background:#fff5f0;">
      <button onclick="sendQuick('Best Seller')" style="padding:5px 10px;border-radius:15px;border:1px solid #ff6b35;background:white;cursor:pointer;">Best Seller</button>
      <button onclick="sendQuick('Veg')" style="padding:5px 10px;border-radius:15px;border:1px solid #ff6b35;background:white;cursor:pointer;">Veg</button>
      <button onclick="sendQuick('Offers')" style="padding:5px 10px;border-radius:15px;border:1px solid #ff6b35;background:white;cursor:pointer;">Offers</button>
    </div>
    <div id="chatBody" style="flex:1;padding:10px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;background:#fafafa;"></div>
    <div style="display:flex;padding:8px;gap:5px;border-top:1px solid #eee;">
      <input id="chatInput" placeholder="Type here..." onkeydown="if(event.key==='Enter') sendChat()" style="flex:1;padding:8px;border:1px solid #ddd;border-radius:20px;outline:none;">
      <button onclick="sendChat()" style="background:#ff6b35;color:white;border:none;padding:8px 15px;border-radius:20px;cursor:pointer;">Send</button>
    </div>`;
  document.body.appendChild(win);
  addMsg('Hi da! Naan FOODORA Assistant! 🤖 Enna venum? Menu, Offer, illa Maths kooda kekalam da!', 'bot');
}

function toggleChat() {
  const w = document.getElementById('chatWindow');
  if (!w) return;
  if (w.style.display === 'none' || w.style.display === '') { w.style.display = 'flex'; }
  else { w.style.display = 'none'; }
}

function addMsg(text, who) {
  const body = document.getElementById('chatBody');
  if (!body) return;
  const d = document.createElement('div');
  d.style.cssText = who === 'bot' ? 'background:white;padding:8px 12px;border-radius:12px;max-width:85%;align-self:flex-start;box-shadow:0 1px 3px rgba(0,0,0,0.1);font-size:14px;' : 'background:#ff6b35;color:white;padding:8px 12px;border-radius:12px;max-width:85%;align-self:flex-end;font-size:14px;';
  d.innerText = text;
  body.appendChild(d);
  body.scrollTop = body.scrollHeight;
}

function sendQuick(t) {
  const inp = document.getElementById('chatInput');
  inp.value = t;
  sendChat();
}

function sendChat() {
  const inp = document.getElementById('chatInput');
  const q = inp.value.trim();
  if (!q) return;
  addMsg(q, 'user');
  inp.value = '';
  setTimeout(() => { addMsg(getReply(q), 'bot'); }, 300);
}

function getReply(q) {
  const t = q.toLowerCase().trim();

  if (/^[0-9+\-*/().\s]+$/.test(t) && /[+\-*/]/.test(t)) {
    try {
      const res = Function('"use strict"; return (' + t + ')')();
      lastResult = res;
      return 'Answer: ' + res + ' da! Vera ethavathu calculate panna solra?';
    } catch(e) { return 'Ayyo calculation la thappu irukku da!'; }
  }
  if (t.includes('add') && lastResult !== null) {
    const nums = t.match(/\d+/g);
    if (nums) {
      const n = parseInt(nums[0]);
      const res = lastResult + n;
      lastResult = res;
      return lastResult - n + ' + ' + n + ' = ' + res + ' da!';
    }
  }
  if (t.includes('biriyani') || t.includes('biryani')) return 'Chicken Biriyani ₹279 da! Super taste ah irukkum! Order pannava?';
  if (t.includes('best') || t.includes('seller')) return 'Best Seller: Chicken Biriyani ₹279, Butter Chicken ₹249 da! 🔥';
  if (t.includes('veg')) return 'Veg la Veg Biriyani ₹199, Paneer Tikka ₹199 irukku da!';
  if (t.includes('offer')) return 'Offer: 20% OFF! Code: FOODIE20 use pannu da! 🎉';
  if (t.includes('hi') || t.includes('hello') || t.includes('hey')) return 'Hi da! Naan FOODORA Assistant! Enna sapdanum?';
  if (t.includes('thank')) return 'Paravalla da! Vera ethavathu venuma? 😊';

  for (let item in menu) {
    if (t.includes(item)) return item + ' - ₹' + menu[item] + ' da! Order pannava?';
  }
  return 'Puriyala da! Menu, Offer, Best Seller nu kelu, illa Maths kooda kekalam!';
}

createChatbotUI();
