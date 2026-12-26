G.drawBackdrop = function (ctx) {
  ctx.fillStyle = '#171b28';
  ctx.fillRect(0, 0, G.W, G.H);
};
G.drawTiles = function (ctx) {
  const s = G.state;
  for (let ty = 0; ty < G.ROWS; ty++) for (let tx = 0; tx < G.COLS; tx++) {
    const x = tx * G.TILE, y = G.TOP + ty * G.TILE, key = tx + ',' + ty;
    const gate = s.gates.find(g => g.tx === tx && g.ty === ty);
    const hidden = s.hidden.get(key);
    if (gate) {
      ctx.fillStyle = gate.open ? '#23403d' : '#7a4a21';
      ctx.fillRect(x + 2, y + 2, G.TILE - 4, G.TILE - 4);
      ctx.strokeStyle = '#ffb703'; ctx.strokeRect(x + 6, y + 6, G.TILE - 12, G.TILE - 12);
    } else if (hidden && !hidden.revealed) {
      ctx.fillStyle = '#2b3350'; ctx.fillRect(x + 1, y + 1, G.TILE - 2, G.TILE - 2);
      ctx.strokeStyle = 'rgba(123,241,168,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 20, y + 9); ctx.lineTo(x + 31, y + 20); ctx.lineTo(x + 20, y + 31); ctx.lineTo(x + 9, y + 20);
      ctx.closePath(); ctx.stroke();
    } else if (hidden && hidden.revealed) {
      ctx.fillStyle = '#1d3b34'; ctx.fillRect(x + 1, y + 1, G.TILE - 2, G.TILE - 2);
      ctx.strokeStyle = '#7bf1a8'; ctx.strokeRect(x + 5, y + 5, G.TILE - 10, G.TILE - 10);
    } else if (s.walls.has(key)) {
      ctx.fillStyle = '#2b3350'; ctx.fillRect(x + 1, y + 1, G.TILE - 2, G.TILE - 2);
      ctx.fillStyle = '#39415e'; ctx.fillRect(x + 1, y + 1, G.TILE - 2, 5);
      if (s.decoys.has(key)) {
        ctx.strokeStyle = 'rgba(255,120,120,0.5)'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 12, y + 12); ctx.lineTo(x + 28, y + 28);
        ctx.moveTo(x + 28, y + 12); ctx.lineTo(x + 12, y + 28);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = (tx + ty) % 2 ? '#1c2233' : '#1a1f2f';
      ctx.fillRect(x, y, G.TILE, G.TILE);
    }
  }
};
G.drawPickups = function (ctx) {
  const s = G.state;
  for (const c of s.clues) if (!c.taken) {
    ctx.fillStyle = '#ffd166'; ctx.font = '20px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('◆', c.x, c.y + 7);
  }
  for (const o of s.orbs) if (!o.taken) {
    ctx.fillStyle = '#8ecae6';
    ctx.beginPath(); ctx.arc(o.x, o.y, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#10131c'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('⚡', o.x, o.y + 4);
  }
  for (const sw of s.switches) {
    ctx.fillStyle = sw.on ? '#2ec4b6' : '#ffb703';
    ctx.fillRect(sw.x - 13, sw.y - 13, 26, 26);
    ctx.fillStyle = '#10131c'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(sw.on ? '✓' : '!', sw.x, sw.y + 5);
  }
};
