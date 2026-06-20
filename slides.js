// slides.js — SLIDES array, chapters 1–4
const SLIDES = [];
function s(title, fn) { SLIDES.push({ title, render: fn }); }

// helper: browser chrome wrapper around an iframe
function browserWrap(url, label) {
  return `<div class="pane-right">
    <div class="browser-chrome">
      <div class="bdot r"></div><div class="bdot y"></div><div class="bdot g"></div>
      <div class="burl">${label}</div>
      <div class="live-badge"><div class="live-dot"></div>LIVE</div>
    </div>
    <iframe class="site-frame" src="${url}"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      loading="lazy"></iframe>
  </div>`;
}

// ── SLIDE 1: HERO ─────────────────────────────────────────────────────────────
s('封面', el => {
  el.classList.add('slide-full');
  el.innerHTML = `
  <div class="glow" style="width:500px;height:500px;top:-100px;left:-60px;background:rgba(99,102,241,0.17);"></div>
  <div class="glow" style="width:380px;height:380px;bottom:-60px;right:-40px;background:rgba(34,211,238,0.11);"></div>
  <canvas id="hero-c" style="position:absolute;inset:0;width:100%;height:100%;opacity:.13;pointer-events:none;"></canvas>

  <div style="position:relative;z-index:1;max-width:760px;text-align:center;padding:48px 32px;display:flex;flex-direction:column;align-items:center;gap:22px;">
    <div class="tag">Vibe Coding 小白入门课</div>
    <h1 class="hero">用 AI 做出<br><span style="color:var(--accent2);">会动的网页</span></h1>
    <p class="lead" style="text-align:center;max-width:520px;">
      你不需要学编程，不需要懂代码语法。<br>
      只要<strong style="color:var(--txt);">会说话</strong>，就能告诉 AI 帮你做出专业级网页动画。
    </p>
    <p style="font-size:13px;color:var(--txt3);">本课以 <strong style="color:var(--txt2);">Anime.js</strong> 为例 — 全球最流行的网页动画库之一</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
      <span class="pill pg">零代码基础</span>
      <span class="pill pp">纯自然语言驱动</span>
      <span class="pill pc">左讲解 · 右演示</span>
      <span class="pill po">一步一步抄 Prompt</span>
    </div>
    <div class="demo-area" style="width:340px;margin-top:8px;">
      <div id="hero-ball"></div>
    </div>
    <p style="font-size:11px;color:var(--txt3);font-family:var(--mono);">↑ 这个动画效果只需要 3 行代码（AI 帮你写）</p>
  </div>
  <div class="hint">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14m-5-5 5 5 5-5"/></svg>
    滚动 / 按 ↓ 开始
  </div>`;

  // particle canvas
  const c = el.querySelector('#hero-c');
  if (!c) return;
  const ctx = c.getContext('2d');
  const resize = () => { c.width = el.offsetWidth; c.height = el.offsetHeight; };
  resize();
  window.addEventListener('resize', resize);
  const pts = Array.from({length:55},()=>({
    x:Math.random()*c.width, y:Math.random()*c.height,
    vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35,
    r:Math.random()*1.8+.4, o:Math.random()*.45+.15
  }));
  (function draw(){
    ctx.clearRect(0,0,c.width,c.height);
    pts.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>c.width) p.vx*=-1;
      if(p.y<0||p.y>c.height) p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(129,140,248,'+p.o+')'; ctx.fill();
    });
    requestAnimationFrame(draw);
  })();

  // bouncing ball CSS anim
  const ball = el.querySelector('#hero-ball');
  if (ball) {
    ball.style.animation = 'none';
    let pos = -80, dir = 1;
    (function moveBall(){
      pos += dir * 1.4;
      if(pos > 80 || pos < -80) dir *= -1;
      ball.style.transform = 'translateX('+pos+'px)';
      requestAnimationFrame(moveBall);
    })();
  }
});

// ── SLIDE 2: 这是什么 + 右边看真实网站 ───────────────────────────────────────
s('Anime.js 是什么', el => {
  el.innerHTML = `
  <div class="split">
    <div class="pane-left">
      <div class="chap"><span class="chap-n">第 1 章</span><div class="chap-line"></div></div>
      <div class="tag">先搞清楚这是什么东西</div>
      <h2 class="sec" style="margin-bottom:16px;">Anime.js 是网页的<br><span style="color:var(--accent2);">动画引擎</span></h2>
      <p class="lead" style="margin-bottom:20px;">
        你有没有看过某些网页，元素飞进来、颜色渐变、方块弹跳——<br>
        这些动画很多都是用 Anime.js 做的。
      </p>
      <div class="hbox" style="margin-bottom:20px;">
        右边就是 animejs.com 官方网站，你可以直接点进去逛。<br>
        这节课学完，你能做出一模一样的效果。
      </div>
      <div style="display:flex;gap:28px;margin-bottom:24px;">
        <div style="text-align:center;">
          <div class="bignum">50K+</div>
          <div style="font-size:11px;color:var(--txt3);margin-top:4px;">GitHub 收藏数</div>
        </div>
        <div style="width:1px;background:var(--border);"></div>
        <div style="text-align:center;">
          <div class="bignum">v4</div>
          <div style="font-size:11px;color:var(--txt3);margin-top:4px;">当前最新版</div>
        </div>
        <div style="width:1px;background:var(--border);"></div>
        <div style="text-align:center;">
          <div class="bignum">4KB</div>
          <div style="font-size:11px;color:var(--txt3);margin-top:4px;">文件大小（很轻）</div>
        </div>
      </div>
      <div class="div"></div>
      <p style="font-size:13px;color:var(--txt3);margin-bottom:12px;">👉 你现在看右边，随便点一个动画示例，那就是 Anime.js 的效果</p>
      <div class="card" style="background:rgba(99,102,241,.05);border-color:rgba(99,102,241,.22);">
        <p style="font-size:13.5px;color:var(--txt2);line-height:1.7;">
          <strong style="color:var(--txt);">Vibe Coding 是什么意思？</strong><br>
          就是你当"导演"，AI 当"程序员"。<br>
          你负责想要什么效果，AI 负责把代码写出来，你把代码复制进网页里，刷新就能看到结果。
        </p>
      </div>
    </div>
    ${browserWrap('https://evenna.github.io/animejs-mirror/', 'animejs.com（官方网站镜像）')}
  </div>`;
});

// ── SLIDE 3: 你需要准备什么 + 右边看项目结构 ─────────────────────────────────
s('准备工作', el => {
  el.innerHTML = `
  <div class="split">
    <div class="pane-left">
      <div class="chap"><span class="chap-n">第 2 章</span><div class="chap-line"></div></div>
      <div class="tag">人工准备的东西</div>
      <h2 class="sec" style="margin-bottom:8px;">只需要 <span style="color:var(--green);">3 样</span></h2>
      <p class="small" style="margin-bottom:24px;">不需要装任何程序，不需要懂代码，不需要花钱</p>

      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px;">
        <div class="card" style="display:flex;gap:14px;align-items:flex-start;">
          <span style="font-size:28px;flex-shrink:0;">🌐</span>
          <div>
            <h4 style="margin-bottom:4px;">一台能上网的电脑 + 浏览器</h4>
            <p class="small">Chrome 或 Firefox。你电脑上肯定有。这就是你的"运行环境"，写完代码在这里看效果。</p>
            <div style="margin-top:8px;"><span class="pill pg">必须有</span></div>
          </div>
        </div>
        <div class="card" style="display:flex;gap:14px;align-items:flex-start;">
          <span style="font-size:28px;flex-shrink:0;">📝</span>
          <div>
            <h4 style="margin-bottom:4px;">VS Code（免费代码编辑器）</h4>
            <p class="small">就是一个"高级记事本"，帮你把代码显示得好看一些，方便复制粘贴。去 code.visualstudio.com 下载，装好就能用。</p>
            <div style="margin-top:8px;"><span class="pill pp">推荐下载</span></div>
          </div>
        </div>
        <div class="card" style="display:flex;gap:14px;align-items:flex-start;">
          <span style="font-size:28px;flex-shrink:0;">🤖</span>
          <div>
            <h4 style="margin-bottom:4px;">AI 助手（Claude / ChatGPT / Cursor）</h4>
            <p class="small">你告诉它你想要什么动画，它帮你写代码。Claude 和 ChatGPT 网页版免费就能用。这是整门课最核心的工具。</p>
            <div style="margin-top:8px;"><span class="pill po">这门课的主角</span></div>
          </div>
        </div>
      </div>

      <div class="anno">
        <span style="font-size:20px;flex-shrink:0;">💡</span>
        <p>不需要安装 Node.js、不需要懂终端命令、不需要 npm 是什么——就是新建一个文件，粘贴代码，在浏览器里打开就行。</p>
      </div>
    </div>
    ${browserWrap('https://evenna.github.io/animejs-mirror/documentation/getting-started/installation.html', 'animejs.com → 安装说明页')}
  </div>`;
});

// ── SLIDE 4: 第一个文件 ────────────────────────────────────────────────────────
s('第一个文件', el => {
  el.innerHTML = `
  <div class="split">
    <div class="pane-left">
      <div class="chap"><span class="chap-n">第 3 章</span><div class="chap-line"></div></div>
      <div class="tag">你的起点</div>
      <h2 class="sec" style="margin-bottom:14px;">就一个 <span style="color:var(--cyan);">index.html</span> 文件</h2>
      <p class="small" style="margin-bottom:20px;">不需要建文件夹，不需要任何配置。就一个文件，双击在浏览器里打开就能跑。</p>

      <div style="display:flex;flex-direction:column;gap:0;margin-bottom:20px;">
        <div class="step"><div class="snum">1</div><div><h4>新建文件</h4><p>在桌面空白处右键 → 新建文本文档 → 把文件名改成 <code style="font-family:var(--mono);color:var(--cyan);">index.html</code>（扩展名也要改）</p></div></div>
        <div class="step"><div class="snum">2</div><div><h4>用 VS Code 打开</h4><p>右键这个文件 → 选择"用 Code 打开"，或者直接把文件拖进 VS Code 窗口</p></div></div>
        <div class="step"><div class="snum">3</div><div><h4>把右边的代码复制进去</h4><p>全选（Ctrl+A），粘贴进来，保存（Ctrl+S）</p></div></div>
        <div class="step"><div class="snum">4</div><div><h4>双击文件用浏览器打开</h4><p>找到 index.html，双击，在浏览器地址栏会看到 <code style="font-family:var(--mono);color:var(--txt3);">file:///...</code>，这是正常的</p></div></div>
      </div>

      <div class="card" style="background:rgba(52,211,153,.05);border-color:rgba(52,211,153,.22);">
        <p style="font-size:13px;color:var(--txt2);line-height:1.7;">
          ✅ 刷新浏览器，你会看到一个<strong style="color:var(--txt);">紫色方块从左边弹进来</strong> — 恭喜，你的第一个 Anime.js 动画成功了。
        </p>
      </div>
    </div>
    <div class="pane-right" style="background:var(--bg);overflow-y:auto;padding:28px 32px;">
      <div style="font-size:11px;color:var(--txt3);font-family:var(--mono);margin-bottom:12px;">📄 复制这段代码 → 贴进 index.html → 双击打开</div>
      <pre class="code"><span class="cmt">&lt;!-- 第一行：告诉浏览器「我是网页」 --&gt;</span>
<span class="kw">&lt;!DOCTYPE html&gt;</span>
<span class="kw">&lt;html&gt;</span>
<span class="kw">&lt;head&gt;</span>

  <span class="cmt">&lt;!-- 网页标签栏显示的名字 --&gt;</span>
  <span class="prop">&lt;title&gt;</span>我的第一个动画<span class="prop">&lt;/title&gt;</span>

  <span class="cmt">&lt;!-- 引入 Anime.js（从网上加载，要联网）--&gt;</span>
  <span class="prop">&lt;script</span> <span class="fn">src</span>=<span class="str">"https://cdn.jsdelivr.net/npm/animejs@4/dist/anime.iife.min.js"</span><span class="prop">&gt;&lt;/script&gt;</span>

<span class="kw">&lt;/head&gt;</span>
<span class="kw">&lt;body&gt;</span>

  <span class="cmt">&lt;!-- 这是你想让它动起来的东西，一个紫色方块 --&gt;</span>
  <span class="prop">&lt;div</span> <span class="fn">id</span>=<span class="str">"box"</span>
       <span class="fn">style</span>=<span class="str">"width:80px; height:80px; background:purple;"</span><span class="prop">&gt;
  &lt;/div&gt;</span>

  <span class="cmt">&lt;!-- 这里写动画逻辑 --&gt;</span>
  <span class="kw">&lt;script&gt;</span>
    <span class="fn">anime</span>({
      <span class="prop">targets</span>: <span class="str">'#box'</span>,   <span class="cmt">// 谁要动</span>
      <span class="prop">translateX</span>: <span class="num">300</span>,   <span class="cmt">// 向右移动 300 像素</span>
      <span class="prop">duration</span>: <span class="num">1000</span>,    <span class="cmt">// 用 1 秒完成</span>
      <span class="prop">easing</span>: <span class="str">'easeOutElastic'</span> <span class="cmt">// 弹性效果</span>
    });
  <span class="kw">&lt;/script&gt;</span>

<span class="kw">&lt;/body&gt;</span>
<span class="kw">&lt;/html&gt;</span></pre>

      <div style="margin-top:16px;display:flex;flex-direction:column;gap:10px;">
        <div class="anno">
          <span style="font-size:18px;flex-shrink:0;">📌</span>
          <p><strong style="color:var(--txt);">记住这个规律：</strong>每个动画都是 anime({ ... }) 这个形式，大括号里填参数，参数告诉它"谁动、怎么动、多久"。</p>
        </div>
      </div>
    </div>
  </div>`;
});
