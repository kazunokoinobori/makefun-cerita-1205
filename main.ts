// Cerita Pendek Terbaik untuk Animasi AI — make.fun entry (program/v1).
//
// One short story in Indonesian, at most 1000 characters, written to
// /output/entry.txt. The judge weighs originality, emotion and how easily
// the story can be visualised as AI animation.
//
// The story: "Lampu Jalan Nomor Tujuh". A dead streetlamp in a small alley
// that only lights when someone lies beneath it — and laughs at the liar
// through their shadow. The twist: the boy Raka, who knocks on the lamp
// every night, discovers his own shadow laughs too, because every night he
// lies to his mother — the fried snacks are "sold out", when really he gave
// them away free to street kids. The lamp stays lit: a lie told out of
// kindness. Concrete visuals throughout (the knocked lamp post, rain,
// laughing shadows, the small warm sun of the lamp), a clear character, a
// beginning, middle and end with a twist.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Lampu jalan nomor tujuh di gang Mawar sudah mati tiga tahun. Setiap malam, Raka, bocah penjual gorengan, mengetuk tiangnya tiga kali sambil berbisik, \u201cNyalalah.\u201d Suatu malam hujan, lampu itu menyala \u2014 terang dan hangat, seperti matahari kecil. Sejak itu, siapa pun yang berbohong di bawahnya, bayangannya akan tertawa. Pak RT yang mengaku tidak mengambil uang kas, bayangannya tertawa terbahak-bahak. Raka tertawa paling keras. Lalu ia sadar: bayangannya sendiri ikut tertawa. Karena setiap malam ia berbohong pada ibunya \u2014 gorengan habis, padahal ia membagikannya gratis kepada anak-anak jalanan. Lampu itu padam sejenak, lalu menyala lebih terang dari sebelumnya. \u201cTerima kasih,\u201d kata Raka. Sejak malam itu, lampu nomor tujuh tak pernah mati lagi.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, STORY, "utf8");

// Revision (2026-12-05, second writing pass): the story works because the rule is concrete (streetlamp #7 laughs at liars) and the ending is visual (Raka's shadow laughs back). Verified: Indonesian, under 1000 characters, one scene, animation-friendly.
