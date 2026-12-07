/* =========================================================
   БЛОК 3 — интерактивный тренажёр
   Данные, проверка, сохранение прогресса
   ========================================================= */

const VARIANTS = [
  {
    id: "v1",
    title: "Вариант 1",
    sections: [
      {
        id: "rise",
        title: "RISE / RAISE / INCREASE",
        hint: "Выбери нужную форму глагола.",
        items: [
          {type: "select", text: "He {} his hand every time the teacher asks a question.", options: ["raises", "rises", "increases"], answers: ["raises"]},
          {type: "select", text: "The sun {} in the east every morning.", options: ["rises", "raises", "increases"], answers: ["rises"]},
          {type: "select", text: "We are trying to {} money for the school library.", options: ["raise", "rise", "increase"], answers: ["raise"]},
          {type: "select", text: "Farmers in this region {} cattle for a living.", options: ["raise", "rise", "increase"], answers: ["raise"]},
          {type: "select", text: "Prices have {} sharply this year due to inflation.", options: ["risen", "raised", "rising"], answers: ["risen"]},
          {type: "select", text: "The population is {} rapidly in urban areas.", options: ["increasing", "raising", "risen"], answers: ["increasing"]},
          {type: "select", text: "Sales have {} by 20% since last quarter.", options: ["increased", "raised", "increasing"], answers: ["increased"]},
          {type: "select", text: "He {} from his chair to greet the guests.", options: ["rose", "raised", "risen"], answers: ["rose"]},
          {type: "select", text: "The company plans to {} its production next year.", options: ["increase", "rise", "risen"], answers: ["increase"]},
          {type: "select", text: "She has {} kids who are now successful professionals.", options: ["raised", "risen", "rose"], answers: ["raised"]},
          {type: "select", text: "They have significantly {} the budget for education.", options: ["increased", "risen", "rising"], answers: ["increased"]},
          {type: "select", text: "The teacher {} an important question during the meeting.", options: ["raised", "rose", "risen"], answers: ["raised"]},
          {type: "select", text: "Smoke was {} from the chimney.", options: ["rising", "raising", "risen"], answers: ["rising"]}
        ]
      },
      {
        id: "prepositions",
        title: "PREPOSITIONS (B1–B3)",
        hint: "Впиши предлог. В некоторых заданиях нужны два слова. Если предлог не нужен, поставь «-».",
        items: [
          {type: "text", text: "The new policy had a positive effect {} the economy.", answers: ["on"]},
          {type: "text", text: "Fast driving can lead {} terrible accidents.", answers: ["to"]},
          {type: "text", text: "I can't put {} this noise anymore.", answers: ["up with"]},
          {type: "text", text: "She has a natural talent {} drawing landscapes.", answers: ["for"]},
          {type: "text", text: "The security guard prevented us {} entering the building.", answers: ["from"]},
          {type: "text", text: "We must prevent him {} making a mistake.", answers: ["from"]},
          {type: "text", text: "The doctor tried to find the cause {} the infection.", answers: ["of"]},
          {type: "text", text: "She has been {} a lot of pressure recently.", answers: ["under"]},
          {type: "text", text: "He paid me a compliment {} my cooking.", answers: ["on"]},
          {type: "text", text: "The heavy rain resulted {} the cancellation of the match.", answers: ["in"]},
          {type: "text", text: "Social media has a huge impact {} teenagers today.", answers: ["on"]},
          {type: "text", text: "I need some advice {} how to fix this computer.", answers: ["on"]},
          {type: "text", text: "I will limit my answer {} three main points.", answers: ["to"]},
          {type: "text", text: "The manager refused to comment {} the recent scandal.", answers: ["on"]},
          {type: "text", text: "Bad weather caused {} a lot of damage to the village.", answers: ["-"]}
        ]
      },
      {
        id: "word-formation-1",
        title: "WORD FORMATION (1–9)",
        hint: "Образуй нужную часть речи от слова в скобках.",
        items: [
          {type: "text", text: "Factory waste has already {} the local wildlife and destroyed their natural habitat.", hint: "DANGER", answers: ["endangered"]},
          {type: "text", text: "The writer used many {} adjectives to paint a picture in our minds.", hint: "DESCRIBE", answers: ["descriptive"]},
          {type: "text", text: "The {} number of cars in the city center causes heavy traffic jams every morning.", hint: "INCREASE", answers: ["increasing"]},
          {type: "text", text: "Please write a short {} of your hometown for the school magazine.", hint: "DESCRIBE", answers: ["description"]},
          {type: "text", text: "It is {} to leave medicines within reach of small children.", hint: "DANGER", answers: ["dangerous"]},
          {type: "text", text: "The police found the suspect in all the {} of stolen jewelry.", hint: "POSSESS", answers: ["possessions"]},
          {type: "text", text: "It is becoming {} difficult to find a quiet place to study these days.", hint: "INCREASE", answers: ["increasingly"]},
          {type: "text", text: "The giant panda is an {} species, so we must protect its natural habitat.", hint: "DANGER", answers: ["endangered"]},
          {type: "text", text: "The new management policy led to an {} level of productivity in the company.", hint: "INCREASE", answers: ["increasing"]}
        ]
      },
      {
        id: "b7-b8",
        title: "B7–B8 · ОДНО СЛОВО — ДВА ПРЕДЛОЖЕНИЯ",
        hint: "Одно и то же слово подходит в оба предложения. Впиши его один раз в общее поле.",
        items: [
          {
            type: "pair",
            text: "At first the interview was very tense, but then John {} a joke, and after that the atmosphere was more relaxing.",
            text2: "She admitted that she had {} a lie to protect her sister.",
            answers: ["told"]
          },
          {
            type: "pair",
            text: "Max always {} careful attention to what is being told to him.",
            text2: "It isn't often she {} her employees compliments, so you should really feel proud.",
            answers: ["pays"]
          },
          {
            type: "pair",
            text: "Who {} the financial decisions in your company?",
            text2: "It {} a change to read some good news for once.",
            answers: ["makes"]
          },
          {
            type: "pair",
            text: "I am {} for a talented graphic designer to redesign my site.",
            text2: "We are {} forward to hearing from you shortly.",
            answers: ["looking"]
          },
          {
            type: "pair",
            text: "It's important to be calm and have common {}.",
            text2: "Why did she do a thing like that? It doesn't seem to make {}.",
            answers: ["sense"]
          }
        ]
      }
    ]
  },
  {
    id: "v2",
    title: "Вариант 2",
    sections: [
      {
        id: "tenses",
        title: "TENSES (1–7)",
        hint: "Раскрой скобки, поставив глагол в нужную форму.",
        items: [
          {type: "text", text: "The thing is that I {} unwell for a few days.", hint: "feel", answers: ["have been feeling", "have felt"]},
          {type: "text", text: "I was frustrated and disappointed, as I {} arrangements to take time off from work and rearrange my schedule to accommodate the visit.", hint: "make", answers: ["had made"]},
          {type: "text", text: "However, when I arrived at the clinic, I {} that my appointment had been scheduled for the following week.", hint: "tell", answers: ["was told"]},
          {type: "text", text: "They are sold at much lower prices than originals, and when customers choose between them, they {} to buy the cheaper of the two.", hint: "tempt", answers: ["are tempted"]},
          {type: "text", text: "Experts {} increasingly worried about this problem.", hint: "become", answers: ["are becoming"]},
          {type: "text", text: "It's thought that a Chinese woman {} recently because of a fake charger.", hint: "die", answers: ["died"]},
          {type: "text", text: "Even though Beethoven lived 200 years ago, his music {} incredibly popular.", hint: "remain", answers: ["remains"]}
        ]
      },
      {
        id: "a5-a8",
        title: "A5–A8 · ВЫБЕРИ ПРАВИЛЬНЫЙ ВАРИАНТ",
        hint: "Выбери один правильный ответ.",
        items: [
          {
            type: "radio",
            text: "He has to work {} in this new job than he used to in his old one.",
            options: ["the hardest", "more hardly", "much more harder", "a lot harder", "far more hardly"],
            answers: ["a lot harder"]
          },
          {
            type: "radio",
            text: "For {} time, I told you to stop making a mess.",
            options: ["thousand", "thousands", "thousand of", "thousands of", "the thousandth"],
            answers: ["the thousandth"]
          }
        ]
      },
      {
        id: "b4-b6",
        title: "B4–B6 · ВОПРОСИТЕЛЬНЫЕ И ОТНОСИТЕЛЬНЫЕ СЛОВА",
        hint: "Впиши подходящее вопросительное или относительное слово.",
        items: [
          {type: "text", text: "{} is she? – She is a medical nurse.", answers: ["What"]},
          {type: "text", text: "{} is no need to take a taxi. The weather is fine.", answers: ["There"]},
          {type: "text", text: "Maurice Gatsonides was a Dutch rally driver {} invented the speed cameras which you can see on motorways.", answers: ["who"]},
          {type: "text", text: "He was interested in a historical town the inhabitants of {} had played a significant role in the region's founding.", answers: ["which"]},
          {type: "text", text: "{} you need is something that makes you smarter and helps you remember better – a piece of chocolate.", answers: ["What"]},
          {type: "text", text: "{} did you meet yesterday with?", answers: ["Who"]},
          {type: "text", text: "The book, from {} I took this information, is reliable.", answers: ["which"]},
          {type: "text", text: "{} is the weather like today?", answers: ["What"]},
          {type: "text", text: "{} is he? – He is my elder brother.", answers: ["Who"]},
          {type: "text", text: "{} flowers do you like?", answers: ["What"]},
          {type: "text", text: "{} tea would you like: green or black?", answers: ["Which"]},
          {type: "text", text: "{} of you can help me?", answers: ["Which"]}
        ]
      },
      {
        id: "word-formation-2",
        title: "WORD FORMATION (10–15)",
        hint: "Образуй нужную часть речи от слова в скобках.",
        items: [
          {type: "text", text: "If we don't stop polluting the ocean, we will {} marine life.", hint: "DANGER", answers: ["endanger"]},
          {type: "text", text: "Her history essay was highly {} and full of vivid details.", hint: "DESCRIBE", answers: ["descriptive"]},
          {type: "text", text: "Crossing this river during a storm is extremely {}.", hint: "DANGER", answers: ["dangerous"]},
          {type: "text", text: "The weather is getting {} cold as we approach the end of November.", hint: "INCREASE", answers: ["increasingly"]},
          {type: "text", text: "The police are looking for a man who matches this exact {}.", hint: "DESCRIBE", answers: ["description"]},
          {type: "text", text: "Having a large {} of rare books doesn't mean you have actually read them all.", hint: "POSSESS", answers: ["possession"]}
        ]
      },
      {
        id: "extra",
        title: "ЛИШНЕЕ СЛОВО",
        hint: "Впиши лишнее слово. В одном предложении их два — для них даны два отдельных поля, порядок не важен.",
        items: [
          {
            type: "extra",
            text: "The sensation of getting into the sky and watching the ground fall away beneath us was such truly unforgettable.",
            answers: ["such"]
          },
          {
            type: "extra",
            text: "When it was time to land, I felt a slight jolt as we touched down, and my heart thrilled with the first flight either.",
            answers: ["either"]
          },
          {
            type: "extra",
            text: "The flight attendants provided excellent service, and the in-flight entertainment was helped to pass the time.",
            answers: ["was"]
          },
          {
            type: "extra",
            text: "I just treated myself to by far the best coffee what I've ever had, and it was nowhere near as expensive as my usual coffee shop!",
            answers: ["what"]
          },
          {
            type: "extra",
            text: "If customers want to take them advantage of the free Wi-Fi, there's another penny.",
            answers: ["them"]
          },
          {
            type: "extra",
            text: "These ongoing disagreements show just how complex and such challenging it is to create a system that have truly serves the needs of learners.",
            note: "2 лишних слова",
            slots: 2,
            answers: ["such", "have"]
          },
          {
            type: "extra",
            text: "The challenge is finding a balance that prepares students for the future while it also developing their individual talents.",
            answers: ["it"]
          }
        ]
      }
    ]
  }
];

/* ---------- стабильные id ---------- */

VARIANTS.forEach(variant => {
  variant.sections.forEach(section => {
    section.items.forEach((item, index) => {
      item.id = variant.id + "-" + section.id + "-" + index;
    });
  });
});

const STORAGE_KEY = "block3-trainer.v1";
const OK_COLOR = "#2e7d32";
const ERR_COLOR = "#c62828";

const emptyStore = () => ({v: 1, answers: {}, scores: {}, checked: {}});

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const data = JSON.parse(raw);
    const scores = data && typeof data.scores === "object" && data.scores ? data.scores : {};
    const checked = data && typeof data.checked === "object" && data.checked ? data.checked : {};
    Object.keys(scores).forEach(key => {
      if (!(key in checked)) checked[key] = true;
    });
    return {
      v: 1,
      answers: data && typeof data.answers === "object" && data.answers ? data.answers : {},
      scores,
      checked
    };
  } catch (error) {
    return emptyStore();
  }
}

let store = loadStore();

/* ---------- утилиты ---------- */

const norm = value => String(value == null ? "" : value)
  .toLowerCase()
  .replace(/[’‘`]/g, "'")
  .replace(/[–—]/g, "-")
  .replace(/\s+/g, " ")
  .trim()
  .replace(/[.,!?;:]+$/, "");

const esc = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const variantById = id => VARIANTS.find(variant => variant.id === id);

const sectionItems = variant => variant.sections.reduce((all, section) => all.concat(section.items), []);

const itemElement = item => document.querySelector(`.task-item[data-item-id="${item.id}"]`);

function isCorrect(value, answers) {
  const normalized = norm(value);
  return normalized !== "" && answers.some(answer => norm(answer) === normalized);
}

function removePhrase(tokens, phrase) {
  for (let i = 0; i <= tokens.length - phrase.length; i++) {
    if (phrase.every((word, index) => tokens[i + index] === word)) {
      tokens.splice(i, phrase.length);
      return true;
    }
  }
  return false;
}

function isWordsAnswerCorrect(value, answers) {
  const tokens = norm(value).replace(/[,;]+/g, " ").split(/\s+/).filter(Boolean);
  const expected = answers.map(answer => norm(answer).split(/\s+/).filter(Boolean));
  for (const phrase of expected) {
    if (!removePhrase(tokens, phrase)) return false;
  }
  return tokens.length === 0;
}

function extraKeys(item) {
  return item.slots === 2 ? [item.id + "-1", item.id + "-2"] : [item.id];
}

function extraInputs(item, el) {
  return extraKeys(item)
    .map(key => el.querySelector(`input[type="text"][data-key="${key}"]`))
    .filter(Boolean);
}

function answerText(item) {
  if (item.answers.length === 1) return item.answers[0];
  if (item.type === "extra") return item.answers.join(", ");
  return item.answers.join(" / ");
}

function migratePairAnswers() {
  let changed = false;
  VARIANTS.forEach(variant => {
    variant.sections.forEach(section => {
      section.items.forEach(item => {
        if (item.type !== "pair") return;
        const oldA = item.id + "-a";
        const oldB = item.id + "-b";
        const candidates = [store.answers[oldA], store.answers[oldB]]
          .filter(value => typeof value === "string" && value.trim() !== "");
        if (store.answers[item.id] == null && candidates.length) {
          const first = norm(candidates[0]);
          if (candidates.every(value => norm(value) === first)) {
            store.answers[item.id] = candidates[0];
            changed = true;
          }
        }
        delete store.answers[oldA];
        delete store.answers[oldB];
      });
    });
  });
  if (changed) persist(false);
}

function migrateExtraAnswers() {
  let changed = false;
  VARIANTS.forEach(variant => {
    variant.sections.forEach(section => {
      section.items.forEach(item => {
        if (item.type !== "extra" || item.slots !== 2) return;
        const keys = extraKeys(item);
        const hasNewAnswers = keys.some(key => store.answers[key] != null);
        const old = store.answers[item.id];
        if (!hasNewAnswers && old != null) {
          const values = (Array.isArray(old) ? old.join(" ") : String(old))
            .replace(/[,;]+/g, " ")
            .split(/\s+/)
            .filter(Boolean);
          if (values.length >= keys.length) {
            keys.forEach((key, index) => {
              store.answers[key] = values[index];
            });
            changed = true;
          }
        }
        delete store.answers[item.id];
      });
    });
  });
  if (changed) persist(false);
}

/* ---------- сохранение ---------- */

let saveTimer = null;
let statusTimer = null;

function setStatus(text, isError) {
  const el = document.getElementById("saveState");
  if (!el) return;
  el.classList.toggle("error", !!isError);
  el.innerHTML = isError ? esc(text) : '<span class="dot"></span>' + esc(text);
  clearTimeout(statusTimer);
  if (!isError) {
    statusTimer = setTimeout(() => {
      el.classList.remove("error");
      el.innerHTML = '<span class="dot"></span>Автосохранение включено';
    }, 1800);
  }
}

function persist(showStatus) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    if (showStatus) setStatus("Сохранено");
  } catch (error) {
    setStatus("Не удалось сохранить", true);
  }
}

function queueSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => persist(true), 300);
}

/* ---------- разметка ---------- */

function inputHtml(key, label, placeholder) {
  return `<input type="text" data-key="${key}" aria-label="${esc(label)}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder || "...")}">`;
}

function withInput(text, key, label, placeholder) {
  const parts = text.split("{}");
  if (parts.length < 2) return text;
  return parts[0] + inputHtml(key, label, placeholder) + parts.slice(1).join("");
}

function withGap(text) {
  return text.replace("{}", '<span class="gap">?</span>');
}

function selectHtml(item) {
  const options = ['<option value="">— выбери —</option>']
    .concat(item.options.map(option => `<option value="${esc(option)}">${esc(option)}</option>`))
    .join("");
  return `<select data-key="${item.id}" aria-label="Выбери вариант">${options}</select>`;
}

function radioHtml(item) {
  return `<div class="radio-group">${item.options.map(option => `
    <label><input type="radio" name="radio-${item.id}" data-key="${item.id}" value="${esc(option)}"> <span>${esc(option)}</span></label>
  `).join("")}</div>`;
}

function multiHtml(item) {
  return `<div class="check-group">${item.options.map(option => `
    <label><input type="checkbox" data-key="${item.id}" value="${esc(option)}"> <span>${esc(option)}</span></label>
  `).join("")}</div>`;
}

function renderItem(item, index) {
  const number = index + 1;
  const hint = item.hint ? ` <span class="hint-word">${esc(item.hint)}</span>` : "";
  const note = item.note ? ` <span class="hint-word">${esc(item.note)}</span>` : "";
  const feedback = '<div class="feedback" aria-live="polite"></div>';

  if (item.type === "text") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${withInput(item.text, item.id, "Пропущенное слово", item.placeholder)}${hint}${note}</div>
      ${feedback}
    </div>`;
  }

  if (item.type === "select") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${item.text.replace("{}", selectHtml(item))}${hint}${note}</div>
      ${feedback}
    </div>`;
  }

  if (item.type === "radio") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${item.text.replace("{}", '<span class="gap">?</span>')}${hint}${note}</div>
      ${radioHtml(item)}
      ${feedback}
    </div>`;
  }

  if (item.type === "multi") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${item.text}${hint}${note}</div>
      ${multiHtml(item)}
      ${feedback}
    </div>`;
  }

  if (item.type === "pair") {
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="pair">
        <div class="task-text">${number}a. ${withGap(item.text)}</div>
        <div class="task-text">${number}b. ${withGap(item.text2)}</div>
      </div>
      <div class="answer-line">
        <label>Общее слово ${inputHtml(item.id, "Общее слово для обоих предложений", "одно слово")}</label>
      </div>
      ${feedback}
    </div>`;
  }

  if (item.type === "extra") {
    const keys = extraKeys(item);
    const fields = keys.map((key, index) => {
      const label = keys.length === 2
        ? (index === 0 ? "1-е лишнее слово" : "2-е лишнее слово")
        : "Лишнее слово";
      return `<label>${label} ${inputHtml(key, label, item.placeholder || "слово")}</label>`;
    }).join("");
    return `<div class="task-item" data-item-id="${item.id}">
      <div class="task-text">${number}. ${item.text}${hint}${note}</div>
      <div class="answer-line">
        ${fields}
      </div>
      ${feedback}
    </div>`;
  }

  return "";
}

function renderAll() {
  VARIANTS.forEach(variant => {
    const root = document.getElementById(variant.id + "-sections");
    root.innerHTML = variant.sections.map(section => `
      <section class="section-block" id="${variant.id}-${section.id}">
        <h3 class="section">${esc(section.title)}</h3>
        ${section.hint ? `<p class="section-hint">${esc(section.hint)}</p>` : ""}
        <div class="section-items">
          ${section.items.map((item, index) => renderItem(item, index)).join("")}
        </div>
      </section>
    `).join("");
  });
}

/* ---------- восстановление ответов ---------- */

function restoreAnswers() {
  document.querySelectorAll("[data-key]").forEach(el => {
    const value = store.answers[el.dataset.key];
    if (value == null) return;
    if (el.type === "checkbox") {
      el.checked = Array.isArray(value) && value.includes(el.value);
    } else if (el.type === "radio") {
      el.checked = el.value === value;
    } else {
      el.value = Array.isArray(value) ? value.join(", ") : value;
    }
  });
}

/* ---------- проверка ---------- */

function checkItem(item) {
  const el = itemElement(item);
  if (!el) return false;

  if (item.type === "text") {
    const input = el.querySelector('input[type="text"]');
    return !!input && isCorrect(input.value, item.answers);
  }

  if (item.type === "pair") {
    const input = el.querySelector('input[type="text"]');
    return !!input && isCorrect(input.value, item.answers);
  }

  if (item.type === "extra") {
    const inputs = extraInputs(item, el);
    const values = inputs.map(input => input.value).join(" ");
    return inputs.length === extraKeys(item).length
      && inputs.every(input => input.value.trim() !== "")
      && isWordsAnswerCorrect(values, item.answers);
  }

  if (item.type === "select") {
    const select = el.querySelector("select");
    return !!select && isCorrect(select.value, item.answers);
  }

  if (item.type === "radio") {
    const checked = el.querySelector('input[type="radio"]:checked');
    return !!checked && isCorrect(checked.value, item.answers);
  }

  if (item.type === "multi") {
    const selected = Array.from(el.querySelectorAll('input[type="checkbox"]:checked'))
      .map(input => norm(input.value))
      .sort();
    const expected = item.answers.map(answer => norm(answer)).sort();
    return selected.length === expected.length && selected.every((value, index) => value === expected[index]);
  }

  return false;
}

function clearItemMarks(el) {
  if (!el) return;
  el.classList.remove("correct", "wrong");
  const feedback = el.querySelector(".feedback");
  if (feedback) {
    feedback.className = "feedback";
    feedback.textContent = "";
  }
  el.querySelectorAll("input, select, label").forEach(control => {
    control.classList.remove("right", "wrong", "wrong-choice");
    if (control.tagName === "INPUT" || control.tagName === "SELECT") {
      control.style.borderColor = "";
      control.style.background = "";
    }
  });
}

function clearVariantMarks(variantId) {
  const variant = variantById(variantId);
  if (!variant) return;
  sectionItems(variant).forEach(item => clearItemMarks(itemElement(item)));
}

function markItem(item) {
  const el = itemElement(item);
  if (!el) return;

  clearItemMarks(el);
  const ok = checkItem(item);
  el.classList.toggle("correct", ok);
  el.classList.toggle("wrong", !ok);

  const feedback = el.querySelector(".feedback");
  if (feedback) {
    feedback.className = "feedback " + (ok ? "ok" : "err");
    feedback.textContent = ok ? "✔ Верно" : "✘ Правильно: " + answerText(item);
  }

  if (item.type === "text" || item.type === "pair") {
    el.querySelectorAll('input[type="text"]').forEach(input => {
      const good = isCorrect(input.value, item.answers);
      input.classList.toggle("right", good);
      input.classList.toggle("wrong", !good);
      input.style.borderColor = good ? OK_COLOR : ERR_COLOR;
    });
  }

  if (item.type === "extra") {
    const inputs = extraInputs(item, el);
    if (item.slots === 2) {
      const expected = item.answers.map(norm);
      const used = new Set();
      inputs.forEach(input => {
        const value = norm(input.value);
        const good = value !== "" && expected.includes(value) && !used.has(value);
        if (good) used.add(value);
        input.classList.toggle("right", good);
        input.classList.toggle("wrong", !good);
        input.style.borderColor = good ? OK_COLOR : ERR_COLOR;
      });
    } else {
      inputs.forEach(input => {
        const good = isWordsAnswerCorrect(input.value, item.answers);
        input.classList.toggle("right", good);
        input.classList.toggle("wrong", !good);
        input.style.borderColor = good ? OK_COLOR : ERR_COLOR;
      });
    }
  }

  if (item.type === "select") {
    const select = el.querySelector("select");
    if (select) {
      select.classList.toggle("right", ok);
      select.classList.toggle("wrong", !ok);
      select.style.borderColor = ok ? OK_COLOR : ERR_COLOR;
    }
  }

  if (item.type === "radio") {
    el.querySelectorAll("label").forEach(label => {
      const input = label.querySelector("input");
      const good = isCorrect(input.value, item.answers);
      label.classList.toggle("right", good);
      label.classList.toggle("wrong-choice", !ok && input.checked && !good);
    });
  }

  if (item.type === "multi") {
    el.querySelectorAll("label").forEach(label => {
      const input = label.querySelector("input");
      const good = item.answers.some(answer => norm(answer) === norm(input.value));
      label.classList.toggle("right", good);
      label.classList.toggle("wrong-choice", input.checked && !good);
    });
  }
}

function checkVariant(variantId, silent) {
  const variant = variantById(variantId);
  if (!variant) return 0;

  let score = 0;
  const items = sectionItems(variant);
  items.forEach(item => {
    if (checkItem(item)) score++;
    markItem(item);
  });

  if (!silent) {
    store.checked[variantId] = true;
    store.scores[variantId] = {score, max: items.length};
    persist(false);
    renderScore();
    setStatus((variantId === "v1" ? "Вариант 1" : "Вариант 2") + " проверен");
  }

  return score;
}

function checkAll() {
  VARIANTS.forEach(variant => checkVariant(variant.id, false));
  setStatus("Все задания проверены");
}

/* ---------- прогресс и счёт ---------- */

function isAnswered(item) {
  const el = itemElement(item);
  if (!el) return false;

  if (item.type === "text") {
    const input = el.querySelector('input[type="text"]');
    return !!input && input.value.trim() !== "";
  }
  if (item.type === "extra") {
    const inputs = extraInputs(item, el);
    return inputs.length === extraKeys(item).length
      && inputs.every(input => input.value.trim() !== "");
  }
  if (item.type === "pair") {
    const input = el.querySelector('input[type="text"]');
    return !!input && input.value.trim() !== "";
  }
  if (item.type === "select") {
    const select = el.querySelector("select");
    return !!select && select.value !== "";
  }
  if (item.type === "radio" || item.type === "multi") {
    return !!el.querySelector("input:checked");
  }
  return false;
}

function updateProgress() {
  let done = 0;
  let max = 0;

  VARIANTS.forEach(variant => {
    const items = sectionItems(variant);
    const variantDone = items.filter(isAnswered).length;
    done += variantDone;
    max += items.length;
    const pill = document.querySelector(`[data-progress="${variant.id}"]`);
    if (pill) pill.textContent = variantDone + " / " + items.length;
  });

  const overall = document.getElementById("overallProgress");
  if (overall) overall.textContent = "Заполнено: " + done + " / " + max;
}

function renderScore() {
  const overall = document.getElementById("overallScore");
  const display = document.getElementById("scoreDisplay");
  const checkedVariants = VARIANTS.filter(variant => store.scores[variant.id]);

  if (!checkedVariants.length) {
    if (overall) overall.textContent = "Результат: —";
    if (display) display.textContent = "Проверьте ответы";
    return;
  }

  let totalScore = 0;
  let totalMax = 0;
  const parts = VARIANTS.map(variant => {
    const result = store.scores[variant.id];
    if (!result) return variant.title + ": —";
    totalScore += result.score;
    totalMax += result.max;
    return variant.title + ": " + result.score + " / " + result.max;
  });

  if (overall) overall.textContent = "Результат: " + totalScore + " / " + totalMax;
  if (display) display.textContent = parts.join(" · ") + " · Итого: " + totalScore + " / " + totalMax;
}

/* ---------- обработка ответов ---------- */

function handleAnswer(control, value) {
  const key = control.dataset.key;
  const variantId = key.split("-")[0];
  const hasValue = Array.isArray(value) ? value.length > 0 : String(value).trim() !== "";

  if (hasValue) {
    store.answers[key] = value;
  } else {
    delete store.answers[key];
  }

  if (store.checked[variantId] || store.scores[variantId]) {
    store.checked[variantId] = false;
    delete store.scores[variantId];
    clearVariantMarks(variantId);
    renderScore();
  }

  clearItemMarks(control.closest(".task-item"));
  queueSave();
  updateProgress();
}

/* ---------- сброс ---------- */

function doReset() {
  clearTimeout(saveTimer);
  store = emptyStore();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    /* хранилище недоступно — состояние всё равно сброшено */
  }
  renderAll();
  restoreAnswers();
  updateProgress();
  renderScore();
  setStatus("Ответы сброшены");
}

function resetAll() {
  if (window.confirm("Сбросить все ответы и результаты?")) doReset();
}

/* ---------- события и запуск ---------- */

document.addEventListener("input", event => {
  const el = event.target;
  if (!el.matches || !el.matches("[data-key]")) return;
  if (el.type === "radio" || el.type === "checkbox" || el.tagName === "SELECT") return;
  handleAnswer(el, el.value);
});

document.addEventListener("change", event => {
  const el = event.target;
  if (!el.matches || !el.matches("[data-key]")) return;

  if (el.type === "checkbox") {
    const item = el.closest(".task-item");
    const values = Array.from(item.querySelectorAll('input[type="checkbox"][data-key]'))
      .filter(input => input.checked)
      .map(input => input.value);
    handleAnswer(el, values);
    return;
  }

  handleAnswer(el, el.value);
});

document.getElementById("checkAll").addEventListener("click", checkAll);
document.getElementById("resetAll").addEventListener("click", resetAll);

document.querySelectorAll("[data-check]").forEach(button => {
  button.addEventListener("click", () => checkVariant(button.dataset.check, false));
});

migratePairAnswers();
migrateExtraAnswers();
renderAll();
restoreAnswers();
updateProgress();

VARIANTS.forEach(variant => {
  if (store.checked[variant.id] && store.scores[variant.id]) {
    checkVariant(variant.id, true);
  }
});

renderScore();
