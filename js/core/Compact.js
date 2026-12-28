const compactPaths={
  "assets/images/ch2/environment/ch2_event_board_bg.png": "assets/compact/art00.webp",
  "assets/images/ch2/environment/ch2_game_reward_booth_bg.png": "assets/compact/art01.webp",
  "assets/images/ch2/reward_booth/reward_showcase.png": "assets/compact/art02.webp",
  "assets/maps/ch2_community_event/community_event_area.png": "assets/compact/art03.webp",
  "assets/maps/ch2_final_data_world/ChatGPT Image 2026年8月30日 下午12_47_00.png": "assets/compact/art04.webp",
  "assets/maps/ch2_photo_spot/photo_spot_map.png": "assets/compact/art05.webp",
  "assets/sprites/ch1/source/ch1_character_spritesheet.png": "assets/compact/art06.webp",
  "assets/sprites/ch2/npcs/ch2_npc_female_01_walk.png": "assets/compact/art07.webp",
  "assets/sprites/ch2/npcs/ch2_npc_male_01_walk.png": "assets/compact/art08.webp",
  "assets/ui/ch2/interactions/booth.png": "assets/compact/art09.webp",
  "assets/ui/ch2/interactions/event_board.png": "assets/compact/art10.webp",
  "assets/ui/ch2/landmarks/ch2-event-area-icon.png": "assets/compact/art11.webp",
  "assets/ui/ch2/landmarks/ch2-photo-area-icon.png": "assets/compact/art12.webp",
  "assets/ui/ch2/photo_spot_camera.png": "assets/compact/art13.webp"
};
export function compact(url){return compactPaths[url]??url}
