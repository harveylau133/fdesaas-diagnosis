const form = document.querySelector("#diagnosisForm");
const photoInput = document.querySelector("#photoInput");
const previewGrid = document.querySelector("#previewGrid");
const photoBlock = document.querySelector("#photoBlock");
const listingBlock = document.querySelector("#listingBlock");
const preopenBlock = document.querySelector("#preopenBlock");
const industryInput = document.querySelector("#industry");
const priceInput = document.querySelector("#price");
const productInput = document.querySelector("#product");
const painInput = document.querySelector("#pain");
const shopNameInput = document.querySelector("#shopName");
const shopAddressInput = document.querySelector("#shopAddress");
const listingUrlInput = document.querySelector("#listingUrl");
const openStageInput = document.querySelector("#openStage");
const planIdeaInput = document.querySelector("#planIdea");
const useApiInput = document.querySelector("#useApi");
const apiKeyInput = document.querySelector("#apiKey");
const baseUrlInput = document.querySelector("#baseUrl");
const modelNameInput = document.querySelector("#modelName");
const formStatus = document.querySelector("#formStatus");
const reportCard = document.querySelector("#reportCard");

const reportTitle = reportCard.querySelector("h2");
const scoreRing = document.querySelector("#scoreRing");
const accountType = document.querySelector("#accountType");
const insightLabel = document.querySelector("#insightLabel");
const visualInsight = document.querySelector("#visualInsight");
const sceneScore = document.querySelector("#sceneScore");
const personaScore = document.querySelector("#personaScore");
const leadScore = document.querySelector("#leadScore");
const topicList = document.querySelector("#topicList");
const scriptHook = document.querySelector("#scriptHook");

const industryMap = {
  "source-factory": {
    label: "源头工厂",
    account: "源头厂家老板信任型账号",
    angle: "工厂实拍 + 老板避坑 + 成本真相",
    topics: [
      "第一次找源头工厂，别一上来就问最低价",
      "为什么同样的产品，不同厂家报价能差一倍",
      "敢不敢让客户看车间，决定了账号信任感"
    ]
  },
  "local-store": {
    label: "本地门店",
    account: "门店场景成交型账号",
    angle: "到店场景 + 顾客问题 + 服务前后对比",
    topics: [
      "本地门店拍短视频，别只拍环境和优惠",
      "顾客进店前最想知道的 3 个问题",
      "这类服务为什么要拍前后对比，而不是拍广告"
    ]
  },
  service: {
    label: "服务行业",
    account: "专业顾问答疑型账号",
    angle: "客户误区 + 专业判断 + 低门槛咨询",
    topics: [
      "客户第一次咨询时，最容易问错的问题",
      "服务行业短视频要先建立判断标准",
      "为什么讲流程比讲优惠更容易获得信任"
    ]
  },
  equipment: {
    label: "设备建材",
    account: "高客单方案顾问型账号",
    angle: "参数避坑 + 案例拆解 + 报价逻辑",
    topics: [
      "买设备前，先搞清楚这 4 个参数",
      "高客单产品为什么不能只拍功能展示",
      "一份报价单里，真正影响成本的是这些地方"
    ]
  },
  beauty: {
    label: "美业健康",
    account: "案例信任与审美顾问型账号",
    angle: "真实案例 + 客户顾虑 + 专业建议",
    topics: [
      "美业账号别只拍结果，过程信任更重要",
      "客户第一次到店前最担心什么",
      "一个真实案例，胜过十条硬广介绍"
    ]
  }
};

const painCopy = {
  position: "你的核心问题不是内容少，而是账号身份没有先立住。",
  topics: "你的核心问题是缺少稳定选题系统，容易靠灵感更新。",
  script: "你的核心问题是有方向但缺少 3 秒钩子和中段留人结构。",
  lead: "你的核心问题是内容和成交路径断开，播放没有被承接成咨询。"
};

const stageCopy = {
  idea: "只有想法，还没选址",
  location: "已经选址，还没装修",
  renovation: "正在装修",
  trial: "即将试营业"
};

function isStaticPreview() {
  return window.location.hostname.endsWith("github.io");
}

function getDiagnosisMode() {
  return form.querySelector('input[name="diagnosisMode"]:checked').value;
}

function updateModeView() {
  const mode = getDiagnosisMode();
  photoBlock.hidden = mode !== "photos";
  listingBlock.hidden = false;
  preopenBlock.hidden = mode !== "preopen";
  insightLabel.textContent = mode === "photos" ? "资料识别结论" : "筹备获客初诊";
}

function renderPlaceholders() {
  previewGrid.innerHTML = "";
  for (let index = 0; index < 3; index += 1) {
    const placeholder = document.createElement("div");
    placeholder.className = "placeholder-thumb";
    placeholder.textContent = `资料 ${index + 1}`;
    previewGrid.appendChild(placeholder);
  }
}

function renderPreviews(files) {
  previewGrid.innerHTML = "";
  const selectedFiles = Array.from(files).slice(0, 3);

  if (!selectedFiles.length) {
    renderPlaceholders();
    return;
  }

  selectedFiles.forEach((file) => {
    const image = document.createElement("img");
    image.alt = "上传资料预览";
    image.src = URL.createObjectURL(file);
    image.onload = () => URL.revokeObjectURL(image.src);
    previewGrid.appendChild(image);
  });

  for (let index = selectedFiles.length; index < 3; index += 1) {
    const placeholder = document.createElement("div");
    placeholder.className = "placeholder-thumb";
    placeholder.textContent = `资料 ${index + 1}`;
    previewGrid.appendChild(placeholder);
  }
}

function scoreByInputs(industry, price, pain, photoCount) {
  const mode = getDiagnosisMode();
  const base = {
    scene: mode === "photos" ? 62 + Math.min(photoCount, 3) * 7 : 48,
    persona: pain === "position" ? 43 : 55,
    lead: pain === "lead" ? 38 : 52
  };

  if (mode === "photos") {
    base.scene += shopAddressInput.value.trim() ? 9 : 0;
    base.lead += listingUrlInput.value.trim() ? 6 : 0;
  }

  if (mode === "preopen") {
    base.persona += openStageInput.value === "trial" ? 8 : 3;
    base.lead += openStageInput.value === "idea" ? -4 : 3;
  }

  if (industry === "source-factory" || industry === "equipment") {
    base.scene += 8;
    base.lead += price === "enterprise" || price === "high" ? 4 : 0;
  }

  if (price === "enterprise") {
    base.lead -= 3;
    base.persona += 6;
  }

  const total = Math.round((base.scene * 0.36 + base.persona * 0.3 + base.lead * 0.34));
  return {
    scene: Math.min(base.scene, 96),
    persona: Math.min(base.persona, 91),
    lead: Math.min(base.lead, 88),
    total: Math.min(total, 94)
  };
}

function getFormContext() {
  const mode = getDiagnosisMode();
  const industry = industryInput.value;
  const price = priceInput.value;
  const pain = painInput.value;
  const product = productInput.value.trim() || "你的产品/服务";
  const config = industryMap[industry];
  const photoCount = photoInput.files.length;
  const shopName = shopNameInput.value.trim();
  const shopAddress = shopAddressInput.value.trim();
  const listingUrl = listingUrlInput.value.trim();
  const openStage = openStageInput.value;
  const planIdea = planIdeaInput.value.trim();

  return {
    mode,
    industry,
    price,
    pain,
    product,
    config,
    photoCount,
    shopName,
    shopAddress,
    listingUrl,
    openStage,
    planIdea
  };
}

function applyReport(report, context) {
  const fallbackScores = scoreByInputs(
    context.industry,
    context.price,
    context.pain,
    context.photoCount
  );
  const scores = report.scores || fallbackScores;
  const degree = Math.round((scores.total ?? fallbackScores.total) * 3.6);

  reportTitle.textContent = report.title;
  scoreRing.textContent = scores.total ?? fallbackScores.total;
  scoreRing.style.background = `radial-gradient(circle at center, #fff 0 56%, transparent 57%), conic-gradient(var(--teal) 0deg ${degree}deg, var(--mint) ${degree}deg 360deg)`;

  sceneScore.textContent = scores.scene ?? fallbackScores.scene;
  personaScore.textContent = scores.persona ?? fallbackScores.persona;
  leadScore.textContent = scores.lead ?? fallbackScores.lead;

  accountType.textContent = report.accountType;
  visualInsight.textContent = report.visualInsight;
  scriptHook.textContent = report.scriptHook;

  topicList.innerHTML = "";
  report.topics.forEach((topic) => {
    const item = document.createElement("li");
    item.textContent = topic;
    topicList.appendChild(item);
  });
}

function buildLocalReport(context) {
  const { industry, price, pain, product, config, photoCount, mode } = context;
  const stageText = stageCopy[context.openStage] || "筹备阶段";

  if (mode === "preopen") {
    const idea = context.planIdea || product;
    return {
      title: `${config.label}筹备期起盘报告`,
      accountType: `你适合做“筹备过程记录 + 老板决策型账号”。现在处于「${stageText}」，最值钱的内容不是成品展示，而是把为什么做、怎么选、怎么避坑讲清楚。`,
      visualInsight: `筹备期没有完整现场也能拍。可以先拍选址判断、装修进度、产品打样、菜单/服务设计、老板踩坑和开业倒计时，提前积累同城第一批种子用户。`,
      topics: [
        `还没开业，我为什么决定做${idea}`,
        `新店装修前，最不能省的 3 个地方`,
        `开业前先拍短视频，不是为了热闹，是为了提前蓄客`
      ],
      scriptHook: `简版钩子：店还没装好，反而是最适合开始拍的时候。完整开业预热脚本和蓄客 SOP 进入 FDESaaS 解锁。`,
      scores: scoreByInputs(industry, price, pain, photoCount)
    };
  }

  return {
    title: `${config.label}初诊报告`,
    accountType: `你更适合做“${config.account}”。如果老板过去没做过短视频，第一步不是硬拍广告，而是先把老板身份、客户痛点和选择理由讲清楚。${painCopy[pain]}后续需要用系统把定位、选题、脚本和转化链路连续跑起来。`,
    visualInsight:
      photoCount > 0
        ? "资料已进入诊断流程。系统会结合截图/照片判断地址、商圈、点评信息、产品线索、老板 IP 切入点和可用于获客的信任素材。"
        : "你还没有上传资料。可以上传大众点评截图、地址截图、地图截图、竞品截图，或切换到地址/筹备模式填写信息。",
    topics: config.topics,
    scriptHook: `简版钩子：老板第一次做短视频，别急着拍广告。先用一条视频讲清楚你是谁、为什么做${product}、客户为什么该信你。完整口播、分镜和成交话术进入 FDESaaS 后解锁。`,
    scores: scoreByInputs(industry, price, pain, photoCount)
  };
}

function setStatus(message, isError = false) {
  formStatus.textContent = message;
  formStatus.classList.toggle("is-error", isError);
}

function normalizeBaseUrl(value) {
  return value.trim().replace(/,+$/, "").replace(/\/+$/, "");
}

function saveApiConfig() {
  localStorage.setItem("fdesaas_base_url", normalizeBaseUrl(baseUrlInput.value));
  localStorage.setItem("fdesaas_model_name", modelNameInput.value.trim());
}

function loadApiConfig() {
  baseUrlInput.value = localStorage.getItem("fdesaas_base_url") || "https://xiaoji.baziapi.site/v1";
  modelNameInput.value = localStorage.getItem("fdesaas_model_name") || "gpt-5.5";
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function resizeImage(file, maxSide = 1280, quality = 0.82) {
  const dataUrl = await fileToDataUrl(file);
  const image = new Image();

  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
    image.src = dataUrl;
  });

  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  if (scale === 1 && file.size < 900000) return dataUrl;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

function extractJson(text) {
  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("接口返回不是 JSON 格式");
  return JSON.parse(cleaned.slice(start, end + 1));
}

function clampScore(value, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(0, Math.min(100, Math.round(number)));
}

function normalizeAiReport(aiReport, context) {
  const local = buildLocalReport(context);
  const topics = Array.isArray(aiReport.topics) && aiReport.topics.length
    ? aiReport.topics.slice(0, 3).map(String)
    : local.topics;

  return {
    title: aiReport.title || local.title,
    accountType: aiReport.accountType || local.accountType,
    visualInsight: aiReport.visualInsight || local.visualInsight,
    topics,
    scriptHook: aiReport.scriptHook || local.scriptHook,
    scores: {
      total: clampScore(aiReport.scores?.total, local.scores.total),
      scene: clampScore(aiReport.scores?.scene, local.scores.scene),
      persona: clampScore(aiReport.scores?.persona, local.scores.persona),
      lead: clampScore(aiReport.scores?.lead, local.scores.lead)
    }
  };
}

async function callVisionApi(context) {
  const apiKey = apiKeyInput.value.trim();
  const baseUrl = normalizeBaseUrl(baseUrlInput.value);
  const model = modelNameInput.value.trim() || "gpt-5.5";
  const files = Array.from(photoInput.files).slice(0, 3);

  if (context.mode === "photos" && !files.length) throw new Error("请至少上传 1 张资料截图/照片，或切换到地址/筹备模式");

  saveApiConfig();
  setStatus(context.mode === "photos" ? "正在压缩资料并调用识别..." : "正在调用开店获客诊断...");

  const imageUrls = context.mode === "photos"
    ? await Promise.all(files.map((file) => resizeImage(file)))
    : [];
  const imageBlocks = imageUrls.map((url) => ({
    type: "image_url",
    image_url: { url }
  }));

  const prompt = [
    "你是 FDESaaS 商家短视频诊断系统的前端初诊模型。",
    "请根据用户提供的大众点评截图、地址截图、地图截图、竞品截图、现场照片、地址/点评文字信息或筹备信息，输出适合前端钩子引流的免费初诊报告。",
    "免费报告只给诊断感、危机感和方向，不要给完整 30 天方案、完整分镜或完整成交 SOP。",
    "报告要自然引导用户进入 FDESaaS 深度系统，不要写得像普通 AI 脚本生成器。",
    "如果没有门店现场照片，不能说无法诊断。截图、地址、点评、竞品信息都可以作为诊断资料，要基于这些信息做老板 IP 和开店短视频起盘判断。",
    "如果用户上传了图片，你必须先判断图片类型：现场门店/产品图、大众点评截图、地图地址截图、竞品截图、聊天/资料截图，或混合资料。然后再输出诊断。",
    "",
    `资料类型：${context.mode === "photos" ? "上传了资料图片，请自行识别是现场图、点评截图、地址截图、地图截图、竞品截图还是混合资料" : "还在筹备，可能未装修或没有图片"}`,
    `行业：${context.config.label}`,
    `产品/服务：${context.product}`,
    `客单价：${priceInput.selectedOptions[0].textContent}`,
    `当前痛点：${painInput.selectedOptions[0].textContent}`,
    `店名/项目名：${context.shopName || "未填写"}`,
    `地址/商圈：${context.shopAddress || "未填写"}`,
    `大众点评/竞品信息：${context.listingUrl || "未填写"}`,
    `筹备阶段：${stageCopy[context.openStage] || "未填写"}`,
    `筹备想法：${context.planIdea || "未填写"}`,
    "",
    "请严格返回 JSON，不要 markdown，不要解释。字段如下：",
    "{",
    '  "title": "例如：设备建材初诊报告",',
    '  "accountType": "账号类型、定位建议和为什么需要系统化承接，120 字以内",',
    '  "visualInsight": "基于点评截图、地址截图、现场照片或筹备信息判断老板IP切入点、商圈机会、预热切入点，120 字以内",',
    '  "topics": ["只给3条方向型选题", "第二条", "第三条"],',
    '  "scriptHook": "只给一条简版脚本钩子，80 字以内，结尾引导进入 FDESaaS",',
    '  "scores": { "total": 0-100, "scene": 0-100, "persona": 0-100, "lead": 0-100 }',
    "}"
  ].join("\n");

  const requestBody = {
    model,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: prompt },
          ...imageBlocks
        ]
      }
    ],
    temperature: 0.35
  };

  const proxyResponse = await fetch("/api/vision-diagnosis", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(requestBody)
  });

  let response = proxyResponse;
  if (!proxyResponse.ok && apiKey) {
    setStatus("服务端代理不可用，正在尝试本地直连接口...");
    response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(requestBody)
    });
  }

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`接口请求失败：${response.status} ${errorText.slice(0, 160)}`);
  }

  const result = await response.json();
  const text = result.choices?.[0]?.message?.content;
  if (!text) throw new Error("接口没有返回可解析的诊断内容");
  return normalizeAiReport(extractJson(text), context);
}

async function buildReport(event) {
  event.preventDefault();
  const context = getFormContext();
  const submitButton = form.querySelector("button");

  submitButton.disabled = true;
  submitButton.textContent = "正在生成诊断...";
  setStatus(useApiInput.checked ? "准备调用资料识别..." : "正在生成演示报告...");

  try {
    const shouldUseApi = useApiInput.checked && !(isStaticPreview() && !apiKeyInput.value.trim());
    const report = shouldUseApi
      ? await callVisionApi(context)
      : buildLocalReport(context);
    applyReport(report, context);
    if (shouldUseApi) {
      setStatus("识别完成，已生成真实初诊报告。");
    } else if (isStaticPreview()) {
      setStatus("线上静态预览已生成演示报告；真实识别需要部署后端代理。");
    } else {
      setStatus("已生成演示报告。");
    }
  } catch (error) {
    applyReport(buildLocalReport(context), context);
    setStatus(`${error.message}。已先回退生成演示报告。`, true);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "生成免费初诊报告";
  }
}

photoInput.addEventListener("change", (event) => {
  renderPreviews(event.target.files);
});

form.addEventListener("submit", buildReport);
form.querySelectorAll('input[name="diagnosisMode"]').forEach((input) => {
  input.addEventListener("change", updateModeView);
});

loadApiConfig();
updateModeView();
renderPlaceholders();
