// Refreshing makes it worse. Each entry: [MRR, reason].
const readings = [
  [-49, "That's the hosting bill."],
  [-69, "A domain renewed. You forgot you owned it."],
  [-269, "Someone left a GPU running. It was you."],
  [-268, "Up a dollar. Rounding error. Don't tweet it."],
  [-468, "The annual plan you were going to cancel."],
  [-497, "A free user churned. Somehow that cost $29."],
  [-512, "Nothing changed. We took $15 for checking."],
];
const num = document.getElementById("num");
const why = document.getElementById("why");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let shown = 0, step = 0, frame;

const format = (n) => (n < 0 ? "−" : "") + "$" + Math.abs(n).toLocaleString("en-US");

function countTo(target) {
  cancelAnimationFrame(frame);
  if (still) { shown = target; num.textContent = format(target); return; }
  const from = shown, start = performance.now();
  (function tick(now) {
    const t = Math.min(Math.max((now - start) / 600, 0), 1);
    shown = Math.round(from + (target - from) * (1 - (1 - t) ** 3));
    num.textContent = format(shown);
    if (t < 1) frame = requestAnimationFrame(tick);
  })(start);
}

document.getElementById("refresh").addEventListener("click", () => {
  step++;
  const last = readings[readings.length - 1][0];
  const [value, reason] = readings[step] ||
    [last - 15 * (step - readings.length + 1), "Still no. That's another $15."];
  countTo(value);
  why.textContent = reason;
});
countTo(readings[0][0]);

// Once the listed event is over, point people at the calendar instead.
const run = document.getElementById("run");
if (Date.now() > Date.parse(run.dataset.ends)) {
  run.querySelector(".card dl").outerHTML =
    '<p style="margin:20px 0 28px">You missed this one. The next event will be on our Luma calendar.</p>';
  const link = run.querySelector(".btn");
  link.href = "https://luma.com/negative-mrr-club";
  link.textContent = "See events on Luma";
}
