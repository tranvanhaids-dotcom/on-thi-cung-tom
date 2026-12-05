/* ===== Ôn Thi Cùng Tôm — logic ứng dụng ===== */
(function () {
"use strict";
var D = window.DATA, DIA = window.DIA || {}, PAIRS = window.PAIRS || [];
var ORDER = ["nguvan", "khtn", "lichsu", "dialy", "gdcd", "congnghe", "tin"];
var HOME_CARDS = [
  { k: "nguvan" }, { k: "khtn" },
  { k: "_ld", name: "Lịch sử & Địa lí", icon: "🗺️", hue: 38, parts: ["lichsu", "dialy"] },
  { k: "gdcd" }, { k: "congnghe" }, { k: "tin" }
];
var app = document.getElementById("app");
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function strip(h) { var d = document.createElement("div"); d.innerHTML = h; return (d.textContent || "").replace(/\s+/g, " ").trim(); }

/* ---------- Lưu tiến độ ---------- */
var store = {
  get: function (k, f) { try { var v = localStorage.getItem("ot6:" + k); return v === null ? f : JSON.parse(v); } catch (e) { return f; } },
  set: function (k, v) { try { localStorage.setItem("ot6:" + k, JSON.stringify(v)); } catch (e) {} }
};
var prog = store.get("prog", {}) || {};
function mark(id, ok) { if (prog[id] === "ok" && !ok) return; prog[id] = ok ? "ok" : "no"; store.set("prog", prog); }
function statOf(sub) {
  var done = 0, ok = 0, tot = 0, d = D[sub];
  if (!d) return { done: 0, ok: 0, tot: 0 };
  (d.mcq || []).forEach(function (q) { tot++; var v = prog[sub + ":m:" + q.n]; if (v) { done++; if (v === "ok") ok++; } });
  (d.tf || []).forEach(function (q) { tot++; var v = prog[sub + ":t:" + q.n]; if (v) { done++; if (v === "ok") ok++; } });
  (d.tfg || []).forEach(function (g) { g.items.forEach(function (it) { tot++; var v = prog[sub + ":g:" + g.n + it.k]; if (v) { done++; if (v === "ok") ok++; } }); });
  return { done: done, ok: ok, tot: tot };
}
function totalStats() { var a = { done: 0, ok: 0, tot: 0 }; ORDER.forEach(function (s) { var x = statOf(s); a.done += x.done; a.ok += x.ok; a.tot += x.tot; }); return a; }

/* ---------- Âm thanh ---------- */
var sndOn = store.get("snd", true) !== false, AC = null;
function ac() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
  if (AC && AC.state === "suspended") { try { AC.resume(); } catch (e) {} }
  return AC;
}
function tone(freq, t0, dur, type, vol) {
  var c = ac(); if (!c) return;
  var o = c.createOscillator(), g = c.createGain();
  o.type = type || "sine";
  o.frequency.setValueAtTime(freq, c.currentTime + t0);
  g.gain.setValueAtTime(0.0001, c.currentTime + t0);
  g.gain.linearRampToValueAtTime(vol || 0.16, c.currentTime + t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t0 + dur);
  o.connect(g); g.connect(c.destination);
  o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + 0.02);
}
var SFX = {
  tap: function () { tone(560, 0, 0.07, "triangle", 0.07); },
  right: function () { [[784, 0], [1047, 0.08], [1319, 0.16]].forEach(function (p) { tone(p[0], p[1], 0.22, "triangle", 0.13); }); },
  wrong: function () { tone(196, 0, 0.2, "sawtooth", 0.1); tone(147, 0.1, 0.26, "sawtooth", 0.1); },
  flip: function () { tone(420, 0, 0.09, "sine", 0.08); tone(640, 0.06, 0.1, "sine", 0.07); },
  win: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, i * 0.1, 0.4, "triangle", 0.14); }); },
  over: function () { [392, 330, 262, 196].forEach(function (f, i) { tone(f, i * 0.14, 0.34, "sawtooth", 0.11); }); },
  tick: function () { tone(900, 0, 0.04, "square", 0.05); }
};
function play(n) { if (sndOn && SFX[n]) { try { SFX[n](); } catch (e) {} } }

/* ---------- Đọc to (giọng Việt) ---------- */
var speaking = false;
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  try {
    var wasSpeaking = speaking;
    window.speechSynthesis.cancel();
    speaking = false;
    if (wasSpeaking) return;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "vi-VN"; u.rate = 0.92; u.pitch = 1.05;
    var vs = window.speechSynthesis.getVoices() || [];
    for (var i = 0; i < vs.length; i++) { if (/^vi/i.test(vs[i].lang)) { u.voice = vs[i]; break; } }
    u.onend = function () { speaking = false; };
    u.onerror = function () { speaking = false; };
    speaking = true;
    window.speechSynthesis.speak(u);
  } catch (e) { speaking = false; }
}
function readBtn(text) { return '<button class="btn sm" data-speak="' + esc(text) + '" title="Nghe đọc">🔈 Nghe</button>'; }

/* ---------- Điều hướng ---------- */
var VIEWS = {};
var gameTimer = null;            // bộ đếm giờ của trò chơi đang chạy
var gen = 0;                     // mã phiên bản màn hình: đổi màn thì mọi hẹn giờ cũ hết hiệu lực
function clearGameTimer() { if (gameTimer) { clearInterval(gameTimer); gameTimer = null; } }
function go(h) { if (location.hash.slice(1) === h) { render(); } else { location.hash = h; } }
function render() {
  var h = location.hash.slice(1) || "home";
  gen++;
  clearGameTimer();
  window.scrollTo(0, 0);
  if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); speaking = false; } catch (e) {} }
  var m = /^mon-([a-z]+)$/.exec(h);
  if (m && D[m[1]]) return VIEWS.subject(m[1]);
  if (h === "game") return VIEWS.gameHub();
  if (h === "game-chuong") return VIEWS.gChuong();
  if (h === "game-ghep") return VIEWS.gGhep();
  if (h === "game-chop") return VIEWS.gChop();
  return VIEWS.home();
}
window.addEventListener("hashchange", render);

/* ---------- Trang chủ ---------- */
VIEWS.home = function () {
  var t = totalStats();
  var pct = t.tot ? Math.round(t.done / t.tot * 100) : 0;
  var acc = t.done ? Math.round(t.ok / t.done * 100) : 0;
  var cards = HOME_CARDS.map(function (c) {
    if (c.parts) {
      var st = { done: 0, tot: 0 };
      c.parts.forEach(function (p) { var x = statOf(p); st.done += x.done; st.tot += x.tot; });
      var pc = st.tot ? Math.round(st.done / st.tot * 100) : 0;
      return '<div class="subj" data-hue="' + c.hue + '" style="--hue:' + c.hue + '">' +
        '<div class="row1"><span class="emo">' + c.icon + '</span><div style="min-width:0"><h3>' + c.name + '</h3>' +
        '<div class="sub">2 phân môn · ' + st.tot + ' câu trắc nghiệm</div></div></div>' +
        '<div class="bar"><i style="width:' + pc + '%"></i></div>' +
        '<div class="subparts">' + c.parts.map(function (p) {
          return '<button class="btn sm" data-go="mon-' + p + '">' + D[p].icon + ' ' + D[p].name + '</button>';
        }).join("") + '</div></div>';
    }
    var d = D[c.k], s = statOf(c.k), pc2 = s.tot ? Math.round(s.done / s.tot * 100) : 0;
    var nEs = (d.essay || []).length + (d.shortAns || []).length;
    var subLine = s.tot + " câu trắc nghiệm" + (nEs ? " · " + nEs + " phần tự luận" : " · có sẵn bảng đáp án của cô");
    return '<button class="subj" data-hue="' + d.hue + '" style="--hue:' + d.hue + '" data-go="mon-' + d.id + '">' +
      '<div class="row1"><span class="emo">' + d.icon + '</span><div style="min-width:0"><h3>' + d.name + '</h3>' +
      '<div class="sub">' + subLine + '</div></div></div>' +
      '<div class="bar"><i style="width:' + pc2 + '%"></i></div>' +
      '<div class="cnt">' + (s.done ? "Đã làm " + s.done + "/" + s.tot + " câu" : "Chưa bắt đầu — bấm để vào ôn") + '</div></button>';
  }).join("");

  app.innerHTML =
    '<section class="hero">' +
      '<h1>Chào Tôm, ôn thi thôi! 🚀</h1>' +
      '<p>Toàn bộ đề cương cuối kì I lớp 6 — giữ nguyên lời văn và số thứ tự từng câu, để con đối chiếu được với bản giấy.</p>' +
      '<div class="stats">' +
        '<div class="stat"><b>' + t.tot + '</b><span>câu trắc nghiệm</span></div>' +
        '<div class="stat"><b>' + pct + '%</b><span>đã luyện</span></div>' +
        '<div class="stat"><b>' + (t.done ? acc + "%" : "–") + '</b><span>tỉ lệ đúng</span></div>' +
        '<div class="stat"><b>' + store.get("best", 0) + '</b><span>kỉ lục chuông vàng</span></div>' +
      '</div>' +
    '</section>' +
    '<div class="sechead"><h2>📚 Sáu môn học</h2><span class="pill">Bấm vào môn để vào ôn</span></div>' +
    '<div class="grid">' + cards + '</div>' +
    '<div class="sechead"><h2>🎮 Chơi mà học</h2></div>' +
    '<div class="gamegrid">' +
      '<button class="gcard" data-go="game-chuong"><span class="emo">🔔</span><h3>Rung Chuông Vàng</h3><p>20 câu trộn cả 6 môn, 3 mạng, mỗi câu 20 giây. Phá kỉ lục nào!</p></button>' +
      '<button class="gcard" data-go="game-ghep"><span class="emo">🃏</span><h3>Ghép Đôi Trí Nhớ</h3><p>Lật thẻ tìm cặp thuật ngữ và ý nghĩa. Càng ít lượt lật càng giỏi.</p></button>' +
      '<button class="gcard" data-go="game-chop"><span class="emo">⚡</span><h3>Đúng Hay Sai Chớp Nhoáng</h3><p>60 giây, trả lời thật nhanh thật nhiều câu đúng/sai.</p></button>' +
    '</div>' +
    (t.done ? '<div class="sechead"><h2>🧹 Dọn dẹp</h2></div><button class="btn sm" id="reset">Xoá toàn bộ tiến độ để làm lại từ đầu</button>' : "");

  var r = document.getElementById("reset");
  if (r) {
    r.onclick = function () {
      if (r.dataset.sure) { prog = {}; store.set("prog", {}); play("tap"); render(); }
      else { r.dataset.sure = "1"; r.textContent = "Bấm lần nữa để xác nhận xoá hết"; r.classList.add("primary"); }
    };
  }
};

/* ---------- Trang môn học ---------- */
var tabState = {};
VIEWS.subject = function (id) {
  gen++;                         // đổi tab cũng là đổi màn: huỷ hiệu lực các hẹn giờ cũ
  var d = D[id];
  var tabs = [];
  if ((d.theory || []).length) tabs.push({ k: "ly", t: "📘 Lý thuyết" });
  if ((d.mcq || []).length) tabs.push({ k: "tn", t: "✅ Trắc nghiệm (" + d.mcq.length + ")" });
  var nTf = (d.tf || []).length + (d.tfg || []).reduce(function (s, g) { return s + g.items.length; }, 0);
  if (nTf) tabs.push({ k: "ds", t: "🔀 Đúng / Sai (" + nTf + ")" });
  if ((d.shortAns || []).length) tabs.push({ k: "tln", t: "✍️ Trả lời ngắn" });
  if ((d.essay || []).length) tabs.push({ k: "tl", t: "💡 Tự luận (" + d.essay.length + ")" });
  var cur = tabState[id] || tabs[0].k;
  if (!tabs.some(function (x) { return x.k === cur; })) cur = tabs[0].k;
  tabState[id] = cur;

  app.innerHTML =
    '<div data-hue="' + d.hue + '" style="--hue:' + d.hue + '">' +
      '<button class="btn sm" data-go="home" style="margin-top:14px">← Trang chủ</button>' +
      '<section class="subhead"><h2>' + d.icon + " " + esc(d.name) + (d.parent ? ' <span class="pill">' + esc(d.parent) + "</span>" : "") + '</h2>' +
        '<p class="scope"><b>Phạm vi ôn tập:</b> ' + esc(d.scope) + '</p></section>' +
      (d.note ? '<div class="note" style="margin-top:13px">📌<div>' + esc(d.note) + "</div></div>" : "") +
      '<div class="tabs" role="tablist">' + tabs.map(function (x) {
        return '<button class="tab" role="tab" aria-selected="' + (x.k === cur) + '" data-tab="' + x.k + '">' + x.t + "</button>";
      }).join("") + '</div>' +
      '<div id="pane"></div>' +
    '</div>';

  app.querySelectorAll("[data-tab]").forEach(function (b) {
    b.onclick = function () { tabState[id] = b.dataset.tab; play("tap"); VIEWS.subject(id); };
  });
  var pane = document.getElementById("pane");
  if (cur === "ly") paneTheory(pane, d);
  if (cur === "tn") paneMCQ(pane, d);
  if (cur === "ds") paneTF(pane, d);
  if (cur === "tln") paneShort(pane, d);
  if (cur === "tl") paneEssay(pane, d);
};

/* --- Lý thuyết --- */
function paneTheory(el, d) {
  el.innerHTML = d.theory.map(function (t, i) {
    return '<section class="th' + (i === 0 ? " open" : "") + '"><button type="button">' + esc(t.h) + '<span class="ch">▶</span></button>' +
      '<div class="thbody"' + (i === 0 ? "" : " hidden") + ">" + t.body +
      '<div style="margin-top:11px">' + readBtn(strip(t.h + ". " + t.body)) + "</div></div></section>";
  }).join("");
  el.querySelectorAll(".th>button").forEach(function (b) {
    b.onclick = function () {
      var s = b.parentNode, body = s.querySelector(".thbody");
      s.classList.toggle("open");
      body.hidden = !s.classList.contains("open");
      play("tap");
    };
  });
  bindSpeak(el);
}

/* --- Trắc nghiệm --- */
var mcqIdx = {};
function paneMCQ(el, d) {
  var list = d.mcq, i = Math.min(mcqIdx[d.id] || 0, list.length - 1);
  mcqIdx[d.id] = i;
  var nLab = d.mcqExtra ? "Luyện" : "Câu";
  function draw() {
    var q = list[i], key = d.id + ":m:" + q.n, picked = null;
    el.innerHTML =
      (d.mcqExtra ? '<div class="note" style="margin-bottom:12px">✏️<div>' + esc(d.extraLabel) + "</div></div>" : "") +
      '<div class="numstrip">' + list.map(function (x, j) {
        var s = prog[d.id + ":m:" + x.n] || "";
        return '<button data-j="' + j + '" class="' + s + (j === i ? " cur" : "") + '" title="' + nLab + " " + x.n + '">' + x.n + "</button>";
      }).join("") + "</div>" +
      '<article class="card q pop">' +
        '<div class="qhead"><span class="qnum">' + nLab + " " + q.n + "</span>" +
          (q.tag ? '<span class="pill">' + esc(q.tag) + "</span>" : "") +
          '<span style="flex:1"></span>' + readBtn(strip(q.q)) + "</div>" +
        '<div class="qtext">' + q.q + "</div>" +
        (q.img ? '<figure class="qimg"><img src="' + q.img + '" alt="' + esc(q.imgCap || "Hình minh hoạ") + '">' + (q.imgCap ? "<figcaption>" + esc(q.imgCap) + "</figcaption>" : "") + "</figure>" : "") +
        '<div class="opts" id="opts">' + q.o.map(function (o, k) {
          return '<button class="opt" data-k="' + k + '"><span class="k">' + "ABCD"[k] + "</span><span>" + o + "</span></button>";
        }).join("") + "</div>" +
        '<div id="fb"></div>' +
        '<div class="nav"><button class="btn sm" id="prev"' + (i === 0 ? " disabled" : "") + ">← Câu trước</button>" +
          '<span class="spacer"></span><span class="muted">' + (i + 1) + " / " + list.length + '</span><span class="spacer"></span>' +
          '<button class="btn sm primary" id="next"' + (i === list.length - 1 ? " disabled" : "") + ">Câu sau →</button></div>" +
      "</article>";

    el.querySelectorAll(".numstrip button").forEach(function (b) {
      b.onclick = function () { i = +b.dataset.j; mcqIdx[d.id] = i; play("tap"); draw(); };
    });
    document.getElementById("prev").onclick = function () { if (i > 0) { i--; mcqIdx[d.id] = i; play("tap"); draw(); } };
    document.getElementById("next").onclick = function () { if (i < list.length - 1) { i++; mcqIdx[d.id] = i; play("tap"); draw(); } };

    var opts = el.querySelectorAll(".opt");
    opts.forEach(function (b) {
      b.onclick = function () {
        if (picked !== null) return;
        picked = +b.dataset.k;
        var good = picked === q.a;
        opts.forEach(function (x) { x.disabled = true; });
        opts[q.a].classList.add("ok");
        if (!good) b.classList.add("no");
        mark(key, good);
        play(good ? "right" : "wrong");
        document.getElementById("fb").innerHTML =
          '<div class="expl"><span class="lab">' + (good ? "🎉 Chính xác!" : "💡 Đáp án đúng: " + "ABCD"[q.a]) + "</span>" + q.e +
          '<div style="margin-top:9px">' + readBtn(strip(q.e)) + "</div></div>";
        bindSpeak(el);
      };
    });
    bindSpeak(el);
  }
  draw();
}

/* --- Đúng / Sai --- */
function paneTF(el, d) {
  var html = d.mcqExtra ? '<div class="note" style="margin-bottom:12px">✏️<div>' + esc(d.extraLabel) + "</div></div>" : "";
  (d.tfg || []).forEach(function (g) {
    html += '<article class="card q" style="margin-bottom:14px">' +
      '<div class="qhead"><span class="qnum">Câu ' + g.n + '</span><span style="flex:1"></span>' + readBtn(strip(g.intro)) + "</div>" +
      '<div class="qtext">' + g.intro + "</div>" +
      (g.src ? '<div class="tfsrc">' + g.src + "</div>" : "") +
      g.items.map(function (it) {
        return '<div class="tfrow" data-key="' + d.id + ":g:" + g.n + it.k + '" data-ans="' + it.a + '">' +
          '<div class="tftop"><span class="tfk">' + it.k + "</span><span>" + it.t + "</span></div>" +
          '<div class="tfbtns"><button class="tfb pickD" data-v="1">✅ Đúng</button><button class="tfb pickS" data-v="0">❌ Sai</button></div>' +
          '<div class="tfmini" hidden><b>' + (it.a ? "ĐÚNG" : "SAI") + ".</b> " + it.e + "</div></div>";
      }).join("") + "</article>";
  });
  if ((d.tf || []).length) {
    html += '<article class="card q">' +
      '<div class="qtext" style="margin-bottom:12px">Chọn <b>Đúng</b> hoặc <b>Sai</b> cho mỗi phát biểu:</div>' +
      d.tf.map(function (q) {
        return '<div class="tfrow" data-key="' + d.id + ":t:" + q.n + '" data-ans="' + q.a + '">' +
          '<div class="tftop"><span class="tfk">' + q.n + "</span><span>" + q.q + (q.tag ? ' <span class="pill">' + esc(q.tag) + "</span>" : "") + "</span></div>" +
          '<div class="tfbtns"><button class="tfb pickD" data-v="1">✅ Đúng</button><button class="tfb pickS" data-v="0">❌ Sai</button></div>' +
          '<div class="tfmini" hidden><b>' + (q.a ? "ĐÚNG" : "SAI") + ".</b> " + q.e + "</div></div>";
      }).join("") + "</article>";
  }
  el.innerHTML = html;
  el.querySelectorAll(".tfrow").forEach(function (row) {
    var ans = row.dataset.ans === "true", key = row.dataset.key, done = false;
    row.querySelectorAll(".tfb").forEach(function (b) {
      b.onclick = function () {
        if (done) return;
        done = true;
        var pick = b.dataset.v === "1", good = pick === ans;
        b.classList.add("sel");
        row.querySelectorAll(".tfb").forEach(function (x) { x.disabled = true; });
        row.querySelector(ans ? ".pickD" : ".pickS").classList.add("right");
        row.classList.add(good ? "ok" : "no");
        row.querySelector(".tfmini").hidden = false;
        mark(key, good);
        play(good ? "right" : "wrong");
      };
    });
  });
  bindSpeak(el);
}

/* --- Trả lời ngắn --- */
function norm(s) { return String(s).toLowerCase().replace(/,/g, ".").replace(/[^0-9a-zà-ỹ.%°]/gi, ""); }
function paneShort(el, d) {
  el.innerHTML = d.shortAns.map(function (g) {
    return '<article class="card q" style="margin-bottom:14px">' +
      '<div class="qhead"><span class="qnum">Câu ' + g.n + '</span></div><div class="qtext">' + g.q + "</div>" +
      '<div style="margin-top:12px">' + g.items.map(function (it) {
        return '<div class="sarow"><div class="qq"><b>' + it.k + ".</b> " + it.q + "</div>" +
          '<div class="sainput"><input type="text" placeholder="Gõ đáp án của con…" aria-label="Đáp án ý ' + it.k + '">' +
          '<button class="btn sm primary" data-ans="' + esc(it.a) + '">Kiểm tra</button></div>' +
          '<div class="sa-ans" hidden><b>' + esc(it.a) + '</b><div style="margin-top:4px">' + it.e + "</div></div></div>";
      }).join("") + "</div></article>";
  }).join("");
  el.querySelectorAll(".sarow").forEach(function (row) {
    var btn = row.querySelector("button"), inp = row.querySelector("input"), box = row.querySelector(".sa-ans");
    function check() {
      var v = norm(inp.value);
      var good = v !== "" && norm(btn.dataset.ans).indexOf(v) > -1;
      box.hidden = false;
      box.style.background = good ? "var(--ok-bg)" : "var(--surface-3)";
      box.style.borderColor = good ? "var(--ok)" : "var(--line)";
      play(good ? "right" : "tap");
      btn.textContent = good ? "🎉 Đúng rồi!" : "Đáp án đúng ↓";
    }
    btn.onclick = check;
    inp.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } };
  });
}

/* --- Tự luận: thẻ lật --- */
var esIdx = {};
function paneEssay(el, d) {
  var myGen = gen;
  var list = d.essay, i = Math.min(esIdx[d.id] || 0, list.length - 1);
  esIdx[d.id] = i;
  var shown = false;
  function faceFront(q, lab) {
    return '<div class="ecard front">' +
      '<div class="qhead"><span class="qnum">' + esc(lab) + '</span><span class="pill">Tự luận</span>' +
        '<span style="flex:1"></span>' + readBtn(strip(q.q)) + "</div>" +
      '<div class="qtext" style="font-size:17px">' + q.q + "</div>" +
      '<div class="ekey"><span class="lab">Gợi ý — nhớ được chừng này là làm được bài</span><div class="v">' + q.key + "</div></div>" +
      '<div class="center" style="margin-top:15px"><button class="btn primary" data-flip="1">👀 Lật thẻ xem đáp án</button></div>' +
    "</div>";
  }
  function faceBack(q, lab, dia) {
    return '<div class="ecard">' +
      '<div class="qhead"><span class="qnum">' + esc(lab) + ' · Đáp án</span><span style="flex:1"></span>' +
        readBtn(strip(q.points.join(". "))) + "</div>" +
      (dia ? '<div class="dia">' + dia + "</div>" : "") +
      (q.table ? '<div class="tscroll"><table class="t"><thead><tr>' + q.table.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") +
        "</tr></thead><tbody>" + q.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" : "") +
      '<ul class="epoints">' + q.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
      (q.mnemonic ? '<div class="mnem"><span class="lab">🔑 Mẹo nhớ nhanh</span>' + q.mnemonic + "</div>" : "") +
      '<div class="center" style="margin-top:15px"><button class="btn" data-flip="1">↩ Lật lại câu hỏi</button></div>' +
    "</div>";
  }
  function draw() {
    var q = list[i], lab = q.label || ("Câu " + q.n), dia = DIA[d.id + ":" + q.n];
    el.innerHTML =
      '<div class="numstrip">' + list.map(function (x, j) {
        return '<button data-j="' + j + '" class="' + (j === i ? "cur" : "") + '">' + (x.label ? j + 1 : x.n) + "</button>";
      }).join("") + "</div>" +
      '<div class="flipbox" id="flipbox">' + (shown ? faceBack(q, lab, dia) : faceFront(q, lab)) + "</div>" +
      '<div class="nav"><button class="btn sm" id="prev"' + (i === 0 ? " disabled" : "") + ">← Câu trước</button>" +
        '<span class="spacer"></span><span class="muted">' + (i + 1) + " / " + list.length + '</span><span class="spacer"></span>' +
        '<button class="btn sm primary" id="next"' + (i === list.length - 1 ? " disabled" : "") + ">Câu sau →</button></div>";

    var box = document.getElementById("flipbox");
    el.querySelectorAll("[data-flip]").forEach(function (b) {
      b.onclick = function () {
        play("flip");
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) { shown = !shown; draw(); return; }
        box.classList.add("turning");
        setTimeout(function () { if (myGen !== gen) return; shown = !shown; draw(); }, 170);
      };
    });
    if (box.classList.contains("turning")) box.classList.remove("turning");
    el.querySelectorAll(".numstrip button").forEach(function (b) {
      b.onclick = function () { i = +b.dataset.j; esIdx[d.id] = i; shown = false; play("tap"); draw(); };
    });
    document.getElementById("prev").onclick = function () { if (i > 0) { i--; esIdx[d.id] = i; shown = false; play("tap"); draw(); } };
    document.getElementById("next").onclick = function () { if (i < list.length - 1) { i++; esIdx[d.id] = i; shown = false; play("tap"); draw(); } };
    bindSpeak(el);
  }
  draw();
}

/* ---------- Kho câu hỏi cho trò chơi ---------- */
function allMCQ() {
  var out = [];
  ORDER.forEach(function (s) { (D[s].mcq || []).forEach(function (q) { out.push({ s: s, q: q }); }); });
  return out;
}
function allTF() {
  var out = [];
  ORDER.forEach(function (s) {
    (D[s].tf || []).forEach(function (q) { out.push({ s: s, t: q.q, a: q.a, e: q.e }); });
    (D[s].tfg || []).forEach(function (g) { g.items.forEach(function (it) { out.push({ s: s, t: it.t, a: it.a, e: it.e }); }); });
  });
  return out;
}
function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}

VIEWS.gameHub = function () {
  app.innerHTML = '<button class="btn sm" data-go="home" style="margin-top:14px">← Trang chủ</button>' +
    '<div class="sechead"><h2>🎮 Chơi mà học</h2></div><div class="gamegrid">' +
    '<button class="gcard" data-go="game-chuong"><span class="emo">🔔</span><h3>Rung Chuông Vàng</h3><p>20 câu trộn cả 6 môn, 3 mạng, mỗi câu 20 giây.</p></button>' +
    '<button class="gcard" data-go="game-ghep"><span class="emo">🃏</span><h3>Ghép Đôi Trí Nhớ</h3><p>Lật thẻ tìm cặp thuật ngữ và ý nghĩa.</p></button>' +
    '<button class="gcard" data-go="game-chop"><span class="emo">⚡</span><h3>Đúng Hay Sai Chớp Nhoáng</h3><p>60 giây trả lời thật nhanh.</p></button></div>';
};

/* --- Game 1: Rung Chuông Vàng --- */
VIEWS.gChuong = function () {
  var myGen = ++gen;
  var pool = shuffle(allMCQ()).slice(0, 20), i = 0, score = 0, lives = 3, left = 20, dead = false;
  function stop() { if (myGen === gen) clearGameTimer(); }
  function gone() { return dead || myGen !== gen; }
  function end(won) {
    if (gone()) return;
    dead = true;
    stop();
    play(won ? "win" : "over");
    var best = store.get("best", 0);
    if (score > best) { store.set("best", score); best = score; }
    app.innerHTML = '<button class="btn sm" data-go="home" style="margin-top:14px">← Trang chủ</button>' +
      '<section class="card endbox pop" style="margin-top:16px">' +
      '<div style="font-size:52px">' + (won ? "🏆" : "💪") + "</div>" +
      '<h2 style="font-size:25px;margin-top:8px">' + (won ? "Tôm xuất sắc!" : "Hết mạng rồi!") + "</h2>" +
      '<div class="big" style="margin:12px 0">' + score + " / 20</div>" +
      '<p class="muted">Kỉ lục của con: <b>' + best + "</b> câu đúng</p>" +
      '<div style="margin-top:16px;display:flex;gap:9px;justify-content:center;flex-wrap:wrap">' +
      '<button class="btn primary" id="again">🔁 Chơi lại</button>' +
      '<button class="btn" data-go="game">Trò chơi khác</button></div></section>';
    var a = document.getElementById("again");
    if (a) a.onclick = function () { VIEWS.gChuong(); };
  }
  function draw() {
    if (gone()) return;
    if (i >= pool.length) return end(true);
    var it = pool[i], d = D[it.s], q = it.q;
    left = 20;
    app.innerHTML = '<div data-hue="' + d.hue + '" style="--hue:' + d.hue + '">' +
      '<button class="btn sm" data-go="game" style="margin-top:14px">← Thoát</button>' +
      '<div class="gwrap"><div class="ghud">' +
        '<div class="hud"><small>Câu</small>' + (i + 1) + "/" + pool.length + "</div>" +
        '<div class="hud"><small>Điểm</small>' + score + "</div>" +
        '<div class="hud"><small>Mạng</small><span class="hearts">' + "❤️".repeat(lives) + "🖤".repeat(3 - lives) + "</span></div>" +
        '<div class="hud" style="margin-left:auto"><small>Môn</small><span style="font-size:14px">' + d.icon + " " + esc(d.short) + "</span></div>" +
      '</div><div class="timer"><i id="tbar" style="width:100%"></i></div>' +
      '<article class="card q pop"><div class="qtext">' + q.q + "</div>" +
        (q.img ? '<figure class="qimg"><img src="' + q.img + '" alt="Hình minh hoạ"></figure>' : "") +
        '<div class="opts" id="opts">' + q.o.map(function (o, k) {
          return '<button class="opt" data-k="' + k + '"><span class="k">' + "ABCD"[k] + "</span><span>" + o + "</span></button>";
        }).join("") + '</div><div id="fb"></div></article></div></div>';

    var opts = app.querySelectorAll(".opt"), answered = false, lastTick = 21;
    stop();
    gameTimer = setInterval(function () {
      if (gone()) { stop(); return; }
      left -= 0.1;
      var bar = document.getElementById("tbar");
      if (bar) bar.style.width = Math.max(0, left / 20 * 100) + "%";
      var sec = Math.ceil(left);
      if (sec <= 5 && sec >= 1 && sec !== lastTick) { lastTick = sec; play("tick"); }
      if (left <= 0) { stop(); if (!answered) pick(-1); }
    }, 100);
    function pick(k) {
      if (answered || gone()) return;
      answered = true;
      stop();
      var good = k === q.a;
      opts.forEach(function (x) { x.disabled = true; });
      opts[q.a].classList.add("ok");
      if (k >= 0 && !good) opts[k].classList.add("no");
      if (good) { score++; play("right"); } else { lives--; play("wrong"); }
      mark(it.s + ":m:" + q.n, good);
      var fb = document.getElementById("fb");
      if (fb) {
        fb.innerHTML = '<div class="expl"><span class="lab">' +
          (good ? "🎉 Đúng!" : (k < 0 ? "⏰ Hết giờ — đáp án " + "ABCD"[q.a] : "❌ Đáp án đúng: " + "ABCD"[q.a])) + "</span>" + q.e + "</div>";
      }
      setTimeout(function () {
        if (gone()) return;
        if (lives <= 0) return end(false);
        i++;
        draw();
      }, good ? 1300 : 2600);
    }
    opts.forEach(function (b) { b.onclick = function () { pick(+b.dataset.k); }; });
  }
  draw();
};

/* --- Game 2: Ghép Đôi Trí Nhớ --- */
VIEWS.gGhep = function () {
  var myGen = ++gen;
  function gone() { return myGen !== gen; }
  var picked = shuffle(PAIRS).slice(0, 8);
  var cards = shuffle(picked.reduce(function (acc, p, idx) {
    acc.push({ id: idx, txt: p.a, term: true });
    acc.push({ id: idx, txt: p.b, term: false });
    return acc;
  }, []));
  var open = [], found = 0, turns = 0, lock = false;
  function draw() {
    if (gone()) return;
    app.innerHTML = '<button class="btn sm" data-go="game" style="margin-top:14px">← Thoát</button>' +
      '<div class="gwrap"><div class="ghud">' +
      '<div class="hud"><small>Cặp đã tìm</small>' + found + "/8</div>" +
      '<div class="hud"><small>Số lượt lật</small>' + turns + "</div>" +
      '<div class="hud" style="margin-left:auto"><small>Cách chơi</small><span style="font-size:13px">Ghép thuật ngữ với ý nghĩa</span></div></div>' +
      '<div class="memgrid" id="mg">' + cards.map(function (c, j) {
        var shown = c.done || open.indexOf(j) > -1;
        return '<button class="mem' + (c.term ? " term" : "") + (shown ? (c.done ? " done" : " sel") : " down") + '" data-j="' + j + '"' + (c.done ? " disabled" : "") + ">" + (shown ? esc(c.txt) : "") + "</button>";
      }).join("") + "</div></div>";
    document.querySelectorAll(".mem").forEach(function (b) {
      b.onclick = function () {
        if (lock) return;
        var j = +b.dataset.j;
        if (cards[j].done || open.indexOf(j) > -1) return;
        open.push(j);
        play("flip");
        if (open.length === 2) {
          turns++;
          var a = cards[open[0]], c = cards[open[1]];
          if (a.id === c.id && a.term !== c.term) {
            a.done = c.done = true;
            found++;
            open = [];
            play("right");
            draw();
            if (found === 8) setTimeout(win, 600);
          } else {
            lock = true;
            draw();
            setTimeout(function () { open = []; lock = false; play("wrong"); draw(); }, 1100);
          }
        } else {
          draw();
        }
      };
    });
  }
  function win() {
    if (gone()) return;
    play("win");
    var stars = turns <= 12 ? "⭐⭐⭐" : turns <= 18 ? "⭐⭐" : "⭐";
    app.innerHTML = '<button class="btn sm" data-go="home" style="margin-top:14px">← Trang chủ</button>' +
      '<section class="card endbox pop" style="margin-top:16px"><div style="font-size:52px">🃏</div>' +
      '<h2 style="font-size:25px;margin-top:8px">Ghép xong hết rồi!</h2>' +
      '<div class="big" style="margin:10px 0">' + stars + "</div>" +
      '<p class="muted">Con hoàn thành 8 cặp sau <b>' + turns + "</b> lượt lật.</p>" +
      '<div style="margin-top:16px;display:flex;gap:9px;justify-content:center;flex-wrap:wrap">' +
      '<button class="btn primary" id="again">🔁 Ván mới</button><button class="btn" data-go="game">Trò chơi khác</button></div></section>';
    document.getElementById("again").onclick = function () { VIEWS.gGhep(); };
  }
  draw();
};

/* --- Game 3: Đúng Hay Sai Chớp Nhoáng --- */
VIEWS.gChop = function () {
  var myGen = ++gen;
  var pool = shuffle(allTF()), i = 0, score = 0, miss = 0, streak = 0, bestStreak = 0, left = 60, over = false;
  function stop() { if (myGen === gen) clearGameTimer(); }
  function gone() { return over || myGen !== gen; }
  function end() {
    if (gone()) return;
    over = true;
    stop();
    play(score >= 15 ? "win" : "over");
    app.innerHTML = '<button class="btn sm" data-go="home" style="margin-top:14px">← Trang chủ</button>' +
      '<section class="card endbox pop" style="margin-top:16px"><div style="font-size:52px">' + (score >= 15 ? "⚡" : "⏰") + "</div>" +
      '<h2 style="font-size:25px;margin-top:8px">Hết 60 giây!</h2>' +
      '<div class="big" style="margin:10px 0">' + score + " đúng</div>" +
      '<p class="muted">Sai ' + miss + " câu · chuỗi đúng dài nhất: <b>" + bestStreak + "</b></p>" +
      '<div style="margin-top:16px;display:flex;gap:9px;justify-content:center;flex-wrap:wrap">' +
      '<button class="btn primary" id="again">🔁 Chơi lại</button><button class="btn" data-go="game">Trò chơi khác</button></div></section>';
    document.getElementById("again").onclick = function () { VIEWS.gChop(); };
  }
  function draw() {
    if (gone()) return;
    if (i >= pool.length) { i = 0; pool = shuffle(pool); }
    var it = pool[i], d = D[it.s];
    app.innerHTML = '<div data-hue="' + d.hue + '" style="--hue:' + d.hue + '">' +
      '<button class="btn sm" data-go="game" style="margin-top:14px">← Thoát</button>' +
      '<div class="gwrap"><div class="ghud">' +
      '<div class="hud"><small>Đúng</small>' + score + "</div>" +
      '<div class="hud"><small>Sai</small>' + miss + "</div>" +
      '<div class="hud"><small>Chuỗi</small>' + streak + (streak >= 3 ? " 🔥" : "") + "</div>" +
      '<div class="hud" style="margin-left:auto"><small>Còn lại</small>' + Math.max(0, Math.ceil(left)) + "s</div></div>" +
      '<div class="timer"><i id="tbar" style="width:' + (left / 60 * 100) + '%"></i></div>' +
      '<article class="card q pop" style="min-height:190px;display:flex;flex-direction:column;justify-content:center">' +
        '<div class="pill" style="align-self:flex-start">' + d.icon + " " + esc(d.short) + "</div>" +
        '<div class="qtext" style="font-size:19px;margin-top:11px">' + it.t + "</div>" +
        '<div id="fb"></div>' +
        '<div style="display:flex;gap:11px;margin-top:17px">' +
        '<button class="btn primary" id="bD" style="flex:1;justify-content:center;font-size:17px;padding:14px">✅ ĐÚNG</button>' +
        '<button class="btn" id="bS" style="flex:1;justify-content:center;font-size:17px;padding:14px;border-color:var(--no);color:var(--no)">❌ SAI</button>' +
        "</div></article></div></div>";
    var done = false;
    function pick(v) {
      if (done || gone()) return;
      done = true;
      var good = v === it.a;
      if (good) { score++; streak++; bestStreak = Math.max(bestStreak, streak); play("right"); }
      else { miss++; streak = 0; play("wrong"); }
      var fb = document.getElementById("fb");
      if (fb) {
        fb.innerHTML = '<div class="expl" style="margin-top:11px"><span class="lab">' +
          (good ? "🎉 Đúng!" : "❌ Sai rồi — đáp án: " + (it.a ? "ĐÚNG" : "SAI")) + "</span>" + it.e + "</div>";
      }
      document.getElementById("bD").disabled = true;
      document.getElementById("bS").disabled = true;
      setTimeout(function () { if (!gone()) { i++; draw(); } }, good ? 650 : 1700);
    }
    document.getElementById("bD").onclick = function () { pick(true); };
    document.getElementById("bS").onclick = function () { pick(false); };
    if (!gameTimer) {
      gameTimer = setInterval(function () {
        if (gone()) { stop(); return; }
        left -= 0.1;
        var b = document.getElementById("tbar");
        if (b) b.style.width = Math.max(0, left / 60 * 100) + "%";
        if (left <= 0) end();
      }, 100);
    }
  }
  draw();
};

/* ---------- Gắn sự kiện chung ---------- */
function bindSpeak(root) {
  (root || document).querySelectorAll("[data-speak]").forEach(function (b) {
    if (b.dataset.bound) return;
    b.dataset.bound = "1";
    b.onclick = function (e) { e.stopPropagation(); play("tap"); speak(b.dataset.speak); };
  });
}
document.addEventListener("click", function (e) {
  var g = e.target.closest ? e.target.closest("[data-go]") : null;
  if (g) { play("tap"); go(g.dataset.go); }
});
document.getElementById("home-link").onclick = function () { play("tap"); go("home"); };

var sb = document.getElementById("snd");
function paintSnd() { sb.setAttribute("aria-pressed", String(sndOn)); sb.textContent = sndOn ? "🔊" : "🔇"; }
paintSnd();
sb.onclick = function () { sndOn = !sndOn; store.set("snd", sndOn); paintSnd(); if (sndOn) play("right"); };

var tb = document.getElementById("thm");
tb.onclick = function () {
  var cur = document.documentElement.getAttribute("data-theme");
  var dark = cur ? cur === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
  store.set("theme", dark ? "light" : "dark");
  play("tap");
};
var savedTheme = store.get("theme", null);
if (savedTheme === "dark" || savedTheme === "light") document.documentElement.setAttribute("data-theme", savedTheme);

if (window.speechSynthesis && window.speechSynthesis.getVoices().length === 0) {
  window.speechSynthesis.onvoiceschanged = function () {};
}

render();
})();
