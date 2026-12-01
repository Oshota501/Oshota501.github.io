const controls = document.querySelector("#studio-controls");
const specimens = document.querySelector("#study-grid");
const status = document.querySelector("#studio-status");

function renderComparison() {
    const size = controls.querySelector('input[name="size"]:checked').value;
    const line = controls.querySelector('input[name="line"]:checked').value;
    specimens.dataset.size = size;
    specimens.dataset.line = line;

    const sizeLabel = size === "compact" ? "一覧サイズ" : "通常サイズ";
    const lineLabel = line === "on"
        ? "送電中。配線がつながり、街の窓が光る。"
        : "未接続。配線が途切れ、街の窓は暗い。";
    status.textContent = `${sizeLabel}。現在は${lineLabel}`;
}

controls.addEventListener("change", renderComparison);
renderComparison();
controls.hidden = false;
