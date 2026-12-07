/* 偶扑 · 三十秒后弹出来的私信 */
(function(){
  'use strict';
  if(window.__OUP_DM__) return;
  window.__OUP_DM__ = true;

  // 只有登录偶扑之后，号主才会发现被挤下线
  try{
    if(!localStorage.getItem('oup_user')) return;
  }catch(e){ return; }

  var SCRIPT = [
    { w:'them', t:'你谁啊？怎么盗我号的，我警告你，我有的是人脉，识相的现在退出去，mlgb 老子摸鱼刷论坛和人对线呢你给我挤下线了' },
    { w:'me',   t:'你是张嘉豪？' },
    { w:'them', t:'卧槽！盒！我错了我再也不在网上口嗨了，不要盒我😭' },
    { w:'me',   t:'不是，我是一个……算了，不方便透露，能给我说说安子的事吗' },
    { w:'them', t:'安子？你问他干嘛' },
    { w:'me',   t:'我在调查，关于周予安的……死因' },
    { w:'them', t:'我靠我跟你说！安子绝对不是自杀！安子不是那样的人！' },
    { w:'me',   t:'跟我详细说说？' },
    { w:'them', t:'安子走之前那天中午，找过我。' },
    { w:'them', t:'他说，豪哥，要是哪天我不在了，你帮我记着一件事。' },
    { w:'me',   t:'什么事？' },
    { w:'them', t:'他没说。就说「你记着就行」。' },
    { w:'me',   t:'他有没有给你什么东西？' },
    { w:'them', t:'……有。' },
    { w:'them', t:'他给了我一把钥匙。储物柜的。' },
    { w:'them', t:'城东校区三楼，最里面那个柜子，编号 37。' },
    { w:'them', t:'我一次都没敢去开。' },
    { w:'me',   t:'为什么？' },
    { w:'them', t:'因为我怕。' },
    { w:'them', t:'那帮人……真的什么都干得出来。' },
    { w:'me',   t:'哪帮人？' },
    { w:'them', t:'我不能说。' },
    { w:'them', t:'你也别去。' },
    { w:'them', t:'就当没这回事。' },
    { w:'system', t:'对方已下线' }
  ];

  var css = ''
    + '.oupdm{position:fixed;right:22px;bottom:22px;width:340px;background:#fff;border-radius:8px;'
    + 'box-shadow:0 18px 50px rgba(0,0,0,.22);z-index:9999;display:none;flex-direction:column;overflow:hidden;'
    + 'font-family:"PingFang SC","Microsoft YaHei",system-ui,sans-serif}'
    + '.oupdm.show{display:flex}'
    + '.oupdm-h{background:#d6001c;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:9px;font-size:13px;flex-shrink:0}'
    + '.oupdm-h .ava{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;font-size:12px}'
    + '.oupdm-h b{font-weight:600;letter-spacing:.02em;display:block}'
    + '.oupdm-h em{font-style:normal;font-size:10.5px;opacity:.7;display:block;margin-top:1px}'
    + '.oupdm-x{margin-left:auto;background:none;border:0;color:rgba(255,255,255,.75);font-size:17px;cursor:pointer;line-height:1}'
    + '.oupdm-body{height:360px;overflow-y:auto;padding:14px;background:#f7f7f7;font-size:13px;line-height:1.75}'
    + '.oupdm-msg{max-width:82%;margin-bottom:10px;padding:8px 11px;border-radius:6px;word-break:break-word}'
    + '.oupdm-msg.them{background:#fff;border:1px solid #eee;color:#333}'
    + '.oupdm-msg.me{background:#d6001c;color:#fff;margin-left:auto}'
    + '.oupdm-msg.sys{background:none;color:#aaa;text-align:center;font-size:11.5px;max-width:100%;margin:14px 0}'
    + '.oupdm-in{display:flex;align-items:center;border-top:1px solid #eee;background:#fff;flex-shrink:0}'
    + '.oupdm-in input{flex:1;border:0;outline:none;padding:12px 14px;font-size:13px;font-family:inherit;background:transparent}'
    + '.oupdm-in button{border:0;background:#d6001c;color:#fff;padding:0 16px;height:42px;font-size:12.5px;cursor:pointer;font-family:inherit}'
    + '.oupdm-in button:disabled{background:#ccc}'
    + '.oupdm-tip{position:fixed;right:22px;bottom:22px;z-index:9998;background:#d6001c;color:#fff;'
    + 'border-radius:22px;padding:10px 18px;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.2);cursor:pointer;'
    + 'display:none;align-items:center;gap:8px;font-family:"PingFang SC","Microsoft YaHei",system-ui,sans-serif}'
    + '.oupdm-tip.show{display:flex}'
    + '.oupdm-tip i{width:7px;height:7px;border-radius:50%;background:#fff;display:inline-block;animation:oupdm-pulse 1.2s infinite}'
    + '@keyframes oupdm-pulse{0%,100%{opacity:1}50%{opacity:.25}}';

  var actx = null;
  function unlockAudio(){
    try{
      if(!actx){ actx = new (window.AudioContext || window.webkitAudioContext)(); }
      if(actx.state === 'suspended'){ actx.resume(); }
    }catch(e){}
  }
  document.addEventListener('click', unlockAudio, { once:true });
  document.addEventListener('keydown', unlockAudio, { once:true });
  document.addEventListener('touchstart', unlockAudio, { once:true });

  function chime(){
    if(!actx) return;
    try{
      if(actx.state === 'suspended'){ actx.resume(); }
      var t0 = actx.currentTime;
      [880, 1320].forEach(function(f, i){
        var o = actx.createOscillator();
        var g = actx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        var t = t0 + i * 0.16;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.16, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
        o.connect(g); g.connect(actx.destination);
        o.start(t); o.stop(t + 0.45);
      });
    }catch(e){}
  }

  function inject(){
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var tip = document.createElement('div');
    tip.className = 'oupdm-tip';
    tip.innerHTML = '<i></i>豪情在天 给你发了一条私信';
    document.body.appendChild(tip);

    var box = document.createElement('div');
    box.className = 'oupdm';
    box.innerHTML =
      '<div class="oupdm-h"><span class="ava">豪</span><span><b>豪情在天</b><em>偶扑私信</em></span><button class="oupdm-x" aria-label="关闭">×</button></div>' +
      '<div class="oupdm-body"></div>' +
      '<div class="oupdm-in"><input type="text" readonly placeholder="对话进行中…"><button disabled>发送</button></div>';
    document.body.appendChild(box);

    var body = box.querySelector('.oupdm-body');
    var input = box.querySelector('input');

    tip.addEventListener('click', function(){
      tip.classList.remove('show');
      box.classList.add('show');
      document.title = originTitle;
      body.scrollTop = body.scrollHeight;
      if(!box.__played){ box.__played = true; play(); }
    });
    box.querySelector('.oupdm-x').addEventListener('click', function(){
      box.classList.remove('show');
    });

    function bubble(t, who){
      var d = document.createElement('div');
      d.className = 'oupdm-msg ' + who;
      d.textContent = t;
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
      return d;
    }

    function typeInto(t, done){
      var i = 0;
      input.value = '';
      var timer = setInterval(function(){
        i++;
        input.value = t.slice(0, i);
        if(i >= t.length){
          clearInterval(timer);
          setTimeout(done, 300);
        }
      }, 45);
    }

    var idx = 0;
    function next(){
      if(idx >= SCRIPT.length){
        input.value = '';
        input.placeholder = '对方已下线';
        try{ localStorage.setItem('oup_done', '1'); }catch(e){}
        return;
      }
      var it = SCRIPT[idx++];
      if(it.w === 'system'){
        setTimeout(function(){
          bubble(it.t, 'sys');
          input.value = '';
          input.placeholder = '对方已下线';
          setTimeout(next, 600);
        }, 700);
      }else if(it.w === 'them'){
        setTimeout(function(){
          bubble(it.t, 'them');
          setTimeout(next, 500);
        }, 600);
      }else{
        setTimeout(function(){
          typeInto(it.t, function(){
            bubble(it.t, 'me');
            input.value = '';
            setTimeout(next, 400);
          });
        }, 500);
      }
    }

    function play(){ setTimeout(next, 400); }

    // 三十秒后弹提示
    var originTitle = document.title;
    setTimeout(function(){
      tip.classList.add('show');
      chime();
      if(!box.classList.contains('show')){ document.title = '（1 条新私信）' + originTitle; }
      // 六秒后自动打开
      setTimeout(function(){
        if(!box.classList.contains('show')){
          tip.classList.remove('show');
          box.classList.add('show');
          document.title = originTitle;
          if(!box.__played){ box.__played = true; play(); }
        }
      }, 6000);
    }, 30000);
  }

  if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', inject); }
  else{ inject(); }
})();
