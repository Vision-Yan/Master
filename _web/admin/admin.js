/* ==========================================================================
   MAGNETO Control — Orbital Atelier
   Native ES module, no external dependencies.
   ========================================================================== */

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

const VIEW_LABEL_KEYS = {
  overview: 'Overview',
  live: 'Live room',
  page: 'Page copy',
  projects: 'Selected work',
  portfolio: 'Personal portfolio',
  navigation: 'Navigation',
  system: 'System & security'
};

const LANG_KEY = 'magneto-admin-lang';
const SIDEBAR_KEY = 'magneto-admin-sidebar';
const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const MODAL_IDS = ['commandModal', 'confirmModal', 'previewModal', 'shutdownModal'];
const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);

const ZH = {
  /* Login */
  'MAGNETO · LOCAL CONTROL': 'MAGNETO · 本地控制',
  'Control the': '掌控',
  'orbit.': '轨道。',
  'Manage the public site, live room and creative content from one focused workspace.': '在一个专注的工作区里，管理公开网站、实时聊天室与创意内容。',
  'ORBITAL ATELIER': '轨道工坊',
  'Local-first · Private by default': '本地优先 · 默认私密',
  'LOCAL ADMINISTRATION': '本地管理后台',
  'Sign in to the control room': '登录控制室',
  'Admin password': '管理员密码',
  'Enter your local password': '输入本地管理员密码',
  'Sign in': '登录',
  'Local development mode · default credentials are documented in README.md / docs/使用文档.md': '本地开发模式 · 默认凭据见 README.md / docs/使用文档.md',
  'Skip to content': '跳到内容',

  /* Topbar & navigation */
  'Collapse sidebar': '折叠侧边栏',
  'Expand sidebar': '展开侧边栏',
  'Open navigation': '打开导航',
  'Close navigation': '关闭导航',
  'Orbital Atelier': '轨道工坊',
  'Overview': '概览',
  'Open command palette': '打开命令面板',
  'Commands': '命令',
  'Connecting': '连接中',
  'Connected': '已连接',
  'Offline': '离线',
  'Open public site': '打开公开站点',
  'Switch language': '切换语言',
  'Sign out': '退出登录',
  'Workspace navigation': '工作区导航',
  'Workspace': '工作区',
  'Operate': '运行',
  'Content': '内容',
  'System': '系统',
  'Live room': '实时聊天室',
  'Page copy': '页面文案',
  'Selected work': '精选作品',
  'Personal portfolio': '个人作品集',
  'Navigation': '导航与社交',
  'System & security': '系统与安全',
  'Revision': '版本',
  'Orbital Atelier · Local': '轨道工坊 · 本地',

  /* Overview */
  'LIVE OPERATIONS': '实时运营',
  'Good evening,': '晚上好，',
  'admin.': '管理员。',
  'A quiet command layer for the world outside.': '安静地管理外部世界。',
  'Refresh data': '刷新数据',
  'Key metrics': '关键指标',
  'Online now': '当前在线',
  'active WebSocket sessions': '活跃 WebSocket 会话',
  'Content revision': '内容版本',
  'last saved version': '最近保存版本',
  'Projects': '项目',
  'selected work entries': '精选作品条目',
  'Portfolio': '个人作品集',
  'personal experiments': '个人实验',
  'SERVER PRESSURE': '服务器压力',
  'Server pressure': '服务器压力',
  '0.5s sampling': '每 0.5 秒采样',
  'Process CPU': '进程 CPU',
  'System memory': '系统内存',
  'Server pressure chart': '服务器压力图表',
  'PRESENCE HISTORY': '在线人数历史',
  'Online people over time': '在线人数趋势',
  'last 3 minutes': '最近 3 分钟',
  'Active visitors': '活跃访客',
  'In-memory only': '仅内存记录',
  'Online people history chart': '在线人数历史图表',
  'AUDIT TRAIL': '操作审计',
  'Recent activity': '最近活动',
  'Latest 20 events': '最近 20 条记录',
  'No activity yet.': '暂无操作记录。',
  'CPU': 'CPU',
  'Memory': '内存',
  'Now': '当前',
  'Peak': '峰值',
  'Collecting samples…': '正在采集数据…',
  'Waiting for live sessions…': '等待在线会话…',

  /* Audit actions */
  'Content saved': '内容已保存',
  'Draft preview': '草稿预览',
  'Entry created': '新建条目',
  'Entry updated': '更新条目',
  'Entry deleted': '删除条目',
  'Signed in': '登录成功',
  'Failed sign-in': '登录失败',
  'Signed out': '退出登录',
  'Password changed': '密码已修改',
  'Project stop requested': '请求关闭项目',
  'Chat message deleted': '聊天消息已删除',
  'Chat cleared': '聊天室已清空',

  /* Live room */
  'LIVE ROOM': '实时聊天室',
  'Read and moderate the conversation happening on the public site.': '查看并管理公开网站上的实时对话。',
  'Clear all': '清空全部',
  'CONVERSATION': '对话',
  'Recent messages': '最近消息',
  'online now': '当前在线',
  'Loading…': '加载中…',
  'Updating every 5 seconds · newest first': '每 5 秒更新 · 最新消息在前',
  'PRESENCE': '在线状态',
  'People in the room': '在线访客',
  'Live polling': '实时轮询',
  'Visitor': '访客',
  'IP / scope': 'IP / 范围',
  'Location': '位置',
  'Current path': '当前路径',
  'Connected at': '连接时间',
  'Privacy mode: IP addresses are masked and location is limited to local/private/public network scope. No street-level geolocation is collected.': '隐私模式：IP 地址已脱敏，位置仅显示本机、局域网或公网范围，不收集街道级地址。',
  'No active visitors right now.': '当前没有在线访客。',
  'No messages yet.': '暂无消息。',
  'Live room API unavailable. Restart the backend or check the server version.': '实时聊天室接口不可用。请重启后台或检查服务端版本。',
  'Retry': '重试',
  'Message deleted.': '消息已删除。',
  'Live room cleared.': '聊天室已清空。',
  'Clear the live room?': '清空实时聊天室？',
  'This removes all chat messages from the local history. This action is recorded in the audit trail.': '此操作会删除本地历史中的全部聊天消息，并记录到审计日志。',
  'Clear messages': '清空消息',
  'Delete message': '删除消息',
  'History limit': '历史上限',
  'Message limit': '消息长度',
  'Rate limit': '频率限制',
  'Rate window': '频率窗口',
  'loopback': '本机',
  'private': '局域网',
  'public': '公网',
  'link-local': '链路本地',

  /* Page copy */
  'CONTENT SYSTEM': '内容系统',
  'Edit the narrative without touching the visual system.': '不改动视觉系统，只编辑网站叙事内容。',
  'Unsaved changes': '未保存的更改',
  'Preview draft': '预览草稿',
  'Save page copy': '保存页面文案',
  'Site identity': '站点身份',
  'Brand and contact metadata': '品牌与联系信息',
  'Brand': '品牌',
  'Name': '姓名',
  'Role': '角色',
  'Email': '邮箱',
  'Year': '年份',
  'Hero': '首屏 Hero',
  'The first impression': '第一印象',
  'Availability line': '档期状态文字',
  'Title lines': '标题行',
  'One visual line per row. The final line keeps the accent treatment.': '每行一行；最后一行保留强调样式。',
  'Description': '描述',
  'Meta labels': '标签',
  'One label per row.': '每行一个标签。',
  'About': '关于',
  'Where design meets real-time': '设计遇见实时',
  'Section index': '区块编号',
  'Lead paragraph': '主段落',
  'Body paragraph': '正文段落',
  'Stats': '统计数据',
  'Value': '数值',
  'Label': '标签',
  'Add stat': '添加数据项',
  'Work & personal portfolio headings': '作品与个人作品集标题',
  'Section-level copy': '区块级文案',
  'Work index': 'Work 区编号',
  'Work title': 'Work 标题',
  'Portfolio index': 'Portfolio 区编号',
  'Portfolio title lines': 'Portfolio 标题行',
  'Portfolio lead': 'Portfolio 介绍',
  'Contact & footer': '联系与页脚',
  'Closing section settings': '结尾区设置',
  'Contact index': 'Contact 区编号',
  'Contact preface': 'Contact 前置文字',
  'Contact title lines': 'Contact 标题行',
  'Footer text': '页脚文字',
  'Footer timezone': '页脚时区',
  'IANA timezone, for example Europe/Berlin.': 'IANA 时区，例如 Europe/Berlin。',
  'Remove row': '移除该行',

  /* Selected work */
  'Create, reorder and refine the projects shown in Recent projects.': '创建、排序并优化 Recent projects 中展示的项目。',
  '+ New project': '+ 新建项目',
  'Choose a project to edit or create a new one.': '选择项目进行编辑，或新建项目。',
  'Choose an entry to edit or create a new one.': '选择条目进行编辑，或新建条目。',
  'EDIT ENTRY': '编辑条目',
  'NEW ENTRY': '新建条目',
  'New project': '新项目',
  'Project details': '项目详情',
  'Selected work row': '精选作品行',
  'Index': '编号',
  'Title': '标题',
  'Category': '分类',
  'Gradient': '渐变',
  'Save project': '保存项目',
  'Delete': '删除',
  'No entries yet.': '暂无条目。',
  'Move up': '上移',
  'Move down': '下移',
  'Save or discard changes before reordering.': '重排前请先保存或丢弃更改。',
  'New public page loads use this content; refresh an already open page to see it.': '新打开的公开页面会读取此内容；已打开的页面请刷新后查看。',
  'Order saved': '排序已保存',
  'Project saved': '项目已保存',
  'Delete this entry? This action is recorded in the audit trail.': '确定删除此条目吗？此操作会记录到审计日志。',
  'Delete entry': '删除条目',
  'Entry deleted': '条目已删除',
  'Untitled': '未命名',

  /* Personal portfolio */
  'Manage the Things I build for myself section, including gallery media.': '管理 Things I build for myself 区域，包括画廊媒体。',
  '+ New entry': '+ 新建条目',
  'New portfolio entry': '新作品条目',
  'Portfolio details': '作品详情',
  'Personal portfolio row': '个人作品行',
  'Stack': '技术栈',
  'Comma-separated technologies.': '使用英文逗号分隔技术栈。',
  'Live URL': '线上地址',
  'Source URL': '源码地址',
  'Overview': '概述',
  'Highlights': '亮点',
  'One highlight per row.': '每行一条亮点。',
  'Images': '图片地址',
  'One HTTPS image URL per row.': '每行一个 HTTPS 图片地址。',
  'Gallery': '画廊',
  'Gallery entries use image or video objects and remain inside the existing modal style.': '画廊条目使用图片或视频对象，并沿用现有弹窗样式。',
  'Image': '图片',
  'Video': '视频',
  'Alt text': '替代文本',
  'Caption': '描述文字',
  'Media URL': '媒体地址',
  'Add highlight': '添加亮点',
  'Add image': '添加图片',
  'Add gallery item': '添加画廊条目',
  'Save portfolio entry': '保存作品条目',
  'Portfolio entry saved': '作品条目已保存',
  'Only HTTPS links are accepted by the local API.': '本地接口只接受 HTTPS 链接。',
  'Image URL': '图片地址',
  'Highlight': '亮点',
  'Type': '类型',

  /* Navigation & social */
  'Navigation & social': '导航与社交',
  'Keep the menu and contact links aligned with the public experience.': '让菜单与联系链接和公开页面保持一致。',
  'Menu links': '菜单链接',
  'Social links': '社交链接',
  'Shown in the fullscreen navigation.': '显示在全屏导航菜单中。',
  'Shown in the menu and contact section.': '显示在菜单与联系区域。',
  'Use anchors like #home or HTTPS URLs.': '使用 #home 这类锚点或 HTTPS 链接。',
  'Href': '链接地址',
  'Add link': '添加链接',
  'Add social link': '添加社交链接',
  'Save links': '保存链接',
  'Navigation saved': '导航已保存',

  /* System & security */
  'SYSTEM & ACCESS': '系统与访问',
  'Inspect this local service and manage access.': '查看本地服务状态并管理访问权限。',
  'Default password in use': '正在使用默认密码',
  'You are using the local default password. Change it before sharing this service.': '当前正在使用本地默认密码，对外共享前请先修改。',
  'SYSTEM': '系统',
  'Service information': '服务信息',
  'Mode': '运行模式',
  'App version': '应用版本',
  'Platform': '平台',
  'Node': 'Node',
  'Data directory': '数据目录',
  'Content file': '内容文件',
  'Copy': '复制',
  'Browser mode': '浏览器模式',
  'Desktop app': '桌面应用',
  'ACCESS CONTROL': '访问控制',
  'Change admin password': '修改管理员密码',
  'Stored as a salted hash': '以加盐哈希保存',
  'Current password': '当前密码',
  'New password': '新密码',
  'Confirm new password': '确认新密码',
  'At least 6 characters.': '至少 6 个字符。',
  'Change password': '修改密码',
  'DANGER ZONE': '危险操作',
  'Stop this local service': '停止本地服务',
  'This will stop the local backend and close the site. Any open live rooms will disconnect.': '这会停止本地后台并关闭网站，所有打开的实时聊天室都会断开连接。',
  'Exit project': '退出项目',
  'Quit app': '退出应用',
  'Quit MAGNETO Studio?': '退出 MAGNETO Studio？',
  'Stop the project services?': '关闭项目服务？',
  'This will stop the project backend and frontend processes on this computer. Other applications will not be affected.': '这会关闭本项目的前端与后端进程，不会影响电脑上的其他应用。',
  'This will quit the desktop application and stop its local backend.': '这会退出桌面应用并停止其本地后台。',
  'Type EXIT MAGNETO to confirm.': '输入 EXIT MAGNETO 进行确认。',
  'Cancel': '取消',
  'Stop project': '关闭项目',
  'Quit application': '退出应用',
  'PROJECT LIFECYCLE': '项目生命周期',

  /* Preview */
  'DRAFT PREVIEW': '草稿预览',
  'Public site preview': '公开页面预览',
  'Preview width': '预览宽度',
  'Desktop': '桌面',
  'Tablet': '平板',
  'Mobile': '手机',
  'Close preview': '关闭预览',

  /* Command palette */
  'Search commands': '搜索命令',
  'Type a command or search…': '输入命令或搜索…',
  '↑↓ to navigate · Enter to run · Esc to close': '↑↓ 选择 · Enter 执行 · Esc 关闭',
  'Command palette': '命令面板',
  'No commands match your search.': '没有匹配的命令。',
  'Navigate': '导航',
  'Actions': '操作',
  'Save current view': '保存当前视图',
  'Refresh current view': '刷新当前视图',
  'Toggle language': '切换语言',
  'Copy data directory': '复制数据目录',

  /* Status & feedback */
  'Save changes': '保存更改',
  'Discard': '丢弃',
  'Discard changes?': '丢弃未保存的更改？',
  'Your unsaved changes will be lost.': '未保存的更改将会丢失。',
  'Leave this view and discard your unsaved changes?': '离开此视图并丢弃未保存的更改？',
  'Sign out and discard your unsaved changes?': '退出登录并丢弃未保存的更改？',
  'Leave': '离开',
  'Stay': '留下',
  'Changes discarded.': '已丢弃更改。',
  'Nothing to save on this view.': '当前视图没有可保存内容。',
  'Data refreshed.': '数据已刷新。',
  'Backend unreachable. Start the server and try again.': '无法连接后台。请启动服务后重试。',
  'Session expired. Sign in again.': '会话已过期，请重新登录。',
  'Request failed': '请求失败',
  'Failed to fetch': '无法连接后台服务',
  'Method not allowed': '不支持的请求方法',
  'Internal server error': '服务器内部错误',
  'Admin endpoint not found': '管理接口不存在',
  'Page copy saved': '页面文案已保存',
  'Saved successfully.': '保存成功。',
  'Data directory copied': '数据目录已复制',
  'Content file copied': '内容文件路径已复制',
  'Copy failed': '复制失败',
  'Data directory unavailable.': '数据目录不可用。',
  'Password changed successfully.': '密码修改成功。',
  'New password confirmation does not match': '两次输入的新密码不一致。',
  'Current password is incorrect': '当前密码不正确。',
  'New password must be at least 6 characters': '新密码至少需要 6 个字符。',
  'Invalid admin password': '管理员密码错误',
  'Admin authentication required': '需要管理员登录',
  'Content item not found': '条目不存在',
  'Unsupported content collection': '不支持的内容集合',
  'Chat message not found': '聊天消息不存在',
  'Shutdown confirmation phrase is required': '需要输入确认短语',
  'Project shutdown scheduled.': '项目关闭指令已发出。',
  'You are using the local default password. Change it before sharing this service.': '当前使用的是本地默认密码。对外共享前请修改。',
  'Confirm': '确认',
  'This cannot be undone.': '此操作无法撤销。'
};

const state = {
  lang: localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'zh',
  content: null,
  meta: null,
  activeView: 'overview',
  selectedProject: null,
  selectedPortfolio: null,
  newProject: false,
  newPortfolio: false,
  dirty: { page: false, navigation: false, project: false, portfolio: false },
  sidebarCollapsed: localStorage.getItem(SIDEBAR_KEY) === 'collapsed',
  sidebarOpen: false,
  health: null,
  metrics: null,
  metricsTimer: null,
  overviewTimer: null,
  liveTimer: null,
  audit: [],
  visitors: [],
  visitorsOnline: null,
  visitorsError: '',
  visitorsLoaded: false,
  chat: null,
  chatError: '',
  serverState: 'connecting',
  confirmResolver: null,
  confirmFocus: null,
  lastFocus: null,
  commandFocus: null,
  commandItems: [],
  commandIndex: 0,
  previewDevice: 'desktop',
  resizeFrame: 0
};

/* ============================== Utilities ============================== */

function tx(value) {
  if (value === null || value === undefined) return '';
  return state.lang === 'zh' ? (ZH[value] ?? value) : value;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

const clone = value => JSON.parse(JSON.stringify(value));
const linesOf = value => String(value || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
const uid = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
const valueOf = (form, name) => form.querySelector(`[name="${name}"]`)?.value ?? '';

function errorText(error) {
  const message = error && error.message ? error.message : 'Request failed';
  return tx(message);
}

function notifyError(error) {
  if (error && error.status === 401) return;
  showToast(errorText(error), true);
}

function showToast(message, error = false) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle('error', Boolean(error));
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  try {
    return new Intl.DateTimeFormat(state.lang === 'zh' ? 'zh-CN' : 'en-GB', {
      month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(date);
  } catch (_) {
    return date.toLocaleString();
  }
}

function formatChartTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date);
  } catch (_) {
    return '';
  }
}

async function copyText(text) {
  const value = String(text || '');
  if (!value) return false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch (_) { /* try the legacy fallback below */ }
  try {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    return copied;
  } catch (_) {
    return false;
  }
}

async function api(path, options = {}) {
  let response;
  try {
    response = await fetch(path, {
      credentials: 'same-origin',
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {})
      }
    });
  } catch (error) {
    throw new Error('Failed to fetch');
  }
  let data = {};
  try { data = await response.json(); } catch (_) {}
  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status})`);
    error.status = response.status;
    if (response.status === 401 && !path.endsWith('/api/admin/login')) showLogin();
    throw error;
  }
  return data;
}

/* ============================== Language ============================== */

function applyLanguage() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  $$('[data-i18n]').forEach(element => {
    element.textContent = tx(element.dataset.i18n);
  });
  $$('[data-i18n-placeholder]').forEach(element => {
    element.placeholder = tx(element.dataset.i18nPlaceholder);
  });
  $$('[data-i18n-title]').forEach(element => {
    element.title = tx(element.dataset.i18nTitle);
  });
  $$('[data-i18n-aria-label]').forEach(element => {
    element.setAttribute('aria-label', tx(element.dataset.i18nAriaLabel));
  });

  const langToggle = $('#langToggle');
  if (langToggle) {
    langToggle.textContent = state.lang === 'zh' ? 'English' : '中文';
    langToggle.dataset.i18nAriaLabel = 'Switch language';
    langToggle.setAttribute('aria-label', tx('Switch language'));
  }

  $$('[data-shortcut="command"]').forEach(element => { element.textContent = isMac ? '⌘K' : 'Ctrl K'; });
  $$('[data-shortcut="save"]').forEach(element => { element.textContent = isMac ? '⌘S' : 'Ctrl S'; });

  syncSidebarControls();
  updateTopbarViewLabel();
  updateRevisionDisplay();
  updateSaveState();

  if (state.content) {
    if (state.metrics) renderMetrics(state.metrics);
    renderAudit();
    renderVisitors();
    renderChat();
    renderSystemInfo();
    updateOverviewCounts();
  }

  updateShutdownDialogCopy();
  if (!$('#commandModal').hidden) renderCommandPalette($('#commandInput')?.value || '');
}

function toggleLanguage() {
  state.lang = state.lang === 'zh' ? 'en' : 'zh';
  localStorage.setItem(LANG_KEY, state.lang);
  applyLanguage();
}

/* ============================== Navigation & metrics state ============================== */

function setServerState(name) {
  state.serverState = name;
  const pill = $('#serverPill');
  if (!pill) return;
  pill.dataset.state = name;
  const key = name === 'connected' ? 'Connected' : name === 'offline' ? 'Offline' : 'Connecting';
  const label = pill.querySelector('span');
  if (label) {
    label.dataset.i18n = key;
    label.textContent = tx(key);
  }
}

function updateRevisionDisplay() {
  const revision = state.meta?.revision ?? state.health?.contentRevision ?? '—';
  const revisionLabel = $('#revisionLabel');
  if (revisionLabel) revisionLabel.textContent = String(revision);
  const revisionMetric = $('#revisionMetric');
  if (revisionMetric) revisionMetric.textContent = String(revision);
  const systemRevision = $('#systemRevision');
  if (systemRevision) systemRevision.textContent = String(state.health?.contentRevision ?? revision);
  updateOverviewCounts();
}

function updateOverviewCounts() {
  if (!state.content) return;
  const projectsMetric = $('#projectsMetric');
  if (projectsMetric) projectsMetric.textContent = String((state.content.projects || []).length);
  const portfolioMetric = $('#portfolioMetric');
  if (portfolioMetric) portfolioMetric.textContent = String((state.content.portfolio || []).length);
}

function updateTopbarViewLabel() {
  const label = $('#topbarView');
  if (!label) return;
  const key = VIEW_LABEL_KEYS[state.activeView] || 'Overview';
  label.dataset.i18n = key;
  label.textContent = tx(key);
}

function currentDirtyKey() {
  if (state.activeView === 'page') return 'page';
  if (state.activeView === 'navigation') return 'navigation';
  if (state.activeView === 'projects') return 'project';
  if (state.activeView === 'portfolio') return 'portfolio';
  return null;
}

function updateSaveState() {
  const key = currentDirtyKey();
  const dirty = Boolean(key && state.dirty[key]);
  const bar = $('#saveBar');
  if (bar) bar.hidden = !dirty;
  $$('[data-dirty-pill]').forEach(pill => {
    pill.hidden = !(dirty && pill.dataset.dirtyPill === key);
  });
}

function hasUnsavedChanges() {
  return Object.values(state.dirty).some(Boolean);
}

/* ============================== Sidebar ============================== */

function syncSidebarControls() {
  const dashboard = $('#dashboard');
  if (dashboard) dashboard.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);

  const toggle = $('#sidebarToggle');
  if (toggle) {
    const key = state.sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
    toggle.dataset.i18nTitle = key;
    toggle.title = tx(key);
    toggle.dataset.i18nAriaLabel = key;
    toggle.setAttribute('aria-label', tx(key));
    toggle.setAttribute('aria-expanded', String(!state.sidebarCollapsed));
  }

  const menu = $('#menuToggle');
  if (menu) {
    const open = Boolean(dashboard?.classList.contains('sidebar-open'));
    const key = open ? 'Close navigation' : 'Open navigation';
    menu.dataset.i18nTitle = key;
    menu.title = tx(key);
    menu.dataset.i18nAriaLabel = key;
    menu.setAttribute('aria-label', tx(key));
    menu.setAttribute('aria-expanded', String(open));
  }
}

function setMobileSidebar(open) {
  state.sidebarOpen = Boolean(open);
  const dashboard = $('#dashboard');
  if (dashboard) dashboard.classList.toggle('sidebar-open', state.sidebarOpen);
  syncSidebarControls();
}

function toggleSidebarCollapsed() {
  state.sidebarCollapsed = !state.sidebarCollapsed;
  localStorage.setItem(SIDEBAR_KEY, state.sidebarCollapsed ? 'collapsed' : 'expanded');
  syncSidebarControls();
}

/* ============================== Login lifecycle ============================== */

function stopPolling() {
  clearInterval(state.metricsTimer);
  clearInterval(state.overviewTimer);
  clearInterval(state.liveTimer);
  state.metricsTimer = null;
  state.overviewTimer = null;
  state.liveTimer = null;
}

function closeAllModals() {
  if (state.confirmResolver) resolveConfirm(false);
  MODAL_IDS.forEach(id => {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
  });
  const frame = $('#previewFrame');
  if (frame) frame.src = 'about:blank';
  syncModalState();
}

function showLogin() {
  const hadSession = Boolean(state.content) || !$('#dashboard')?.hidden;
  stopPolling();
  setMobileSidebar(false);
  closeAllModals();

  state.content = null;
  state.meta = null;
  state.selectedProject = null;
  state.selectedPortfolio = null;
  state.newProject = false;
  state.newPortfolio = false;
  state.dirty = { page: false, navigation: false, project: false, portfolio: false };
  state.health = null;
  state.metrics = null;
  state.audit = [];
  state.visitors = [];
  state.visitorsOnline = null;
  state.visitorsError = '';
  state.visitorsLoaded = false;
  state.chat = null;
  state.chatError = '';
  state.serverState = 'connecting';

  const loginScreen = $('#loginScreen');
  const dashboard = $('#dashboard');
  if (loginScreen) loginScreen.hidden = false;
  if (dashboard) dashboard.hidden = true;
  const skipLink = $('.skip-link');
  if (skipLink) skipLink.hidden = true;

  const loginError = $('#loginError');
  if (loginError) loginError.textContent = hadSession ? tx('Session expired. Sign in again.') : '';
  setServerState('connecting');
  updateSaveState();
  renderChat();
  renderVisitors();
  renderAudit();
  renderSystemInfo();
}

async function enterDashboard() {
  try {
    const data = await api('/api/admin/content');
    state.content = data.content;
    state.meta = data.meta;
    state.dirty = { page: false, navigation: false, project: false, portfolio: false };
    state.selectedProject = null;
    state.selectedPortfolio = null;
    state.newProject = false;
    state.newPortfolio = false;
    state.health = null;
    state.metrics = null;
    state.audit = [];
    state.visitors = [];
    state.visitorsOnline = null;
    state.visitorsError = '';
    state.visitorsLoaded = false;
    state.chat = null;
    state.chatError = '';

    const loginScreen = $('#loginScreen');
    const dashboard = $('#dashboard');
    const loginError = $('#loginError');
    if (loginError) loginError.textContent = '';
    if (loginScreen) loginScreen.hidden = true;
    if (dashboard) dashboard.hidden = false;
    const skipLink = $('.skip-link');
    if (skipLink) skipLink.hidden = false;

    renderAll();
    renderChat();
    renderVisitors();
    renderAudit();
    renderSystemInfo();
    setActiveView('overview');
  } catch (error) {
    if (error.status === 401) return;
    showLogin();
    const loginError = $('#loginError');
    if (loginError) loginError.textContent = errorText(error);
  }
}

async function handleLogin(event) {
  event.preventDefault();
  const input = $('#adminPassword');
  const errorEl = $('#loginError');
  const password = input?.value || '';
  if (errorEl) errorEl.textContent = '';
  if (!password) {
    if (errorEl) errorEl.textContent = tx('Enter your local password');
    return;
  }
  try {
    const data = await api('/api/admin/login', { method: 'POST', body: JSON.stringify({ password }) });
    if (input) input.value = '';
    if (data.defaultPassword) showToast(tx('You are using the local default password. Change it before sharing this service.'), true);
    await enterDashboard();
  } catch (error) {
    if (errorEl) errorEl.textContent = errorText(error);
  }
}

async function handleLogout() {
  const key = currentDirtyKey();
  if (key && state.dirty[key]) {
    const ok = await openConfirm({
      title: 'Unsaved changes',
      message: 'Sign out and discard your unsaved changes?',
      confirmLabel: 'Sign out',
      cancelLabel: 'Stay',
      danger: true
    });
    if (!ok) return;
  }
  try {
    await api('/api/admin/logout', { method: 'POST' });
  } catch (_) { /* the session is cleared locally regardless */ }
  showLogin();
  const loginError = $('#loginError');
  if (loginError) loginError.textContent = '';
}

/* ============================== View switching ============================== */

function stopPollingAndStart(view) {
  stopPolling();
  if (view === 'overview') {
    refreshOverview(true);
    refreshMetrics();
    state.metricsTimer = setInterval(refreshMetrics, 500);
    state.overviewTimer = setInterval(() => refreshOverview(true), 5000);
  } else if (view === 'live') {
    refreshLiveRoom(false);
    state.liveTimer = setInterval(() => refreshLiveRoom(false), 5000);
  } else if (view === 'system') {
    refreshHealth(true);
  }
  updateSaveState();
}

function setActiveView(view) {
  state.activeView = view;
  $$('.view').forEach(section => {
    section.classList.toggle('active', section.id === `${view}View`);
  });
  $$('.nav-item[data-view]').forEach(button => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  updateTopbarViewLabel();
  updateSaveState();
  setMobileSidebar(false);
  const main = $('#mainContent');
  if (main) main.scrollTop = 0;
  stopPollingAndStart(view);
}

async function navigate(view) {
  if (!VIEW_LABEL_KEYS[view]) return;
  if (state.activeView === view) {
    setMobileSidebar(false);
    return;
  }
  const key = currentDirtyKey();
  if (key && state.dirty[key]) {
    const ok = await openConfirm({
      title: 'Unsaved changes',
      message: 'Leave this view and discard your unsaved changes?',
      confirmLabel: 'Leave',
      cancelLabel: 'Stay',
      danger: false
    });
    if (!ok) return;
    resetEditor(key);
  }
  setActiveView(view);
}

/* ============================== Confirm dialog ============================== */

function openConfirm({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = true }) {
  return new Promise(resolve => {
    if (state.confirmResolver) {
      const previous = state.confirmResolver;
      state.confirmResolver = null;
      previous(false);
    }
    state.confirmResolver = resolve;
    state.confirmFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const titleEl = $('#confirmTitle');
    const messageEl = $('#confirmMessage');
    const cancelButton = $('#confirmCancel');
    const actionButton = $('#confirmAction');
    if (titleEl) titleEl.textContent = tx(title);
    if (messageEl) messageEl.textContent = tx(message);
    if (cancelButton) cancelButton.textContent = tx(cancelLabel);
    if (actionButton) {
      actionButton.textContent = tx(confirmLabel);
      actionButton.className = danger ? 'danger-button' : 'primary-button';
    }
    const modal = $('#confirmModal');
    if (modal) modal.hidden = false;
    syncModalState();
    setTimeout(() => {
      const target = danger ? cancelButton : actionButton;
      if (target && target.isConnected) target.focus({ preventScroll: true });
    }, 30);
  });
}

function resolveConfirm(value) {
  const resolver = state.confirmResolver;
  const modal = $('#confirmModal');
  if (!resolver) {
    if (modal) modal.hidden = true;
    syncModalState();
    return;
  }
  state.confirmResolver = null;
  if (modal) modal.hidden = true;
  syncModalState();
  const focus = state.confirmFocus;
  state.confirmFocus = null;
  if (focus && focus.isConnected) {
    try { focus.focus({ preventScroll: true }); } catch (_) {}
  }
  resolver(Boolean(value));
}

/* ============================== Modal helpers ============================== */

function syncModalState() {
  const open = MODAL_IDS.some(id => {
    const modal = document.getElementById(id);
    return Boolean(modal && !modal.hidden);
  });
  document.body.classList.toggle('modal-open', open);
}

function getTopModal() {
  for (const id of MODAL_IDS) {
    const modal = document.getElementById(id);
    if (modal && !modal.hidden) return modal;
  }
  return null;
}

function trapFocus(event, modal) {
  const focusables = $$(FOCUSABLE_SELECTOR, modal).filter(element =>
    element.getClientRects().length > 0 && !element.hasAttribute('disabled')
  );
  if (!focusables.length) {
    event.preventDefault();
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (!modal.contains(document.activeElement)) {
    event.preventDefault();
    first.focus();
    return;
  }
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ============================== Content rendering helpers ============================== */

function field(label, name, value, options = {}) {
  const attrs = options.textarea
    ? `name="${escapeHtml(name)}" rows="${options.rows || 4}"`
    : `name="${escapeHtml(name)}" type="${escapeHtml(options.type || 'text')}"${options.type === 'number' ? ' step="1"' : ''} value="${escapeHtml(value ?? '')}"`;
  const control = options.textarea
    ? `<textarea ${attrs}>${escapeHtml(value ?? '')}</textarea>`
    : `<input ${attrs} />`;
  const help = options.help
    ? `<span class="field__help" data-i18n="${escapeHtml(options.help)}">${escapeHtml(tx(options.help))}</span>`
    : '';
  return `<label class="field${options.full ? ' field--full' : ''}"><span class="field__label" data-i18n="${escapeHtml(label)}">${escapeHtml(tx(label))}</span>${control}${help}</label>`;
}

function formSection(title, subtitle, body) {
  return `<section class="form-section"><div class="form-section__head"><h3 data-i18n="${escapeHtml(title)}">${escapeHtml(tx(title))}</h3><span data-i18n="${escapeHtml(subtitle)}">${escapeHtml(tx(subtitle))}</span></div>${body}</section>`;
}

function miniField(labelKey, control, full = false) {
  return `<label class="mini-field${full ? ' mini-field--full' : ''}"><span class="mini-field__label" data-i18n="${escapeHtml(labelKey)}">${escapeHtml(tx(labelKey))}</span>${control}</label>`;
}

function removeRowButton() {
  return `<button class="row-remove" type="button" data-remove-row title="${escapeHtml(tx('Remove row'))}" data-i18n-title="Remove row" aria-label="${escapeHtml(tx('Remove row'))}" data-i18n-aria-label="Remove row">×</button>`;
}

function statsRowTemplate(stat = {}) {
  return `<div class="repeater-row repeater-row--stat" data-row>
    ${miniField('Value', `<input data-field="value" type="text" value="${escapeHtml(stat.value ?? '')}" />`)}
    ${miniField('Label', `<input data-field="label" type="text" value="${escapeHtml(stat.label ?? '')}" />`)}
    ${removeRowButton()}
  </div>`;
}

function statsRepeaterTemplate(stats = []) {
  return `<div class="repeater" data-repeater="stats">
    <div class="repeater__rows" data-rows>${(Array.isArray(stats) ? stats : []).map(statsRowTemplate).join('')}</div>
    <button class="row-add" type="button" data-add-row="stats"><span aria-hidden="true">+</span><span data-i18n="Add stat">${escapeHtml(tx('Add stat'))}</span></button>
  </div>`;
}

function simpleRowTemplate(kind, value = '') {
  const labelKey = kind === 'highlights' ? 'Highlight' : 'Image URL';
  return `<div class="repeater-row repeater-row--simple" data-row>
    <input data-field="value" type="text" value="${escapeHtml(value)}" aria-label="${escapeHtml(tx(labelKey))}" data-i18n-aria-label="${escapeHtml(labelKey)}" />
    ${removeRowButton()}
  </div>`;
}

function simpleRepeaterTemplate(kind, values, addKey) {
  return `<div class="repeater" data-repeater="${kind}">
    <div class="repeater__rows" data-rows>${(Array.isArray(values) ? values : []).map(value => simpleRowTemplate(kind, value)).join('')}</div>
    <button class="row-add" type="button" data-add-row="${kind}"><span aria-hidden="true">+</span><span data-i18n="${escapeHtml(addKey)}">${escapeHtml(tx(addKey))}</span></button>
  </div>`;
}

function galleryRowTemplate(item = {}) {
  const type = item.type === 'video' ? 'video' : 'image';
  const options = `<option value="image"${type === 'image' ? ' selected' : ''} data-i18n="Image">${escapeHtml(tx('Image'))}</option><option value="video"${type === 'video' ? ' selected' : ''} data-i18n="Video">${escapeHtml(tx('Video'))}</option>`;
  return `<div class="repeater-row repeater-row--gallery" data-row>
    <div class="gallery-row__grid">
      ${miniField('Type', `<select data-field="type">${options}</select>`)}
      ${miniField('Media URL', `<input data-field="src" type="text" value="${escapeHtml(item.src ?? '')}" />`)}
      ${miniField('Alt text', `<input data-field="alt" type="text" value="${escapeHtml(item.alt ?? '')}" />`)}
      ${miniField('Caption', `<textarea data-field="caption" rows="2">${escapeHtml(item.caption ?? '')}</textarea>`, true)}
    </div>
    ${removeRowButton()}
  </div>`;
}

function galleryRepeaterTemplate(items = []) {
  return `<div class="repeater" data-repeater="gallery">
    <div class="repeater__rows" data-rows>${(Array.isArray(items) ? items : []).map(galleryRowTemplate).join('')}</div>
    <button class="row-add" type="button" data-add-row="gallery"><span aria-hidden="true">+</span><span data-i18n="Add gallery item">${escapeHtml(tx('Add gallery item'))}</span></button>
  </div>`;
}

function linkRowTemplate(kind, item = {}) {
  const id = item.id || uid(kind === 'navLinks' ? 'nav' : 'social');
  if (kind === 'navLinks') {
    return `<div class="repeater-row repeater-row--link" data-row data-id="${escapeHtml(id)}">
      <input type="hidden" data-field="id" value="${escapeHtml(id)}" />
      ${miniField('Index', `<input data-field="index" type="text" value="${escapeHtml(item.index ?? '')}" />`)}
      ${miniField('Label', `<input data-field="label" type="text" value="${escapeHtml(item.label ?? '')}" />`)}
      ${miniField('Href', `<input data-field="href" type="text" value="${escapeHtml(item.href ?? '')}" />`)}
      ${removeRowButton()}
    </div>`;
  }
  return `<div class="repeater-row repeater-row--link repeater-row--social" data-row data-id="${escapeHtml(id)}">
    <input type="hidden" data-field="id" value="${escapeHtml(id)}" />
    ${miniField('Label', `<input data-field="label" type="text" value="${escapeHtml(item.label ?? '')}" />`)}
    ${miniField('Href', `<input data-field="href" type="text" value="${escapeHtml(item.href ?? '')}" />`)}
    ${removeRowButton()}
  </div>`;
}

/* ============================== Page copy ============================== */

function renderPageForm() {
  if (!state.content) return;
  const form = $('#pageForm');
  if (!form) return;
  const site = state.content.siteConfig;
  const page = state.content.pageContent;
  form.innerHTML = [
    formSection('Site identity', 'Brand and contact metadata', `<div class="form-grid form-grid--three">
      ${field('Brand', 'site.brand', site.brand)}
      ${field('Name', 'site.name', site.name)}
      ${field('Role', 'site.role', site.role)}
      ${field('Location', 'site.location', site.location)}
      ${field('Email', 'site.email', site.email, { type: 'email' })}
      ${field('Year', 'site.year', site.year, { type: 'number' })}
    </div>`),
    formSection('Hero', 'The first impression', `<div class="form-grid">
      ${field('Availability line', 'hero.availability', page.hero.availability, { full: true })}
      ${field('Title lines', 'hero.titleLines', (page.hero.titleLines || []).join('\n'), {
        textarea: true, rows: 3, full: true,
        help: 'One visual line per row. The final line keeps the accent treatment.'
      })}
      ${field('Description', 'hero.description', page.hero.description, { textarea: true, rows: 3, full: true })}
      ${field('Meta labels', 'hero.meta', (page.hero.meta || []).join('\n'), { textarea: true, rows: 2, full: true, help: 'One label per row.' })}
    </div>`),
    formSection('About', 'Where design meets real-time', `<div class="form-grid">
      ${field('Section index', 'about.index', page.about.index)}
      ${field('Title lines', 'about.titleLines', (page.about.titleLines || []).join('\n'), { textarea: true, rows: 2 })}
      ${field('Lead paragraph', 'about.lead', page.about.lead, { textarea: true, rows: 3, full: true })}
      ${field('Body paragraph', 'about.body', page.about.body, { textarea: true, rows: 3, full: true })}
      <div class="field field--full">
        <span class="field__label" data-i18n="Stats">${escapeHtml(tx('Stats'))}</span>
        ${statsRepeaterTemplate(page.about.stats)}
      </div>
    </div>`),
    formSection('Work & personal portfolio headings', 'Section-level copy', `<div class="form-grid">
      ${field('Work index', 'work.index', page.work.index)}
      ${field('Work title', 'work.title', page.work.title)}
      ${field('Portfolio index', 'portfolio.index', page.portfolioSection.index)}
      ${field('Portfolio title lines', 'portfolio.titleLines', (page.portfolioSection.titleLines || []).join('\n'), { textarea: true, rows: 2 })}
      ${field('Portfolio lead', 'portfolio.lead', page.portfolioSection.lead, { textarea: true, rows: 3, full: true })}
    </div>`),
    formSection('Contact & footer', 'Closing section settings', `<div class="form-grid">
      ${field('Contact index', 'contact.index', page.contact.index)}
      ${field('Contact preface', 'contact.pre', page.contact.pre)}
      ${field('Contact title lines', 'contact.titleLines', (page.contact.titleLines || []).join('\n'), { textarea: true, rows: 2 })}
      ${field('Footer text', 'footer.builtWith', page.footer.builtWith)}
      ${field('Footer timezone', 'footer.timeZone', page.footer.timeZone, { help: 'IANA timezone, for example Europe/Berlin.' })}
    </div>`)
  ].join('');
}

function renderNavigationForm() {
  if (!state.content) return;
  const form = $('#navigationForm');
  if (!form) return;
  const nav = Array.isArray(state.content.navLinks) ? state.content.navLinks : [];
  const socials = Array.isArray(state.content.socials) ? state.content.socials : [];
  form.innerHTML = [
    formSection('Menu links', 'Shown in the fullscreen navigation.', `<div class="field field--full">
      <div class="repeater" data-repeater="navLinks">
        <div class="repeater__rows" data-rows>${nav.map(item => linkRowTemplate('navLinks', item)).join('')}</div>
        <button class="row-add" type="button" data-add-row="navLinks"><span aria-hidden="true">+</span><span data-i18n="Add link">${escapeHtml(tx('Add link'))}</span></button>
      </div>
      <span class="field__help" data-i18n="Use anchors like #home or HTTPS URLs.">${escapeHtml(tx('Use anchors like #home or HTTPS URLs.'))}</span>
    </div>`),
    formSection('Social links', 'Shown in the menu and contact section.', `<div class="field field--full">
      <div class="repeater" data-repeater="socials">
        <div class="repeater__rows" data-rows>${socials.map(item => linkRowTemplate('socials', item)).join('')}</div>
        <button class="row-add" type="button" data-add-row="socials"><span aria-hidden="true">+</span><span data-i18n="Add social link">${escapeHtml(tx('Add social link'))}</span></button>
      </div>
      <span class="field__help" data-i18n="Only HTTPS links are accepted by the local API.">${escapeHtml(tx('Only HTTPS links are accepted by the local API.'))}</span>
    </div>`)
  ].join('');
}

/* ============================== Collections ============================== */

function renderCollectionList(collection, selector, selectedId) {
  const list = $(selector);
  if (!list) return;
  const items = Array.isArray(state.content?.[collection]) ? state.content[collection] : [];
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-editor';
    empty.dataset.i18n = 'No entries yet.';
    empty.textContent = tx('No entries yet.');
    list.appendChild(empty);
    return;
  }
  items.forEach((item, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = `collection-item${item.id === selectedId ? ' active' : ''}`;
    wrapper.dataset.id = item.id;
    const indexText = item.idx || String(index + 1).padStart(2, '0');
    const subtitle = item.cat || item.role || item.href || '';
    wrapper.innerHTML = `<button class="collection-item__select" type="button" data-select>
        <span class="collection-item__index">${escapeHtml(indexText)}</span>
        <span class="collection-item__main"><strong>${escapeHtml(item.title || item.label || tx('Untitled'))}</strong><span>${escapeHtml(subtitle)}</span></span>
      </button>
      <div class="collection-item__controls">
        <button class="move-button" type="button" data-move="up"${index === 0 ? ' disabled' : ''} title="${escapeHtml(tx('Move up'))}" data-i18n-title="Move up" aria-label="${escapeHtml(tx('Move up'))}" data-i18n-aria-label="Move up"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 15 12 9 18 15"/></svg></button>
        <button class="move-button" type="button" data-move="down"${index === items.length - 1 ? ' disabled' : ''} title="${escapeHtml(tx('Move down'))}" data-i18n-title="Move down" aria-label="${escapeHtml(tx('Move down'))}" data-i18n-aria-label="Move down"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></button>
      </div>`;
    list.appendChild(wrapper);
  });
}

function renderProjectEditor() {
  const container = $('#projectEditor');
  if (!container) return;
  const item = Array.isArray(state.content?.projects)
    ? state.content.projects.find(project => project.id === state.selectedProject) || null
    : null;
  if (!item && !state.newProject) {
    container.innerHTML = `<p class="empty-editor" data-i18n="Choose a project to edit or create a new one.">${escapeHtml(tx('Choose a project to edit or create a new one.'))}</p>`;
    return;
  }
  const value = item || {
    idx: '', title: '', cat: '', year: '',
    gradient: 'linear-gradient(135deg,#7c8bff,#27e0ff)', desc: ''
  };
  const modeKey = item ? 'EDIT ENTRY' : 'NEW ENTRY';
  const descriptionKey = 'New public page loads use this content; refresh an already open page to see it.';
  container.innerHTML = `<div class="editor-card__top">
      <div>
        <p class="eyebrow" data-i18n="${modeKey}">${escapeHtml(tx(modeKey))}</p>
        <h3>${escapeHtml(item?.title || tx('New project'))}</h3>
        <p data-i18n="${escapeHtml(descriptionKey)}">${escapeHtml(tx(descriptionKey))}</p>
      </div>
      ${item ? `<button class="danger-button" id="deleteProjectButton" type="button"><span data-i18n="Delete">${escapeHtml(tx('Delete'))}</span></button>` : ''}
    </div>
    <form class="editor-form" id="projectEditorForm" data-dirty-key="project" novalidate>
      ${formSection('Project details', 'Selected work row', `<div class="form-grid form-grid--three">
        ${field('Index', 'idx', value.idx)}
        ${field('Title', 'title', value.title)}
        ${field('Category', 'cat', value.cat)}
        ${field('Year', 'year', value.year)}
        ${field('Gradient', 'gradient', value.gradient, { full: true })}
        ${field('Description', 'desc', value.desc, { textarea: true, rows: 4, full: true })}
      </div>`)}
      <div class="form-actions">
        <button class="ghost-button" id="previewProjectButton" type="button"><span data-i18n="Preview draft">${escapeHtml(tx('Preview draft'))}</span></button>
        <button class="primary-button" type="submit"><span data-i18n="Save project">${escapeHtml(tx('Save project'))}</span></button>
      </div>
    </form>`;
  const form = $('#projectEditorForm');
  form?.addEventListener('submit', saveProject);
  $('#previewProjectButton')?.addEventListener('click', () => {
    try {
      openPreview(collectProjectDraft(form));
    } catch (error) {
      notifyError(error);
    }
  });
  $('#deleteProjectButton')?.addEventListener('click', () => {
    if (item) deleteCollectionItem('projects', item.id);
  });
}

function renderPortfolioEditor() {
  const container = $('#portfolioEditor');
  if (!container) return;
  const item = Array.isArray(state.content?.portfolio)
    ? state.content.portfolio.find(entry => entry.id === state.selectedPortfolio) || null
    : null;
  if (!item && !state.newPortfolio) {
    container.innerHTML = `<p class="empty-editor" data-i18n="Choose an entry to edit or create a new one.">${escapeHtml(tx('Choose an entry to edit or create a new one.'))}</p>`;
    return;
  }
  const value = item || {
    idx: '', title: '', role: '', stack: [], year: '',
    gradient: 'linear-gradient(135deg,#7c8bff,#27e0ff)', desc: '',
    live: '', source: '', images: [], overview: '', highlights: [], gallery: []
  };
  const modeKey = item ? 'EDIT ENTRY' : 'NEW ENTRY';
  const descriptionKey = 'Gallery entries use image or video objects and remain inside the existing modal style.';
  const stackText = Array.isArray(value.stack) ? value.stack.join(', ') : '';
  const highlights = Array.isArray(value.highlights) ? value.highlights : [];
  const images = Array.isArray(value.images) ? value.images : [];
  const gallery = Array.isArray(value.gallery) ? value.gallery : [];
  container.innerHTML = `<div class="editor-card__top">
      <div>
        <p class="eyebrow" data-i18n="${modeKey}">${escapeHtml(tx(modeKey))}</p>
        <h3>${escapeHtml(item?.title || tx('New portfolio entry'))}</h3>
        <p data-i18n="${escapeHtml(descriptionKey)}">${escapeHtml(tx(descriptionKey))}</p>
      </div>
      ${item ? `<button class="danger-button" id="deletePortfolioButton" type="button"><span data-i18n="Delete">${escapeHtml(tx('Delete'))}</span></button>` : ''}
    </div>
    <form class="editor-form" id="portfolioEditorForm" data-dirty-key="portfolio" novalidate>
      ${formSection('Portfolio details', 'Personal portfolio row', `<div class="form-grid form-grid--three">
        ${field('Index', 'idx', value.idx)}
        ${field('Title', 'title', value.title)}
        ${field('Role', 'role', value.role)}
        ${field('Year', 'year', value.year)}
        ${field('Stack', 'stack', stackText, { full: true, help: 'Comma-separated technologies.' })}
        ${field('Gradient', 'gradient', value.gradient, { full: true })}
        ${field('Description', 'desc', value.desc, { textarea: true, rows: 3, full: true })}
        ${field('Live URL', 'live', value.live)}
        ${field('Source URL', 'source', value.source)}
        ${field('Overview', 'overview', value.overview, { textarea: true, rows: 4, full: true })}
      </div>`)}
      ${formSection('Highlights', 'One highlight per row.', `<div class="field field--full">${simpleRepeaterTemplate('highlights', highlights, 'Add highlight')}</div>`)}
      ${formSection('Images', 'One HTTPS image URL per row.', `<div class="field field--full">${simpleRepeaterTemplate('images', images, 'Add image')}</div>`)}
      ${formSection('Gallery', 'Gallery entries use image or video objects and remain inside the existing modal style.', `<div class="field field--full">${galleryRepeaterTemplate(gallery)}</div>`)}
      <div class="form-actions">
        <button class="ghost-button" id="previewPortfolioButton" type="button"><span data-i18n="Preview draft">${escapeHtml(tx('Preview draft'))}</span></button>
        <button class="primary-button" type="submit"><span data-i18n="Save portfolio entry">${escapeHtml(tx('Save portfolio entry'))}</span></button>
      </div>
    </form>`;
  const form = $('#portfolioEditorForm');
  form?.addEventListener('submit', savePortfolio);
  $('#previewPortfolioButton')?.addEventListener('click', () => {
    try {
      openPreview(collectPortfolioDraft(form));
    } catch (error) {
      notifyError(error);
    }
  });
  $('#deletePortfolioButton')?.addEventListener('click', () => {
    if (item) deleteCollectionItem('portfolio', item.id);
  });
}

function renderAll() {
  if (!state.content) return;
  if (state.selectedProject && !(state.content.projects || []).some(item => item.id === state.selectedProject)) {
    state.selectedProject = null;
    state.newProject = false;
  }
  if (state.selectedPortfolio && !(state.content.portfolio || []).some(item => item.id === state.selectedPortfolio)) {
    state.selectedPortfolio = null;
    state.newPortfolio = false;
  }
  updateRevisionDisplay();
  renderPageForm();
  renderNavigationForm();
  renderCollectionList('projects', '#projectList', state.selectedProject);
  renderProjectEditor();
  renderCollectionList('portfolio', '#portfolioListAdmin', state.selectedPortfolio);
  renderPortfolioEditor();
  if (state.health) renderSystemInfo();
  updateSaveState();
}

/* ============================== Collecting drafts ============================== */

function collectStats(form) {
  return $$('[data-repeater="stats"] [data-row]', form).map(row => ({
    value: row.querySelector('[data-field="value"]')?.value.trim() || '',
    label: row.querySelector('[data-field="label"]')?.value.trim() || ''
  })).filter(item => item.value || item.label);
}

function collectSimpleRows(form, kind) {
  return $$(`[data-repeater="${kind}"] [data-row] [data-field="value"]`, form)
    .map(input => input.value.trim())
    .filter(Boolean);
}

function collectGallery(form) {
  return $$('[data-repeater="gallery"] [data-row]', form).map(row => ({
    type: row.querySelector('[data-field="type"]')?.value === 'video' ? 'video' : 'image',
    src: row.querySelector('[data-field="src"]')?.value.trim() || '',
    alt: row.querySelector('[data-field="alt"]')?.value.trim() || '',
    caption: row.querySelector('[data-field="caption"]')?.value.trim() || ''
  })).filter(item => item.src);
}

function collectLinks(form, kind) {
  return $$(`[data-repeater="${kind}"] [data-row]`, form).map(row => {
    const item = {
      id: row.querySelector('[data-field="id"]')?.value || uid(kind === 'navLinks' ? 'nav' : 'social'),
      label: row.querySelector('[data-field="label"]')?.value.trim() || '',
      href: row.querySelector('[data-field="href"]')?.value.trim() || ''
    };
    if (kind === 'navLinks') item.index = row.querySelector('[data-field="index"]')?.value.trim() || '';
    return item;
  }).filter(item => item.label || item.href);
}

function collectPageDraft(form) {
  const next = clone(state.content);
  const yearValue = Number(valueOf(form, 'site.year'));
  next.siteConfig = {
    ...next.siteConfig,
    brand: valueOf(form, 'site.brand').trim(),
    name: valueOf(form, 'site.name').trim(),
    role: valueOf(form, 'site.role').trim(),
    location: valueOf(form, 'site.location').trim(),
    email: valueOf(form, 'site.email').trim(),
    year: Number.isFinite(yearValue) && yearValue > 0 ? yearValue : next.siteConfig.year
  };
  next.pageContent = {
    ...next.pageContent,
    hero: {
      availability: valueOf(form, 'hero.availability').trim(),
      titleLines: linesOf(valueOf(form, 'hero.titleLines')),
      description: valueOf(form, 'hero.description').trim(),
      meta: linesOf(valueOf(form, 'hero.meta'))
    },
    about: {
      ...next.pageContent.about,
      index: valueOf(form, 'about.index').trim(),
      titleLines: linesOf(valueOf(form, 'about.titleLines')),
      lead: valueOf(form, 'about.lead').trim(),
      body: valueOf(form, 'about.body').trim(),
      stats: collectStats(form)
    },
    work: {
      index: valueOf(form, 'work.index').trim(),
      title: valueOf(form, 'work.title').trim()
    },
    portfolioSection: {
      ...next.pageContent.portfolioSection,
      index: valueOf(form, 'portfolio.index').trim(),
      titleLines: linesOf(valueOf(form, 'portfolio.titleLines')),
      lead: valueOf(form, 'portfolio.lead').trim()
    },
    contact: {
      ...next.pageContent.contact,
      index: valueOf(form, 'contact.index').trim(),
      pre: valueOf(form, 'contact.pre').trim(),
      titleLines: linesOf(valueOf(form, 'contact.titleLines'))
    },
    footer: {
      builtWith: valueOf(form, 'footer.builtWith').trim(),
      timeZone: valueOf(form, 'footer.timeZone').trim()
    }
  };
  return next;
}

function collectProjectPayload(form) {
  return {
    idx: valueOf(form, 'idx').trim(),
    title: valueOf(form, 'title').trim(),
    cat: valueOf(form, 'cat').trim(),
    year: valueOf(form, 'year').trim(),
    gradient: valueOf(form, 'gradient').trim(),
    desc: valueOf(form, 'desc').trim()
  };
}

function collectPortfolioPayload(form) {
  return {
    idx: valueOf(form, 'idx').trim(),
    title: valueOf(form, 'title').trim(),
    role: valueOf(form, 'role').trim(),
    year: valueOf(form, 'year').trim(),
    stack: valueOf(form, 'stack').split(',').map(item => item.trim()).filter(Boolean),
    gradient: valueOf(form, 'gradient').trim(),
    desc: valueOf(form, 'desc').trim(),
    live: valueOf(form, 'live').trim(),
    source: valueOf(form, 'source').trim(),
    overview: valueOf(form, 'overview').trim(),
    highlights: collectSimpleRows(form, 'highlights'),
    images: collectSimpleRows(form, 'images'),
    gallery: collectGallery(form)
  };
}

function collectProjectDraft(form) {
  if (!form) throw new Error('Choose a project to edit or create a new one.');
  const payload = collectProjectPayload(form);
  const next = clone(state.content);
  const index = next.projects.findIndex(project => project.id === state.selectedProject);
  if (index < 0) {
    next.projects.push({ ...payload, id: state.selectedProject || `preview-project-${Date.now()}` });
  } else {
    next.projects[index] = { ...next.projects[index], ...payload };
  }
  return next;
}

function collectPortfolioDraft(form) {
  if (!form) throw new Error('Choose an entry to edit or create a new one.');
  const payload = collectPortfolioPayload(form);
  const next = clone(state.content);
  const index = next.portfolio.findIndex(entry => entry.id === state.selectedPortfolio);
  if (index < 0) {
    next.portfolio.push({ ...payload, id: state.selectedPortfolio || `preview-portfolio-${Date.now()}` });
  } else {
    next.portfolio[index] = { ...next.portfolio[index], ...payload };
  }
  return next;
}

/* ============================== Saving & dirty state ============================== */

function applySaved(data, message) {
  if (data?.content) state.content = data.content;
  if (data?.meta) state.meta = data.meta;
  state.dirty = { page: false, navigation: false, project: false, portfolio: false };
  renderAll();
  renderAudit();
  updateSaveState();
  updateRevisionDisplay();
  if (message) showToast(message);
}

async function savePage(event) {
  if (event) event.preventDefault();
  const form = $('#pageForm');
  if (!form) return;
  try {
    const next = collectPageDraft(form);
    const data = await api('/api/admin/content', { method: 'PUT', body: JSON.stringify({ content: next }) });
    state.dirty.page = false;
    applySaved(data, tx('Page copy saved'));
  } catch (error) {
    notifyError(error);
  }
}

async function saveNavigation(event) {
  if (event) event.preventDefault();
  const form = $('#navigationForm');
  if (!form) return;
  try {
    const next = clone(state.content);
    next.navLinks = collectLinks(form, 'navLinks');
    next.socials = collectLinks(form, 'socials');
    const data = await api('/api/admin/content', { method: 'PUT', body: JSON.stringify({ content: next }) });
    state.dirty.navigation = false;
    applySaved(data, tx('Navigation saved'));
  } catch (error) {
    notifyError(error);
  }
}

async function saveProject(event) {
  if (event) event.preventDefault();
  const form = $('#projectEditorForm');
  if (!form) return;
  const payload = collectProjectPayload(form);
  const editing = Boolean(state.selectedProject) && !state.newProject;
  const path = editing
    ? `/api/admin/content/projects/${encodeURIComponent(state.selectedProject)}`
    : '/api/admin/content/projects';
  const previousIds = new Set((state.content?.projects || []).map(project => project.id));
  try {
    const data = await api(path, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(payload) });
    const projects = Array.isArray(data?.content?.projects) ? data.content.projects : [];
    const saved = editing
      ? projects.find(project => project.id === state.selectedProject)
      : projects.find(project => !previousIds.has(project.id)) || projects[projects.length - 1];
    state.selectedProject = saved?.id || null;
    state.newProject = false;
    state.dirty.project = false;
    applySaved(data, tx('Project saved'));
  } catch (error) {
    notifyError(error);
  }
}

async function savePortfolio(event) {
  if (event) event.preventDefault();
  const form = $('#portfolioEditorForm');
  if (!form) return;
  const payload = collectPortfolioPayload(form);
  const editing = Boolean(state.selectedPortfolio) && !state.newPortfolio;
  const path = editing
    ? `/api/admin/content/portfolio/${encodeURIComponent(state.selectedPortfolio)}`
    : '/api/admin/content/portfolio';
  const previousIds = new Set((state.content?.portfolio || []).map(entry => entry.id));
  try {
    const data = await api(path, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(payload) });
    const portfolio = Array.isArray(data?.content?.portfolio) ? data.content.portfolio : [];
    const saved = editing
      ? portfolio.find(entry => entry.id === state.selectedPortfolio)
      : portfolio.find(entry => !previousIds.has(entry.id)) || portfolio[portfolio.length - 1];
    state.selectedPortfolio = saved?.id || null;
    state.newPortfolio = false;
    state.dirty.portfolio = false;
    applySaved(data, tx('Portfolio entry saved'));
  } catch (error) {
    notifyError(error);
  }
}

async function deleteCollectionItem(collection, id) {
  if (!id) return;
  const confirmed = await openConfirm({
    title: 'Delete entry',
    message: 'Delete this entry? This action is recorded in the audit trail.',
    confirmLabel: 'Delete',
    danger: true
  });
  if (!confirmed) return;
  const isProjects = collection === 'projects';
  try {
    const data = await api(`/api/admin/content/${collection}/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (isProjects) {
      state.selectedProject = null;
      state.newProject = false;
      state.dirty.project = false;
    } else {
      state.selectedPortfolio = null;
      state.newPortfolio = false;
      state.dirty.portfolio = false;
    }
    applySaved(data, tx('Entry deleted'));
  } catch (error) {
    notifyError(error);
  }
}

async function reorderCollection(collection, id, direction) {
  const key = collection === 'projects' ? 'project' : 'portfolio';
  if (state.dirty[key]) {
    showToast(tx('Save or discard changes before reordering.'));
    return;
  }
  const items = Array.isArray(state.content?.[collection]) ? state.content[collection] : [];
  const index = items.findIndex(item => item.id === id);
  const target = index + (direction === 'up' ? -1 : 1);
  if (index < 0 || target < 0 || target >= items.length) return;
  const nextItems = items.slice();
  [nextItems[index], nextItems[target]] = [nextItems[target], nextItems[index]];
  const next = clone(state.content);
  next[collection] = nextItems;
  try {
    const data = await api('/api/admin/content', { method: 'PUT', body: JSON.stringify({ content: next }) });
    applySaved(data, tx('Order saved'));
  } catch (error) {
    notifyError(error);
  }
}

function resetEditor(key) {
  if (key === 'page') renderPageForm();
  else if (key === 'navigation') renderNavigationForm();
  else if (key === 'project') {
    if (state.newProject) {
      state.newProject = false;
      state.selectedProject = null;
    }
    renderProjectEditor();
  } else if (key === 'portfolio') {
    if (state.newPortfolio) {
      state.newPortfolio = false;
      state.selectedPortfolio = null;
    }
    renderPortfolioEditor();
  }
  state.dirty[key] = false;
  updateSaveState();
}

async function discardCurrentView() {
  const key = currentDirtyKey();
  if (!key || !state.dirty[key]) return;
  const confirmed = await openConfirm({
    title: 'Discard changes?',
    message: 'Your unsaved changes will be lost.',
    confirmLabel: 'Discard',
    danger: true
  });
  if (!confirmed) return;
  resetEditor(key);
  showToast(tx('Changes discarded.'));
}

async function selectCollectionItem(collection, id) {
  const isProjects = collection === 'projects';
  const key = isProjects ? 'project' : 'portfolio';
  const currentId = isProjects ? state.selectedProject : state.selectedPortfolio;
  const isNew = isProjects ? state.newProject : state.newPortfolio;
  if (currentId === id && !isNew) return;
  if (state.dirty[key]) {
    const confirmed = await openConfirm({
      title: 'Discard changes?',
      message: 'Your unsaved changes will be lost.',
      confirmLabel: 'Discard',
      danger: true
    });
    if (!confirmed) return;
    state.dirty[key] = false;
  }
  if (isProjects) {
    state.selectedProject = id;
    state.newProject = false;
    state.dirty.project = false;
    renderCollectionList('projects', '#projectList', id);
    renderProjectEditor();
  } else {
    state.selectedPortfolio = id;
    state.newPortfolio = false;
    state.dirty.portfolio = false;
    renderCollectionList('portfolio', '#portfolioListAdmin', id);
    renderPortfolioEditor();
  }
  updateSaveState();
}

async function startNewCollectionItem(collection) {
  const isProjects = collection === 'projects';
  const key = isProjects ? 'project' : 'portfolio';
  if (state.dirty[key]) {
    const confirmed = await openConfirm({
      title: 'Discard changes?',
      message: 'Your unsaved changes will be lost.',
      confirmLabel: 'Discard',
      danger: true
    });
    if (!confirmed) return;
    state.dirty[key] = false;
  }
  if (isProjects) {
    state.selectedProject = null;
    state.newProject = true;
    renderCollectionList('projects', '#projectList', null);
    renderProjectEditor();
    $('#projectEditorForm input')?.focus({ preventScroll: true });
  } else {
    state.selectedPortfolio = null;
    state.newPortfolio = true;
    renderCollectionList('portfolio', '#portfolioListAdmin', null);
    renderPortfolioEditor();
    $('#portfolioEditorForm input')?.focus({ preventScroll: true });
  }
  updateSaveState();
}

function saveCurrentView() {
  const key = currentDirtyKey();
  let form = null;
  if (key === 'page') form = $('#pageForm');
  else if (key === 'navigation') form = $('#navigationForm');
  else if (key === 'project') form = $('#projectEditorForm');
  else if (key === 'portfolio') form = $('#portfolioEditorForm');
  if (!form) {
    showToast(tx('Nothing to save on this view.'));
    return;
  }
  if (typeof form.requestSubmit === 'function') form.requestSubmit();
  else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}

/* ============================== Overview: health, audit, charts ============================== */

function applyHealth(health) {
  if (!health) return;
  state.health = { ...(state.health || {}), ...health };
  setServerState('connected');
  updateRevisionDisplay();
  renderSystemInfo();
  updateShutdownDialogCopy();
}

async function refreshHealth(silent = false) {
  try {
    const health = await api('/api/admin/health');
    applyHealth(health);
    if (!silent) showToast(tx('Data refreshed.'));
    return health;
  } catch (error) {
    if (error.status === 401) return null;
    setServerState('offline');
    if (!silent) showToast(errorText(error), true);
    return null;
  }
}

async function refreshOverview(silent = false) {
  if ($('#dashboard').hidden || state.activeView !== 'overview') return;
  try {
    const [auditData, health] = await Promise.all([
      api('/api/admin/audit?limit=20'),
      api('/api/admin/health')
    ]);
    state.audit = Array.isArray(auditData.entries) ? auditData.entries : [];
    applyHealth(health);
    renderAudit();
    const online = Number(health?.online);
    const onlineMetric = $('#onlineMetric');
    if (onlineMetric) onlineMetric.textContent = Number.isFinite(online) ? String(online) : '—';
    if (!silent) showToast(tx('Data refreshed.'));
  } catch (error) {
    if (error.status === 401) return;
    setServerState('offline');
    if (!silent) showToast(errorText(error), true);
  }
}

async function refreshMetrics() {
  if ($('#dashboard').hidden || state.activeView !== 'overview') return;
  try {
    const data = await api('/api/admin/metrics');
    state.metrics = data;
    renderMetrics(data);
  } catch (error) {
    if (error.status === 401) return;
    setServerState('offline');
  }
}

const AUDIT_ACTIONS = {
  'content.save': 'Content saved',
  'content.preview': 'Draft preview',
  'content.create': 'Entry created',
  'content.update': 'Entry updated',
  'content.delete': 'Entry deleted',
  'login.success': 'Signed in',
  'login.failed': 'Failed sign-in',
  'logout': 'Signed out',
  'password.change': 'Password changed',
  'project.shutdown': 'Project stop requested',
  'chat.delete': 'Chat message deleted',
  'chat.clear': 'Chat cleared'
};

function auditActionLabel(action) {
  return tx(AUDIT_ACTIONS[action] || action || '');
}

function renderAudit() {
  const list = $('#auditList');
  if (!list) return;
  list.replaceChildren();
  const entries = Array.isArray(state.audit) ? state.audit : [];
  if (!entries.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.dataset.i18n = 'No activity yet.';
    empty.textContent = tx('No activity yet.');
    list.appendChild(empty);
    return;
  }
  entries.slice(0, 20).forEach(entry => {
    const item = document.createElement('div');
    item.className = 'audit-item';
    const detail = [entry.target, entry.detail].filter(Boolean).join(' · ');
    item.innerHTML = `<span class="audit-item__dot" aria-hidden="true"></span>
      <div class="audit-item__main">
        <strong>${escapeHtml(auditActionLabel(entry.action))}</strong>
        <span>${escapeHtml(detail)}</span>
      </div>
      <time datetime="${escapeHtml(entry.at || '')}">${escapeHtml(formatDateTime(entry.at))}</time>`;
    list.appendChild(item);
  });
}

function renderMetrics(payload) {
  if (!payload) return;
  const samples = Array.isArray(payload.history) ? payload.history : [];
  const current = payload.server?.current || samples[samples.length - 1] || { cpu: 0, memory: 0, online: 0 };
  const peakOnline = samples.reduce((peak, sample) => Math.max(peak, Number(sample.online) || 0), 0);
  const pressureSummary = $('#pressureSummary');
  if (pressureSummary) {
    pressureSummary.textContent = `${tx('CPU')} ${Math.round(Number(current.cpu) || 0)}% · ${tx('Memory')} ${Math.round(Number(current.memory) || 0)}%`;
  }
  const onlineSummary = $('#onlineSummary');
  if (onlineSummary) {
    onlineSummary.textContent = `${tx('Now')} ${Number(current.online) || 0} · ${tx('Peak')} ${peakOnline}`;
  }
  drawMetricChart($('#pressureChart'), samples, [
    { key: 'cpu', color: '#8b9bff', fill: true },
    { key: 'memory', color: '#4fe3ff' }
  ], { min: 0, max: 100, emptyLabel: 'Collecting samples…' });
  drawMetricChart($('#onlineChart'), samples, [
    { key: 'online', color: '#69f0c6', fill: true }
  ], {
    min: 0,
    max: Math.max(1, Math.ceil(peakOnline * 1.25)),
    formatAxis: value => String(Math.round(value)),
    emptyLabel: 'Waiting for live sessions…'
  });
}

function drawMetricChart(canvas, samples, series, options = {}) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = rect.width;
  const height = rect.height;
  const targetWidth = Math.round(width * dpr);
  const targetHeight = Math.round(height * dpr);
  if (canvas.width !== targetWidth) canvas.width = targetWidth;
  if (canvas.height !== targetHeight) canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const pad = { top: 14, right: 46, bottom: 26, left: 10 };
  const plotWidth = Math.max(1, width - pad.left - pad.right);
  const plotHeight = Math.max(1, height - pad.top - pad.bottom);
  const values = samples.flatMap(sample => series.map(item => Number(sample[item.key]) || 0));
  const maxValue = options.max ?? Math.max(options.min || 0, ...values, 1);
  const minValue = options.min ?? 0;
  const range = Math.max(1, maxValue - minValue);
  const x = index => pad.left + (samples.length <= 1 ? plotWidth / 2 : (index / (samples.length - 1)) * plotWidth);
  const y = value => pad.top + plotHeight - ((value - minValue) / range) * plotHeight;

  ctx.font = '10px "Geist Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  for (let step = 0; step <= 4; step += 1) {
    const value = minValue + (range * step) / 4;
    const lineY = y(value);
    ctx.strokeStyle = 'rgba(190, 206, 255, 0.085)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.left, lineY + 0.5);
    ctx.lineTo(width - pad.right, lineY + 0.5);
    ctx.stroke();
    ctx.fillStyle = 'rgba(224, 232, 255, 0.34)';
    ctx.fillText(options.formatAxis ? options.formatAxis(value) : `${Math.round(value)}%`, width - 6, lineY);
  }

  if (!samples.length) {
    ctx.fillStyle = 'rgba(224, 232, 255, 0.42)';
    ctx.textAlign = 'center';
    ctx.fillText(tx(options.emptyLabel || 'Collecting samples…'), width / 2, height / 2);
    return;
  }

  series.forEach((item, seriesIndex) => {
    const points = samples.map((sample, index) => ({
      x: x(index),
      y: y(Number(sample[item.key]) || 0)
    }));
    if (item.fill && points.length) {
      const gradient = ctx.createLinearGradient(0, pad.top, 0, height - pad.bottom);
      gradient.addColorStop(0, `${item.color}55`);
      gradient.addColorStop(1, `${item.color}00`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(points[0].x, height - pad.bottom);
      points.forEach(point => ctx.lineTo(point.x, point.y));
      ctx.lineTo(points[points.length - 1].x, height - pad.bottom);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = item.color;
    ctx.lineWidth = seriesIndex === 0 ? 2.1 : 1.7;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    points.forEach((point, index) => (index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y)));
    ctx.stroke();

    const last = points[points.length - 1];
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(last.x, last.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(7, 9, 20, 0.92)';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.fillStyle = 'rgba(224, 232, 255, 0.32)';
  ctx.font = '10px "Geist Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(formatChartTime(samples[0].timestamp), pad.left, height - 9);
  ctx.textAlign = 'right';
  ctx.fillText(formatChartTime(samples[samples.length - 1].timestamp), width - pad.right, height - 9);
}

/* ============================== Live room ============================== */

const LIMIT_LABELS = {
  maxHistory: 'History limit',
  maxMessages: 'History limit',
  maxMessageLength: 'Message limit',
  rateLimit: 'Rate limit',
  rateWindowMs: 'Rate window'
};

async function refreshLiveRoom(manual = false) {
  if ($('#dashboard').hidden || state.activeView !== 'live') return;
  const [chatResult, visitorResult] = await Promise.allSettled([
    api('/api/admin/chat'),
    api('/api/admin/visitors')
  ]);
  let anyOk = false;

  if (chatResult.status === 'fulfilled') {
    anyOk = true;
    state.chat = chatResult.value;
    state.chatError = '';
  } else {
    const error = chatResult.reason;
    if (error?.status === 401) return;
    state.chatError = error?.status === 404
      ? 'Live room API unavailable. Restart the backend or check the server version.'
      : (error?.message || 'Request failed');
  }

  if (visitorResult.status === 'fulfilled') {
    anyOk = true;
    const value = visitorResult.value || {};
    state.visitors = Array.isArray(value.visitors) ? value.visitors : [];
    state.visitorsOnline = Number.isFinite(Number(value.online)) ? Number(value.online) : null;
    state.visitorsError = '';
  } else {
    const error = visitorResult.reason;
    if (error?.status === 401) return;
    state.visitorsError = error?.message || 'Request failed';
  }

  state.visitorsLoaded = true;
  setServerState(anyOk ? 'connected' : 'offline');
  renderLiveRoom();
  if (manual) {
    if (state.chatError) showToast(tx(state.chatError), true);
    else if (anyOk) showToast(tx('Data refreshed.'));
    else if (!anyOk) showToast(tx('Request failed'), true);
  }
}

function renderLiveRoom() {
  renderChat();
  renderVisitors();
}

function renderChatLimits(limits) {
  const box = $('#chatLimits');
  if (!box) return;
  box.replaceChildren();
  if (!limits || typeof limits !== 'object') return;
  Object.entries(limits).forEach(([key, value]) => {
    if (value === null || value === undefined || typeof value === 'object') return;
    const labelKey = LIMIT_LABELS[key] || '';
    const label = labelKey ? tx(labelKey) : key;
    let display = String(value);
    if (key === 'rateWindowMs' && Number.isFinite(Number(value))) display = `${Math.round(Number(value) / 1000)}s`;
    const chip = document.createElement('span');
    chip.className = 'limit-chip';
    const strong = document.createElement('b');
    strong.textContent = label;
    const text = document.createElement('span');
    text.textContent = display;
    chip.append(strong, text);
    box.appendChild(chip);
  });
}

function buildChatErrorBlock() {
  const block = document.createElement('div');
  block.className = 'chat-empty-block';
  const message = document.createElement('p');
  message.textContent = tx(state.chatError || 'Request failed');
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'ghost-button';
  retry.textContent = tx('Retry');
  retry.addEventListener('click', () => refreshLiveRoom(true));
  block.append(message, retry);
  return block;
}

function buildChatMessage(message) {
  const article = document.createElement('article');
  article.className = 'chat-message';
  const color = /^#[0-9a-f]{6}$/i.test(String(message.color || '')) ? message.color : '#8b9bff';
  const avatar = document.createElement('span');
  avatar.className = 'chat-message__avatar';
  avatar.style.setProperty('--c', color);
  const rawName = String(message.name || 'Visitor');
  avatar.textContent = rawName.trim().charAt(0).toUpperCase() || '?';

  const body = document.createElement('div');
  body.className = 'chat-message__body';
  const head = document.createElement('div');
  head.className = 'chat-message__head';
  const name = document.createElement('span');
  name.className = 'chat-message__name';
  name.textContent = message.name || tx('Visitor');
  const time = document.createElement('time');
  time.className = 'chat-message__time';
  time.dateTime = message.timestamp || '';
  time.textContent = formatDateTime(message.timestamp);
  head.append(name, time);
  const text = document.createElement('p');
  text.className = 'chat-message__text';
  text.textContent = message.text || '';
  body.append(head, text);

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'chat-message__delete';
  remove.dataset.deleteMessage = message.id || '';
  remove.title = tx('Delete message');
  remove.setAttribute('aria-label', `${tx('Delete message')}${message.name ? ` · ${message.name}` : ''}`);
  remove.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>';
  article.append(avatar, body, remove);
  return article;
}

function renderChat() {
  const list = $('#chatList');
  if (!list) return;
  const onlineValue = state.chat?.online ?? state.visitorsOnline;
  const onlineEl = $('#chatOnline');
  if (onlineEl) onlineEl.textContent = Number.isFinite(Number(onlineValue)) ? String(onlineValue) : '—';
  const messages = Array.isArray(state.chat?.messages) ? state.chat.messages : [];
  const clearButton = $('#clearChatButton');
  if (clearButton) clearButton.disabled = messages.length === 0;
  renderChatLimits(state.chat?.limits);
  list.replaceChildren();

  if (state.chatError) {
    list.appendChild(buildChatErrorBlock());
    if (!messages.length) return;
  }
  if (!messages.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = state.chat ? tx('No messages yet.') : tx('Loading…');
    list.appendChild(empty);
    return;
  }
  [...messages].reverse().forEach(message => list.appendChild(buildChatMessage(message)));
}

async function deleteChatMessage(id) {
  if (!id) return;
  try {
    const data = await api(`/api/admin/chat/${encodeURIComponent(id)}`, { method: 'DELETE' });
    state.chat = { ...(state.chat || {}), messages: Array.isArray(data.messages) ? data.messages : [] };
    state.chatError = '';
    renderChat();
    showToast(tx('Message deleted.'));
  } catch (error) {
    notifyError(error);
    renderChat();
  }
}

async function clearChat() {
  const confirmed = await openConfirm({
    title: 'Clear the live room?',
    message: 'This removes all chat messages from the local history. This action is recorded in the audit trail.',
    confirmLabel: 'Clear messages',
    danger: true
  });
  if (!confirmed) return;
  try {
    const data = await api('/api/admin/chat', { method: 'DELETE' });
    state.chat = { ...(state.chat || {}), messages: Array.isArray(data.messages) ? data.messages : [] };
    state.chatError = '';
    renderChat();
    showToast(tx('Live room cleared.'));
  } catch (error) {
    notifyError(error);
  }
}

function renderVisitors() {
  const tbody = $('#visitorTable');
  if (!tbody) return;
  tbody.replaceChildren();
  if (!state.visitorsLoaded) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 5;
    cell.className = 'empty-cell';
    cell.textContent = tx('Waiting for live sessions…');
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }
  const visitors = Array.isArray(state.visitors) ? state.visitors : [];
  if (!visitors.length) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 5;
    cell.className = 'empty-cell';
    cell.textContent = state.visitorsError ? tx(state.visitorsError) : tx('No active visitors right now.');
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }
  visitors.forEach(visitor => {
    const row = document.createElement('tr');
    const scopeValue = visitor.scope ? tx(visitor.scope) : '—';
    row.innerHTML = `<td><strong>${escapeHtml(visitor.name || 'Visitor')}</strong><span class="visitor-agent">${escapeHtml(visitor.userAgent || '')}</span></td>
      <td>${escapeHtml(visitor.ip || '—')}<span class="scope-badge">${escapeHtml(scopeValue)}</span></td>
      <td>${escapeHtml(visitor.location || '—')}</td>
      <td><span class="visitor-path">${escapeHtml(visitor.pagePath || '/')}</span></td>
      <td>${escapeHtml(formatDateTime(visitor.connectedAt))}</td>`;
    tbody.appendChild(row);
  });
}

/* ============================== System & security ============================== */

function shutdownButtonKey() {
  return state.health?.desktop ? 'Quit app' : 'Exit project';
}

function updateSystemDynamicLabels() {
  const button = $('#shutdownButton');
  if (!button) return;
  const key = shutdownButtonKey();
  button.dataset.i18n = key;
  button.textContent = tx(key);
}

function updateShutdownDialogCopy() {
  const desktop = Boolean(state.health?.desktop);
  const titleKey = desktop ? 'Quit MAGNETO Studio?' : 'Stop the project services?';
  const copyKey = desktop
    ? 'This will quit the desktop application and stop its local backend.'
    : 'This will stop the project backend and frontend processes on this computer. Other applications will not be affected.';
  const confirmKey = desktop ? 'Quit application' : 'Stop project';
  const title = $('#shutdownTitle');
  if (title) {
    title.textContent = tx(titleKey);
    title.dataset.i18n = titleKey;
  }
  const copy = $('#shutdownCopy');
  if (copy) {
    copy.textContent = tx(copyKey);
    copy.dataset.i18n = copyKey;
  }
  const confirm = $('#confirmShutdown');
  if (confirm) {
    confirm.textContent = tx(confirmKey);
    confirm.dataset.i18n = confirmKey;
  }
}

function renderSystemInfo() {
  const health = state.health;
  const mode = $('#systemMode');
  if (mode) mode.textContent = health ? (health.desktop ? tx('Desktop app') : tx('Browser mode')) : '—';
  const version = $('#systemVersion');
  if (version) version.textContent = health?.appVersion || '—';
  const platform = $('#systemPlatform');
  if (platform) platform.textContent = health?.platform || '—';
  const node = $('#systemNode');
  if (node) node.textContent = health?.node || '—';
  const revision = $('#systemRevision');
  if (revision) revision.textContent = String(health?.contentRevision ?? state.meta?.revision ?? '—');

  const dataDir = health?.dataDir || '';
  const dataDirEl = $('#systemDataDir');
  if (dataDirEl) dataDirEl.textContent = dataDir || '—';
  const copyData = $('#copyDataDirButton');
  if (copyData) {
    copyData.disabled = !dataDir;
    copyData.title = dataDir ? '' : tx('Data directory unavailable.');
  }

  const contentFile = health?.contentFile || '';
  const contentFileEl = $('#systemContentFile');
  if (contentFileEl) contentFileEl.textContent = contentFile || '—';
  const copyContent = $('#copyContentFileButton');
  if (copyContent) copyContent.disabled = !contentFile;

  const banner = $('#defaultPasswordBanner');
  if (banner) banner.hidden = !health?.defaultPassword;
  updateSystemDynamicLabels();
}

async function copyDataDirectory() {
  const value = state.health?.dataDir;
  if (!value) {
    showToast(tx('Data directory unavailable.'), true);
    return;
  }
  const ok = await copyText(value);
  showToast(tx(ok ? 'Data directory copied' : 'Copy failed'), !ok);
}

async function copyContentFile() {
  const value = state.health?.contentFile;
  if (!value) {
    showToast(tx('Request failed'), true);
    return;
  }
  const ok = await copyText(value);
  showToast(tx(ok ? 'Content file copied' : 'Copy failed'), !ok);
}

async function savePassword(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const currentPassword = valueOf(form, 'currentPassword');
  const newPassword = valueOf(form, 'newPassword');
  const confirmPassword = valueOf(form, 'confirmPassword');
  if (newPassword !== confirmPassword) {
    showToast(tx('New password confirmation does not match'), true);
    return;
  }
    if (newPassword.length < 6) {
      showToast(tx('New password must be at least 6 characters'), true);
    return;
  }
  try {
    await api('/api/admin/password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword })
    });
    form.reset();
    showToast(tx('Password changed successfully.'));
    await refreshHealth(true);
  } catch (error) {
    notifyError(error);
  }
}

/* ============================== Preview ============================== */

function setPreviewDevice(device) {
  const value = ['desktop', 'tablet', 'mobile'].includes(device) ? device : 'desktop';
  state.previewDevice = value;
  const stage = $('#previewStage');
  if (stage) stage.dataset.device = value;
  $$('[data-preview-device]').forEach(button => {
    const active = button.dataset.previewDevice === value;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

async function openPreview(content) {
  try {
    const data = await api('/api/admin/preview', { method: 'POST', body: JSON.stringify({ content }) });
    state.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = $('#previewFrame');
    if (!frame) return;
    frame.src = `/?preview=${encodeURIComponent(data.token)}`;
    const modal = $('#previewModal');
    if (modal) modal.hidden = false;
    setPreviewDevice(state.previewDevice || 'desktop');
    syncModalState();
    setTimeout(() => $('#previewClose')?.focus({ preventScroll: true }), 30);
  } catch (error) {
    notifyError(error);
  }
}

function closePreview() {
  const modal = $('#previewModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  const frame = $('#previewFrame');
  if (frame) frame.src = 'about:blank';
  syncModalState();
  const focus = state.lastFocus;
  state.lastFocus = null;
  if (focus && focus.isConnected) {
    try { focus.focus({ preventScroll: true }); } catch (_) {}
  }
}

function previewCurrentDraft() {
  try {
    if (state.activeView === 'page') {
      const form = $('#pageForm');
      if (form) return openPreview(collectPageDraft(form));
    } else if (state.activeView === 'projects') {
      const form = $('#projectEditorForm');
      if (form) return openPreview(collectProjectDraft(form));
    } else if (state.activeView === 'portfolio') {
      const form = $('#portfolioEditorForm');
      if (form) return openPreview(collectPortfolioDraft(form));
    }
    showToast(tx('Nothing to save on this view.'));
  } catch (error) {
    notifyError(error);
  }
  return null;
}

/* ============================== Shutdown ============================== */

function openShutdown() {
  updateShutdownDialogCopy();
  const modal = $('#shutdownModal');
  if (!modal) return;
  const phrase = $('#shutdownPhrase');
  const confirm = $('#confirmShutdown');
  if (phrase) phrase.value = '';
  if (confirm) confirm.disabled = true;
  state.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.hidden = false;
  syncModalState();
  setTimeout(() => phrase?.focus({ preventScroll: true }), 30);
}

function closeShutdown() {
  const modal = $('#shutdownModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  const phrase = $('#shutdownPhrase');
  const confirm = $('#confirmShutdown');
  if (phrase) phrase.value = '';
  if (confirm) confirm.disabled = true;
  syncModalState();
  const focus = state.lastFocus;
  state.lastFocus = null;
  if (focus && focus.isConnected) {
    try { focus.focus({ preventScroll: true }); } catch (_) {}
  }
}

async function stopProject() {
  const button = $('#confirmShutdown');
  if (!button || button.disabled) return;
  button.disabled = true;
  try {
    await api('/api/admin/shutdown', { method: 'POST', body: JSON.stringify({ confirmPhrase: 'EXIT MAGNETO' }) });
    showToast(tx('Project shutdown scheduled.'));
    const title = $('#shutdownTitle');
    if (title) {
      title.textContent = tx('Project shutdown scheduled.');
      title.dataset.i18n = 'Project shutdown scheduled.';
    }
    setTimeout(() => { window.location.href = 'about:blank'; }, 1200);
  } catch (error) {
    button.disabled = false;
    notifyError(error);
  }
}

/* ============================== Command palette ============================== */

function canSaveCurrentView() {
  if (state.activeView === 'page') return Boolean($('#pageForm'));
  if (state.activeView === 'navigation') return Boolean($('#navigationForm'));
  if (state.activeView === 'projects') return Boolean($('#projectEditorForm'));
  if (state.activeView === 'portfolio') return Boolean($('#portfolioEditorForm'));
  return false;
}

function canPreviewCurrentDraft() {
  if (state.activeView === 'page') return Boolean($('#pageForm'));
  if (state.activeView === 'projects') return Boolean($('#projectEditorForm'));
  if (state.activeView === 'portfolio') return Boolean($('#portfolioEditorForm'));
  return false;
}

async function refreshCurrentView() {
  if (state.activeView === 'overview') {
    await Promise.all([refreshMetrics(), refreshOverview(false)]);
  } else if (state.activeView === 'live') {
    await refreshLiveRoom(true);
  } else if (state.activeView === 'system') {
    await refreshHealth(false);
  } else {
    showToast(tx('Data refreshed.'));
  }
}

function getCommands() {
  const commands = [];
  const navigation = [
    ['overview', 'Overview', '01'],
    ['live', 'Live room', '02'],
    ['page', 'Page copy', '03'],
    ['projects', 'Selected work', '04'],
    ['portfolio', 'Personal portfolio', '05'],
    ['navigation', 'Navigation', '06'],
    ['system', 'System & security', '07']
  ];
  navigation.forEach(([view, key, icon]) => {
    commands.push({
      group: tx('Navigate'),
      label: tx(key),
      keywords: key,
      icon,
      meta: '',
      run: () => navigate(view)
    });
  });

  if (canSaveCurrentView()) {
    commands.push({
      group: tx('Actions'),
      label: tx('Save current view'),
      keywords: 'save current view save',
      icon: 'S',
      meta: isMac ? '⌘S' : 'Ctrl S',
      run: () => saveCurrentView()
    });
  }
  if (['overview', 'live', 'system'].includes(state.activeView)) {
    commands.push({
      group: tx('Actions'),
      label: tx('Refresh current view'),
      keywords: 'refresh current view reload',
      icon: 'R',
      meta: '',
      run: () => refreshCurrentView()
    });
  }
  if (canPreviewCurrentDraft()) {
    commands.push({
      group: tx('Actions'),
      label: tx('Preview draft'),
      keywords: 'preview draft',
      icon: 'P',
      meta: '',
      run: () => previewCurrentDraft()
    });
  }
  commands.push({
    group: tx('Actions'),
    label: tx('Open public site'),
    keywords: 'open public site website',
    icon: '↗',
    meta: '',
    run: () => { window.open('/', '_blank', 'noopener,noreferrer'); }
  });
  commands.push({
    group: tx('Actions'),
    label: tx('Toggle language'),
    keywords: 'toggle language english chinese',
    icon: 'A',
    meta: state.lang === 'zh' ? 'EN' : '中文',
    run: () => toggleLanguage()
  });
  if (state.health?.dataDir) {
    commands.push({
      group: tx('Actions'),
      label: tx('Copy data directory'),
      keywords: 'copy data directory path',
      icon: 'C',
      meta: '',
      run: () => copyDataDirectory()
    });
  }
  commands.push({
    group: tx('Actions'),
    label: tx(shutdownButtonKey()),
    keywords: 'quit app exit project shutdown',
    icon: '⏻',
    meta: '',
    run: () => openShutdown()
  });
  return commands;
}

function syncCommandHighlight() {
  const items = $$('#commandList [data-command-index]');
  const input = $('#commandInput');
  let activeId = '';
  items.forEach(element => {
    const index = Number(element.dataset.commandIndex);
    const active = index === state.commandIndex;
    element.classList.toggle('active', active);
    element.setAttribute('aria-selected', active ? 'true' : 'false');
    if (active) activeId = element.id;
  });
  if (input) {
    if (activeId) input.setAttribute('aria-activedescendant', activeId);
    else input.removeAttribute('aria-activedescendant');
  }
  const activeElement = items.find(element => Number(element.dataset.commandIndex) === state.commandIndex);
  if (activeElement) {
    try { activeElement.scrollIntoView({ block: 'nearest' }); } catch (_) {}
  }
}

function renderCommandPalette(query = '') {
  const list = $('#commandList');
  if (!list) return;
  const needle = String(query || '').trim().toLowerCase();
  const commands = getCommands();
  state.commandItems = needle
    ? commands.filter(command => `${command.label} ${command.keywords || ''}`.toLowerCase().includes(needle))
    : commands;
  state.commandIndex = Math.max(0, Math.min(state.commandIndex, state.commandItems.length - 1));
  list.replaceChildren();
  if (!state.commandItems.length) {
    const empty = document.createElement('p');
    empty.className = 'command-empty';
    empty.textContent = tx('No commands match your search.');
    list.appendChild(empty);
    const input = $('#commandInput');
    if (input) input.removeAttribute('aria-activedescendant');
    return;
  }
  const fragment = document.createDocumentFragment();
  let lastGroup = '';
  state.commandItems.forEach((command, index) => {
    if (command.group !== lastGroup) {
      lastGroup = command.group;
      const group = document.createElement('div');
      group.className = 'command-group';
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', command.group);
      group.textContent = command.group;
      fragment.appendChild(group);
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'command-item';
    button.id = `command-item-${index}`;
    button.dataset.commandIndex = String(index);
    button.setAttribute('role', 'option');
    button.setAttribute('aria-selected', 'false');
    const icon = document.createElement('span');
    icon.className = 'command-item__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = command.icon || '·';
    const label = document.createElement('span');
    label.className = 'command-item__label';
    label.textContent = command.label;
    const meta = document.createElement('span');
    meta.className = 'command-item__meta';
    meta.textContent = command.meta || '';
    button.append(icon, label, meta);
    fragment.appendChild(button);
  });
  list.appendChild(fragment);
  syncCommandHighlight();
}

function openCommandPalette() {
  if ($('#dashboard')?.hidden) return;
  const modal = $('#commandModal');
  if (!modal) return;
  state.commandFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  state.commandIndex = 0;
  modal.hidden = false;
  syncModalState();
  const input = $('#commandInput');
  if (input) input.value = '';
  renderCommandPalette('');
  setTimeout(() => input?.focus({ preventScroll: true }), 20);
}

function closeCommandPalette() {
  const modal = $('#commandModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  const input = $('#commandInput');
  if (input) input.value = '';
  state.commandItems = [];
  syncModalState();
  const focus = state.commandFocus;
  state.commandFocus = null;
  if (focus && focus.isConnected) {
    try { focus.focus({ preventScroll: true }); } catch (_) {}
  }
}

function runCommand(index) {
  const command = state.commandItems[index];
  if (!command) return;
  const run = command.run;
  closeCommandPalette();
  try {
    const result = run();
    if (result && typeof result.then === 'function') result.catch(notifyError);
  } catch (error) {
    notifyError(error);
  }
}

/* ============================== Global handlers ============================== */

function handleGlobalKeydown(event) {
  const mod = event.metaKey || event.ctrlKey;
  const key = event.key.toLowerCase();

  if (mod && key === 'k') {
    event.preventDefault();
    if (!$('#dashboard')?.hidden) {
      if ($('#commandModal')?.hidden) openCommandPalette();
      else closeCommandPalette();
    }
    return;
  }
  if (mod && key === 's') {
    event.preventDefault();
    if (!$('#dashboard')?.hidden) saveCurrentView();
    return;
  }
  if (event.key === 'Escape') {
    if (!$('#commandModal').hidden) { event.preventDefault(); closeCommandPalette(); return; }
    if (!$('#confirmModal').hidden) { event.preventDefault(); resolveConfirm(false); return; }
    if (!$('#previewModal').hidden) { event.preventDefault(); closePreview(); return; }
    if (!$('#shutdownModal').hidden) { event.preventDefault(); closeShutdown(); return; }
    if (state.sidebarOpen) { event.preventDefault(); setMobileSidebar(false); }
    return;
  }
  if (event.key === 'Tab') {
    const modal = getTopModal();
    if (modal) trapFocus(event, modal);
    return;
  }
  if (!$('#commandModal')?.hidden) {
    if (!state.commandItems.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      state.commandIndex = (state.commandIndex + 1) % state.commandItems.length;
      syncCommandHighlight();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      state.commandIndex = (state.commandIndex - 1 + state.commandItems.length) % state.commandItems.length;
      syncCommandHighlight();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(state.commandIndex);
    }
  }
}

function handleEditorMutation(event) {
  const form = event.target.closest?.('form[data-dirty-key]');
  if (!form) return;
  const key = form.dataset.dirtyKey;
  if (!key || !(key in state.dirty)) return;
  if (!state.dirty[key]) {
    state.dirty[key] = true;
    updateSaveState();
  }
}

function markDirtyFromElement(element) {
  const form = element.closest?.('form[data-dirty-key]');
  if (!form) return;
  const key = form.dataset.dirtyKey;
  if (!key || !(key in state.dirty)) return;
  if (!state.dirty[key]) {
    state.dirty[key] = true;
    updateSaveState();
  }
}

function handleDocumentClick(event) {
  const addButton = event.target.closest?.('[data-add-row]');
  if (addButton) {
    const type = addButton.dataset.addRow;
    const repeater = addButton.closest('[data-repeater]');
    const rows = repeater?.querySelector('[data-rows]');
    if (!rows) return;
    let html = '';
    if (type === 'stats') html = statsRowTemplate({});
    else if (type === 'highlights') html = simpleRowTemplate('highlights', '');
    else if (type === 'images') html = simpleRowTemplate('images', '');
    else if (type === 'gallery') html = galleryRowTemplate({});
    else if (type === 'navLinks') {
      const count = $$('[data-row]', rows).length + 1;
      html = linkRowTemplate('navLinks', {
        id: uid('nav'),
        index: String(count).padStart(2, '0'),
        label: '',
        href: '#home'
      });
    } else if (type === 'socials') {
      html = linkRowTemplate('socials', { id: uid('social'), label: '', href: '' });
    }
    if (!html) return;
    rows.insertAdjacentHTML('beforeend', html);
    markDirtyFromElement(addButton);
    const lastRow = rows.lastElementChild;
    lastRow?.querySelector('input:not([type="hidden"]), select, textarea')?.focus({ preventScroll: true });
    return;
  }

  const removeButton = event.target.closest?.('[data-remove-row]');
  if (removeButton) {
    const form = removeButton.closest('form[data-dirty-key]');
    const row = removeButton.closest('[data-row]');
    row?.remove();
    if (form) {
      const key = form.dataset.dirtyKey;
      if (key && key in state.dirty && !state.dirty[key]) {
        state.dirty[key] = true;
        updateSaveState();
      }
    }
  }
}

function handleCollectionClick(event, collection) {
  const item = event.target.closest?.('[data-id]');
  if (!item) return;
  const moveButton = event.target.closest?.('[data-move]');
  if (moveButton) {
    event.preventDefault();
    reorderCollection(collection, item.dataset.id, moveButton.dataset.move);
    return;
  }
  if (event.target.closest?.('[data-select]')) {
    selectCollectionItem(collection, item.dataset.id);
  }
}

/* ============================== Event wiring ============================== */

function bindEvents() {
  $('#loginForm')?.addEventListener('submit', handleLogin);
  $('#logoutButton')?.addEventListener('click', handleLogout);
  $('#langToggle')?.addEventListener('click', toggleLanguage);

  $('#sidebarToggle')?.addEventListener('click', toggleSidebarCollapsed);
  $('#menuToggle')?.addEventListener('click', () => setMobileSidebar(!state.sidebarOpen));
  $('#sidebarBackdrop')?.addEventListener('click', () => setMobileSidebar(false));
  $('#sidebar')?.addEventListener('click', event => {
    const button = event.target.closest('[data-view]');
    if (button) navigate(button.dataset.view);
  });

  $('#pageForm')?.addEventListener('submit', savePage);
  $('#navigationForm')?.addEventListener('submit', saveNavigation);
  $('#saveBarSave')?.addEventListener('click', saveCurrentView);
  $('#saveBarDiscard')?.addEventListener('click', discardCurrentView);
  $('#previewPageButton')?.addEventListener('click', previewCurrentDraft);

  $('#newProjectButton')?.addEventListener('click', () => startNewCollectionItem('projects'));
  $('#newPortfolioButton')?.addEventListener('click', () => startNewCollectionItem('portfolio'));
  $('#projectList')?.addEventListener('click', event => handleCollectionClick(event, 'projects'));
  $('#portfolioListAdmin')?.addEventListener('click', event => handleCollectionClick(event, 'portfolio'));

  $('#passwordForm')?.addEventListener('submit', savePassword);
  $('#refreshOverview')?.addEventListener('click', () => {
    refreshMetrics();
    refreshOverview(false);
  });
  $('#refreshLive')?.addEventListener('click', () => refreshLiveRoom(true));
  $('#refreshSystem')?.addEventListener('click', () => refreshHealth(false));
  $('#clearChatButton')?.addEventListener('click', clearChat);
  $('#chatList')?.addEventListener('click', event => {
    const button = event.target.closest?.('[data-delete-message]');
    if (!button) return;
    button.disabled = true;
    deleteChatMessage(button.dataset.deleteMessage);
  });

  $('#copyDataDirButton')?.addEventListener('click', copyDataDirectory);
  $('#copyContentFileButton')?.addEventListener('click', copyContentFile);

  $('#previewClose')?.addEventListener('click', closePreview);
  $('#previewOverlay')?.addEventListener('click', closePreview);
  $$('[data-preview-device]').forEach(button => {
    button.addEventListener('click', () => setPreviewDevice(button.dataset.previewDevice));
  });

  $('#shutdownButton')?.addEventListener('click', openShutdown);
  $('#cancelShutdown')?.addEventListener('click', closeShutdown);
  $('#shutdownOverlay')?.addEventListener('click', closeShutdown);
  $('#confirmShutdown')?.addEventListener('click', stopProject);
  $('#shutdownPhrase')?.addEventListener('input', event => {
    const button = $('#confirmShutdown');
    if (button) button.disabled = event.target.value.trim() !== 'EXIT MAGNETO';
  });

  $('#confirmCancel')?.addEventListener('click', () => resolveConfirm(false));
  $('#confirmAction')?.addEventListener('click', () => resolveConfirm(true));
  $('#confirmOverlay')?.addEventListener('click', () => resolveConfirm(false));

  $('#commandTrigger')?.addEventListener('click', openCommandPalette);
  $('#commandBackdrop')?.addEventListener('click', closeCommandPalette);
  $('#commandInput')?.addEventListener('input', event => {
    state.commandIndex = 0;
    renderCommandPalette(event.target.value);
  });
  $('#commandList')?.addEventListener('click', event => {
    const item = event.target.closest?.('[data-command-index]');
    if (item) runCommand(Number(item.dataset.commandIndex));
  });
  $('#commandList')?.addEventListener('mouseover', event => {
    const item = event.target.closest?.('[data-command-index]');
    if (!item) return;
    const index = Number(item.dataset.commandIndex);
    if (state.commandIndex !== index) {
      state.commandIndex = index;
      syncCommandHighlight();
    }
  });

  document.addEventListener('keydown', handleGlobalKeydown);
  document.addEventListener('input', handleEditorMutation);
  document.addEventListener('change', handleEditorMutation);
  document.addEventListener('click', handleDocumentClick);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    if (!$('#dashboard')?.hidden) {
      if (state.activeView === 'live') refreshLiveRoom(false);
      else if (state.activeView === 'overview') { refreshOverview(true); refreshMetrics(); }
    }
  });

  window.addEventListener('resize', () => {
    cancelAnimationFrame(state.resizeFrame);
    state.resizeFrame = requestAnimationFrame(() => {
      if (state.metrics && state.activeView === 'overview') renderMetrics(state.metrics);
    });
  });

  window.addEventListener('beforeunload', event => {
    if (hasUnsavedChanges()) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
}

/* ============================== Boot ============================== */

function boot() {
  const dashboard = $('#dashboard');
  if (dashboard) dashboard.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
  applyLanguage();
  bindEvents();
  api('/api/admin/me')
    .then(() => enterDashboard())
    .catch(error => {
      showLogin();
      if (error.status !== 401) {
        const loginError = $('#loginError');
        if (loginError) loginError.textContent = errorText(error);
      }
    });
}

boot();
