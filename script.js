/* ---------- Storage helpers ---------- */
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') || fallback; }
  catch (e) { return fallback; }
}

let tasks = load('lumora_tasks', []);
let exams = load('lumora_exams', []);
let logs  = load('lumora_logs', []);

function save() {
  localStorage.setItem('lumora_tasks', JSON.stringify(tasks));
  localStorage.setItem('lumora_exams', JSON.stringify(exams));
  localStorage.setItem('lumora_logs', JSON.stringify(logs));
  render();
}

/* ---------- Translations ---------- */
const translations = {
  en: {
    title: {home:'Dashboard',schedule:'Study Schedule',tasks:'Task Manager',tracker:'Study Tracker',focus:'Focus Zone',exams:'Exam Countdown',progress:'My Progress'},
    nav:   {home:'Dashboard',schedule:'Study Schedule',tasks:'Task Manager',tracker:'Study Tracker',focus:'Focus Zone',exams:'Exam Countdown',progress:'My Progress'},
    workspace:'WORKSPACE', eyebrow:'YOUR PERSONAL STUDY SPACE', addTask:'＋ Add task',
    side:'“Small steps every day<br>lead to big dreams.” ✨<br><br>Make today count.',
    hero:['Good day, learner! ✨','Plan your day. Illuminate your future.',"One step at a time — you're doing great."],
    stats:['Tasks to do','Completed','Study time','Next exam'],
    feet:['tasks remaining','tasks completed','logged this session','days to go'],
    homeHeads:["Today's tasks",'Weekly progress','My week','Upcoming exams'],
    view:'View all →', manage:'Manage →',
    schedule:'Weekly class schedule',
    hint:'Click a subject to edit it, or click a time to change it',
    tip:'Click a subject to edit • Click a time to change it • Changes are saved on this device',
    addPeriod:'＋ Add class period', resetSchedule:'Reset sample timetable', time:'Time',
    days:['Monday','Tuesday','Wednesday','Thursday','Friday'],
    taskHeads:['Task manager','Add, check & remove tasks'],
    taskPlaceholder:'What do you need to do?',
    priorities:['High priority','Medium','Low priority'], add:'Add task',
    trackerHeads:['Study tracker','Log a study session'],
    subject:'Subject / topic', minutes:'Minutes', log:'Log session',
    trackerStats:['Total minutes','Sessions logged'],
    focus:['POMODORO TIMER','Focus on one thing at a time.','Start','Pause','Reset','25 min focus','5 min break','15 min break','Put your phone away, take a deep breath, and give this moment your attention. 🌿'],
    exams:['Exam countdown','Stay ready, not rushed','Exam name / subject','Add exam'],
    progress:['My progress','Your growth at a glance','Tasks completed','Completion rate','Study minutes','Study sessions','Task completion',"Progress isn't always big. Sometimes showing up and trying again is the win. ✨"],
    emptyTask:'No tasks yet. Add your first one ✨', emptyExam:'No exams added yet',
    due:'Due', noDue:'No due date', passed:'Passed', today:'Today', daysWord:'days',
    errors:['Enter a task first','Task added ✨','Add an exam name and date','Exam saved ✨','Enter subject and minutes','Study session logged 🌿','Session complete! 🎉']
  },
  th: {
    title: {home:'หน้าหลัก',schedule:'ตารางเรียน',tasks:'จัดการงาน',tracker:'บันทึกเวลาอ่านหนังสือ',focus:'โหมดตั้งใจเรียน',exams:'นับถอยหลังวันสอบ',progress:'ความก้าวหน้าของฉัน'},
    nav:   {home:'หน้าหลัก',schedule:'ตารางเรียน',tasks:'จัดการงาน',tracker:'บันทึกเวลาอ่านหนังสือ',focus:'โหมดตั้งใจเรียน',exams:'นับถอยหลังวันสอบ',progress:'ความก้าวหน้าของฉัน'},
    workspace:'เมนูหลัก', eyebrow:'พื้นที่การเรียนรู้ส่วนตัวของคุณ', addTask:'＋ เพิ่มงาน',
    side:'“ก้าวเล็ก ๆ ในทุกวัน<br>นำไปสู่ความฝันที่ยิ่งใหญ่” ✨<br><br>ทำวันนี้ให้ดีที่สุด',
    hero:['สวัสดี นักเรียน! ✨','วางแผนวันนี้ เพื่ออนาคตที่สดใส','ค่อย ๆ ก้าวไปทีละขั้น คุณทำได้ดีแล้ว'],
    stats:['งานที่ต้องทำ','เสร็จแล้ว','เวลาเรียน','สอบครั้งถัดไป'],
    feet:['งานที่เหลือ','งานที่ทำเสร็จ','เวลาที่บันทึกไว้','วันที่เหลือ'],
    homeHeads:['งานวันนี้','ความคืบหน้ารายสัปดาห์','สัปดาห์ของฉัน','การสอบที่กำลังจะมาถึง'],
    view:'ดูทั้งหมด →', manage:'จัดการ →',
    schedule:'ตารางเรียนประจำสัปดาห์',
    hint:'คลิกชื่อวิชาเพื่อแก้ไข หรือคลิกเวลาเพื่อเปลี่ยนเวลา',
    tip:'คลิกชื่อวิชาเพื่อแก้ไข • คลิกเวลาเพื่อเปลี่ยนเวลา • ข้อมูลจะบันทึกไว้ในอุปกรณ์นี้',
    addPeriod:'＋ เพิ่มคาบเรียน', resetSchedule:'คืนค่าตารางตัวอย่าง', time:'เวลา',
    days:['จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์'],
    taskHeads:['จัดการงาน','เพิ่ม ทำเครื่องหมาย และลบงาน'],
    taskPlaceholder:'คุณต้องทำอะไรบ้าง?',
    priorities:['สำคัญมาก','ปานกลาง','สำคัญน้อย'], add:'เพิ่มงาน',
    trackerHeads:['บันทึกเวลาเรียน','บันทึกช่วงเวลาอ่านหนังสือ'],
    subject:'วิชา / หัวข้อ', minutes:'จำนวนนาที', log:'บันทึกเวลา',
    trackerStats:['นาทีทั้งหมด','จำนวนครั้งที่บันทึก'],
    focus:['ตัวจับเวลาโพโมโดโร','จดจ่อกับสิ่งเดียวในแต่ละครั้ง','เริ่ม','หยุดชั่วคราว','เริ่มใหม่','ตั้งใจเรียน 25 นาที','พัก 5 นาที','พัก 15 นาที','วางโทรศัพท์ หายใจลึก ๆ แล้วตั้งใจกับช่วงเวลานี้ 🌿'],
    exams:['นับถอยหลังวันสอบ','เตรียมตัวให้พร้อม ไม่เร่งรีบ','ชื่อการสอบ / วิชา','เพิ่มวันสอบ'],
    progress:['ความก้าวหน้าของฉัน','ภาพรวมการพัฒนาของคุณ','งานที่ทำเสร็จ','อัตราการทำงานสำเร็จ','นาทีที่เรียน','จำนวนครั้งที่เรียน','ความสำเร็จของงาน','ความก้าวหน้าไม่จำเป็นต้องยิ่งใหญ่ แค่ลงมือทำและพยายามอีกครั้งก็ถือว่าชนะแล้ว ✨'],
    emptyTask:'ยังไม่มีงาน เพิ่มงานแรกของคุณได้เลย ✨', emptyExam:'ยังไม่มีการเพิ่มวันสอบ',
    due:'กำหนดส่ง', noDue:'ไม่มีวันกำหนดส่ง', passed:'ผ่านไปแล้ว', today:'วันนี้', daysWord:'วัน',
    errors:['กรุณาพิมพ์งานก่อน','เพิ่มงานแล้ว ✨','กรุณาใส่ชื่อการสอบและวันที่','บันทึกวันสอบแล้ว ✨','กรุณาใส่วิชาและจำนวนนาที','บันทึกเวลาเรียนแล้ว 🌿','เสร็จสิ้น! 🎉']
  }
};
let currentLanguage = localStorage.getItem('lumora_language') || 'th';
const locale = () => currentLanguage === 'th' ? 'th-TH' : 'en-US';

/* ---------- Navigation ---------- */
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page).classList.add('active');
  document.querySelectorAll('[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
  document.getElementById('pageTitle').textContent = translations[currentLanguage].title[page];
  render();
  window.scrollTo({top: 0, behavior: 'smooth'});
}
document.querySelectorAll('[data-page]').forEach(b => b.addEventListener('click', () => navigate(b.dataset.page)));

/* ---------- Helpers ---------- */
function dateText(d) {
  if (!d) return '';
  return new Date(d + 'T00:00:00').toLocaleDateString(locale(), {day: 'numeric', month: 'short'});
}
function daysTo(d) {
  return Math.ceil((new Date(d + 'T00:00:00') - new Date(new Date().toDateString())) / 86400000);
}
function esc(s) {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function toast(s) {
  const t = document.getElementById('toast');
  t.textContent = s;
  t.style.display = 'block';
  setTimeout(() => t.style.display = 'none', 2200);
}

/* ---------- Tasks ---------- */
function addTask() {
  const v = document.getElementById('taskInput').value.trim();
  if (!v) return toast(translations[currentLanguage].errors[0]);
  tasks.unshift({
    id: Date.now(), text: v,
    due: document.getElementById('taskDue').value,
    priority: document.getElementById('taskPriority').value,
    done: false
  });
  document.getElementById('taskInput').value = '';
  save();
  toast(translations[currentLanguage].errors[1]);
}
function toggleTask(id) { const t = tasks.find(t => t.id === id); if (t) t.done = !t.done; save(); }
function removeTask(id) { tasks = tasks.filter(t => t.id !== id); save(); }

function renderTasks(container, subset = tasks) {
  const tr = translations[currentLanguage];
  container.innerHTML = '';
  if (!subset.length) { container.innerHTML = '<div class="empty">' + tr.emptyTask + '</div>'; return; }
  subset.forEach(t => {
    const el = document.createElement('div');
    el.className = 'task';
    const pLabel = tr.priorities[['high','medium','low'].indexOf(t.priority)] || t.priority;
    el.innerHTML = `<input type="checkbox" ${t.done ? 'checked' : ''} aria-label="Complete task"><div class="task-text ${t.done ? 'done' : ''}">${esc(t.text)}<div class="task-meta">${t.due ? tr.due + ' ' + dateText(t.due) : tr.noDue}</div></div><span class="tag ${t.priority}">${pLabel}</span><button class="small-link" aria-label="Delete task">✕</button>`;
    el.querySelector('input').onchange = () => toggleTask(t.id);
    el.querySelector('button').onclick = () => removeTask(t.id);
    container.appendChild(el);
  });
}

/* ---------- Exams ---------- */
function addExam() {
  const name = document.getElementById('examName').value.trim();
  const date = document.getElementById('examDate').value;
  if (!name || !date) return toast(translations[currentLanguage].errors[2]);
  exams.push({id: Date.now(), name, date});
  document.getElementById('examName').value = '';
  document.getElementById('examDate').value = '';
  save();
  toast(translations[currentLanguage].errors[3]);
}
function removeExam(id) { exams = exams.filter(e => e.id !== id); save(); }

function renderExams(container, small = false) {
  const tr = translations[currentLanguage];
  container.innerHTML = '';
  const sorted = [...exams].sort((a, b) => a.date.localeCompare(b.date));
  if (!sorted.length) { container.innerHTML = '<div class="empty">' + tr.emptyExam + '</div>'; return; }
  sorted.forEach(e => {
    const d = daysTo(e.date), el = document.createElement('div');
    el.className = 'exam-card';
    el.innerHTML = `<div><strong>${esc(e.name)}</strong><div class="task-meta">${dateText(e.date)}</div></div><div style="display:flex;align-items:center;gap:12px"><div class="exam-days">${d < 0 ? tr.passed : d === 0 ? tr.today : d + ' ' + tr.daysWord}</div>${small ? '' : '<button class="small-link">✕</button>'}</div>`;
    if (!small) el.querySelector('button').onclick = () => removeExam(e.id);
    container.appendChild(el);
  });
}

/* ---------- Study tracker ---------- */
function logStudy() {
  const s = document.getElementById('studySubject').value.trim();
  const m = +document.getElementById('studyMinutes').value;
  if (!s || !m || m < 1) return toast(translations[currentLanguage].errors[4]);
  logs.unshift({id: Date.now(), subject: s, minutes: m, date: new Date().toISOString()});
  document.getElementById('studySubject').value = '';
  document.getElementById('studyMinutes').value = '';
  save();
  toast(translations[currentLanguage].errors[5]);
}

/* ---------- Main render ---------- */
function render() {
  const done = tasks.filter(t => t.done).length, total = tasks.length;
  const remaining = total - done, mins = logs.reduce((a, l) => a + l.minutes, 0);
  const pct = total ? Math.round(done / total * 100) : 0;

  document.getElementById('todoCount').textContent = remaining;
  document.getElementById('doneCount').textContent = done;
  document.getElementById('studyHours').textContent = mins >= 60 ? Math.floor(mins / 60) + 'h ' + mins % 60 + 'm' : mins + 'm';
  const upcoming = exams.filter(e => daysTo(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date));
  document.getElementById('nextExam').textContent = upcoming.length ? daysTo(upcoming[0].date) : '—';
  document.getElementById('percent').textContent = pct + '%';
  document.getElementById('overallFill').style.width = pct + '%';

  renderTasks(document.getElementById('homeTasks'), tasks.filter(t => !t.done).slice(0, 4));
  renderTasks(document.getElementById('taskList'));
  renderExams(document.getElementById('homeExams'), true);
  renderExams(document.getElementById('examList'));

  document.getElementById('totalMinutes').textContent = mins;
  document.getElementById('sessionCount').textContent = logs.length;
  const logBox = document.getElementById('studyLogs');
  logBox.innerHTML = '';
  logs.slice(0, 12).forEach(l => {
    const el = document.createElement('div');
    el.className = 'task';
    el.innerHTML = `<div class="stat-icon" style="background:var(--blue)">◷</div><div class="task-text"><strong>${esc(l.subject)}</strong><div class="task-meta">${new Date(l.date).toLocaleDateString(locale())}</div></div><span class="tag low">${l.minutes} min</span>`;
    logBox.appendChild(el);
  });

  document.getElementById('progDone').textContent = done;
  document.getElementById('progRate').textContent = pct + '%';
  document.getElementById('progMin').textContent = mins;
  document.getElementById('progSessions').textContent = logs.length;
  document.getElementById('progFill').style.width = pct + '%';

  const subj = {};
  logs.forEach(l => subj[l.subject] = (subj[l.subject] || 0) + l.minutes);
  const sb = document.getElementById('subjectBars');
  sb.innerHTML = '';
  const max = Math.max(1, ...Object.values(subj));
  Object.entries(subj).forEach(([s, m]) => {
    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `<span>${esc(s)}</span><div class="progress-track"><div class="progress-fill" style="width:${m / max * 100}%"></div></div><span>${m}m</span>`;
    sb.appendChild(row);
  });
}

/* ---------- Date pill & week strip ---------- */
const today = new Date();
function renderToday() {
  document.getElementById('todayDate').textContent =
    today.toLocaleDateString(locale(), {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'});
}
(function buildWeek() {
  const week = document.getElementById('week');
  const start = new Date();
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach((n, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const el = document.createElement('div');
    el.className = 'day' + (d.toDateString() === today.toDateString() ? ' today' : '');
    el.innerHTML = `<strong>${n}</strong><span>${d.getDate()}</span>`;
    week.appendChild(el);
  });
})();

/* ---------- Pomodoro timer ---------- */
let timerMinutes = 25, timerSeconds = 1500, timerRunning = false, timerInterval = null, timerKind = 'Focus';
const startLabel = () => translations[currentLanguage].focus[timerRunning ? 3 : 2];

function updateTimer() {
  const m = Math.floor(timerSeconds / 60), s = timerSeconds % 60;
  document.getElementById('timerDisplay').textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  document.getElementById('timerMode').textContent = timerKind.toUpperCase() + ' SESSION';
}
function setTimer(m, k) {
  clearInterval(timerInterval);
  timerRunning = false;
  timerMinutes = m;
  timerSeconds = m * 60;
  timerKind = k;
  document.getElementById('timerStart').textContent = startLabel();
  updateTimer();
}
function toggleTimer() {
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timerStart').textContent = startLabel();
  } else {
    timerRunning = true;
    document.getElementById('timerStart').textContent = startLabel();
    timerInterval = setInterval(() => {
      timerSeconds--;
      updateTimer();
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        timerRunning = false;
        document.getElementById('timerStart').textContent = startLabel();
        toast(translations[currentLanguage].errors[6]);
      }
    }, 1000);
  }
}
function resetTimer() { setTimer(timerMinutes, timerKind); }

/* ---------- Weekly schedule ---------- */
const sampleSchedule = [
  ['08:00', ['คณิตศาสตร์','ชีววิทยา','ภาษาอังกฤษ','เคมี','คณิตศาสตร์']],
  ['09:00', ['ภาษาอังกฤษ','เคมี','คณิตศาสตร์','ชีววิทยา','ภาษาอังกฤษ']],
  ['10:00', ['ชีววิทยา','ประวัติศาสตร์','เคมี','ประวัติศาสตร์','ชีววิทยา']],
  ['11:00', ['เคมี','คณิตศาสตร์','ประวัติศาสตร์','ภาษาอังกฤษ','เคมี']],
  ['13:00', ['ประวัติศาสตร์','ภาษาอังกฤษ','ชีววิทยา','คณิตศาสตร์','ประวัติศาสตร์']]
];
let timetable = load('lumora_schedule', null) || sampleSchedule.map(x => ({time: x[0], subjects: [...x[1]]}));

function renderSchedule() {
  const body = document.getElementById('scheduleBody');
  body.innerHTML = '';
  timetable.forEach((p, i) => {
    const tr = document.createElement('tr'), tc = document.createElement('td'), ti = document.createElement('input');
    ti.type = 'time';
    ti.value = p.time;
    ti.style.cssText = 'width:105px;padding:6px;border:1px solid var(--line);border-radius:8px;color:var(--ink);background:#fff';
    ti.onchange = () => { timetable[i].time = ti.value; saveSchedule(); };
    tc.appendChild(ti);
    tr.appendChild(tc);
    p.subjects.forEach((s, j) => {
      const td = document.createElement('td'), btn = document.createElement('button');
      btn.className = 'subject ' + (['purple','green','','peach','purple'][j]);
      btn.textContent = s || '＋';
      btn.onclick = () => {
        const v = prompt(currentLanguage === 'th' ? 'พิมพ์ชื่อวิชา (เว้นว่างเพื่อลบ)' : 'Enter subject (leave blank to clear)', s);
        if (v !== null) { timetable[i].subjects[j] = v.trim(); saveSchedule(); }
      };
      td.appendChild(btn);
      tr.appendChild(td);
    });
    const td = document.createElement('td'), del = document.createElement('button');
    del.className = 'small-link';
    del.textContent = '✕';
    del.title = currentLanguage === 'th' ? 'ลบคาบนี้' : 'Remove period';
    del.onclick = () => { timetable.splice(i, 1); saveSchedule(); };
    td.appendChild(del);
    tr.appendChild(td);
    body.appendChild(tr);
  });
}
function saveSchedule() { localStorage.setItem('lumora_schedule', JSON.stringify(timetable)); renderSchedule(); }
function addPeriod() { timetable.push({time: '14:00', subjects: ['','','','','']}); saveSchedule(); }
function resetSchedule() {
  if (confirm(currentLanguage === 'th' ? 'ต้องการคืนค่าตารางเรียนตัวอย่างหรือไม่?' : 'Reset the sample timetable?')) {
    timetable = sampleSchedule.map(x => ({time: x[0], subjects: [...x[1]]}));
    saveSchedule();
  }
}

/* ---------- Language switcher ---------- */
function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('lumora_language', lang);
  document.documentElement.lang = lang;
  const t = translations[lang];

  const active = document.querySelector('.page.active').id;
  document.getElementById('pageTitle').textContent = t.title[active];
  document.querySelector('.nav-label').textContent = t.workspace;
  document.querySelector('.eyebrow').textContent = t.eyebrow;
  document.getElementById('addTaskTop').textContent = t.addTask;
  document.querySelectorAll('.nav button').forEach(b => { b.lastChild.textContent = t.nav[b.dataset.page]; });
  document.querySelector('.side-note').innerHTML = t.side;

  const hero = document.querySelector('.hero');
  hero.querySelector('h2').textContent = t.hero[0];
  hero.querySelectorAll('p')[0].textContent = t.hero[1];
  hero.querySelectorAll('p')[1].textContent = t.hero[2];

  document.querySelectorAll('.stat-head').forEach((e, i) => { if (i < 4) e.childNodes[0].textContent = t.stats[i] + ' '; });
  document.querySelectorAll('.stat-foot').forEach((e, i) => { if (i < 4) e.textContent = t.feet[i]; });
  document.querySelectorAll('#home .panel-title h3').forEach((e, i) => { if (t.homeHeads[i]) e.textContent = t.homeHeads[i]; });
  const homeLinks = document.querySelectorAll('#home .small-link');
  if (homeLinks[0]) homeLinks[0].textContent = t.view;
  if (homeLinks[1]) homeLinks[1].textContent = t.manage;

  document.getElementById('scheduleHeading').textContent = t.schedule;
  document.getElementById('scheduleHint').textContent = t.hint;
  document.getElementById('scheduleTip').textContent = t.tip;
  document.getElementById('addPeriodBtn').textContent = t.addPeriod;
  document.getElementById('resetScheduleBtn').textContent = t.resetSchedule;
  document.getElementById('scheduleHead').innerHTML = '<th>' + t.time + '</th>' + t.days.map(x => '<th>' + x + '</th>').join('') + '<th></th>';

  const tp = document.querySelector('#tasks .panel-title');
  tp.querySelector('h3').textContent = t.taskHeads[0];
  tp.querySelector('.eyebrow').textContent = t.taskHeads[1];
  document.getElementById('taskInput').placeholder = t.taskPlaceholder;
  [...document.getElementById('taskPriority').options].forEach((o, i) => o.textContent = t.priorities[i]);
  document.querySelector('#tasks .form-row .btn').textContent = t.add;

  const trp = document.querySelector('#tracker .panel-title');
  trp.querySelector('h3').textContent = t.trackerHeads[0];
  trp.querySelector('.eyebrow').textContent = t.trackerHeads[1];
  document.getElementById('studySubject').placeholder = t.subject;
  document.getElementById('studyMinutes').placeholder = t.minutes;
  document.querySelector('#tracker .form-row .btn').textContent = t.log;
  document.querySelectorAll('#tracker .stat-head').forEach((e, i) => e.textContent = t.trackerStats[i]);

  const f = document.querySelector('#focus');
  f.querySelector('.eyebrow').textContent = t.focus[0];
  f.querySelector('h3').textContent = t.focus[1];
  document.getElementById('timerStart').textContent = startLabel();
  f.querySelector('.quote').textContent = t.focus[8];
  const fb = f.querySelectorAll('.timer-controls button');
  fb[1].textContent = t.focus[4];
  fb[2].textContent = t.focus[5];
  fb[3].textContent = t.focus[6];
  fb[4].textContent = t.focus[7];

  const ep = document.querySelector('#exams .panel-title');
  ep.querySelector('h3').textContent = t.exams[0];
  ep.querySelector('.eyebrow').textContent = t.exams[1];
  document.getElementById('examName').placeholder = t.exams[2];
  document.querySelector('#exams .form-row .btn').textContent = t.exams[3];

  const pp = document.querySelector('#progress .panel-title');
  pp.querySelector('h3').textContent = t.progress[0];
  pp.querySelector('.eyebrow').textContent = t.progress[1];
  document.querySelectorAll('#progress .stat-head').forEach((e, i) => e.textContent = t.progress[i + 2]);
  document.querySelector('#progress .quote').textContent = t.progress[7];

  document.querySelectorAll('.mobile-nav button').forEach(b => { b.lastChild.textContent = t.nav[b.dataset.page] || b.dataset.page; });

  renderToday();
  renderSchedule();
  render();
}

/* ---------- Init ---------- */
updateTimer();
document.getElementById('languageSelect').value = currentLanguage;
setLanguage(currentLanguage);