export const CHANNEL = 'https://www.youtube.com/@WASTEDonVI';
export const short = (id: string) => `https://youtube.com/shorts/${id}`;
export const playlist = (id: string) => `https://www.youtube.com/playlist?list=${id}`;

export interface Chapter {
  n: string;
  id: string;
  name: string;
  rail: string;
  line: string;
  href: string;
}

export const CHAPTERS: Chapter[] = [
  { n: '00', id: 'now', name: 'Now', rail: 'Now', line: 'What changed in Leonida this week', href: '/now/' },
  { n: '01', id: 'start', name: 'Start Right', rail: 'Start', line: 'Editions, install size, switching, settings', href: '/start/' },
  { n: '02', id: 'money', name: 'Make Money', rail: 'Money', line: 'Methods proven on screen, payouts included', href: '/money/' },
  { n: '03', id: 'cars', name: 'Get the Cars', rail: 'Cars', line: 'Every steal, in the order players watch them', href: '/cars/' },
  { n: '04', id: 'map', name: 'Know the Map', rail: 'Map', line: 'Six regions and the spots the game hides', href: '/map/' },
  { n: '05', id: 'mechanics', name: 'Master the Mechanics', rail: 'Mechanics', line: 'Tests, verdicts and the settings tabs', href: '/mechanics/' },
  { n: '06', id: 'residents', name: 'The Residents', rail: 'Residents', line: 'The eight people the story turns on', href: '/residents/' },
  { n: '07', id: 'wasted', name: 'WASTED, Daily', rail: 'WASTED', line: 'The living edition: new Shorts every day', href: '/wasted/' },
];

export const STEMS = [
  { name: 'STEAL IT', what: 'Car steals, start to finish' },
  { name: 'SECRET SPOT', what: 'Hidden locations the map never marks' },
  { name: 'MONEY METHOD', what: 'Money, demonstrated on screen' },
  { name: 'HOW IT WORKS', what: 'Mechanics, explained while they happen' },
  { name: 'FACT FILE', what: 'Official facts, one set at a time' },
  { name: 'MYTH CHECK', what: 'Circulating claims, tested and stamped' },
];

export const PLAYLISTS = [
  { name: 'Steal Every Car in GTA 6', id: 'PLG0GaI_HEuGk', desc: 'Every vehicle guide, in the order players watch them.' },
  { name: 'Trailers & Reveals', id: 'PLVHtOlKU8kRo', desc: 'Every official drop, clipped the day it lands.' },
  { name: 'Gameplay Moments', id: 'PLe_-VEiNm1Vk', desc: 'Mechanics, tests and the moments worth replaying.' },
  { name: 'Cars & Map Tours', id: 'PLSxXWmRttrRQ', desc: 'The named machines and the six regions, toured properly.' },
  { name: 'Money & Loot', id: 'PLDDl-Bcc4IR4', desc: 'The money register, episode by episode.' },
  { name: 'Funny Fails', id: 'PLRdGDkYP741Y', desc: 'What went wrong in Leonida, and how to avoid it.' },
];

export const GUIDES = [
  { href: '/guides/gta-6-release-date/', name: 'Release date and editions', desc: 'When GTA 6 launched, what the editions hold, and how pre-orders worked.' },
  { href: '/guides/how-to-make-money-gta-6-online/', name: 'Make money in GTA 6 (story mode)', desc: 'Story-mode money, with the methods and payouts demonstrated on screen.' },
  { href: '/guides/gta-6-map-regions-leonida/', name: 'The map: six regions of Leonida', desc: 'Every region of the state, explained from official material.' },
  { href: '/guides/how-to-invest-in-gta-6-ttwo-stock/', name: 'Investing: the TTWO guide', desc: 'Take-Two stock around the GTA 6 launch: targets, catalysts, snapshots.' },
  { href: '/guides/gta-6-trailer-3/', name: 'The trailers', desc: 'The GTA 6 trailers, honestly labelled, with what each one actually shows.' },
  { href: '/guides/gta-6-pc-release/', name: 'GTA 6 on PC', desc: 'Is GTA 6 coming to PC? The expected window and what is actually known.' },
];
