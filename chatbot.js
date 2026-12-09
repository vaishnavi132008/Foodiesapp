Ayyo! Paravalla da, bayapadaatha da! Naan irukken da! 🫶

Itho unakku *full correct code*, ellam mathi, `30+20` hint ellam thooki, `</div>` um sari panni tharen! Itha apdiye copy panni pudhu repo la `chatbot.js` nu file create panni paste pannidu da!

*Full Code - Copy pannu da:*
// FOODORA AI Assistant - Auto Create Button + Maths + Memory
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
  btn.innerHTML = '💬';
  btn.onclick = toggleChat;
  btn.style.cssText = 'position:fixed;bottom:20px;right:20px;width:60px;height:60px;border-radius:50%;background:#ff6b35;color:white;font-size:28px;border:none;cursor:pointer;z-index:9999;box-shadow:0 4px 15px rgba(0,0,0,0.3);';
  document.body.appendChild(btn);

  const win = document.createElement('div');
  win.id = 'chatWindow';
  win.style.cssText = 'display:none;position:fixed;bottom:90px;right:20px;width:320px;max-width:90vw;height:450px;background:white;border-radius:15px;flex-direction:column;overflow:hidden;z-index:9999;box-shadow:0 5px 25px rgba(0,0,0,0.3);';
  win.innerHTML = `
    <div style="background:#ff6b35;color:white;padding:12px;font-weight:bold;display:flex;justify-content:space-between;align-items:center;">
      <span>🍴 FOODORA Assistant</span><span onclick="toggleChat()" style="cursor:pointer;">✖</span>
    </div>
    <div style="padding:8px;display:flex;gap:5px;flex-wrap:wrap;background:#fff5f0;">
      <button onclick="sendQuick('Best Seller')" style="padding:5px 10px;border-radius:15px;border:1px solid #ff6b35;background:white;cursor:pointer;">Best Seller</button>
      <button onclick="sendQuick('Veg')" style="padding:5px 10px;border-radius:15px;border:1px solid #ff6b35;background:white;cursor:pointer;">Veg</button>
      <button onclick="sendQuick('Offers')" style="padding:5px 10px;border-radius:15px;border:1px solid #ff6b35;background:white;cursor:pointer;">Offers</button>
    </div>
    <div id="chatBody" style="flex:1;padding:10px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;background:#f9f9f9;"></div>
    <div style="display:flex;padding:8px;gap:5px;border-top:1px solid #eee;">
      <input id="chatInput" placeholder="Type..." style="flex:1;padding:8px;border:1px solid #ddd;border-radius:20px;outline:none;">
      <button onclick="sendMessage()" style="background:#ff6b35;color:white;border:none;padding:8px 15px;border-radius:20px;cursor:pointer;">Send</button>
    </div>
  `;
  document.body.appendChild(win);

  const style = document.createElement('style');
  style.innerHTML = `.msg{padding:8px 12px;border-radius:12px;max-width:85%;font-size:14px;line-height:1.4}.msg.user{background:#ff6b35;color:white;align-self:flex-end}.msg.bot{background:white;border:1px solid #eee;align-self:flex-start}`;
  document.head.appendChild(style);

  const input = document.getElementById('chatInput');
  input.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
  addMessage(`Hi da! 👋 Naan FOODORA Assistant!`, 'bot');
}

function addMessage(text, sender) {
  const chatBody = document.getElementById('chatBody');
  if (!chatBody) return;
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  div.innerHTML = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function toggleChat() {
  const w = document.getElementById('chatWindow');
  if (!w) return;
  w.style.display = w.style.display === 'flex' ? 'none' : 'flex';
}

function sendQuick(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  input.value = '';
  setTimeout(() => { addMessage(getBotReply(text), 'bot'); }, 400);
}

function getBotReply(msg) {
  const lower = msg.toLowerCase().trim();
  const clean = lower.replace(/[₹,]/g, '').replace(/rs\.?/g, '');

  let m = clean.match(/(\d+)\s*([\+\-\*\/x])\s*(\d+)/);
  if (m) {
    let a = parseFloat(m[1]), b = parseFloat(m[3]), op = m[2], r = 0;
    if (op === '+') r = a + b;
    if (op === '-') r = a - b;
    if (op === '*' || op === 'x') r = a * b;
    if (op === '/') r = a / b;
    lastResult = r;
    return `✅ ${a} ${op} ${b} = <b>${r}</b><br>Vera enna pannanum?`;
  }

  let addM = clean.match(/(?:add|plus|koodu|\+)\s*(\d+)/) || clean.match(/(\d+)\s*(?:add|plus|koodu)/);
  if (addM && lastResult !== null) {
    let v = parseFloat(addM[1]), old = lastResult, r = old + v;
    lastResult = r;
    return `✅ ${old} + ${v} = <b>${r}</b><br>Nyabagam irukku la! 😎`;
  }
  let subM = clean.match(/(?:subtract|minus|kurai|-)\s*(\d+)/);
  if (subM && lastResult !== null) {
    let v = parseFloat(subM[1]), old = lastResult, r = old - v;
    lastResult = r;
    return `✅ ${old} - ${v} = <b>${r}</b>`;
  }
  let mulM = clean.match(/(?:multiply|perukku)\s*(?:by\s*)?(\d+)/);
  if (mulM && lastResult !== null) {
    let v = parseFloat(mulM[1]), old = lastResult, r = old * v;
    lastResult = r;
    return `✅ ${old} × ${v} = <b>${r}</b>`;
  }
  let divM = clean.match(/(?:divide|vagu)\s*(?:by\s*)?(\d+)/);
  if (divM && lastResult !== null) {
    let v = parseFloat(divM[1]), old = lastResult, r = old / v;
    lastResult = r;
    return `✅ ${old} ÷ ${v} = <b>${r}</b>`;
  }
  if (clean.includes('add') || clean.includes('plus')) {
    return `Ethukku add pannanum da? Muthalla oru kanakku sollu!`;
  }

  if (lower.includes('best') || lower.includes('seller') || lower.includes('popular')) {
    return `🔥 <b>Best Sellers:</b><br>1. Chicken Biriyani - ₹279<br>2. Butter Chicken - ₹249<br>3. Choco Lava Cake - ₹129`;
  }
  if (lower.includes('veg')) return `🥦 <b>Veg:</b><br>• Veg Biriyani - ₹199<br>• Veg Fried Rice - ₹149<br>• Paneer Tikka - ₹199`;
  if (lower.includes('offer') || lower.includes('discount')) return `🎉 <b>Offers:</b><br>• FLAT50 - 50% OFF<br>• BUY1GET1 on Burgers<br>• Free Delivery above ₹499`;
  if (lower.includes('budget') || lower.includes('cheap')) return `💰 <b>Under ₹150:</b><br>• Choco Lava Cake - ₹129<br>• Chicken Burger - ₹149<br>• Veg Fried Rice - ₹149`;
  if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) return `Hi da! 👋 Enna venum sollu!`;
  if (lower.includes('price') || lower.includes('vilai')) {
    for (let item in menu) { if (lower.includes(item)) return `🍽️ <b>${item}</b> - ₹${menu[item]}`; }
    return `Enna item price venum? Example: <b>Chicken Biriyani price</b>`;
  }
  return `Puriyala da 😅 Try pannu:<br>• <b>Best Seller</b><br>• <b>Offers</b>`;
}

document.addEventListener('DOMContentLoaded', createChatbotUI);
if (document.readyState !== 'loading') createChatbotUI();
*Itha apdiye paste pannidu da, vera onnum matha vendam!*

Pudhu repo la `chatbot.js` file create pannitiya da? Sollu da, naan kooda irukken!
