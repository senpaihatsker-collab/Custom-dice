import OBR from "https://sdk.obr.dev/obr-sdk.js";

function rollDice(count, size) {
  let rolls = [];
  for (let i = 0; i < count; i++) {
    rolls.push(Math.floor(Math.random() * size) + 1);
  }
  return rolls;
}

async function main() {
  OBR.onReady(() => {
    OBR.tool.create({
      id: "custom-dice-roller/open",
      icons: {
        default: "icon.svg",
        active: "icon.svg"
      },
      title: "Custom Dice",
      shortcut: "",
      onClick: () => {
        OBR.popover.open({
          id: "custom-dice-roller-panel",
          url: OBR.utils.transformUrl("index.html"),
          height: 300,
          width: 260
        });
      }
    });
  });

  document.getElementById("roll").addEventListener("click", async () => {
    const count = parseInt(document.getElementById("count").value);
    const size = parseInt(document.getElementById("size").value);

    const results = rollDice(count, size);
    const total = results.reduce((a, b) => a + b, 0);

    document.getElementById("result").innerText =
      `Результат: [${results.join(", ")}], сумма = ${total}`;

    await OBR.chat.sendMessage({
      text: `🎲 Кастомный бросок: ${count}d${size} → [${results.join(", ")}], сумма = ${total}`
    });
  });
}

main();