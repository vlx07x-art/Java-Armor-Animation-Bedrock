import { world, system } from "@minecraft/server";

const previous = new Map();

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const equippable = player.getComponent("minecraft:equippable");
    if (!equippable) continue;

    const slots = ["Head", "Chest", "Legs", "Feet"];
    const current = slots.map(slot => {
      const item = equippable.getEquipment(slot);
      return item ? item.typeId : "empty";
    }).join("|");

    if (previous.get(player.id) !== current) {
      previous.set(player.id, current);
      console.warn(`${player.name} changed armor!`);
    }
  }
}, 2);
