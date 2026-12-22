// Coordinates are in the source portrait. The same catalogue drives free and paid practice.
function tutor(id, name, place, size, eyes, lips, speech) {
  return { id, name, place, size, eyes, lips, speech,
    rest: id === "astra" ? "astra-rest.jpg" : "angels/" + id + ".jpg",
    talk: id === "astra" ? "astra-talk.jpg" : "angels/" + id + "-talk.jpg" };
}

// Eyes [left x, y, right x, y]. Lips [centre x, seam y, half width, slope].
// Speech [centre x, top of opening, bottom of opening, half width].
export const tutors = [
  tutor("astra", "Astra", "Alps", 1254, [559,446,696,429], [650,579,64,-.155], [650,576,614,62]),
  tutor("valentina", "Valentina", "Colombia", 512, [242,180,319,175], [287,251,37,-.08], [289,244,271,37]),
  tutor("irina", "Irina", "Russia", 512, [220,181,296,176], [266,256,34,-.07], [267,251,273,32]),
  tutor("olena", "Olena", "Ukraine", 512, [226,177,302,175], [270,256,35,-.04], [271,250,274,34]),
  tutor("ji-won", "Ji-won", "South Korea", 512, [231,177,306,172], [276,251,34,-.07], [277,246,267,32]),
  tutor("clara", "Clara", "Germany", 512, [229,173,303,166], [276,243,35,-.11], [278,236,257,34]),
  tutor("noor", "Noor", "Dubai", 887, [372,303,512,292], [454,440,64,-.08], [455,436,481,59]),
  tutor("tess", "Tess", "Netherlands", 887, [386,289,508,283], [456,409,55,-.06], [457,402,438,51]),
  tutor("ingrid", "Ingrid", "Norway", 512, [233,170,306,166], [277,240,34,-.07], [279,236,258,33])
];

const key = "exzi.tutor.v1";
export function favourite() {
  try {
    return tutors.find(t => t.id === localStorage.getItem(key)) || tutors[0];
  } catch {
    return tutors[0];
  }
}

export function remember(tutor) {
  try { localStorage.setItem(key, tutor.id); } catch { /* Session only in private browsers. */ }
}

// Mount outside the interview form. Only the portrait changes, never the active lesson.
export function chooseTutor(current, root, select) {
  const panel = document.createElement("dialog");
  panel.className = "angelPicker";
  panel.setAttribute("aria-label", "Choose your tutor");
  const add = (parent, tag, label) => {
    const element = document.createElement(tag);
    if (label) element.textContent = label;
    parent.append(element);
    return element;
  };
  const top = add(panel, "div");
  const heading = add(top, "div");
  add(heading, "h2", "Choose your tutor");
  add(heading, "p", "All nine are free to choose. Your progress stays the same.");
  const cancel = add(top, "button", "×");
  cancel.type = "button";
  cancel.setAttribute("aria-label", "Close tutor choices");
  cancel.onclick = () => panel.close();
  const grid = add(panel, "div");
  grid.className = "angelGrid";
  for (const t of tutors) {
    const button = add(grid, "button");
    button.type = "button";
    button.setAttribute("aria-pressed", String(t === current));
    button.autofocus = t === current;
    const image = add(button, "img");
    image.alt = "";
    image.src = root + t.rest;
    image.decoding = "async";
    add(button, "strong", t.name);
    add(button, "span", t.place);
    button.onclick = () => {
      remember(t);
      panel.close();
      select(t);
    };
  }
  panel.onclose = () => panel.remove();
  document.body.append(panel);
  panel.showModal();
}
