// ==========================================
// 1. 全域狀態與防重複宣告保護
// ==========================================
var gameState = typeof gameState !== 'undefined' ? gameState : 'customize';
var arcadeBgImg = typeof arcadeBgImg !== 'undefined' ? arcadeBgImg : null;

const GROUND_Y = 120;
var playerX = -260;
var playerY = GROUND_Y;
var playerZ = 140;
var playerYaw = 0;
var walkPhase = 0;
var isWalking = false;
var blinkTimer = 0;

// 虛擬按鍵狀態（支援滑鼠/觸控與鍵盤同步）
var touchMove = { left: false, right: false, up: false, down: false };

const DOOR_POS = { x: 140, y: GROUND_Y, z: -40 };

const ARCADE_MACHINES = [
  { x: -120, y: GROUND_Y, z: -60, title: '認知發展' },
  { x: 40,   y: GROUND_Y, z: -60, title: '學習理論' },
  { x: 200,  y: GROUND_Y, z: -60, title: '動機與人格' }
];

var custom = {
  hair: 0,
  top: 0,
  bottom: 0,
  shoes: 0,
  bag: 0
};

const CATEGORIES = [
  { key: 'hair',   label: '髮型',      items: ['俐落短髮', '側分波浪', '高馬尾', '雙丸子頭', '微捲長髮', '日系鮑伯'] },
  { key: 'top',    label: '衣服',      items: ['簡約白T', '丹寧外套', '粉彩衛衣', '學院襯衫', '條紋針織', '運動風衣'] },
  { key: 'bottom', label: '褲子/裙子', items: ['直筒牛仔', '卡其長褲', '百褶短裙', '黑色寬褲', '格紋A字裙', '運動棉褲'] },
  { key: 'shoes',  label: '鞋子',      items: ['帆布白鞋', '復古慢跑', '焦糖樂福', '黑色短靴', '高筒球鞋', '厚底瑪麗珍'] },
  { key: 'bag',    label: '背包配飾',  items: ['無配飾', '帆布托特', '皮革後背', '斜背小包', '蝴蝶結包', '貓耳耳機'] }
];

const HAIR_COLORS   = ['#2b211e', '#4a3222', '#1c1c21', '#6b3e26', '#8d5524', '#3b2f2f'];
const TOP_COLORS    = ['#f8fafc', '#3b6ea5', '#ffc8dd', '#e2e8f0', '#a8dadc', '#cdb4db'];
const BOTTOM_COLORS = ['#3b5998', '#c3a37e', '#ffafcc', '#2b2d42', '#7f4f24', '#94a3b8'];
const SHOE_COLORS   = ['#ffffff', '#e63946', '#8d5524', '#1d1d1f', '#3a86ff', '#3d405b'];

var overlay2D;
var uiButtons = [];
var confetti = [];

const QUESTIONS = [
  {
    q: '維果斯基（Vygotsky）提出的「近側發展區（ZPD）」是指什麼？',
    options: [
      'A. 學習者目前完全獨立能達到的最高能力',
      'B. 學習者在成人或同儕協助下能達成的潛在發展水準與目前水準之間的差距',
      'C. 兒童依據生理成熟度自動進入下一個認知階段的時期',
      'D. 透過反覆背誦與增強物所建立的條件反射連結'
    ],
    answer: 1,
    explain: 'ZPD 強調「鷹架作用（Scaffolding）」，透過適當協助讓學生跨越獨立能力與潛在能力之間的距離。'
  },
  {
    q: '在皮亞傑（Piaget）的認知發展階段中，兒童開始能理解「守恆概念（Conservation）」是進入哪一個時期？',
    options: [
      'A. 感覺動作期',
      'B. 前運思期',
      'C. 具體運思期',
      'D. 形式運思期'
    ],
    answer: 2,
    explain: '具體運思期（約 7～11 歲）的兒童能進行可逆性思考，不再只看外觀而理解物質總量守恆。'
  },
  {
    q: '老師在學生主動幫助同學後，立刻稱讚他「你很熱心助人」，這屬於操作性制約中的哪一種做法？',
    options: [
      'A. 正增強（Positive Reinforcement）',
      'B. 負增強（Negative Reinforcement）',
      'C. 正懲罰（Positive Punishment）',
      'D. 消弱（Extinction）'
    ],
    answer: 0,
    explain: '給予愉快刺激（稱讚）以增加正向行為未來發生的頻率，即為正增強。'
  },
  {
    q: '班杜拉（Bandura）的社會學習論認為，學生透過觀察同學的行為與結果來學習，稱為什麼？',
    options: [
      'A. 古典制約',
      'B. 頓悟學習',
      'C. 替代性學習（觀察學習）',
      'D. 潛伏學習'
    ],
    answer: 2,
    explain: '社會學習論強調示範與模仿，個體不需親自經歷增強或懲罰，只要觀察他人的後果即可學習。'
  },
  {
    q: '根據艾瑞克森（Erikson）的心理社會發展理論，青少年期（12～18 歲）面臨的核心發展危機是什麼？',
    options: [
      'A. 信任對不信任',
      'B. 勤奮進取對自卑',
      'C. 自我認同對角色混淆',
      'D. 親密對孤立'
    ],
    answer: 2,
    explain: '青少年正積極探索「我是誰」與未來方向，若順利整合則能建立穩定的自我認同。'
  },
  {
    q: '一名學生因為「對生物學本身充滿好奇心」而主動閱讀相關書籍，這屬於哪一種動機？',
    options: [
      'A. 外在動機',
      'B. 內在動機',
      'C. 避免失敗動機',
      'D. 生理需求動機'
    ],
    answer: 1,
    explain: '內在動機源自活動本身的樂趣、興趣或成就感，而非外在獎賞或分數壓力。'
  }
];

var currentQ = 0;
var score = 0;
var selectedOpt = -1;
var showExplain = false;
var feedbackMsg = '';

// ==========================================
// 2. 預載圖片與響應式初始化
// ==========================================
function preload() {
  arcadeBgImg = loadImage(
    'images.jpg',
    function () { console.log('已載入背景圖 images.jpg'); },
    function () {
      console.warn('找不到 images.jpg，使用內建藍天白雲備援背景');
      arcadeBgImg = null;
    }
  );
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  overlay2D = createGraphics(windowWidth, windowHeight);
  overlay2D.textFont('Noto Sans TC, Microsoft JhengHei, sans-serif');
  playerY = GROUND_Y;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  overlay2D = createGraphics(windowWidth, windowHeight);
  overlay2D.textFont('Noto Sans TC, Microsoft JhengHei, sans-serif');
}

// ==========================================
// 3. 主繪圖迴圈
// ==========================================
function draw() {
  uiButtons = [];
  blinkTimer = (blinkTimer + 1) % 210;
  overlay2D.clear();

  ambientLight(175, 185, 200);
  directionalLight(255, 250, 240, 0.4, 0.8, -0.6);

  if (gameState === 'customize') {
    drawCustomize3D();
    drawCustomizeUI2D();
  } else if (gameState === 'street') {
    update3DMovement();
    drawStreet3D();
    drawStreetUI2D();
  } else if (gameState === 'arcade' || gameState === 'quiz' || gameState === 'result') {
    if (gameState === 'arcade') update3DMovement();
    drawArcade3D();
    if (gameState === 'arcade') drawArcadeUI2D();
    if (gameState === 'quiz') drawQuizUI2D();
    if (gameState === 'result') drawResultUI2D();
  }

  updateAndDrawConfetti2D();
  image(overlay2D, -width / 2, -height / 2);
}

// ==========================================
// 4. 響應式換裝畫面（桌機左右分欄 / 窄螢幕上下堆疊）
// ==========================================
function isCompactLayout() {
  return width < 860 || height < 560;
}

function drawCustomize3D() {
  background('#dbeafe');
  let compact = isCompactLayout();

  // 依據螢幕大小動態調整攝影機與角色縮放
  let camDist = constrain(map(min(width, height), 360, 1440, 440, 340), 330, 460);
  let charScale = constrain(min(width, height) / 720, 0.85, 1.35);

  if (compact) {
    // 窄螢幕：角色置於上半部中央
    camera(0, -35, camDist + 30, 0, -20, 0, 0, 1, 0);
    push();
    translate(0, 42, 0);
    fill('#ffffff');
    noStroke();
    cylinder(85 * charScale, 10, 32);
    pop();

    push();
    translate(0, 37, 0);
    rotateY(sin(frameCount * 0.015) * 0.35);
    scale(charScale * 0.92);
    drawRealisticCharacter3D(0, false);
    pop();
  } else {
    // 寬螢幕：角色置於左側展台
    let stageX = -map(width, 860, 1600, 175, 250);
    camera(stageX, -15, camDist, stageX, -15, 0, 0, 1, 0);

    push();
    translate(stageX, 88, 0);
    fill('#ffffff');
    noStroke();
    cylinder(105 * charScale, 14, 36);
    pop();

    push();
    translate(stageX, 81, 0);
    rotateY(sin(frameCount * 0.015) * 0.35);
    scale(charScale);
    drawRealisticCharacter3D(0, false);
    pop();
  }
}

function drawCustomizeUI2D() {
  let g = overlay2D;
  let compact = isCompactLayout();
  let pad = clampVal(min(width, height) * 0.02, 10, 22);

  let panelX, panelY, panelW, panelH;

  if (compact) {
    // 標題在左上角
    g.fill('#0f172a');
    g.textAlign(LEFT, TOP);
    g.textSize(clampVal(width * 0.042, 16, 22));
    g.textStyle(BOLD);
    g.text('打造 3D 角色', pad, pad);

    panelX = pad;
    panelY = height * 0.34;
    panelW = width - pad * 2;
    panelH = height - panelY - pad;
  } else {
    g.fill('#0f172a');
    g.textAlign(CENTER, CENTER);
    g.textSize(clampVal(width * 0.022, 20, 28));
    g.textStyle(BOLD);
    g.text('打造你的 3D 角色', width * 0.21, height * 0.11);

    g.fill('#475569');
    g.textSize(clampVal(width * 0.011, 12.5, 14.5));
    g.textStyle(NORMAL);
    g.text('每項皆有 6 種搭配，完成後走進電玩店挑戰教育心理學', width * 0.21, height * 0.16);

    panelX = max(width * 0.41, 320);
    panelW = width - panelX - pad;
    panelY = pad;
    panelH = height - pad * 2;
  }

  g.fill(255, 255, 255, 244);
  g.stroke('#cbd5e1');
  g.strokeWeight(1.5);
  g.rect(panelX, panelY, panelW, panelH, 16);

  let topPad = compact ? 10 : 16;
  let bottomArea = compact ? 48 : 60;
  let usableH = max(140, panelH - topPad - bottomArea);
  let rowGap = usableH / CATEGORIES.length;

  let labelW = compact ? clampVal(panelW * 0.2, 56, 78) : clampVal(panelW * 0.18, 72, 96);
  let gapX = compact ? 4 : 7;
  let btnW = max(48, (panelW - labelW - pad - gapX * 2) / 3);
  let btnH = clampVal((rowGap - 10) / 2, 20, 32);
  let rowStepY = btnH + (compact ? 3 : 5);
  let fontSizeBtn = clampVal(btnW * 0.15, 10.5, 13.5);
  let fontSizeLabel = clampVal(labelW * 0.2, 12, 15.5);

  CATEGORIES.forEach((cat, cIdx) => {
    let ry = panelY + topPad + cIdx * rowGap;

    g.noStroke();
    g.fill('#0f172a');
    g.textAlign(LEFT, CENTER);
    g.textSize(fontSizeLabel);
    g.textStyle(BOLD);
    g.text(cat.label, panelX + 12, ry + rowStepY * 0.85);

    cat.items.forEach((itemName, iIdx) => {
      let col = iIdx % 3;
      let row = floor(iIdx / 3);
      let bx = panelX + labelW + col * (btnW + gapX);
      let by = ry + 2 + row * rowStepY;
      let active = custom[cat.key] === iIdx;

      drawBtn2D(
        g,
        bx,
        by,
        btnW,
        btnH,
        itemName,
        active,
        function () { custom[cat.key] = iIdx; },
        active ? '#2563eb' : '#f1f5f9',
        active ? '#ffffff' : '#334155',
        fontSizeBtn
      );
    });
  });

  let startW = clampVal(panelW * 0.52, 150, 230);
  let startH = compact ? 34 : 42;
  let startX = panelX + (panelW - startW) / 2;
  let startY = panelY + panelH - startH - 10;

  drawBtn2D(
    g,
    startX,
    startY,
    startW,
    startH,
    '進入 3D 小鎮 →',
    true,
    function () {
      gameState = 'street';
      playerX = -260;
      playerZ = 140;
      playerYaw = 0;
    },
    '#16a34a',
    '#ffffff',
    clampVal(startH * 0.38, 13, 16)
  );
}

// ==========================================
// 5. 3D 室外街道場景
// ==========================================
function drawStreet3D() {
  background('#7dd3fc');
  let camZ = constrain(map(width, 360, 1440, 660, 500), 480, 720);
  camera(playerX * 0.45, -135, camZ, playerX * 0.45, 20, -40, 0, 1, 0);

  push();
  translate(0, GROUND_Y + 4, 0);
  rotateX(HALF_PI);
  noStroke();
  fill('#4ade80');
  plane(2600, 1400);
  pop();

  push();
  translate(0, GROUND_Y + 5, 160);
  rotateX(HALF_PI);
  noStroke();
  fill('#334155');
  plane(2600, 260);
  pop();

  for (let x = -900; x <= 900; x += 140) {
    push();
    translate(x, GROUND_Y + 6, 160);
    rotateX(HALF_PI);
    fill('#f8fafc');
    noStroke();
    plane(70, 8);
    pop();
  }

  drawBuilding3D(-480, GROUND_Y, -120, 190, 240, 180, '#94a3b8', '#cbd5e1');
  drawBuilding3D(520,  GROUND_Y, -120, 210, 260, 180, '#64748b', '#94a3b8');

  push();
  translate(DOOR_POS.x, GROUND_Y, DOOR_POS.z);
  fill('#1e293b');
  stroke('#0f172a');
  strokeWeight(1);
  box(260, 210, 170);

  fill('#3b82f6');
  translate(0, -115, 0);
  box(276, 20, 186);

  translate(0, -24, 92);
  fill('#0f172a');
  box(220, 32, 12);
  fill('#facc15');
  box(208, 20, 14);
  pop();

  push();
  translate(DOOR_POS.x, GROUND_Y + 6, DOOR_POS.z + 115);
  rotateX(HALF_PI);
  noFill();
  stroke('#f59e0b');
  strokeWeight(4);
  ellipse(0, 0, 90, 90);
  pop();

  drawTree3D(-340, GROUND_Y, 30);
  drawTree3D(-60,  GROUND_Y, 30);
  drawTree3D(340,  GROUND_Y, 30);

  push();
  translate(playerX, playerY, playerZ);
  rotateY(playerYaw);
  drawRealisticCharacter3D(walkPhase, isWalking);
  pop();
}

function drawStreetUI2D() {
  let g = overlay2D;
  let infoW = min(width - 155, 350);
  g.fill(15, 23, 42, 195);
  g.noStroke();
  g.rect(16, 16, infoW, 38, 10);
  g.fill('#ffffff');
  g.textAlign(LEFT, CENTER);
  g.textSize(clampVal(width * 0.013, 11.5, 14));
  g.text('方向鍵 / WASD 移動｜靠近電玩店按 E 進入', 26, 35);

  drawBtn2D(g, width - 126, 16, 110, 36, '重新換裝', false, function () {
    gameState = 'customize';
  }, '#ffffff', '#0f172a', 13);

  let d = dist(playerX, playerZ, DOOR_POS.x, DOOR_POS.z + 95);
  if (d < 125) {
    drawBtn2D(g, width / 2 - 110, height * 0.68, 220, 44, '進入電玩店 (按 E)', true, function () {
      enterArcade();
    }, '#f59e0b', '#0f172a', 15);
  }

  drawTouchControls2D(g, '進入店內', d < 125, function () { enterArcade(); });
}

function enterArcade() {
  gameState = 'arcade';
  playerX = -220;
  playerZ = 90;
  playerYaw = 0;
}

// ==========================================
// 6. 3D 電玩店內部（套用附圖 images.jpg）
// ==========================================
function drawArcade3D() {
  background('#38bdf8');
  let camZ = constrain(map(width, 360, 1440, 620, 470), 450, 680);
  camera(playerX * 0.4, -120, camZ, playerX * 0.4, 15, -40, 0, 1, 0);

  push();
  noStroke();
  if (arcadeBgImg) {
    texture(arcadeBgImg);
  } else {
    fill('#7dd3fc');
  }
  sphere(1300, 36, 24);
  pop();

  push();
  translate(0, -10, -220);
  noStroke();
  if (arcadeBgImg) {
    texture(arcadeBgImg);
  } else {
    fill('#bae6fd');
  }
  plane(960, 420);
  pop();

  push();
  translate(0, GROUND_Y + 4, 20);
  rotateX(HALF_PI);
  noStroke();
  fill(255, 255, 255, 210);
  plane(960, 620);
  pop();

  ARCADE_MACHINES.forEach(function (m) {
    push();
    translate(m.x, m.y, m.z);
    fill('#1e293b');
    stroke('#0f172a');
    strokeWeight(1);
    box(76, 130, 64);

    fill('#38bdf8');
    noStroke();
    box(66, 22, 68);

    fill('#0284c7');
    box(56, 40, 66);

    fill('#475569');
    box(82, 14, 34);
    fill('#ef4444');
    sphere(7);
    pop();
  });

  push();
  translate(playerX, playerY, playerZ);
  rotateY(playerYaw);
  drawRealisticCharacter3D(walkPhase, isWalking);
  pop();
}

function drawArcadeUI2D() {
  let g = overlay2D;
  let infoW = min(width - 155, 365);
  g.fill(15, 23, 42, 195);
  g.noStroke();
  g.rect(16, 16, infoW, 38, 10);
  g.fill('#ffffff');
  g.textAlign(LEFT, CENTER);
  g.textSize(clampVal(width * 0.013, 11.5, 14));
  g.text('走到任一 3D 機台前按 E 或點擊按鈕開始作答', 26, 35);

  drawBtn2D(g, width - 130, 16, 114, 36, '離開電玩店', false, function () {
    gameState = 'street';
    playerX = DOOR_POS.x;
    playerZ = DOOR_POS.z + 110;
  }, '#ffffff', '#0f172a', 13);

  let nearMachine = ARCADE_MACHINES.some(function (m) {
    return dist(playerX, playerZ, m.x, m.z + 55) < 115;
  });

  if (nearMachine) {
    drawBtn2D(g, width / 2 - 120, height * 0.68, 240, 44, '開始心理學挑戰 (按 E)', true, function () {
      startQuiz();
    }, '#2563eb', '#ffffff', 15);
  }

  drawTouchControls2D(g, '開始作答', nearMachine, function () { startQuiz(); });
}

// ==========================================
// 7. 3D 擬真人物模型
// ==========================================
function drawRealisticCharacter3D(phase, walking) {
  let bob = walking ? abs(sin(phase)) * -6 : sin(frameCount * 0.05) * -1.5;
  let swing = walking ? sin(phase) * 0.55 : 0;

  push();
  translate(0, bob, 0);
  noStroke();

  push();
  translate(-10, -42, 0);
  rotateX(swing);
  drawLimb3D(0, 21, 0, 11, 42, 12, BOTTOM_COLORS[custom.bottom], custom.bottom === 2 || custom.bottom === 4);
  drawShoe3D(0, 43, 4, SHOE_COLORS[custom.shoes]);
  pop();

  push();
  translate(10, -42, 0);
  rotateX(-swing);
  drawLimb3D(0, 21, 0, 11, 42, 12, BOTTOM_COLORS[custom.bottom], custom.bottom === 2 || custom.bottom === 4);
  drawShoe3D(0, 43, 4, SHOE_COLORS[custom.shoes]);
  pop();

  fill(BOTTOM_COLORS[custom.bottom]);
  if (custom.bottom === 2 || custom.bottom === 4) {
    push();
    translate(0, -46, 0);
    cylinder(24, 24, 20);
    pop();
  } else {
    push();
    translate(0, -48, 0);
    box(34, 18, 22);
    pop();
  }

  fill(TOP_COLORS[custom.top]);
  push();
  translate(0, -76, 0);
  box(38, 40, 24);
  pop();

  push();
  translate(-24, -92, 0);
  rotateX(-swing * 0.8);
  fill(TOP_COLORS[custom.top]);
  translate(0, 12, 0);
  box(10, 24, 10);
  fill('#f5d0b5');
  translate(0, 15, 0);
  sphere(5.5);
  pop();

  push();
  translate(24, -92, 0);
  rotateX(swing * 0.8);
  fill(TOP_COLORS[custom.top]);
  translate(0, 12, 0);
  box(10, 24, 10);
  fill('#f5d0b5');
  translate(0, 15, 0);
  sphere(5.5);
  pop();

  if (custom.bag === 1 || custom.bag === 2 || custom.bag === 4) {
    let bagCol = custom.bag === 1 ? '#f5f0e1' : custom.bag === 2 ? '#7f4f24' : '#ffafcc';
    push();
    translate(0, -78, -16);
    fill(bagCol);
    box(26, 30, 12);
    pop();
  } else if (custom.bag === 3) {
    push();
    translate(16, -66, 12);
    fill('#9c6644');
    box(14, 14, 10);
    pop();
  }

  fill('#f5d0b5');
  push();
  translate(0, -100, 0);
  cylinder(7, 12, 16);
  pop();

  push();
  translate(0, -122, 0);
  fill('#f5d0b5');
  sphere(22);

  let blinking = blinkTimer > 202;
  fill('#1e293b');
  if (blinking) {
    push();
    translate(8, -2, 20);
    box(6, 1.5, 2);
    pop();
    push();
    translate(-8, -2, 20);
    box(6, 1.5, 2);
    pop();
  } else {
    push();
    translate(8, -2, 20);
    sphere(3.2);
    pop();
    push();
    translate(-8, -2, 20);
    sphere(3.2);
    pop();
  }

  fill('#dc2626');
  push();
  translate(0, 7, 21);
  box(8, 2.5, 2);
  pop();

  drawHair3D(HAIR_COLORS[custom.hair]);

  if (custom.bag === 5) {
    fill('#f472b6');
    push();
    translate(0, -4, 0);
    rotateZ(HALF_PI);
    torus(24, 3, 12, 24);
    pop();
    push();
    translate(-24, -2, 0);
    box(6, 14, 14);
    pop();
    push();
    translate(24, -2, 0);
    box(6, 14, 14);
    pop();
  }

  pop();
  pop();
}

function drawLimb3D(x, y, z, w, h, d, col, isSkin) {
  push();
  translate(x, y, z);
  fill(isSkin ? '#f5d0b5' : col);
  box(w, h, d);
  pop();
}

function drawShoe3D(x, y, z, col) {
  push();
  translate(x, y, z);
  fill(col);
  box(12, 8, 18);
  pop();
}

function drawHair3D(col) {
  fill(col);
  push();
  translate(0, -6, -2);
  sphere(23.5);
  pop();

  if (custom.hair === 2) {
    push();
    translate(0, -6, -24);
    rotateX(-0.4);
    cone(10, 26, 16);
    pop();
  } else if (custom.hair === 3) {
    push();
    translate(-18, -20, -4);
    sphere(9);
    pop();
    push();
    translate(18, -20, -4);
    sphere(9);
    pop();
  } else if (custom.hair === 4) {
    push();
    translate(0, 8, -12);
    box(38, 34, 14);
    pop();
  }
}

// ==========================================
// 8. 3D 建築與樹木輔助函式
// ==========================================
function drawBuilding3D(x, groundY, z, w, h, d, wallCol, roofCol) {
  push();
  translate(x, groundY - h / 2, z);
  fill(wallCol);
  noStroke();
  box(w, h, d);

  translate(0, -h / 2 - 8, 0);
  fill(roofCol);
  box(w + 14, 16, d + 14);
  pop();
}

function drawTree3D(x, groundY, z) {
  push();
  translate(x, groundY, z);
  noStroke();
  fill('#78350f');
  push();
  translate(0, -35, 0);
  cylinder(8, 70, 14);
  pop();

  fill('#16a34a');
  push();
  translate(0, -82, 0);
  sphere(34);
  pop();
  pop();
}

// ==========================================
// 9. 響應式教育心理學問答與結算
// ==========================================
function startQuiz() {
  currentQ = 0;
  score = 0;
  selectedOpt = -1;
  showExplain = false;
  feedbackMsg = '';
  gameState = 'quiz';
}

function drawQuizUI2D() {
  let g = overlay2D;
  let cardW = min(width * 0.92, 760);
  let cardH = min(height * 0.86, 540);
  let cardX = (width - cardW) / 2;
  let cardY = (height - cardH) / 2;

  g.fill(255, 255, 255, 245);
  g.stroke('#93c5fd');
  g.strokeWeight(2);
  g.rect(cardX, cardY, cardW, cardH, 20);

  let qData = QUESTIONS[currentQ];
  let padX = clampVal(cardW * 0.04, 16, 32);
  let qFont = clampVal(cardW * 0.025, 14.5, 19);
  let optFont = clampVal(cardW * 0.019, 12.5, 14.5);

  g.noStroke();
  g.fill('#2563eb');
  g.textAlign(LEFT, CENTER);
  g.textSize(14);
  g.textStyle(BOLD);
  g.text(`第 ${currentQ + 1} / ${QUESTIONS.length} 題`, cardX + padX, cardY + 30);

  g.fill('#0f172a');
  g.textAlign(RIGHT, CENTER);
  g.text(`得分：${score} / ${QUESTIONS.length}`, cardX + cardW - padX, cardY + 30);

  g.fill('#0f172a');
  g.textAlign(LEFT, TOP);
  g.textSize(qFont);
  g.textStyle(BOLD);
  g.text(qData.q, cardX + padX, cardY + 54, cardW - padX * 2, 62);

  let optStartY = cardY + 122;
  let optAreaH = cardH - 135 - (showExplain ? 88 : 0);
  let optGap = optAreaH / 4;
  let optH = clampVal(optGap - 8, 34, 46);

  qData.options.forEach(function (optText, idx) {
    let oy = optStartY + idx * optGap;
    let bg = '#f1f5f9';
    let fg = '#1e293b';

    if (showExplain) {
      if (idx === qData.answer) {
        bg = '#22c55e';
        fg = '#ffffff';
      } else if (idx === selectedOpt && idx !== qData.answer) {
        bg = '#ef4444';
        fg = '#ffffff';
      }
    }

    drawBtn2D(g, cardX + padX, oy, cardW - padX * 2, optH, optText, false, function () {
      if (!showExplain) {
        selectedOpt = idx;
        showExplain = true;
        if (idx === qData.answer) {
          score++;
          feedbackMsg = '答對了！';
          spawnConfetti2D(width / 2, cardY + 95);
        } else {
          feedbackMsg = '再接再厲！解析：';
        }
      }
    }, bg, fg, optFont);
  });

  if (showExplain) {
    g.fill('#eff6ff');
    g.stroke('#bfdbfe');
    g.rect(cardX + padX, cardY + cardH - 104, cardW - padX * 2, 52, 10);
    g.noStroke();
    g.fill('#1e3a8a');
    g.textAlign(LEFT, TOP);
    g.textSize(12.5);
    g.textStyle(NORMAL);
    g.text(`${feedbackMsg} ${qData.explain}`, cardX + padX + 12, cardY + cardH - 96, cardW - padX * 2 - 24, 42);

    let nextLabel = currentQ < QUESTIONS.length - 1 ? '下一題 →' : '查看成績';
    drawBtn2D(g, cardX + cardW - padX - 140, cardY + cardH - 44, 140, 34, nextLabel, true, function () {
      if (currentQ < QUESTIONS.length - 1) {
        currentQ++;
        selectedOpt = -1;
        showExplain = false;
      } else {
        gameState = 'result';
      }
    }, '#2563eb', '#ffffff', 13.5);
  }
}

function drawResultUI2D() {
  let g = overlay2D;
  let cardW = min(width * 0.88, 520);
  let cardH = min(height * 0.72, 310);
  let cardX = (width - cardW) / 2;
  let cardY = (height - cardH) / 2;

  g.fill(255, 255, 255, 245);
  g.stroke('#93c5fd');
  g.strokeWeight(2);
  g.rect(cardX, cardY, cardW, cardH, 22);

  g.noStroke();
  g.fill('#0f172a');
  g.textAlign(CENTER, CENTER);
  g.textSize(26);
  g.textStyle(BOLD);
  g.text('挑戰完成！', width / 2, cardY + cardH * 0.2);

  g.fill('#2563eb');
  g.textSize(40);
  g.text(`${score} / ${QUESTIONS.length}`, width / 2, cardY + cardH * 0.42);

  g.fill('#475569');
  g.textSize(15);
  g.textStyle(NORMAL);
  let msg = score === QUESTIONS.length ? '太厲害了，教育心理學全對！' :
            score >= 4 ? '表現很棒，觀念很扎實！' : '不錯的開始，再挑戰一次吧！';
  g.text(msg, width / 2, cardY + cardH * 0.62);

  let btnW = min(145, (cardW - 56) / 2);
  drawBtn2D(g, width / 2 - btnW - 8, cardY + cardH - 54, btnW, 40, '再玩一次', true, function () {
    startQuiz();
  }, '#2563eb', '#ffffff', 14.5);

  drawBtn2D(g, width / 2 + 8, cardY + cardH - 54, btnW, 40, '回到電玩店', false, function () {
    gameState = 'arcade';
  }, '#e2e8f0', '#0f172a', 14.5);
}

// ==========================================
// 10. 移動控制、螢幕操控按鈕與彩帶
// ==========================================
function drawTouchControls2D(g, actionLabel, canAct, onAct) {
  let padSize = 42;
  let baseX = 24;
  let baseY = height - 118;

  // 左、右、上、下方向鍵
  drawHoldBtn2D(g, baseX, baseY + 42, padSize, padSize, '←', function (v) { touchMove.left = v; });
  drawHoldBtn2D(g, baseX + 84, baseY + 42, padSize, padSize, '→', function (v) { touchMove.right = v; });
  drawHoldBtn2D(g, baseX + 42, baseY, padSize, padSize, '↑', function (v) { touchMove.up = v; });
  drawHoldBtn2D(g, baseX + 42, baseY + 84, padSize, padSize, '↓', function (v) { touchMove.down = v; });

  // 右下角互動按鈕
  drawBtn2D(
    g,
    width - 134,
    height - 74,
    114,
    46,
    actionLabel,
    true,
    function () { if (canAct) onAct(); },
    canAct ? '#f59e0b' : '#94a3b8',
    canAct ? '#0f172a' : '#f8fafc',
    14
  );
}

function drawHoldBtn2D(g, x, y, w, h, label, setStateFn) {
  let isDown = mouseIsPressed && mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
  setStateFn(isDown);

  g.push();
  g.noStroke();
  g.fill(isDown ? 'rgba(37, 99, 235, 0.9)' : 'rgba(15, 23, 42, 0.72)');
  g.rect(x, y, w, h, 10);
  g.fill('#ffffff');
  g.textAlign(CENTER, CENTER);
  g.textSize(16);
  g.textStyle(BOLD);
  g.text(label, x + w / 2, y + h / 2 + 1);
  g.pop();
}

function update3DMovement() {
  let spd = 4.6;
  isWalking = false;
  let dx = 0;
  let dz = 0;

  if (keyIsDown(LEFT_ARROW) || keyIsDown(65) || touchMove.left) dx -= 1;
  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68) || touchMove.right) dx += 1;
  if (keyIsDown(UP_ARROW) || keyIsDown(87) || touchMove.up) dz -= 1;
  if (keyIsDown(DOWN_ARROW) || keyIsDown(83) || touchMove.down) dz += 1;

  if (dx !== 0 || dz !== 0) {
    let len = sqrt(dx * dx + dz * dz);
    playerX += (dx / len) * spd;
    playerZ += (dz / len) * spd;
    playerYaw = atan2(dx, dz);
    isWalking = true;
    walkPhase += 0.22;
  }

  playerX = constrain(playerX, -420, 420);
  playerZ = constrain(playerZ, -20, 220);
}

function keyPressed() {
  if (key === 'e' || key === 'E') {
    if (gameState === 'street') {
      let d = dist(playerX, playerZ, DOOR_POS.x, DOOR_POS.z + 95);
      if (d < 125) enterArcade();
    } else if (gameState === 'arcade') {
      let nearMachine = ARCADE_MACHINES.some(function (m) {
        return dist(playerX, playerZ, m.x, m.z + 55) < 115;
      });
      if (nearMachine) startQuiz();
    }
  }
}

function clampVal(val, minVal, maxVal) {
  return min(maxVal, max(minVal, val));
}

function drawBtn2D(g, x, y, w, h, label, isBold, onClick, bgHex, fgHex, txtSize) {
  let hover = mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
  g.push();
  g.noStroke();
  g.fill(hover ? lerpColor(color(bgHex), color('#0f172a'), 0.12) : color(bgHex));
  g.rect(x, y, w, h, 8);

  g.fill(fgHex);
  g.textAlign(CENTER, CENTER);
  g.textSize(txtSize);
  g.textStyle(isBold ? BOLD : NORMAL);
  g.text(label, x + w / 2, y + h / 2 + 1);
  g.pop();

  uiButtons.push({ x: x, y: y, w: w, h: h, onClick: onClick });
}

function mousePressed() {
  for (let i = uiButtons.length - 1; i >= 0; i--) {
    let b = uiButtons[i];
    if (mouseX >= b.x && mouseX <= b.x + b.w && mouseY >= b.y && mouseY <= b.y + b.h) {
      b.onClick();
      break;
    }
  }
}

function spawnConfetti2D(x, y) {
  const cols = ['#ffafcc', '#bde0fe', '#ffc8dd', '#cdb4db', '#facc15', '#4ade80'];
  for (let i = 0; i < 45; i++) {
    confetti.push({
      x: x,
      y: y,
      vx: random(-6, 6),
      vy: random(-9, -2),
      w: random(6, 11),
      h: random(4, 7),
      col: random(cols),
      life: 90
    });
  }
}

function updateAndDrawConfetti2D() {
  let g = overlay2D;
  for (let i = confetti.length - 1; i >= 0; i--) {
    let p = confetti[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.22;
    p.life--;
    g.noStroke();
    g.fill(p.col);
    g.rect(p.x, p.y, p.w, p.h, 2);
    if (p.life <= 0) confetti.splice(i, 1);
  }
}