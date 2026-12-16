
import { world, system, EquipmentSlot, EntityComponentTypes } from "@minecraft/server";

const previousEquipment = new Map();

const armorSlots = [
  EquipmentSlot.Head,
  EquipmentSlot.Chest,
  EquipmentSlot.Legs,
  EquipmentSlot.Feet
];

function getArmorSignature(player) {
  const equipment = player.getComponent(EntityComponentTypes.Equippable);
  if (!equipment) return "";

  return armorSlots.map(slot => {
    const item = equipment.getEquipment(slot);
    return item ? item.typeId : "empty";
  }).join("|");
}

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    try {
      const current = getArmorSignature(player);
      const previous = previousEquipment.get(player.id);

      if (previous !== undefined && current !== previous) {
        player.playAnimation("animation.player.armor_equip");
      }

      previousEquipment.set(player.id, current);
    } catch (error) {
      // Skip the player if their equipment cannot be read.
    }
  }
}, 2);
