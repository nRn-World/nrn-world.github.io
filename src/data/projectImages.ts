/** Officiella projektbilder från GitHub – logotyp först (framsida), sedan skärmdumpar (detaljsida). */
const raw = (repo: string, branch: string, path: string) =>
  `https://raw.githubusercontent.com/nRn-World/${repo}/${branch}/${path
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`;

const og = (repo: string) => `https://opengraph.githubassets.com/1/nRn-World/${repo}`;

export const PROJECT_IMAGES = {
  shadowPaw: [
    '/images/projects/shadowPaw-v2.svg',
    raw('ShadowPaw', 'main', 'Screenshot/main-menu.png'),
    raw('ShadowPaw', 'main', 'Screenshot/gameplay.png'),
    raw('ShadowPaw', 'main', 'Screenshot/Gameover.png'),
  ],
  animalPuzzle: [
    'https://raw.githubusercontent.com/nRn-World/AnimalPuzzle/main/public/og-image.jpg',
    raw('AnimalPuzzle', 'main', 'docs/screenshots/board.webp'),
    raw('AnimalPuzzle', 'main', 'docs/screenshots/victory.webp'),
    raw('AnimalPuzzle', 'main', 'docs/screenshots/menu.webp'),
  ],
  teamAi: [
    raw('TeamAi', 'main', 'public/missions/0.jpg'),
    raw('TeamAi', 'main', 'public/missions/4.jpg'),
    raw('TeamAi', 'main', 'public/missions/2.jpg'),
    raw('TeamAi', 'main', 'public/ui/keyart.jpg'),
  ],
  doggyPlayer: [
    '/images/projects/doggyPlayer.webp',
    raw('Doggy-Player', 'main', 'Screenshot/Sc2.png'),
    raw('Doggy-Player', 'main', 'Screenshot/Sc3.png'),
    raw('Doggy-Player', 'main', 'Screenshot/Sc1.png'),
    raw('Doggy-Player', 'main', 'Screenshot/Movie.png'),
  ],
  windowsSmartTaskbar: [
    '/images/projects/windowsSmartTaskbar.webp',
    raw('WindowsSmartTaskbar', 'main', 'Screenshot/Screenshot 2.png'),
    raw('WindowsSmartTaskbar', 'main', 'Screenshot/Screenshot 3.png'),
    raw('WindowsSmartTaskbar', 'main', 'Screenshot/Screenshot 1.png'),
  ],
  nobreakAudioBuilder: [
    '/images/projects/nobreakAudioBuilder.webp',
    raw('NOBreak-Audio-Builder', 'master', 'Screenshot/SC1.png'),
    raw('NOBreak-Audio-Builder', 'master', 'Screenshot/SC2.png'),
    raw('NOBreak-Audio-Builder', 'master', 'Screenshot/SC3png.png'),
    raw('NOBreak-Audio-Builder', 'master', 'Screenshot/SC4png.png'),
    raw('NOBreak-Audio-Builder', 'master', 'Screenshot/SC5png.png'),
  ],
  octosArmy: [
    '/images/projects/octosArmy.webp',
    raw('OctosArmy', 'main', 'Screenshots/Start.png'),
    raw('OctosArmy', 'main', 'Screenshots/Start2.png'),
    raw('OctosArmy', 'main', 'Screenshots/Agents.png'),
    raw('OctosArmy', 'main', 'Screenshots/Finish.png'),
  ],
  theSilentRoom1986: [
    '/images/projects/theSilentRoom1986.webp',
    og('TheSilentRoom1986'),
  ],
  neonPathPuzzle: [
    '/images/projects/neonPathPuzzle.webp',
    raw('NeonPathPuzzle', 'main', 'screenshots/main-menu.png'),
    raw('NeonPathPuzzle', 'main', 'screenshots/gameplay.png'),
    raw('NeonPathPuzzle', 'main', 'screenshots/level-complete.png'),
    raw('NeonPathPuzzle', 'main', 'screenshots/themes.png'),
  ],
  timeArchitect: [
    '/images/projects/timeArchitect/cover.webp',
    '/images/projects/timeArchitect/title.webp',
    '/images/projects/timeArchitect/chamber.webp',
    '/images/projects/timeArchitect/chambers.webp',
  ],
  doneTogether: [
    '/images/projects/doneTogether.webp',
    raw('DoneTogether', 'main', 'screenshot/login.png'),
    raw('DoneTogether', 'main', 'screenshot/create.png'),
    raw('DoneTogether', 'main', 'screenshot/creat2.png'),
  ],
  dualShots: [
    raw('DualShots', 'main', 'web/assets/hero.webp'),
    raw('DualShots', 'main', 'screenshots/home.png'),
    raw('DualShots', 'main', 'screenshots/record.png'),
    raw('DualShots', 'main', 'screenshots/gallery.png'),
    raw('DualShots', 'main', 'screenshots/settings.png'),
  ],
  nexNote: [
    '/images/projects/nexNote.webp',
    raw('NexNote', 'main', 'Screenshots/Start.png'),
    raw('NexNote', 'main', 'Screenshots/1.png'),
    raw('NexNote', 'main', 'Screenshots/2.png'),
    raw('NexNote', 'main', 'Screenshots/3.png'),
  ],
  secretPrompts: [
    '/images/projects/secretPrompts.webp',
  ],
  siteScannerPro: [
    '/images/projects/siteScannerPro.webp',
  ],
  globalEmergency: [
    '/images/projects/globalEmergency.svg',
    raw('GLOBAL_EMERGENCY', 'main', 'public/app-icon-maskable.svg'),
  ],
  privateLinkSaver: [
    '/images/projects/privateLinkSaver.webp',
    raw('PrivateLinkSaver', 'main', 'Screenshot/Start1.png'),
    raw('PrivateLinkSaver', 'main', 'Screenshot/Menu.png'),
    raw('PrivateLinkSaver', 'main', 'Screenshot/Menu2.png'),
    raw('PrivateLinkSaver', 'main', 'Screenshot/Settings.png'),
  ],
  bugraider: [
    '/images/projects/bugraider.webp',
    raw('BUGRAIDER', 'main', 'Screenshots/Finish.png'),
    raw('BUGRAIDER', 'main', 'Screenshots/Finisher.png'),
  ],
  bluetoothSafetyLock: [
    '/images/projects/bluetoothSafetyLock.webp',
    raw('BluetoothSafetyLock', 'main', 'Screenshot/Start.png'),
    raw('BluetoothSafetyLock', 'main', 'Screenshot/Add Device.png'),
    raw('BluetoothSafetyLock', 'main', 'Screenshot/Security Actions.png'),
    raw('BluetoothSafetyLock', 'main', 'Screenshot/Settings.png'),
  ],
  flashVideoDownloader: [
    '/images/projects/flashVideoDownloader.webp',
    raw('FlashVideoDownloader', 'main', 'Screenshots/SC1.png'),
    raw('FlashVideoDownloader', 'main', 'Screenshots/SC2.png'),
    raw('FlashVideoDownloader', 'main', 'Screenshots/SC3.png'),
  ],
  notePin: [
    '/images/projects/notePin.webp',
    raw('NotePin', 'main', 'Screenshot/SC1.png'),
    raw('NotePin', 'main', 'Screenshot/SC2.png'),
    raw('NotePin', 'main', 'Screenshot/SC3.png'),
    raw('NotePin', 'main', 'Screenshot/SC4.png'),
  ],
  parkiSthlm: [
    '/images/projects/parkiSthlm.webp',
    raw('ParkiSthlm', 'master', 'public/icon-192.png'),
  ],
  autoAccountMaker: [
    '/images/projects/autoAccountMaker.svg',
    raw('AutoAccountMaker', 'main', 'docs/popup.png'),
    raw('AutoAccountMaker', 'main', 'docs/popup-done.png'),
    raw('AutoAccountMaker', 'main', 'docs/filled-form.png'),
    raw('AutoAccountMaker', 'main', 'docs/vault.png'),
    raw('AutoAccountMaker', 'main', 'docs/settings.png'),
  ],
  githubRepoAnalyzer: [
    '/images/projects/githubRepoAnalyzer.svg',
    raw('GitHubRepoAnalyzer', 'main', 'Screenshots/1.png'),
    raw('GitHubRepoAnalyzer', 'main', 'Screenshots/2.png'),
    raw('GitHubRepoAnalyzer', 'main', 'Screenshots/3.png'),
  ],
  // Source repo is private, so cover + screenshots are hosted locally instead of via raw.githubusercontent.com.
  svalna: [
    '/images/projects/svalna/cover.webp',
    '/images/projects/svalna/home.webp',
    '/images/projects/svalna/scan.webp',
    '/images/projects/svalna/shopping-list.webp',
    '/images/projects/svalna/stats.webp',
    '/images/projects/svalna/settings.webp',
  ],
  newzLocal: [
    '/images/projects/newzLocal.webp',
    raw('NewNewz', 'main', 'docs/news.png'),
    raw('NewNewz', 'main', 'docs/globe.png'),
  ],
  dreamGarden: [
    '/images/projects/dreamGarden/cover.webp',
    '/images/projects/dreamGarden/garden.webp',
    '/images/projects/dreamGarden/seeds.webp',
    '/images/projects/dreamGarden/spirits.webp',
    '/images/projects/dreamGarden/story.webp',
  ],
  // Source repo is private, so cover + screenshots are hosted locally.
  stepByStep: [
    'https://raw.githubusercontent.com/nRn-World/step.by.step/main/store/09-feature.png',
    raw('step.by.step', 'main', 'store/01-start.png'),
    raw('step.by.step', 'main', 'store/02-tva-satt.png'),
    raw('step.by.step', 'main', 'store/05-narheten.png'),
    raw('step.by.step', 'main', 'store/07-topplista.png'),
    raw('step.by.step', 'main', 'store/08-mal.png'),
  ],
  ribegatan: [
    '/images/projects/ribegatan/cover.webp',
    '/images/projects/ribegatan/home.webp',
    '/images/projects/ribegatan/mobile.webp',
  ],
  liveRecension: [
    '/images/projects/liveRecension/cover.png',
    '/images/projects/liveRecension/review.png',
    '/images/projects/liveRecension/mobile.png',
  ],
} as const;
