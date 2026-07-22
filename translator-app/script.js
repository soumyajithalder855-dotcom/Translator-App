// ---------- Language list ----------
// code : display name
const LANGUAGES = {
  en: "English", hi: "Hindi", bn: "Bengali", es: "Spanish", fr: "French",
  de: "German", zh: "Chinese", ja: "Japanese", ko: "Korean", ar: "Arabic",
  ru: "Russian", pt: "Portuguese", it: "Italian", ta: "Tamil", te: "Telugu",
  mr: "Marathi", gu: "Gujarati", ur: "Urdu", tr: "Turkish", vi: "Vietnamese"
};

const fromSelect = document.getElementById("fromLang");
const toSelect = document.getElementById("toLang");
const sourceText = document.getElementById("sourceText");
const targetText = document.getElementById("targetText");
const sourceTag = document.getElementById("sourceTag");
const targetTag = document.getElementById("targetTag");
const charCount = document.getElementById("charCount");
const statusMsg = document.getElementById("statusMsg");
const translateBtn = document.getElementById("translateBtn");
const bridge = document.querySelector(".bridge");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const swapBtn = document.getElementById("swapBtn");

// ---------- Populate dropdowns ----------
function populateSelect(select, defaultCode) {
  Object.entries(LANGUAGES).forEach(([code, name]) => {
    const opt = document.createElement("option");
    opt.value = code;
    opt.textContent = name;
    if (code === defaultCode) opt.selected = true;
    select.appendChild(opt);
  });
}
populateSelect(fromSelect, "en");
populateSelect(toSelect, "hi");

function updateTags() {
  sourceTag.textContent = fromSelect.value.toUpperCase();
  targetTag.textContent = toSelect.value.toUpperCase();
}
updateTags();
fromSelect.addEventListener("change", updateTags);
toSelect.addEventListener("change", updateTags);

// ---------- Character counter ----------
sourceText.addEventListener("input", () => {
  charCount.textContent = `${sourceText.value.length} / 500`;
});

// ---------- Clear ----------
clearBtn.addEventListener("click", () => {
  sourceText.value = "";
  charCount.textContent = "0 / 500";
  targetText.textContent = "";
  statusMsg.textContent = "Ready";
  sourceText.focus();
});

// ---------- Swap languages ----------
swapBtn.addEventListener("click", () => {
  const from = fromSelect.value;
  const to = toSelect.value;
  fromSelect.value = to;
  toSelect.value = from;
  updateTags();

  const currentOutput = targetText.textContent;
  if (currentOutput) {
    sourceText.value = currentOutput;
    charCount.textContent = `${sourceText.value.length} / 500`;
    targetText.textContent = "";
  }
});

// ---------- Copy translation ----------
copyBtn.addEventListener("click", async () => {
  const text = targetText.textContent;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = original), 1200);
  } catch (err) {
    statusMsg.textContent = "Copy failed";
  }
});

// ---------- Translate (MyMemory API) ----------
async function translate() {
  const text = sourceText.value.trim();
  if (!text) {
    statusMsg.textContent = "Type something first";
    sourceText.focus();
    return;
  }

  const from = fromSelect.value;
  const to = toSelect.value;

  if (from === to) {
    targetText.textContent = text;
    statusMsg.textContent = "Same language";
    return;
  }

  setLoading(true);
  statusMsg.textContent = "Translating…";

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Network response was not OK");
    const data = await response.json();

    const translated = data?.responseData?.translatedText;
    if (!translated) throw new Error("No translation returned");

    targetText.textContent = translated;
    statusMsg.textContent = "Done";
  } catch (err) {
    statusMsg.textContent = "Couldn't translate — try again";
    console.error(err);
  } finally {
    setLoading(false);
  }
}

function setLoading(isLoading) {
  translateBtn.disabled = isLoading;
  translateBtn.classList.toggle("loading", isLoading);
  bridge.classList.toggle("animating", isLoading);
}

translateBtn.addEventListener("click", translate);

// Allow Ctrl+Enter / Cmd+Enter to translate from the textarea
sourceText.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    translate();
  }
});
