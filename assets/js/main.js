/* Vidyodaya University — site interactions. No deps. */
(function(){
  "use strict";

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var navMain = document.querySelector('.nav-main');
  if (toggle && navMain){
    toggle.addEventListener('click', function(){
      var open = navMain.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true':'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  /* ---------- Dropdowns (click on touch/mobile, hover on desktop via CSS) ---------- */
  document.querySelectorAll('.nav-main > li').forEach(function(li){
    var btn = li.querySelector('button.nav-link-btn');
    if (!btn) return;
    btn.addEventListener('click', function(e){
      e.preventDefault();
      var wasOpen = li.classList.contains('open');
      document.querySelectorAll('.nav-main > li.open').forEach(function(o){ o.classList.remove('open'); });
      if (!wasOpen) li.classList.add('open');
    });
  });
  document.addEventListener('click', function(e){
    if (!e.target.closest('.nav-main > li')){
      document.querySelectorAll('.nav-main > li.open').forEach(function(o){ o.classList.remove('open'); });
    }
  });

  /* ---------- Active link highlight ---------- */
  (function(){
    var path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-main a[href]').forEach(function(a){
      var href = a.getAttribute('href');
      if (href === path){ a.classList.add('active'); }
    });
  })();

  /* ---------- Back to top ---------- */
  var backTop = document.querySelector('.back-top');
  if (backTop){
    window.addEventListener('scroll', function(){
      backTop.classList.toggle('show', window.scrollY > 420);
    }, {passive:true});
    backTop.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, {threshold:.14});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---------- Counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length){
    var cIo = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        var el = en.target;
        var target = parseInt(el.getAttribute('data-count'),10);
        var suffix = el.getAttribute('data-suffix') || '';
        var dur = 1400, start = null;
        function step(ts){
          if (!start) start = ts;
          var p = Math.min((ts-start)/dur, 1);
          var val = Math.floor(p * target);
          el.textContent = val.toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(step); else el.textContent = target.toLocaleString()+suffix;
        }
        requestAnimationFrame(step);
        cIo.unobserve(el);
      });
    }, {threshold:.5});
    counters.forEach(function(el){ cIo.observe(el); });
  }

  /* ---------- Hero carousel ---------- */
  document.querySelectorAll('[data-carousel]').forEach(function(car){
    var slides = car.querySelectorAll('.slide');
    var dotsWrap = car.parentElement.querySelector('.hero-dots');
    var dots = dotsWrap ? dotsWrap.querySelectorAll('button') : [];
    var i = 0, timer;
    function show(n){
      slides.forEach(function(s,idx){ s.classList.toggle('active', idx===n); });
      dots.forEach(function(d,idx){ d.classList.toggle('active', idx===n); });
      i = n;
    }
    function next(){ show((i+1) % slides.length); }
    dots.forEach(function(d,idx){ d.addEventListener('click', function(){ show(idx); reset(); }); });
    function reset(){ clearInterval(timer); timer = setInterval(next, 4200); }
    if (slides.length){ show(0); reset(); }
  });

  /* ---------- Generic content carousel/slider (testimonials) ---------- */
  document.querySelectorAll('[data-slider]').forEach(function(wrap){
    var slides = wrap.querySelectorAll('.t-slide');
    var controls = wrap.querySelectorAll('.t-controls button');
    var i = 0, timer;
    function show(n){
      slides.forEach(function(s,idx){ s.classList.toggle('active', idx===n); });
      controls.forEach(function(c,idx){ c.classList.toggle('active', idx===n); });
      i = n;
    }
    function next(){ show((i+1)%slides.length); }
    controls.forEach(function(c,idx){ c.addEventListener('click', function(){ show(idx); reset(); }); });
    function reset(){ clearInterval(timer); timer = setInterval(next, 5500); }
    if (slides.length){ show(0); reset(); }
  });

  /* ---------- Accordions ---------- */
  document.querySelectorAll('.accordion-trigger').forEach(function(btn){
    btn.addEventListener('click', function(){
      var item = btn.closest('.accordion-item');
      var panel = item.querySelector('.accordion-panel');
      var group = item.closest('[data-accordion-group]');
      var wasOpen = item.classList.contains('open');
      if (group && group.hasAttribute('data-single')){
        group.querySelectorAll('.accordion-item.open').forEach(function(o){
          o.classList.remove('open');
          o.querySelector('.accordion-panel').style.maxHeight = null;
        });
      }
      item.classList.toggle('open', !wasOpen);
      panel.style.maxHeight = !wasOpen ? panel.scrollHeight + 'px' : null;
      btn.setAttribute('aria-expanded', !wasOpen);
    });
  });

  /* ---------- Tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function(tabset){
    var buttons = tabset.querySelectorAll('.tabs-nav button');
    var panels = tabset.querySelectorAll('.tab-panel');
    buttons.forEach(function(b){
      b.addEventListener('click', function(){
        var target = b.getAttribute('data-tab');
        buttons.forEach(function(x){ x.classList.remove('active'); });
        panels.forEach(function(p){ p.classList.remove('active'); });
        b.classList.add('active');
        var panel = tabset.querySelector('.tab-panel[data-panel="'+target+'"]');
        if (panel) panel.classList.add('active');
      });
    });
  });

  /* ---------- FAQ search ---------- */
  var faqSearch = document.getElementById('faqSearch');
  if (faqSearch){
    faqSearch.addEventListener('input', function(){
      var q = faqSearch.value.trim().toLowerCase();
      document.querySelectorAll('.accordion-item[data-faq]').forEach(function(item){
        var text = item.textContent.toLowerCase();
        item.style.display = text.indexOf(q) > -1 ? '' : 'none';
      });
    });
  }

  /* ---------- Gallery filter + lightbox ---------- */
  var galleryGrid = document.querySelector('.gallery-grid');
  if (galleryGrid){
    var filterBtns = document.querySelectorAll('.gallery-filters button');
    var items = galleryGrid.querySelectorAll('.gallery-item');
    filterBtns.forEach(function(b){
      b.addEventListener('click', function(){
        filterBtns.forEach(function(x){ x.classList.remove('active'); });
        b.classList.add('active');
        var cat = b.getAttribute('data-filter');
        items.forEach(function(it){
          var show = cat === 'all' || it.getAttribute('data-cat') === cat;
          it.classList.toggle('show', show);
        });
      });
    });

    var lb = document.querySelector('.lightbox');
    if (lb){
      var lbImg = lb.querySelector('img');
      var lbCap = lb.querySelector('.lightbox-cap');
      var visible = [];
      var idx = 0;
      function openAt(figure){
        visible = Array.prototype.filter.call(items, function(it){ return it.classList.contains('show'); });
        idx = visible.indexOf(figure.closest('.gallery-item'));
        render();
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
      function render(){
        var it = visible[idx];
        if (!it) return;
        var img = it.querySelector('img');
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbCap.textContent = img.alt;
      }
      galleryGrid.querySelectorAll('figure').forEach(function(fig){
        fig.addEventListener('click', function(){ openAt(fig); });
      });
      lb.querySelector('.lightbox-close').addEventListener('click', close);
      lb.addEventListener('click', function(e){ if (e.target === lb) close(); });
      lb.querySelector('.lightbox-prev').addEventListener('click', function(){ idx = (idx-1+visible.length)%visible.length; render(); });
      lb.querySelector('.lightbox-next').addEventListener('click', function(){ idx = (idx+1)%visible.length; render(); });
      document.addEventListener('keydown', function(e){
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft'){ idx=(idx-1+visible.length)%visible.length; render(); }
        if (e.key === 'ArrowRight'){ idx=(idx+1)%visible.length; render(); }
      });
      function close(){ lb.classList.remove('open'); document.body.style.overflow=''; }
    }
  }

  /* ---------- Generic form validation ---------- */
  document.querySelectorAll('form[data-validate]').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('[required]').forEach(function(input){
        var field = input.closest('.field');
        var ok = input.value.trim().length > 0;
        if (input.type === 'email' && ok){ ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value); }
        if (input.type === 'tel' && ok){ ok = /^[0-9+\-\s()]{7,}$/.test(input.value); }
        if (field){
          field.classList.toggle('invalid', !ok);
          field.classList.toggle('valid', ok);
        }
        if (!ok) valid = false;
      });
      var successBox = form.querySelector('.form-success') || form.parentElement.querySelector('.form-success');
      if (valid){
        if (successBox){
          successBox.classList.add('show');
          successBox.scrollIntoView({behavior:'smooth', block:'center'});
        }
        form.reset();
        form.querySelectorAll('.valid').forEach(function(f){ f.classList.remove('valid'); });
      } else if (successBox){
        successBox.classList.remove('show');
      }
    });
  });

  /* ---------- Newsletter mini form ---------- */
  document.querySelectorAll('form[data-newsletter]').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var input = form.querySelector('input');
      var msg = form.parentElement.querySelector('.form-note');
      if (input && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)){
        if (msg) { msg.textContent = 'Thanks! You are subscribed with ' + input.value; }
        input.value = '';
      } else if (msg){
        msg.textContent = 'Please enter a valid email address.';
      }
    });
  });

  /* ---------- Portal login demo ---------- */
  document.querySelectorAll('form[data-portal-login]').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var alertBox = form.querySelector('.alert');
      var idInput = form.querySelector('input[type="text"], input[type="email"]');
      var passInput = form.querySelector('input[type="password"]');
      if (idInput && passInput && idInput.value.trim() && passInput.value.trim()){
        alertBox.className = 'alert alert-success show';
        alertBox.innerHTML = '<strong>Signed in (demo).</strong> This is a static preview build — a live deployment would connect to the university\u2019s secure directory service here.';
      } else {
        alertBox.className = 'alert alert-error show';
        alertBox.innerHTML = '<strong>Enter your ID and password</strong> to continue.';
      }
    });
  });

  /* ---------- Careers listing ---------- */
  var jobListEl = document.getElementById('jobList');
  if (jobListEl && window.JOBS){
    var state = { page:1, perPage:5, q:'', dept:'', type:'' };
    var jobs = window.JOBS;

    function filtered(){
      return jobs.filter(function(j){
        var mq = !state.q || (j.title+' '+j.code).toLowerCase().indexOf(state.q) > -1;
        var md = !state.dept || j.dept === state.dept;
        var mt = !state.type || j.type === state.type;
        return mq && md && mt;
      });
    }
    function render(){
      var list = filtered();
      var total = list.length;
      var pages = Math.max(1, Math.ceil(total/state.perPage));
      state.page = Math.min(state.page, pages);
      var start = (state.page-1)*state.perPage;
      var slice = list.slice(start, start+state.perPage);
      document.getElementById('jobCount').textContent = total + (total===1 ? ' opening found' : ' openings found');
      jobListEl.innerHTML = slice.length ? slice.map(function(j){
        return '<div class="card"><div class="body">'+
          '<span class="pill marigold">'+j.dept+'</span>'+
          '<h3>'+j.title+'</h3>'+
          '<p>'+j.desc+'</p>'+
          '<div class="meta"><span>'+j.code+'</span><span>'+j.location+'</span><span>'+j.type+'</span><span>Apply by '+j.deadline+'</span></div>'+
          '<div class="foot"><span class="pill teal">'+j.level+'</span><a href="contact.html">Apply now &rarr;</a></div>'+
          '</div></div>';
      }).join('') : '<p style="grid-column:1/-1;color:var(--slate)">No openings match your filters. Try clearing a filter.</p>';

      var pager = document.getElementById('jobPager');
      var html = '';
      for (var p=1; p<=pages; p++){
        html += '<button data-page="'+p+'" class="'+(p===state.page?'active':'')+'">'+p+'</button>';
      }
      pager.innerHTML = html;
      pager.querySelectorAll('button').forEach(function(b){
        b.addEventListener('click', function(){ state.page = parseInt(b.getAttribute('data-page'),10); render(); window.scrollTo({top: jobListEl.offsetTop-120, behavior:'smooth'}); });
      });
    }
    var qEl = document.getElementById('jobSearch');
    var dEl = document.getElementById('jobDept');
    var tEl = document.getElementById('jobType');
    if (qEl) qEl.addEventListener('input', function(){ state.q = qEl.value.toLowerCase(); state.page=1; render(); });
    if (dEl) dEl.addEventListener('change', function(){ state.dept = dEl.value; state.page=1; render(); });
    if (tEl) tEl.addEventListener('change', function(){ state.type = tEl.value; state.page=1; render(); });
    var clearBtn = document.getElementById('jobClear');
    if (clearBtn) clearBtn.addEventListener('click', function(){
      state = {page:1, perPage:5, q:'', dept:'', type:''};
      if(qEl) qEl.value=''; if(dEl) dEl.value=''; if(tEl) tEl.value='';
      render();
    });
    render();
  }

  /* ---------- Program filter (Undergraduate / Graduate) ---------- */
  document.querySelectorAll('[data-program-filter]').forEach(function(bar){
    var target = document.querySelector(bar.getAttribute('data-program-filter'));
    if (!target) return;
    var cards = target.querySelectorAll('[data-school]');
    bar.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        bar.querySelectorAll('button').forEach(function(x){ x.classList.remove('active'); });
        b.classList.add('active');
        var school = b.getAttribute('data-school-filter');
        cards.forEach(function(c){
          c.style.display = (school==='all' || c.getAttribute('data-school')===school) ? '' : 'none';
        });
      });
    });
  });

  /* ---------- Chatbot (simple rule-based) ---------- */
  var chatLauncher = document.querySelector('.chat-launcher');
  var chatPanel = document.querySelector('.chat-panel');
  if (chatLauncher && chatPanel){
    var chatBody = chatPanel.querySelector('.chat-body');
    var chatForm = chatPanel.querySelector('.chat-input-row');
    var chatInput = chatPanel.querySelector('input');

    chatLauncher.addEventListener('click', function(){ chatPanel.classList.add('open'); chatInput && chatInput.focus(); });
    chatPanel.querySelector('.chat-head button').addEventListener('click', function(){ chatPanel.classList.remove('open'); });

    var replies = [
      { k:['hostel fee','hostel cost','hostel price'], a:'Hostel fees range from ₹98,000–₹1,32,000 a year including mess, depending on the hall. See the Hostels page for the breakdown by hall.' },
      { k:['admission','apply','application'], a:'Admissions for the next academic year open in November. Visit the Admissions page for eligibility, dates and the online application checklist.' },
      { k:['hostel','dorm','accommodation'], a:'We have four residence halls — Aranya, Nilaya, Sindhu and Girivan. See the Hostels page for amenities, room types and rules.' },
      { k:['fee','fees','cost','tuition'], a:'Fees vary by programme — undergraduate programmes range from \u20b91.1L\u2013\u20b93.4L per year, postgraduate from \u20b91.6L\u2013\u20b94.8L per year. Scholarships are available; see the Admissions page.' },
      { k:['course','programme','program','degree'], a:'We offer undergraduate and graduate programmes across engineering, management, sciences and design. Check the Courses page to browse by school.' },
      { k:['contact','phone','email','address'], a:'You can reach the admissions office at admissions@vidyodaya.edu.in or +91 22 6000 1234. Full details are on the Contact page.' },
      { k:['scholarship','financial aid'], a:'Merit and need-based scholarships cover up to 100% of tuition for eligible students. Details are on the Admissions page under Scholarships.' },
      { k:['placement','career','job','recruit'], a:'Our Careers office runs on-campus recruitment each term. See current openings and recruiter partners on the Careers page.' },
      { k:['hello','hi','hey'], a:'Hello! I can help with admissions, courses, hostels, fees, or campus life. What would you like to know?' },
      { k:['thank'], a:'You are most welcome! Anything else I can help with?' }
    ];
    function reply(text){
      var lower = text.toLowerCase();
      for (var i=0;i<replies.length;i++){
        for (var j=0;j<replies[i].k.length;j++){
          if (lower.indexOf(replies[i].k[j]) > -1) return replies[i].a;
        }
      }
      return "I don't have a specific answer for that yet, but our Admissions team can help — try the Contact page, or ask me about admissions, courses, fees, hostels or careers.";
    }
    function addMsg(text, who){
      var div = document.createElement('div');
      div.className = 'chat-msg ' + who;
      div.textContent = text;
      chatBody.appendChild(div);
      chatBody.scrollTop = chatBody.scrollHeight;
    }
    function send(text){
      if (!text.trim()) return;
      addMsg(text, 'user');
      setTimeout(function(){ addMsg(reply(text), 'bot'); }, 500);
    }
    if (chatForm){
      chatForm.addEventListener('submit', function(e){
        e.preventDefault();
        send(chatInput.value);
        chatInput.value = '';
      });
    }
    chatPanel.querySelectorAll('.chat-suggest button').forEach(function(b){
      b.addEventListener('click', function(){ send(b.textContent); });
    });
  }

  /* ---------- Standalone chatbot page ---------- */
  var fullChat = document.getElementById('fullChatBody');
  if (fullChat && window.__fullChatInit !== true){
    window.__fullChatInit = true;
    // handled by chatbot.html inline script reusing same reply logic via data attr
  }

})();
