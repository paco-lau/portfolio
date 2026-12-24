import type { ReactNode } from "react";
import Peek from "./Peek";
import Written from "./Written";
import { wobblyBox } from "./wobble";

const BOWL = "M7 33H57C57 46 47 57 32 57S7 46 7 33Z";
const RED = "#DE5C4E", GOLD = "#F2BE45", BLUE = "#7EC8E3", GREEN = "#6fae6b", BROWN = "#b5713f", ORANGE = "#EE8E3C", CREAM = "#fffdf8";

// My tier list of places to eat in Berkeley. Each has a drawing of its food (in a box of 64), and its name shows in the cursor's label, or on a tap
const TIERS: { tier: string; color: string; places: [name: string, drawing: ReactNode][] }[] = [
  { tier: "S", color: RED, places: [
    ["Artichoke Basille's Pizza", <>{/* a slice with artichokes */}
      <path fill="#F9E2A0" d="M13 21C26 17 38 17 51 21L34 58C33 60 31 60 30 58Z" />
      <path fill="#cd8a55" d="M8 16C14 5 50 5 56 16C58 22 53 24 48 22C38 19 26 19 16 22C11 24 6 22 8 16Z" />
      <path fill={GREEN} strokeWidth="2.4" d="M22 27C28 24 32 29 28 34C22 35 19 31 22 27ZM38 25C45 25 45 32 40 34C35 32 34 28 38 25ZM31 39C37 38 38 45 33 47C28 46 27 41 31 39Z" />
    </>],
    ["Zhangliang Malatang", <>{/* skewers, lotus root, greens, and a fish ball, in a black bowl that's orange inside */}
      <path stroke={BROWN} d="M41 27L50 5M47 28L58 9" />
      <ellipse cx="32" cy="32" rx="25" ry="9" fill={ORANGE} />
      <path fill={GREEN} strokeWidth="2.6" d="M32 31C28 22 34 14 42 17C49 19 48 28 43 32Z" />
      <circle cx="21" cy="24" r="10" fill={CREAM} strokeWidth="2.8" /><path strokeWidth="3.4" d="M21 19v0M16.5 23v0M25.5 23v0M18.5 28v0M23.5 28v0" />
      <circle cx="46" cy="31" r="5.5" fill={GOLD} strokeWidth="2.6" />
      <path fill="#181a18" d="M7 33C14 41 50 41 57 33C57 47 47 57 32 57S7 47 7 33Z" /><path stroke={ORANGE} strokeWidth="2.4" d="M9 36C17 43 47 43 55 36" />
    </>],
    ["Moku Hawaiian BBQ", <>{/* a plate lunch: two scoops of rice, grilled chicken, and pineapple */}
      <ellipse cx="32" cy="40" rx="28" ry="16" fill={BLUE} />
      <path fill={CREAM} d="M10 36C10 20 31 20 31 36C26 40 15 40 10 36ZM28 32C28 16 49 16 49 32C44 36 33 36 28 32Z" />
      <path fill={BROWN} d="M20 43C24 35 48 32 54 38C57 46 46 52 34 52C25 52 18 49 20 43Z" /><path strokeWidth="2.6" d="M29 40L33 49M37 38L41 48M45 37L48 45" />
      <circle cx="15" cy="43" r="6" fill={GOLD} strokeWidth="2.6" /><path strokeWidth="3.4" d="M15 43v0" />
    </>],
    ["Nippon Curry", <>{/* katsu curry */}
      <ellipse cx="32" cy="36" rx="29" ry="21" fill={BLUE} />
      <path fill={CREAM} strokeWidth="2.8" d="M9 36C8 24 20 18 32 20V50C20 52 10 47 9 36Z" /><path fill={BROWN} strokeWidth="2.8" d="M29 20C44 18 56 26 55 37C54 48 42 52 29 50C34 42 26 34 29 20Z" />
      <path fill={GOLD} strokeWidth="2.8" d="M17 28C24 20 42 19 48 26C51 33 46 40 38 41C28 43 17 41 16 35C15 32 15 30 17 28Z" /><path strokeWidth="2.4" d="M26 23L24 41M34 21L33 42M42 22L42 39" />
      <path fill={ORANGE} strokeWidth="2.2" d="M42 43l5 -2 2 4 -5 2Z" />
    </>],
    ["Mezzo", <>{/* half a sandwich, on sliced bread */}
      <path fill="#F4DDB8" d="M6 50H58V55C58 57 57 58 55 58H9C7 58 6 57 6 55Z" />
      <path fill={CREAM} strokeWidth="2.6" d="M5 44H59V50H5Z" />
      <path fill={RED} strokeWidth="2.6" d="M7 38H29V45H7ZM33 38H56V45H33Z" />
      <path fill={GREEN} strokeWidth="2.6" d="M4 34H60C63 39 56 43 52 39C48 44 42 44 38 39C34 44 28 44 24 39C20 44 14 44 11 39C7 43 1 39 4 34Z" />
      <path fill="#cd8a55" d="M5 27L27 8C30 5 34 5 37 8L59 27V34H5Z" /><path fill="#F4DDB8" strokeWidth="2.6" d="M12 26L29 12C31 10 33 10 35 12L52 26Z" /><path strokeWidth="2.8" d="M5 28H59" />
      <path stroke="#cd8a55" strokeWidth="2.4" d="M27 20l1 0M35 18l1 0M32 23l1 0" />
    </>],
    ["Little Gem Belgian Waffles", <>{/* a waffle with cream and a strawberry */}
      <path fill="#E2A14F" d="M10 15C10 11 13 9 17 9H47C51 9 54 11 54 15V51C54 55 51 57 47 57H17C13 57 10 55 10 51Z" />
      <path stroke={BROWN} strokeWidth="3.4" d="M21 13V53M32 13V53M43 13V53M14 21H50M14 33H50M14 45H50" />
      <path fill={CREAM} strokeWidth="2.8" d="M19 35C14 28 21 23 25 25C26 17 37 17 38 24C45 22 50 30 44 35C46 43 38 45 36 41C34 49 27 46 27 41C22 44 17 40 19 35Z" />
      <path fill={RED} strokeWidth="2.6" d="M25 29C27 24 37 24 39 29C39 35 35 39 32 40C28 39 25 35 25 29Z" /><path stroke={GREEN} strokeWidth="3.6" d="M28 25L32 27L36 24" />
    </>],
    ["Melt Me Creamery", <>{/* a melting cone: ube, matcha, and Thai tea */}
      <path fill="#E2A14F" d="M17 34H47L34 60C33 62 31 62 30 60Z" /><path strokeWidth="2.2" d="M24 36L38 52M35 36L42 44M40 36L26 52M29 36L22 44" />
      <circle cx="32" cy="14" r="11" fill={ORANGE} />
      <path fill="#B79AD9" d="M13 34C7 30 10 17 21 17C29 17 33 23 32 34C32 39 27 39 26 35C25 42 19 43 18 36C16 37 14 36 13 34Z" />
      <path fill="#A9C77B" d="M32 34C30 23 35 17 43 17C54 17 57 30 51 34C50 37 48 37 46 35C46 45 39 45 39 36C37 39 33 38 32 34Z" />
      <path stroke={CREAM} strokeWidth="2.8" d="M27 11C28 9 30 8 32 8M16 25C17 23 18 22 20 22M39 23C40 22 42 21 43 21" />
    </>],
    ["Pyeong Chang Tofu", <>{/* soft tofu stew with an egg, in a black pot */}
      <path fill="#181a18" d="M4 26C4 44 13 56 32 56S60 44 60 26Z" /><path stroke="#6b6f7d" strokeWidth="2.6" d="M12 43C14 47 17 49 20 50" />
      <ellipse cx="32" cy="26" rx="28" ry="17" fill="#181a18" /><ellipse cx="32" cy="26" rx="23" ry="12.5" fill={RED} strokeWidth="2.4" />
      <path fill={CREAM} strokeWidth="2.6" d="M15 25C15 18 25 17 28 20C31 24 28 28 23 28C19 29 15 28 15 25ZM23 34C23 29 32 29 35 31C37 35 32 37 28 37C25 37 23 36 23 34Z" />
      <ellipse cx="42" cy="25" rx="8.5" ry="6" fill={CREAM} strokeWidth="2.6" /><circle cx="42" cy="24.5" r="3.6" fill={GOLD} strokeWidth="2.2" />
      <path stroke={GREEN} strokeWidth="3.2" d="M33 19l2 0M43 34l2 -1" />
    </>],
  ] },
  { tier: "A", color: GOLD, places: [
    ["Noodle Dynasty", <>{/* noodles, pulled up with chopsticks */}
      <path stroke="#3a4157" strokeWidth="13" strokeLinecap="butt" d="M23 14V36M35 12V36" /><path stroke={GOLD} strokeWidth="9" strokeLinecap="butt" d="M23 14V38M35 12V38" /><path strokeWidth="2" d="M23 14V36M35 12V36" />
      <path strokeWidth="7" d="M9 15L58 7M9 21L58 15" /><path stroke={BROWN} strokeWidth="2.6" d="M9 15L58 7M9 21L58 15" />
      <path fill={RED} d={BOWL} /><path stroke={CREAM} strokeWidth="2.6" d="M16 42l4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5" />
    </>],
    ["Gypsy's Trattoria Italiana", <>{/* spaghetti and meatballs */}
      <circle cx="32" cy="33" r="27" fill={CREAM} /><path fill={GOLD} d="M14 34C12 21 24 13 35 15C48 16 54 27 50 37C46 49 32 53 22 47C17 44 15 40 14 34Z" />
      <path strokeWidth="2.2" d="M18 38C22 46 36 49 43 42M46 24C49 29 49 34 46 38M19 26C22 20 27 18 32 18" />
      <path fill={RED} strokeWidth="2.8" d="M22 32C20 24 30 20 36 23C45 23 46 33 40 37C34 43 23 41 22 32Z" />
      <circle cx="28" cy="31" r="5" fill={BROWN} strokeWidth="2.6" /><circle cx="37" cy="33" r="5" fill={BROWN} strokeWidth="2.6" />
      <path fill={GREEN} strokeWidth="2.4" d="M31 25C31 18 37 16 42 18C41 24 37 27 31 25Z" />
    </>],
    ["Imm Thai", <>{/* pad thai with shrimp and lime */}
      <ellipse cx="32" cy="44" rx="29" ry="14" fill={CREAM} />
      <path fill="#E9A04B" d="M9 43C8 32 17 21 31 20C46 19 55 31 54 43C46 52 18 52 9 43Z" />
      <path strokeWidth="2.2" d="M13 40C17 31 24 27 30 29M17 46C24 38 33 37 38 42M27 48C33 44 43 42 50 45" />
      <path stroke={GREEN} strokeWidth="3" d="M20 33L25 37M43 38L49 39" />
      <path stroke="#3a4157" strokeWidth="11" d="M28 26C21 20 26 9 35 12M42 33C36 27 42 17 50 21" /><path stroke="#F28B6D" strokeWidth="6" d="M28 26C21 20 26 9 35 12M42 33C36 27 42 17 50 21" />
      <path strokeWidth="2" d="M22 19L28 18M27 11L30 16M37 26L42 26M42 19L45 24" />
      <path fill={GREEN} strokeWidth="2.8" d="M41 50C42 40 54 36 60 43C58 52 48 57 41 50Z" /><path stroke={CREAM} strokeWidth="2" d="M46 49L55 44M49 44L52 50" />
    </>],
    ["Myungrang Hot Dog", <>{/* a Korean corn dog */}
      <path strokeWidth="8" d="M20 46L10 58" /><path stroke="#e9c48a" strokeWidth="3" d="M20 46L10 58" />
      <path fill="#D9913F" d="M17 35L37 10C44 2 60 11 54 23L36 47C28 57 9 47 17 35Z" />
      <path stroke={RED} strokeWidth="4.4" d="M42 13L50 20L36 21L43 30L28 30L35 39L22 39" />
    </>],
    ["Ox9 Lanzhou Handpulled Noodles", <>{/* an ox behind its beef noodles */}
      <path fill={CREAM} d="M18 17C8 18 4 11 7 3C11 9 17 9 24 11ZM46 17C56 18 60 11 57 3C53 9 47 9 40 11Z" />
      <path fill={BROWN} d="M15 23C8 20 5 23 5 27C9 31 14 30 17 28ZM49 23C56 20 59 23 59 27C55 31 50 30 47 28Z" />
      <path fill={BROWN} d="M16 40C13 20 20 9 32 9S51 20 48 40Z" />
      <ellipse cx="32" cy="31" rx="11" ry="7" fill="#F3B9A4" strokeWidth="2.4" /><path strokeWidth="4.5" d="M24 20v0M40 20v0" /><path strokeWidth="3.4" d="M28 30v0M36 30v0" />
      <path fill={GOLD} strokeWidth="2.6" d="M9 40C11 34 18 35 20 38C23 34 29 35 32 38C35 34 41 35 44 38C47 34 53 35 55 40Z" />
      <path fill={BLUE} d="M6 39H58C57 51 47 59 32 59S7 51 6 39Z" /><path stroke={CREAM} strokeWidth="2.8" d="M14 46C24 50 40 50 50 46" />
    </>],
    ["DH Noodles and Grill", <>{/* Lanzhou beef noodles, from above */}
      <circle cx="32" cy="32" r="28" fill={CREAM} /><circle cx="32" cy="32" r="22" fill="#E3B878" strokeWidth="2.6" />
      <path stroke="#3a4157" strokeWidth="7.5" d="M13 37C20 27 28 44 36 35S48 30 52 37M17 45C25 37 32 50 47 45" /><path stroke="#FBE8B4" strokeWidth="4" d="M13 37C20 27 28 44 36 35S48 30 52 37M17 45C25 37 32 50 47 45" />
      <path fill={BROWN} strokeWidth="2.4" d="M18 25C18 17 27 13 33 17C35 24 27 30 18 25ZM31 27C31 20 39 17 45 21C46 28 38 33 31 27Z" />
      <circle cx="46" cy="34" r="5" fill={CREAM} strokeWidth="2.4" />
      <path stroke={RED} strokeWidth="4.5" d="M22 38l3 1M37 43l3 -1" /><path stroke={GREEN} strokeWidth="3.4" d="M28 32l4 2M33 48l4 -1M22 31l-2 2" />
    </>],
    ["Ippudo", <>{/* tonkotsu ramen: milky broth, pork, and red miso */}
      <path strokeWidth="6.5" d="M36 16L58 4M41 19L61 10" /><path stroke={RED} strokeWidth="2.6" d="M36 16L58 4M41 19L61 10" />
      <path fill={CREAM} d="M4 27C4 45 14 57 32 57S60 45 60 27Z" /><path stroke={RED} strokeWidth="4" d="M10 41C19 50 45 50 54 41" />
      <ellipse cx="32" cy="27" rx="28" ry="14" fill={CREAM} /><ellipse cx="32" cy="27" rx="23" ry="10" fill="#F4DDB8" strokeWidth="2.4" />
      <path fill="#E79C82" strokeWidth="2.4" d="M13 27C12 20 21 17 27 20C31 24 28 31 21 31C17 31 14 30 13 27Z" /><path stroke={CREAM} strokeWidth="2" d="M17 26C19 23 23 23 24 26" />
      <circle cx="37" cy="28" r="4.5" fill={RED} strokeWidth="2.4" /><path stroke={GREEN} strokeWidth="3.4" d="M36 20l3 0M46 24l2 1M45 30l2 -1M29 33l2 0" />
    </>],
    ["Menchie's", <>{/* frozen yogurt, loaded with toppings */}
      <path strokeWidth="7" d="M17 30L8 9" /><path stroke={GOLD} strokeWidth="3" d="M17 30L8 9" />
      <path fill="#F3A6C0" d="M11 39C8 31 14 27 20 27C18 20 25 16 30 16C30 11 34 7 39 4C38 10 45 13 43 19C49 20 51 25 48 28C55 29 57 35 53 39Z" />
      <path strokeWidth="2.2" d="M20 27C28 31 40 31 48 28M30 16C34 20 39 20 43 19" />
      <path stroke={BLUE} strokeWidth="3" d="M28 23l2 1M37 25l2 -1" /><path stroke={CREAM} strokeWidth="3" d="M35 13l1 1M43 24l1 1" />
      <circle cx="19" cy="35" r="5" fill={BLUE} strokeWidth="2.4" /><circle cx="45" cy="35" r="5" fill={GOLD} strokeWidth="2.4" />
      <path fill={RED} strokeWidth="2.4" d="M25 33C26 28 36 28 38 33C37 39 34 41 31 42C28 41 25 38 25 33Z" /><path stroke={GREEN} strokeWidth="3.2" d="M29 30L31 31L34 30" />
      <path fill={GREEN} d="M6 39H58C57 51 50 59 42 59H22C14 59 7 51 6 39Z" /><path stroke={CREAM} strokeWidth="4" d="M18 49v0M27 52v0M37 52v0M46 49v0" />
    </>],
  ] },
  { tier: "B", color: BLUE, places: [
    ["Bear's Ramen House", <>{/* a bear behind its ramen */}
      <circle cx="16" cy="13" r="7" fill={BROWN} /><circle cx="48" cy="13" r="7" fill={BROWN} />
      <path fill={BROWN} d="M10 40C6 20 16 8 32 8S58 20 54 40Z" />
      <ellipse cx="32" cy="29" rx="9" ry="7" fill="#F4DDB8" strokeWidth="2.4" /><path strokeWidth="4.5" d="M31 26H33M20 21v0M44 21v0" /><path strokeWidth="2" d="M32 28V31" />
      <path fill={GOLD} strokeWidth="2.6" d="M9 40C11 33 18 34 20 37C23 33 29 34 32 37C35 33 41 34 44 37C47 33 53 34 55 40Z" />
      <path fill={RED} d="M6 39H58C57 51 47 59 32 59S7 51 6 39Z" /><path stroke={CREAM} strokeWidth="2.8" d="M14 46C24 50 40 50 50 46" />
    </>],
    ["Kimchi Garden", <>{/* kimchi stew in a stone pot */}
      <path strokeWidth="2.8" d="M22 14C18 10 26 8 22 3M33 12C29 8 37 6 33 1M44 14C40 10 48 8 44 3" />
      <path fill="#6b6f7d" d="M9 30H3V39H11ZM55 30H61V39H53Z" />
      <ellipse cx="32" cy="28" rx="25" ry="9.5" fill={RED} />
      <path fill={CREAM} strokeWidth="2.4" d="M15 26L24 21L31 25L23 31ZM36 30L44 26L50 30L42 34Z" /><path fill="#F4B48C" strokeWidth="2.4" d="M31 23C35 18 43 20 44 24C40 27 34 28 31 23Z" /><path stroke={GREEN} strokeWidth="3.6" d="M29 32l4 1M48 25l1 0" />
      <path fill="#6b6f7d" d="M7 29C14 39 50 39 57 29C58 41 53 50 49 54H15C11 50 6 41 7 29Z" />
      <path fill={BROWN} d="M8 54H56V60H8Z" />
    </>],
    ["Poke Bar", <>{/* salmon, avocado, and cucumber on rice */}
      <path fill={CREAM} d="M8 34C8 22 20 17 32 17S56 22 56 34Z" />
      <path fill="#F28B6D" strokeWidth="2.6" d="M12 23L22 18L28 26L18 32ZM23 12L34 9L37 19L26 22Z" /><path stroke={CREAM} strokeWidth="2" d="M17 23L21 28M28 13L31 18" />
      <path fill={GREEN} strokeWidth="2.6" d="M37 32C33 20 41 10 51 16C49 24 45 30 37 32Z" /><path stroke="#cfe3a0" strokeWidth="3" d="M40 27C39 22 42 18 46 18" />
      <circle cx="51" cy="28" r="6" fill="#cfe3a0" strokeWidth="2.6" /><path strokeWidth="2.4" d="M50 28v0M53 28v0M31 27v0M34 25v0" />
      <path fill={GOLD} d={BOWL} /><path stroke={CREAM} strokeWidth="2.8" d="M15 42C25 46 39 46 49 42" />
    </>],
    ["Ko Stop", <>{/* tteokbokki: rice cakes in red sauce, with an egg */}
      <ellipse cx="32" cy="36" rx="29" ry="22" fill={CREAM} /><ellipse cx="32" cy="35" rx="23" ry="16" fill={RED} strokeWidth="2.6" />
      <path stroke="#3a4157" strokeWidth="11" d="M17 34L27 27M22 44L34 37M37 45L47 40" /><path stroke="#F9C9A8" strokeWidth="6" d="M17 34L27 27M22 44L34 37M37 45L47 40" />
      <ellipse cx="41" cy="28" rx="9" ry="7.5" fill={CREAM} strokeWidth="2.6" /><circle cx="41" cy="28" r="3.6" fill={GOLD} strokeWidth="2.2" />
      <path stroke={GREEN} strokeWidth="3.4" d="M30 24l2 -1M33 44l1 2M49 35l1 1" />
    </>],
    ["V&A Cafe", <>{/* a latte and a croissant */}
      <path strokeWidth="2.8" d="M20 13C16 9 24 7 20 2M31 13C27 9 35 7 31 2" />
      <path strokeWidth="3.6" d="M43 25C55 22 56 39 41 39" />
      <path fill={BLUE} d="M7 21H44C45 37 39 49 25 49S6 37 7 21Z" /><ellipse cx="25.5" cy="21" rx="18.5" ry="6" fill={BROWN} /><path fill={CREAM} stroke="none" d="M25 24C20 22 20 18 25 20C30 18 31 22 25 24Z" />
      <path fill="#E2A14F" d="M27 55C27 45 38 38 48 41C57 43 62 50 60 57C56 60 52 56 47 55C41 54 38 60 32 60C29 60 27 58 27 55Z" /><path strokeWidth="2.4" d="M36 44L39 55M46 41L46 54M55 45L52 55" />
    </>],
    ["Little Plearn", <>{/* mango sticky rice */}
      <ellipse cx="32" cy="42" rx="29" ry="15" fill={BLUE} />
      <path fill={GREEN} strokeWidth="2.6" d="M8 38C10 26 22 18 34 20C36 30 28 42 14 45C10 44 8 42 8 38Z" />
      <path fill={CREAM} d="M12 42C10 28 17 19 26 19S41 28 39 42C32 47 19 47 12 42Z" /><path strokeWidth="2.4" d="M21 28l2 2M29 25l2 1M20 37l3 -1M29 34l2 2" />
      <path fill={GOLD} d="M31 47C27 38 34 25 45 22C55 24 60 36 54 45C48 52 36 53 31 47Z" /><path strokeWidth="2.4" d="M38 49C35 41 39 31 47 24M46 50C43 43 46 34 53 29" />
    </>],
    ["My-O-My", <>{/* a shawarma wrap */}
      <path fill={GREEN} strokeWidth="2.8" d="M14 24C9 17 16 10 22 13C24 5 34 4 37 10C44 5 53 11 50 20L46 27H18Z" />
      <path fill={BROWN} strokeWidth="2.6" d="M19 25C17 18 24 14 29 18C33 21 32 27 28 28ZM32 25C32 17 40 13 45 18C48 22 45 28 41 29Z" /><path fill={RED} strokeWidth="2.4" d="M27 14C29 9 36 10 36 15C35 19 28 19 27 14Z" />
      <path stroke={CREAM} strokeWidth="3" d="M22 21C25 23 27 20 30 22S37 21 42 22" />
      <path fill="#EBC58C" d="M12 24C18 29 26 27 32 30C39 26 46 28 52 23L45 54H20Z" /><path strokeWidth="2.4" d="M32 30C30 35 27 38 24 40M20 33l1 1M43 32l1 1" />
      <path fill={BLUE} d="M15 38L49 36L44 57C43 60 41 61 38 61H26C23 61 21 60 20 57Z" /><path stroke={CREAM} strokeWidth="2.8" d="M23 46L42 44M25 53L40 52" />
    </>],
  ] },
  { tier: "C", color: "#45A5CB", places: [
    ["Yogurt Park", <>{/* a swirl of frozen yogurt with a strawberry */}
      <path stroke="#3a4157" strokeWidth="8" d="M47 30L56 12" /><path stroke={BLUE} strokeWidth="3.4" d="M47 30L56 12" />
      <path fill={CREAM} d="M12 38C8 31 14 27 18 27C15 20 21 17 25 17C25 11 30 8 35 5C34 10 41 12 39 18C45 18 48 23 45 27C51 27 55 33 51 38Z" />
      <path strokeWidth="2.4" d="M18 27C26 31 38 30 45 27M25 17C29 20 35 20 39 18" />
      <path fill={RED} strokeWidth="2.6" d="M17 34C16 27 22 24 27 27C30 32 25 38 21 39C19 38 18 36 17 34Z" />
      <path fill="#F3A6A0" d="M10 37H54L48 58C40 61 24 61 16 58Z" /><path stroke={CREAM} strokeWidth="3.4" d="M22 44L24 53M32 44V54M42 44L40 53" />
    </>],
    ["Pin Rice", <>{/* rice on a lotus leaf, in a bamboo steamer */}
      <path fill={GREEN} d="M4 34C6 25 13 27 15 21C22 23 24 15 32 17C40 15 42 23 49 21C51 27 58 25 60 34C54 42 10 42 4 34Z" />
      <path fill={CREAM} d="M14 33C14 16 24 12 32 12S50 16 50 33C42 38 22 38 14 33Z" /><path strokeWidth="2.4" d="M24 22l2 2M34 18l3 -1M31 27l3 1M42 25l-2 2M21 30l3 -1" />
      <path fill={RED} strokeWidth="2.4" d="M27 14C30 8 38 9 39 14C37 18 30 18 27 14Z" />
      <path fill="#E0B070" d="M7 35C16 42 48 42 57 35V52C48 60 16 60 7 52Z" /><path strokeWidth="2.4" d="M7 44C16 51 48 51 57 44M20 40V47M32 41V49M44 40V47" />
    </>],
    ["Hinodeya Ramen Bar", <>{/* ramen with an egg, a fish cake, and seaweed */}
      <path fill="#2f5d50" d="M41 33L43 7L57 10L54 34Z" />
      <path fill={GOLD} d="M8 35C10 26 20 22 32 22S54 26 56 35Z" /><path strokeWidth="2.2" d="M27 34C28 29 33 26 38 27M40 34C41 31 44 29 48 30" />
      <ellipse cx="20" cy="26" rx="10" ry="8.5" fill={CREAM} strokeWidth="2.8" /><circle cx="20" cy="27" r="4" fill={ORANGE} strokeWidth="2.2" />
      <circle cx="35" cy="20" r="7.5" fill={CREAM} strokeWidth="2.8" /><path stroke="#EC7F93" strokeWidth="2.6" d="M35 20C37 18 39 21 36 23C32 24 31 19 34 17" />
      <path fill="#3a96bd" d={BOWL} /><path stroke={CREAM} strokeWidth="2.8" d="M14 42H50" />
    </>],
    ["Top Dog", <>{/* a hot dog in a bun, with mustard */}
      <path fill="#E2A14F" d="M8 30C8 20 16 17 24 17H40C48 17 56 20 56 30Z" />
      <path fill="#C9553F" d="M11 25H53C63 25 63 41 53 41H11C1 41 1 25 11 25Z" />
      <path stroke="#3a4157" strokeWidth="7" d="M11 32C15 26 18 26 21 31S28 36 32 31S39 26 43 31S50 36 54 30" /><path stroke={GOLD} strokeWidth="3.4" d="M11 32C15 26 18 26 21 31S28 36 32 31S39 26 43 31S50 36 54 30" />
      <path fill="#E2A14F" d="M7 38C15 41 49 41 57 38C59 49 51 54 42 54H22C13 54 5 49 7 38Z" /><path stroke="#F7D9A0" strokeWidth="2.8" d="M14 46C16 48 19 49 22 49" />
    </>],
  ] },
];

// Each row's marker outline, like the cards' (OffTheClock.tsx) but finer
const EDGES = TIERS.map((_, seed) => [0, 4].map(inset => wobblyBox(inset, 4, { w: 700, h: 90, radii: [17, 15, 18, 14], seed: seed + 1 })));
// The line after each letter: a box 4px wide, in one with 4px around it to stray into. It waves more for its height than the outlines, or it would look straight
const DIVIDERS = TIERS.map((_, seed) => wobblyBox(0, 4, { w: 60, h: 300, radii: [0, 0, 0, 0], seed: seed + 11 }));

export default function FoodRanking() {
  return (
    <ul className="relative mt-4 grid gap-2.5 px-4 sm:px-7">
      {TIERS.map(({ tier, color, places }, row) => (
        <li key={tier} className="relative flex p-[3px]">
          <span aria-hidden="true" className="absolute -inset-1 bg-[#3a4157]" style={{ clipPath: EDGES[row][0] }}>
            <span className="absolute inset-0 bg-[#fffdf8]" style={{ clipPath: EDGES[row][1] }}>
              <span className="absolute inset-y-0 left-0 w-15.5 sm:w-19.5" style={{ background: color }} />
              <span className="absolute -inset-y-2 left-14 w-3 bg-[#3a4157] sm:left-18" style={{ clipPath: DIVIDERS[row] }} />
            </span>
          </span>
          <span className="relative grid w-14 shrink-0 place-items-center sm:w-18"><span className="sr-only">{tier} tier:</span><span aria-hidden="true"><Written text={tier} className="h-7 sm:h-9" /></span></span>
          <span className="flex flex-1 flex-wrap items-center gap-1.5 p-2" style={{ animationDuration: `${(1.3 + row * 0.22 + places.length * 0.11).toFixed(2)}s` }}>{/* up to 8 fit in a row, or 4 on phones */}
            {places.map(([name, drawing], i) => (
              <Peek key={name} aria-label={name} className="group relative w-[min(3.5rem,(100%-1.125rem)/4)] rounded-xl outline-none hover:z-10 focus-visible:z-10 focus-visible:bg-[#7EC8E3]/40 aria-expanded:z-10 sm:w-[min(4rem,(100%-2.75rem)/8)]" style={{ animationDelay: `${(0.35 + row * 0.22 + i * 0.11).toFixed(2)}s` }}>
                <svg viewBox="0 0 64 64" aria-hidden="true" className="aspect-square w-full overflow-visible" fill="none" stroke="#3a4157" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><g filter="url(#marker-krill)">{drawing}</g></svg>
                <span className="peek-note bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2 px-3 font-bold">{name}</span>
              </Peek>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}
