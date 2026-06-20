// slides2.js — chapters 5–8, continues SLIDES[]

// ── SLIDE 5: 参数大白话 ───────────────────────────────────────────────────────
s('参数大白话', el => {
  el.innerHTML = `
  <div class="split">
    <div class="pane-left">
      <div class="chap"><span class="chap-n">第 4 章</span><div class="chap-line"></div></div>
      <div class="tag">读懂代码里每一行</div>
      <h2 class="sec" style="margin-bottom:20px;"><span style="color:var(--yellow);">逐行翻译</span><br>每个词是什么意思</h2>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="card" style="border-left:3px solid var(--accent2);">
          <div style="font-family:var(--mono);color:var(--accent2);font-size:12px;margin-bottom:5px;">targets</div>
          <p class="small"><strong style="color:var(--txt);">「谁要动？」</strong> — 填 CSS 选择器。比如 <code style="font-family:var(--mono);color:var(--cyan);">'#box'</code> 就是找 id="box" 的那个标签。可以是任何 HTML 元素。</p>
        </div>
        <div class="card" style="border-left:3px solid var(--green);">
          <div style="font-family:var(--mono);color:var(--green);font-size:12px;margin-bottom:5px;">translateX / translateY</div>
          <p class="small"><strong style="color:var(--txt);">「往哪移动多少？」</strong> — X 是左右，Y 是上下。<code style="font-family:var(--mono);">translateX: 300</code> = 向右移 300 像素。负数就是反方向。</p>
        </div>
        <div class="card" style="border-left:3px solid var(--orange);">
          <div style="font-family:var(--mono);color:var(--orange);font-size:12px;margin-bottom:5px;">duration</div>
          <p class="small"><strong style="color:var(--txt);">「动多长时间？」</strong> — 单位是毫秒，1000ms = 1秒。300ms 感觉很快，3000ms 感觉慢慢的。</p>
        </div>
        <div class="card" style="border-left:3px solid var(--pink);">
          <div style="font-family:var(--mono);color:var(--pink);font-size:12px;margin-bottom:5px;">easing</div>
          <p class="small"><strong style="color:var(--txt);">「怎么动？」</strong> — 控制节奏感。<code style="font-family:var(--mono);">linear</code>=匀速，<code style="font-family:var(--mono);">easeOut</code>=先快后慢，<code style="font-family:var(--mono);">easeOutElastic</code>=弹一下，<code style="font-family:var(--mono);">spring</code>=弹簧感。</p>
        </div>
        <div class="card" style="border-left:3px solid var(--cyan);">
          <div style="font-family:var(--mono);color:var(--cyan);font-size:12px;margin-bottom:5px;">loop / direction / delay / opacity / scale</div>
          <p class="small"><strong style="color:var(--txt);">其他常用的：</strong><br>
          <code style="font-family:var(--mono);">loop: true</code> = 循环播放 &nbsp;|&nbsp;
          <code style="font-family:var(--mono);">direction: 'alternate'</code> = 来回播放<br>
          <code style="font-family:var(--mono);">delay: 500</code> = 等半秒再开始 &nbsp;|&nbsp;
          <code style="font-family:var(--mono);">opacity: [0,1]</code> = 从透明变实<br>
          <code style="font-family:var(--mono);">scale: 1.5</code> = 放大到 1.5 倍</p>
        </div>
      </div>
    </div>
    <div class="pane-right" style="background:var(--bg);overflow-y:auto;padding:28px 32px;">
      <div style="font-size:11px;color:var(--txt3);font-family:var(--mono);margin-bottom:12px;">完整示例 · 同时控制多个属性</div>
      <pre class="code"><span class="fn">anime</span>({

  <span class="cmt">// ① 谁要动</span>
  <span class="prop">targets</span>: <span class="str">'#box'</span>,

  <span class="cmt">// ② 向右移 200px（同时进行）</span>
  <span class="prop">translateX</span>: <span class="num">200</span>,

  <span class="cmt">// ③ 放大到 1.5 倍</span>
  <span class="prop">scale</span>: <span class="num">1.5</span>,

  <span class="cmt">// ④ 颜色变成橙红色</span>
  <span class="prop">backgroundColor</span>: <span class="str">'#ff6b6b'</span>,

  <span class="cmt">// ⑤ 圆角变成圆形</span>
  <span class="prop">borderRadius</span>: <span class="str">'50%'</span>,

  <span class="cmt">// ⑥ 1.2 秒完成</span>
  <span class="prop">duration</span>: <span class="num">1200</span>,

  <span class="cmt">// ⑦ 弹性缓动</span>
  <span class="prop">easing</span>: <span class="str">'easeOutElastic(1, .6)'</span>,

  <span class="cmt">// ⑧ 无限循环 + 来回播放</span>
  <span class="prop">loop</span>: <span class="kw">true</span>,
  <span class="prop">direction</span>: <span class="str">'alternate'</span>,

});</pre>

      <div style="margin-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div class="card" style="padding:14px;">
          <div style="font-size:10px;color:var(--yellow);font-family:var(--mono);margin-bottom:8px;letter-spacing:.1em;">EASING 速查表</div>
          <div style="font-family:var(--mono);font-size:11.5px;line-height:2;color:var(--txt2);">
            linear — 匀速<br>easeIn — 越来越快<br>easeOut — 越来越慢<br>easeInOut — 慢快慢<br>easeOutElastic — 弹一下<br>easeOutBounce — 弹跳<br>spring(1,80,10,0) — 弹簧
          </div>
        </div>
        <div class="card" style="padding:14px;">
          <div style="font-size:10px;color:var(--cyan);font-family:var(--mono);margin-bottom:8px;letter-spacing:.1em;">常用属性速查</div>
          <div style="font-family:var(--mono);font-size:11.5px;line-height:2;color:var(--txt2);">
            translateX/Y — 移动<br>scale — 缩放<br>rotate — 旋转(deg)<br>opacity — 透明度<br>width/height — 宽高<br>backgroundColor — 背景色<br>borderRadius — 圆角
          </div>
        </div>
      </div>
    </div>
  </div>`;
});

// ── SLIDE 6: 怎么和 AI 说 ────────────────────────────────────────────────────
s('怎么和 AI 说', el => {
  el.innerHTML = `
  <div class="split">
    <div class="pane-left" style="overflow-y:auto;">
      <div class="chap"><span class="chap-n">第 5 章</span><div class="chap-line"></div></div>
      <div class="tag">这是最重要的一章</div>
      <h2 class="sec" style="margin-bottom:14px;">说清楚需求<br><span style="color:var(--green);">AI 就能精准输出</span></h2>
      <p class="small" style="margin-bottom:20px;">越具体越好。说出：谁、动什么、怎么动、什么感觉、多长时间</p>

      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:20px;">
        <div style="font-size:11px;color:var(--txt3);font-family:var(--mono);">❌ 太模糊 — AI 不知道你要什么</div>
        <div style="background:rgba(255,59,48,.07);border:1px solid rgba(255,59,48,.22);border-radius:10px;padding:12px 16px;font-size:13.5px;color:var(--txt2);">
          "帮我加个好看的动画"
        </div>
        <div style="font-size:11px;color:var(--txt3);font-family:var(--mono);">✅ 具体 — AI 能直接写出代码</div>
        <div class="you">用 Anime.js 给 id 为 "title" 的标题做入场动画：页面加载时，文字从下方 30px 处向上移到原位，同时从透明变不透明，时长 700ms，easeOutQuad 缓动，不循环。</div>
        <div class="ai">anime({<br>&nbsp;&nbsp;targets: '#title',<br>&nbsp;&nbsp;translateY: [30, 0],<br>&nbsp;&nbsp;opacity: [0, 1],<br>&nbsp;&nbsp;duration: 700,<br>&nbsp;&nbsp;easing: 'easeOutQuad'<br>});</div>
      </div>

      <div class="div"></div>
      <div style="font-size:12px;color:var(--txt3);font-family:var(--mono);margin-bottom:10px;">形容动画感觉的词汇（直接用）</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <span class="pill pp">弹进来</span><span class="pill pg">丝滑滑入</span>
        <span class="pill po">从中心爆开</span><span class="pill pc">像果冻一样</span>
        <span class="pill pp">慢慢淡出</span><span class="pill pg">先快后慢</span>
        <span class="pill po">弹跳落地</span><span class="pill pc">有呼吸感地跳动</span>
      </div>
    </div>
    <div class="pane-right" style="background:var(--bg);overflow-y:auto;padding:28px 32px;">
      <div style="font-size:11px;color:var(--txt3);font-family:var(--mono);margin-bottom:14px;">📋 万能 Prompt 模板 — 直接抄着用</div>

      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="card" style="background:rgba(99,102,241,.06);border-color:rgba(99,102,241,.25);">
          <div style="font-size:10px;color:var(--accent2);font-family:var(--mono);margin-bottom:8px;letter-spacing:.1em;">入场动画</div>
          <p style="font-size:13px;color:var(--txt2);line-height:1.75;">
            用 Anime.js 给 <code style="color:var(--cyan);font-family:var(--mono);">[选择器]</code> 做入场动画。从 <code style="color:var(--cyan);font-family:var(--mono);">[起始状态，比如下方30px+透明]</code> 变化到正常位置，时长 <code style="color:var(--cyan);font-family:var(--mono);">[毫秒]</code>ms，使用 <code style="color:var(--cyan);font-family:var(--mono);">[缓动名]</code> 缓动。
          </p>
        </div>
        <div class="card" style="background:rgba(52,211,153,.06);border-color:rgba(52,211,153,.25);">
          <div style="font-size:10px;color:var(--green);font-family:var(--mono);margin-bottom:8px;letter-spacing:.1em;">循环动画</div>
          <p style="font-size:13px;color:var(--txt2);line-height:1.75;">
            用 Anime.js 让 <code style="color:var(--cyan);font-family:var(--mono);">[选择器]</code> 持续 <code style="color:var(--cyan);font-family:var(--mono);">[描述动作]</code>，循环播放，来回交替，时长 <code style="color:var(--cyan);font-family:var(--mono);">[毫秒]</code>ms，有弹性感。
          </p>
        </div>
        <div class="card" style="background:rgba(251,146,60,.06);border-color:rgba(251,146,60,.25);">
          <div style="font-size:10px;color:var(--orange);font-family:var(--mono);margin-bottom:8px;letter-spacing:.1em;">点击触发</div>
          <p style="font-size:13px;color:var(--txt2);line-height:1.75;">
            点击 <code style="color:var(--cyan);font-family:var(--mono);">[按钮选择器]</code> 时，用 Anime.js 让 <code style="color:var(--cyan);font-family:var(--mono);">[目标选择器]</code> 做 <code style="color:var(--cyan);font-family:var(--mono);">[动画描述]</code>，只触发一次。
          </p>
        </div>
        <div class="card" style="background:rgba(34,211,238,.06);border-color:rgba(34,211,238,.25);">
          <div style="font-size:10px;color:var(--cyan);font-family:var(--mono);margin-bottom:8px;letter-spacing:.1em;">多个元素依次入场</div>
          <p style="font-size:13px;color:var(--txt2);line-height:1.75;">
            用 Anime.js 让 class 为 <code style="color:var(--cyan);font-family:var(--mono);">[选择器]</code> 的多个元素依次从下方滑入，每个元素间隔 100ms，有 easeOutBack 弹性。
          </p>
        </div>
      </div>
    </div>
  </div>`;
});

// ── SLIDE 7: 完整项目拆解 ─────────────────────────────────────────────────────
s('项目拆解', el => {
  el.innerHTML = `
  <div class="split">
    <div class="pane-left" style="overflow-y:auto;">
      <div class="chap"><span class="chap-n">第 6 章</span><div class="chap-line"></div></div>
      <div class="tag">右边就是真实项目</div>
      <h2 class="sec" style="margin-bottom:14px;">animejs.com<br><span style="color:var(--cyan);">是怎么搭起来的</span></h2>
      <p class="small" style="margin-bottom:20px;">我们把这个网站的源码爬下来了，你现在看到的右边就是它真实运行的效果。</p>

      <div style="font-size:12px;color:var(--txt3);font-family:var(--mono);margin-bottom:10px;">📁 项目文件夹长这样</div>
      <div class="card" style="margin-bottom:16px;">
        <div style="font-family:var(--mono);font-size:12.5px;line-height:2.1;color:var(--txt2);">
          <span style="color:var(--cyan);">index.html</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← 主页（你看到的第一个页面）<br>
          <span style="color:var(--txt3);">assets/</span><br>
          &nbsp;&nbsp;<span style="color:var(--green);">css/styles.css</span>&nbsp;&nbsp;← 所有颜色、排版、布局<br>
          &nbsp;&nbsp;<span style="color:var(--orange);">js/scripts.js</span>&nbsp;&nbsp;&nbsp;← 所有动画逻辑<br>
          &nbsp;&nbsp;<span style="color:var(--txt3);">fonts/</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← 字体文件<br>
          &nbsp;&nbsp;<span style="color:var(--txt3);">images/</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← 图片<br>
          <span style="color:var(--txt3);">documentation/</span>&nbsp;← 文档页面（很多子页面）
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
        <div class="card" style="padding:14px 18px;">
          <div style="font-size:11px;color:var(--accent2);font-family:var(--mono);margin-bottom:6px;">首页动画是怎么做的</div>
          <p class="small">logo 出现 = 淡入+上移；每个代码示例 = 独立的 anime() 调用；滚动到某处触发 = ScrollObserver API</p>
        </div>
        <div class="card" style="padding:14px 18px;">
          <div style="font-size:11px;color:var(--green);font-family:var(--mono);margin-bottom:6px;">文档里每个示例是怎么做的</div>
          <p class="small">每个示例都是一个 anime() 函数，点击「Play」按钮就执行一次。代码和预览效果同步显示。</p>
        </div>
        <div class="card" style="padding:14px 18px;">
          <div style="font-size:11px;color:var(--orange);font-family:var(--mono);margin-bottom:6px;">如果你要做类似风格，告诉 AI：</div>
          <div class="you" style="font-size:12.5px;">帮我做一个深色风格的网页，左边显示代码，右边实时演示动画效果，用 Anime.js 控制右边的动画，代码区有行号高亮，风格参考 animejs.com 文档页。</div>
        </div>
      </div>
    </div>
    ${browserWrap('https://evenna.github.io/animejs-mirror/documentation/animation/animatable-properties/css-transforms.html', 'animejs.com → 动画属性文档')}
  </div>`;
});

// ── SLIDE 8: 完整路线图 ───────────────────────────────────────────────────────
s('一步一步做出来', el => {
  el.innerHTML = `
  <div class="split">
    <div class="pane-left" style="overflow-y:auto;">
      <div class="chap"><span class="chap-n">第 7 章 · 总结</span><div class="chap-line"></div></div>
      <div class="tag">从零到上线，完整路线</div>
      <h2 class="sec" style="margin-bottom:20px;">你只需要<br><span style="color:var(--accent2);">跟着这 6 步走</span></h2>

      <div style="display:flex;flex-direction:column;">
        ${[
          ['打基础', '新建 index.html', '告诉 AI：帮我创建基础 HTML 模板，引入 Anime.js 4.x CDN，页面有一个标题和一个方块'],
          ['第一个动画', '让方块动起来', '告诉 AI：让这个方块在页面加载时从左边弹进来，时长 800ms，有弹性感'],
          ['加更多内容', '加文字和图片', '告诉 AI：加一段介绍文字，文字在方块动完后 300ms 再淡入，从下方 20px 处上移出现'],
          ['做成真正的页面', '变成个人介绍页', '告诉 AI：把这个改成个人介绍页，有大标题、一段文字、3 个技能标签，全部有入场动画，深色背景'],
          ['加点击交互', '按钮触发动画', '告诉 AI：加一个「重播」按钮，点击后所有元素重新播放一次入场动画'],
          ['上线', '放到 GitHub Pages', '告诉 AI：这个 HTML 文件怎么免费部署到 GitHub Pages？帮我写详细步骤'],
        ].map(([phase, action, prompt], i) => `
          <div style="display:flex;gap:0;">
            <div style="display:flex;flex-direction:column;align-items:center;margin-right:14px;">
              <div class="snum" style="font-size:11px;">${i+1}</div>
              ${i<5?'<div style="width:2px;flex:1;background:var(--border);margin:3px 0;min-height:16px;"></div>':''}
            </div>
            <div style="padding-bottom:16px;flex:1;">
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:3px;">
                <span style="font-size:13.5px;font-weight:500;">${action}</span>
                <span class="pill pp" style="font-size:10px;padding:2px 8px;">${phase}</span>
              </div>
              <div style="font-size:12px;color:var(--txt3);font-family:var(--mono);line-height:1.6;background:var(--card);border-radius:7px;padding:8px 10px;border:1px solid var(--border);">"${prompt}"</div>
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="pane-right" style="background:var(--bg);overflow-y:auto;padding:28px 32px;display:flex;flex-direction:column;gap:14px;">
      <div style="font-size:11px;color:var(--txt3);font-family:var(--mono);">⚠ 小白最常踩的坑</div>
      ${[
        ['忘记保存', '改完代码必须 Ctrl+S 保存，然后浏览器按 F5 刷新，不然看不到变化'],
        ['CDN 加载不了', '电脑要联网才能用 cdn.jsdelivr.net，没网就先用手机热点，或者下载 anime.min.js 放本地'],
        ['选择器对不上', 'HTML 里写的是 id="box"，JS 里必须写 targets: "#box"，一个字都不能差，大小写也要一样'],
        ['问 AI 太宽泛', '「帮我做动画」AI 不知道从哪开始。要说：谁、动什么、多久、什么感觉'],
        ['代码没放对位置', '动画代码的 script 标签要放在 HTML 元素的后面，不然 JS 找不到那个方块'],
      ].map(([title, tip]) => `
        <div class="card" style="padding:14px 16px;">
          <div style="display:flex;gap:10px;align-items:flex-start;">
            <span style="color:var(--orange);font-size:15px;flex-shrink:0;">⚠</span>
            <div>
              <div style="font-size:13px;font-weight:500;margin-bottom:3px;">${title}</div>
              <div style="font-size:12px;color:var(--txt2);line-height:1.6;">${tip}</div>
            </div>
          </div>
        </div>`).join('')}

      <div class="div"></div>
      <div style="font-size:11px;color:var(--txt3);font-family:var(--mono);margin-bottom:8px;">继续深入的地方</div>
      <ul class="cl">
        <li>animejs.com/documentation — 官方文档，每个参数有实时演示</li>
        <li>animejs.com/easing-editor — 可视化调 easing 曲线</li>
        <li>codepen.io 搜 "anime.js" — 看别人做的效果，点 Fork 改</li>
        <li>evenna.github.io/animejs-mirror — 本课配套镜像站</li>
      </ul>

      <div class="card" style="text-align:center;padding:22px;background:rgba(99,102,241,.08);border-color:rgba(99,102,241,.28);margin-top:auto;">
        <div style="font-size:26px;margin-bottom:8px;">🎉</div>
        <p style="font-size:14px;font-weight:500;margin-bottom:6px;">现在你已经知道全部了</p>
        <p style="font-size:12.5px;color:var(--txt2);line-height:1.65;">打开编辑器 → 新建 index.html<br>把第 3 章的模板贴进去 → 开始改</p>
        <div style="margin-top:12px;font-family:var(--mono);font-size:11px;color:var(--accent2);">evenna.github.io/animejs-course</div>
      </div>
    </div>
  </div>`;
});
