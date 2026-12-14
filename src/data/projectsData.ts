import { Project } from '../types';
import { PROJECT_IMAGES } from './projectImages';

export const INITIAL_PROJECTS: Project[] = [
  // 1. ShadowPaw (Direct Game Link)
  {
    id: 'shadow-paw',
    name: 'ShadowPaw: Noir Typist',
    tagline: 'Retro noir typing thriller where words become powers, reality reacts to your keys, and every chapter pushes you deeper into the truth.',
    description: 'Fast-paced retro cyberpunk typing game. Solve crimes, deflect enemy attacks, and uncover conspiratorial logs through lightning keystrokes directly in your browser.',
    detailedAbout: 'ShadowPaw: Noir Typist blends atmospheric detective fiction with arcade typing mechanics. Step into the trenchcoat of an investigative cyber-feline navigating the rain-slicked neon alleys of New Babel.\n\nPlay directly in your browser:\n• Rhythm & Keystroke Combat: Every dialogue choice, lock-pick sequence, and brawl is executed via rapid typing.\n• Dynamic Multiplier: Build intense combo streaks to activate detective focus mode.\n• Synthwave Soundtrack: Full original 18-track synthwave & dark-jazz audio score.\n• Arcade Survival: Infinite wave mode with global leaderboards.\n• Direct Browser Play: Zero installation needed, instant load.',
    version: 'v1.0.4-live',
    releaseDate: '2026-08-28',
    category: 'Games',
    tags: ['Spel', 'Retro', 'Webb', 'Cyberpunk'],
    platformBadge: 'WEB',
    projectType: 'web_game',
    liveDemoUrl: 'https://nrnworld.one/ShadowPaw/',
    featured: true,
    rating: 4.98,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.shadowPaw],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Web Browser / HTML5 Canvas', icon: 'globe' },
      { label: 'Framerate', value: '144 FPS V-Sync Unlocked', icon: 'speed' },
      { label: 'Input Engine', value: 'Zero-Latency Raw Keystroke Buffer', icon: 'terminal' },
      { label: 'Soundtrack', value: '18-Track Original Synthwave Score', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.4',
        date: '2026.08.28',
        isCurrent: true,
        items: [
          'Direct online browser gaming build live on GitHub Pages',
          'Added Chapter 4: Neon Syndicate Warehouse heist',
          'Introduced Endless Typist Arcade survival mode with online leaderboards',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/ShadowPaw',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern web browser (Chrome, Edge, Firefox, Safari)',
      ram: '2 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 1b. AnimalPuzzle (Web game)
  {
    id: 'animal-puzzle',
    name: 'AnimalPuzzle',
    tagline: 'Tactical match-3 puzzle with cute animal gems, prism reactions and frost that melts one layer per hit.',
    description: 'A generous match-3 campaign on a drifting island: swap animal crystals, charge beam tools, break layered ice and chase three-star clears through hand-authored chapters and thousands of generated levels.',
    detailedAbout: 'AnimalPuzzle is a tactical match-3 puzzler built around readability and real decisions instead of luck. Every animal gem carries its own colour identity, beams charge from cascades and frost tiles absorb several hits before they crack.\n\n• Three-star objectives on every level, with move budgets that reward planning\n• Layered ice that melts one layer per hit, so thick blocks need a second pass\n• Beam, nova and prism boosters that charge from matches instead of purchases\n• Campaign chapters plus daily, weekly, endless, timed and custom puzzle modes\n• Puzzle builder with shareable codes and an offline installable PWA\n• Local progress, statistics, achievements and league scoring without an account',
    version: 'v1.0.0-live',
    releaseDate: '2026-11-18',
    category: 'Games',
    tags: ['Spel', 'Pussel', 'Webb', 'Match-3'],
    platformBadge: 'WEB',
    projectType: 'web_game',
    liveDemoUrl: 'https://nrnworld.one/AnimalPuzzle/',
    featured: true,
    rating: 4.9,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.animalPuzzle],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Browser, installable PWA', icon: 'globe' },
      { label: 'Modes', value: 'Campaign, daily, weekly, endless, timed, custom', icon: 'layers' },
      { label: 'Level goals', value: 'Three-star targets with limited moves', icon: 'speed' },
      { label: 'Input', value: 'Mouse, touch and keyboard', icon: 'terminal' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.11.18',
        isCurrent: true,
        items: [
          'Live browser build on GitHub Pages',
          'Readable board with per-animal glow and larger animal art',
          'Frost melts one layer per hit, including double-layer ice',
          'Puzzle builder that always starts with valid moves',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/AnimalPuzzle',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern browser on desktop or mobile',
      ram: '1 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 1c. TeamAi (Web game)
  {
    id: 'team-ai',
    name: 'TeamAi',
    tagline: 'Voice-commanded tactical first-person shooter for the browser. Lead Team A and Team B through tense SWAT operations with your voice, keyboard and mouse.',
    description: 'SWAT 4-inspired 3D tactical shooter running directly in your browser. Command your entry squad by voice in English or Swedish, breach locked doors, arrest suspects under strict rules of engagement and play solo or online co-op.',
    detailedAbout: 'TeamAi is a voice-commanded 3D tactical first-person shooter inspired by SWAT 4 and built to run directly in the browser with Three.js. You lead Team A (Ken, Maya) and Team B (Jack, Zoe) into high-stakes operations where planning, non-lethal arrests and discipline matter more than firepower.\n\n• Voice-commanded squad AI: Give tactical orders by voice (local Whisper AI or browser Web Speech, supporting English and Swedish) or address individual officers by name\n• Strict Rules of Engagement: Shout challenges, deploy flashbangs, kick locked doors and cuff surrendered suspects — arrests pay, unauthorized force hurts your debrief score\n• Career & Armory progression: Unlock new kit as you rank up (TX-4 carbine, ARC-2 stunner, S-87 shotgun, LL-12 launcher and ballistic shield), manage injured officers and toggle Ironman mode\n• Multi-storey tactical maps: Walkable stair flights, working service elevator, bomb defusal operations and dense furnished interiors\n• Solo, Daily Raid & Online Co-op: Play the campaign, repeat the First Deployment training, or team up via PeerJS co-op directly in the browser',
    version: 'v1.0.0-live',
    releaseDate: '2026-11-24',
    category: 'Games',
    tags: ['Spel', 'FPS', 'Taktik', 'Webb', 'Röststyrning'],
    platformBadge: 'WEB',
    projectType: 'web_game',
    liveDemoUrl: 'https://nrnworld.one/TeamAi/',
    featured: true,
    rating: 4.95,
    downloadsCount: 0,
    starsCount: 2,
    images: [...PROJECT_IMAGES.teamAi],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Web Browser / Three.js 3D', icon: 'globe' },
      { label: 'Voice Engine', value: 'Local Whisper AI & Web Speech (EN/SV)', icon: 'terminal' },
      { label: 'Modes', value: 'Campaign, Training, Daily Raid, Online Co-op', icon: 'layers' },
      { label: 'Squad AI', value: 'Team A & Team B tactical orders & ROE', icon: 'speed' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.11.24',
        isCurrent: true,
        items: [
          'Live browser build on GitHub Pages at nrnworld.one/TeamAi/',
          'Voice-commanded Team A & Team B squad AI with local Whisper speech recognition',
          'Multi-storey operations with walkable stairs, working service elevator and bomb defusal',
          'Career ranks, Armory unlocks, Rules of Engagement debrief and online PeerJS co-op',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/TeamAi',
    license: 'Open Source',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Modern desktop browser (Chrome or Edge recommended for voice control)',
      ram: '4 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 2. Doggy-Player (Direct Windows Download)
  {
    id: 'doggy-player',
    name: 'Doggy-Player',
    tagline: 'High-fidelity audio & video desktop media player with customized skinning, EQ, and gapless playback.',
    description: 'Streamlined, lightweight media player engineered for seamless audio playback, playlist management, real-time equalizer controls, and responsive themes.',
    detailedAbout: 'Doggy-Player is an intuitive and responsive desktop media player developed by nRnWorld. Engineered for smooth playback, gapless transitions, audio equalizer controls, and lightweight footprint on Windows.\n\nKey features:\n• High-fidelity playback engine with gapless transitions\n• 10-Band Graphic Equalizer with custom audio presets\n• Low CPU & memory footprint with instant startup\n• Dark theme with fluid responsive controls and album art display\n• Direct official releases from @nRn-World GitHub repository.',
    version: 'v1.1.71-stable',
    releaseDate: '2026-09-10',
    category: 'Windows',
    tags: ['Ljud', 'Spelare', 'Windows'],
    platformBadge: 'WIN',
    projectType: 'downloadable',
    featured: true,
    rating: 4.99,
    downloadsCount: 0,
    starsCount: 6,
    images: [...PROJECT_IMAGES.doggyPlayer],
    downloadOptions: [
      {
        id: 'doggy-zip',
        platform: 'Windows',
        label: 'Windows Setup Archive (.ZIP)',
        fileType: 'zip',
        size: '178.7 MB',
        filename: 'Doggy-Player-Setup-1.1.71.zip',
        directUrl: 'https://github.com/nRn-World/Doggy-Player/releases/download/v1.1.71/Doggy-Player-Setup-1.1.71.zip',
        githubReleaseUrl: 'https://github.com/nRn-World/Doggy-Player/releases/download/v1.1.71/Doggy-Player-Setup-1.1.71.zip',
        md5Checksum: '4ecba6e2bf11e5d1bef8a1b2c3d4e5f6',
        architecture: 'x64',
        isPrimary: true,
      }
    ],
    specs: [
      { label: 'Audio Engine', value: '32-Bit Floating Point Pipeline', icon: 'speed' },
      { label: 'Resource Usage', value: '< 25 MB RAM (Background)', icon: 'memory' },
      { label: 'Supported Formats', value: 'MP3, FLAC, WAV, AAC, OGG', icon: 'layers' },
      { label: 'License', value: 'MIT License', icon: 'shield' },
    ],
    changelog: [
      {
        version: 'v1.1.71',
        date: '2026.09.10',
        isCurrent: true,
        items: [
          'Release v1.1.71 with updated Windows installer and portable ZIP',
          'Added direct setup release package with auto-installer',
          'Enhanced 10-band equalizer presets and bass booster',
          'Optimized memory caching for large FLAC audio libraries',
          'Seamless integration with Windows media keys and notifications',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/Doggy-Player',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Recently Updated',
    systemRequirements: {
      os: 'Windows 10 / 11 (64-bit)',
      ram: '2 GB RAM',
      storage: '200 MB free space',
    }
  },

  // 3. WindowsSmartTaskbar (Direct Windows Download)
  {
    id: 'windows-smart-taskbar',
    name: 'WindowsSmartTaskbar',
    tagline: 'Sleek Windows system tray utility for smart application organization and taskbar decluttering.',
    description: 'Organize desktop programs, utilities, and games into custom categorized popup menus accessible right from the Windows system tray.',
    detailedAbout: 'WindowsSmartTaskbar is a high-performance Windows desktop utility built with C# and .NET 8. It resolves taskbar clutter by providing a fast, categorized tray launcher.\n\nKey features from the README:\n• Smart Organization: Group your favorite apps, folders, tools, and scripts into custom sub-menus (Work, Games, Tools, etc.).\n• Drag & Drop: Easily drag shortcuts or executables onto the window to organize them.\n• Quick Access Menu: Instant left-click access on the system tray icon.\n• Modern Dark UI: Designed with fluid responsiveness, rounded corners, and smooth animations.\n• Seamless Auto-Updates: Keeps the utility up to date automatically in the background.\n• Multi-Language Support: Built-in support for English, Swedish (Svenska), and Turkish.',
    version: 'v1.5.17-stable',
    releaseDate: '2026-08-23',
    category: 'Windows',
    tags: ['Windows', 'Verktyg', 'Skrivbord'],
    platformBadge: 'WIN',
    projectType: 'downloadable',
    featured: true,
    rating: 4.98,
    downloadsCount: 0,
    starsCount: 3,
    images: [...PROJECT_IMAGES.windowsSmartTaskbar],
    downloadOptions: [
      {
        id: 'wst-zip',
        platform: 'Windows',
        label: 'Portable Standalone (.ZIP)',
        fileType: 'zip',
        size: '67.9 MB',
        filename: 'WindowsSmartTaskbar-win-Portable.zip',
        directUrl: 'https://github.com/nRn-World/WindowsSmartTaskbar/releases/download/v1.5.17/WindowsSmartTaskbar-win-Portable.zip',
        githubReleaseUrl: 'https://github.com/nRn-World/WindowsSmartTaskbar/releases/download/v1.5.17/WindowsSmartTaskbar-win-Portable.zip',
        md5Checksum: 'a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3',
        architecture: 'x64',
        isPrimary: true,
      }
    ],
    specs: [
      { label: 'Framework', value: 'C# / .NET 8 Desktop Runtime', icon: 'cpu' },
      { label: 'Memory Usage', value: '< 18 MB RAM (Minimized)', icon: 'memory' },
      { label: 'Startup Speed', value: '< 120ms Instant Launch', icon: 'speed' },
      { label: 'License', value: 'nRn World Non-Commercial', icon: 'shield' },
    ],
    changelog: [
      {
        version: 'v1.5.17',
        date: '2026.08.23',
        isCurrent: true,
        items: [
          'Release v1.5.17 with enhanced Windows 11 system tray integration',
          'Instant tray popup animations with smooth easing',
          'Updated Swedish, English, and Turkish localization strings',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/WindowsSmartTaskbar',
    license: 'nRn World Non-Commercial License',
    maintainer: 'nRnWorld',
    lastUpdated: '1 week ago',
    systemRequirements: {
      os: 'Windows 10 / 11 (64-bit)',
      ram: '4 GB RAM minimum',
      storage: '80 MB free space',
      runtime: '.NET 8.0 Runtime',
    }
  },

  // 4. NOBreak-Audio-Builder (Direct Download)
  {
    id: 'nobreak-audio-builder',
    name: 'NOBreak-Audio-Builder',
    tagline: 'Professional desktop audio mixer for creating seamless, gapless audio compilations.',
    description: 'Create continuous, gapless audio mixes with microsecond-accurate crossfading, built-in dynamic EQ, loudness auto-normalization (LUFS), and visual waveform export.',
    detailedAbout: 'NOBreak-Audio-Builder is engineered for audio creators, DJs, fitness instructors, and sound designers who require zero-latency, seamless track transitions without audio dropouts or silence gaps.\n\nHighlights from the README:\n• Gapless Audio Compilations: Microsecond boundary crossfading between mixed tracks.\n• Per-Track Sound Stage: Individual track EQ, gain control, trim markers, and fade curves.\n• Auto-Normalization: Integrated LUFS target mastering to prevent unexpected volume spikes.\n• Visual Waveform Personalization: Interactive audio spectrum visualizer and timeline editing.\n• Multi-Format Export: High-bitrate MP3, 24-bit WAV, and FLAC compilation rendering.',
    version: 'v1.0.7-stable',
    releaseDate: '2026-08-20',
    category: 'Windows',
    tags: ['Ljud', 'Desktop', 'Produktion'],
    platformBadge: 'WIN',
    projectType: 'downloadable',
    featured: true,
    rating: 4.96,
    downloadsCount: 0,
    starsCount: 3,
    images: [...PROJECT_IMAGES.nobreakAudioBuilder],
    downloadOptions: [
      {
        id: 'nobreak-zip',
        platform: 'Windows',
        label: 'Windows Archive (.ZIP)',
        fileType: 'zip',
        size: '153.1 MB',
        filename: 'NoBreak-Audio-Builder-1.0.7-windows.zip',
        directUrl: 'https://github.com/nRn-World/NOBreak-Audio-Builder/releases/download/v1.0.7/NoBreak-Audio-Builder-1.0.7-windows.zip',
        githubReleaseUrl: 'https://github.com/nRn-World/NOBreak-Audio-Builder/releases/download/v1.0.7/NoBreak-Audio-Builder-1.0.7-windows.zip',
        md5Checksum: '9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b',
        architecture: 'x64',
        isPrimary: true,
      }
    ],
    specs: [
      { label: 'Audio Engine', value: 'High-Precision Web Audio DSP', icon: 'speed' },
      { label: 'Mastering', value: 'EBU R128 / LUFS Loudness Control', icon: 'layers' },
      { label: 'Supported Inputs', value: 'WAV, MP3, FLAC, OGG, AAC, M4A', icon: 'memory' },
      { label: 'Render Latency', value: 'Zero-Gap Audio Stitching', icon: 'timer' },
    ],
    changelog: [
      {
        version: 'v1.0.7',
        date: '2026.08.20',
        isCurrent: true,
        items: [
          'Release v1.0.7 with gapless track sequencing improvements',
          'Interactive 5-band parametric equalizer module',
          'Introduced automatic BPM detection and beat-align snapping',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/NOBreak-Audio-Builder',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: '1 week ago',
    systemRequirements: {
      os: 'Windows 10 / 11 64-bit',
      ram: '8 GB RAM recommended',
      storage: '250 MB free disk space',
    }
  },

  // 5. OctosArmy (Direct Windows Download)
  {
    id: 'octos-army',
    name: 'OctosArmy',
    tagline: 'Multi-agent AI orchestration system for autonomous file management and workspace hygiene.',
    description: 'Deploy coordinated LLM drone agents to autonomously inspect, tag, organize, and sanitize workspace directories within strict security sandboxes.',
    detailedAbout: 'OctosArmy is a secure, multi-agent AI system designed for autonomous file and project management. An elite swarm of LLM drones scans directories, analyzes codebases, detects secret credentials, tags assets, and organizes complex file structures safely within user-defined sandboxes.\n\nHighlights from the README:\n• Swarm Orchestration: Multi-drone AI agents divide and conquer large workspace directories.\n• Secret Credential Detection: Proactively scans for leaked API keys, tokens, and private certificates.\n• Air-Gapped Sandbox: All operations take place locally inside strict security boundaries.\n• Interactive TUI: Real-time terminal user interface displaying live drone telemetry and progress.',
    version: 'v1.1.36-stable',
    releaseDate: '2026-08-24',
    category: 'Windows',
    tags: ['AI-Agenter', 'CLI', 'Säkerhet'],
    platformBadge: 'CLI',
    projectType: 'downloadable',
    featured: true,
    rating: 4.94,
    downloadsCount: 0,
    starsCount: 6,
    images: [...PROJECT_IMAGES.octosArmy],
    downloadOptions: [
      {
        id: 'octos-exe',
        platform: 'Windows',
        label: 'Windows Setup (.EXE)',
        fileType: 'exe',
        size: '109.1 MB',
        filename: 'OctosArmy-Setup-1.1.36.exe',
        directUrl: 'https://github.com/nRn-World/OctosArmy/releases/download/v1.1.36/OctosArmy-Setup-1.1.36.exe',
        githubReleaseUrl: 'https://github.com/nRn-World/OctosArmy/releases/download/v1.1.36/OctosArmy-Setup-1.1.36.exe',
        md5Checksum: 'f99362c95f5cba9c3c8b65e6b44d1f8a',
        architecture: 'x64',
        isPrimary: true,
      },
    ],
    specs: [
      { label: 'Architecture', value: 'Multi-Agent LLM Orchestrator', icon: 'cpu' },
      { label: 'Security Model', value: 'Strict Air-Gapped Sandbox', icon: 'shield' },
      { label: 'Task Throughput', value: '10,000+ Files Processed / min', icon: 'speed' },
      { label: 'Telemetry', value: 'Zero Cloud Telemetry', icon: 'terminal' },
    ],
    changelog: [
      {
        version: 'v1.1.36',
        date: '2026.08.24',
        isCurrent: true,
        items: [
          'Release v1.1.36 with multi-threaded drone workers',
          'Enhanced sensitive token detector (.env, API keys, certificates)',
          'Interactive terminal TUI dashboard',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/OctosArmy',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: '1 week ago',
    systemRequirements: {
      os: 'Windows 10/11, macOS 12+, Linux',
      ram: '4 GB RAM',
      storage: '100 MB free space',
    }
  },

  // 6. TheSilentRoom1986 (Direct Game Link)
  {
    id: 'the-silent-room-1986',
    name: 'TheSilentRoom1986',
    tagline: 'A 1980s-inspired underground typing game where your words manifest into reality to defy the regime.',
    description: 'Step into the 1980s Cold War underground. Evade the secret police, broadcast banned frequencies, and ignite a digital revolution using keystroke commands.',
    detailedAbout: 'TheSilentRoom1986 is an interactive retro narrative typing game. Set behind the Iron Curtain in an alternative 1986, you operate a smuggled terminal in a soundproof bunker to decrypt messages, counter-hack surveillance nodes, and broadcast forbidden truth.\n\nPlay directly in your browser without installation.',
    version: 'v1.0.2-live',
    releaseDate: '2026-08-28',
    category: 'Games',
    tags: ['Spel', 'Retro', 'Webb', 'Thriller'],
    platformBadge: 'WEB',
    projectType: 'web_game',
    liveDemoUrl: 'https://nrnworld.one/TheSilentRoom1986/',
    featured: true,
    rating: 4.95,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.theSilentRoom1986],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Web Browser / HTML5', icon: 'globe' },
      { label: 'Era Aesthetic', value: 'CRT Terminal Phosphor Green / Amber', icon: 'terminal' },
      { label: 'Audio', value: 'Mechanical Keystrokes & Ambient Synth', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.2',
        date: '2026.08.28',
        isCurrent: true,
        items: [
          'Direct online web build live on GitHub Pages',
          'Added chapter 3 bunker evacuation scenario',
          'Enhanced CRT scanline shaders and mechanical audio triggers',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/TheSilentRoom1986',
    license: 'Other / Non-Commercial',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern web browser',
      ram: '2 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 7. NeonPathPuzzle (Direct Game Link)
  {
    id: 'neon-path-puzzle',
    name: 'NeonPathPuzzle',
    tagline: 'Challenging neon light pathfinding and circuit alignment logic game.',
    description: 'Connect glowing circuit routes, navigate refractive optical mirrors, and solve brain-bending laser puzzles in this stylish neon aesthetic game.',
    detailedAbout: 'NeonPathPuzzle tests spatial reasoning and logical deduction. Rotate circuit nodes, align laser conduits, and power up neon cores across increasing difficulty levels.',
    version: 'v1.0.0-live',
    releaseDate: '2026-08-24',
    category: 'Games',
    tags: ['Spel', 'Pussel', 'Webb', 'Neon'],
    platformBadge: 'WEB',
    projectType: 'web_game',
    liveDemoUrl: 'https://nrnworld.one/NeonPathPuzzle/',
    featured: false,
    rating: 4.88,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.neonPathPuzzle],
    downloadOptions: [],
    specs: [
      { label: 'Technology', value: 'HTML5 Canvas / TypeScript', icon: 'globe' },
      { label: 'Levels', value: '50+ Handmade Puzzle Boards', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.08.24',
        isCurrent: true,
        items: ['Initial live release on GitHub Pages']
      }
    ],
    githubUrl: 'https://github.com/nRn-World/NeonPathPuzzle',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern browser',
      ram: '1 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 8. Time Architect (Web + Android + iOS)
  {
    id: 'time-architect',
    name: 'Time Architect',
    tagline: 'A calm, deterministic time-manipulation puzzler: rewind, freeze and fast-forward individual mechanisms to cross clockwork chambers.',
    description: 'Twelve handcrafted clockwork chambers where the world only ticks when you move. Freeze a bridge mid-span, rewind a failing gate, and read the rhythm before the chamber remembers you.',
    detailedAbout: `Time Architect is a complete puzzle campaign built around one clean rule: every step advances the chamber clock. Dials, bridges and drones all keep their own time, and you can rewind, pause, play or fast-forward any one of them - but only one moment can be held still at a time.

• 12 handcrafted chambers with a tutorial curve, par targets and a finale
• Deterministic simulation shared by the game, its tests and an automated solver
• Original isometric renderer drawn procedurally on canvas, no engine and no image packs
• Seven complete languages including Arabic right-to-left and Japanese
• Full offline play, free undo, instant restart, no ads and no analytics
• Ships as a browser game, an Android app and an iOS build from one codebase

Play instantly in the browser, or install the Android build from the repository.`,
    version: 'v1.1.0',
    releaseDate: '2026-10-24',
    category: 'Games',
    tags: ['Spel', 'Pussel', 'Webb', 'Android', 'iOS'],
    platformBadge: 'CROSS',
    projectType: 'web_game',
    liveDemoUrl: 'https://nrnworld.one/TimeArchitect/',
    featured: false,
    rating: 5,
    downloadsCount: 0,
    starsCount: 0,
    images: [...PROJECT_IMAGES.timeArchitect],
    downloadOptions: [],
    specs: [
      { label: 'Platforms', value: 'Browser, Android, iOS', icon: 'globe' },
      { label: 'Content', value: '12 handcrafted chambers + finale', icon: 'layers' },
      { label: 'Languages', value: '7 (incl. Arabic RTL)', icon: 'globe' },
      { label: 'Engine', value: 'Original isometric canvas renderer', icon: 'terminal' },
    ],
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026.10.24',
        isCurrent: true,
        items: [
          'Live browser build with offline support',
          'Android app (1.1.0) and iOS project generated from the same codebase',
          'Original adaptive icon, splash and studio credits',
          'Native back-button, haptics and dialog fixes found in device testing',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/TimeArchitect',
    license: 'Source-available (non-commercial)',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern browser; Android 6+; iOS 15+',
      ram: '1 GB RAM',
      storage: 'Runs in browser / 7 MB app',
    }
  },

  // 8b. Dream Garden (Web + PWA game)
  {
    id: 'dream-garden',
    name: 'Dream Garden',
    tagline: 'A cozy night-garden simulation: plant dream flowers, befriend six spirits and uncover a gentle mystery.',
    description: 'Grow eight impossible flowers in a small island garden that lives on moonlight. Water, harvest and sell blooms, fulfil the wishes of dream spirits, deepen six spirit bonds and finish a six-chapter story — entirely offline, with no ads and no tracking.',
    detailedAbout: `Dream Garden is a complete cozy game about tending a garden that only grows at night. Every flower has its own growth rhythm, every spirit remembers what you gave them, and the island keeps a journal of everything you grow.

• 8 dream flowers across four tiers, each with its own art, rhythm and value
• 6 bondable dream spirits with gifts, wishes and story threads
• 12 unlockable beds, a decor shop and a daily night gift
• A six-chapter story with a real finale, plus milestones and stats
• Seven complete languages including Arabic right-to-left and Japanese
• Original procedural SVG art and Web Audio soundtrack, no image packs
• Full offline play, installable PWA, no ads and no analytics

Play instantly in the browser, or install it to your home screen and keep growing.`,
    version: 'v1.0.0',
    releaseDate: '2026-10-24',
    category: 'Games',
    tags: ['Spel', 'Simulation', 'Webb', 'PWA'],
    platformBadge: 'WEB',
    projectType: 'web_game',
    liveDemoUrl: 'https://nrnworld.one/DreamGarden/',
    featured: false,
    rating: 5,
    downloadsCount: 0,
    starsCount: 0,
    images: [...PROJECT_IMAGES.dreamGarden],
    downloadOptions: [],
    specs: [
      { label: 'Platforms', value: 'Browser, installable PWA', icon: 'globe' },
      { label: 'Content', value: '8 flowers, 6 spirits, 6 story chapters', icon: 'layers' },
      { label: 'Languages', value: '7 (incl. Arabic RTL)', icon: 'globe' },
      { label: 'Engine', value: 'Procedural SVG art + Web Audio', icon: 'terminal' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.10.24',
        isCurrent: true,
        items: [
          'Live browser build with full offline play',
          'Complete cozy campaign: flowers, spirits, wishes and story finale',
          'Installable PWA with the official nRnWorld mark and icon set',
          'Seven languages, Arabic right-to-left and Japanese included',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/DreamGarden',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern browser on desktop or mobile',
      ram: '1 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 8b. DualShots (Android APK + Web Preview)
  {
    id: 'dualshots',
    name: 'DualShots',
    tagline: 'Record from the front and back cameras simultaneously on Android — 100% free and unlimited.',
    description: 'Native Android dual-camera app built with Kotlin, Jetpack Compose and CameraX. Record one composed Dual View video, two separate files, or both at once — with movable PiP, 4K, HEVC, pause/resume in one file and an interactive web preview.',
    detailedAbout: 'DualShots is a free, unlimited Android camera app that records from the front and back cameras at the same time using the CameraX Dual Concurrent Camera API and a custom OpenGL compositor.\n\n• Three recording modes: Dual View (single composed picture-in-picture MP4), Separate Videos (two independent files) or Both Options (all three files in one take)\n• Movable & resizable small camera: Drag the overlay anywhere, resize it from the corner, pinch to zoom each camera independently, or pause/hide either camera mid-take\n• Pause & resume in one file: Freeze the timer and continue recording into the same MP4 instead of splitting clips\n• 100% free & unlimited: Full 4K Ultra HD, HEVC codec, per-camera aspect ratios (9:16, 16:9, 1:1, 4:3) and custom output format (e.g. 16:9 for YouTube) with no paywalls or watermarks\n• Built-in gallery, stats & photo capture: Take still photos anytime, preview/share/delete clips in-app, or try the live browser preview right away',
    version: 'v1.2.8',
    releaseDate: '2026-11-25',
    category: 'Android',
    tags: ['Mobil', 'Android', 'APK', 'Kamera', 'Video'],
    platformBadge: 'APK',
    projectType: 'web_app',
    liveDemoUrl: 'https://nrnworld.one/DualShots/',
    featured: true,
    rating: 4.95,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.dualShots],
    downloadOptions: [
      {
        id: 'dualshots-apk',
        platform: 'Android',
        label: 'Android APK (v1.2.8)',
        fileType: 'apk',
        size: '12.8 MB',
        filename: 'DualShots-v1.2.8.apk',
        directUrl: 'https://github.com/nRn-World/DualShots/releases/latest/download/DualShots-v1.2.8.apk',
        githubReleaseUrl: 'https://github.com/nRn-World/DualShots/releases/latest',
        isPrimary: true,
      },
    ],
    specs: [
      { label: 'Camera Engine', value: 'CameraX 1.5 Dual Concurrent + OpenGL ES', icon: 'cpu' },
      { label: 'Recording Modes', value: 'Dual View / Separate / Both Options', icon: 'layers' },
      { label: 'Quality & Codec', value: 'Up to 4K Ultra HD · MP4 & HEVC (Free)', icon: 'speed' },
      { label: 'Platforms', value: 'Android 7.0+ (APK) & Live Web Preview', icon: 'smartphone' },
    ],
    changelog: [
      {
        version: 'v1.2.8',
        date: '2026.11.25',
        isCurrent: true,
        items: [
          '100% free and unlimited — 4K, HEVC, Both Options and all aspect ratios unlocked for everyone',
          'Official Android APK release on GitHub Releases with mobile install prompt on the web preview',
          'Live browser preview deployed at nrnworld.one/DualShots/',
          'OpenGL Dual View compositor, pause/resume in a single file, movable PiP and photo capture',
        ],
      },
    ],
    githubUrl: 'https://github.com/nRn-World/DualShots',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'v1.2.8',
    systemRequirements: {
      os: 'Android 7.0 (API 24) or newer — or any modern browser for the live web preview',
      ram: '2 GB RAM',
      storage: '25 MB',
    },
  },

  // 9. DoneTogether (Web App + Android APK)
  {
    id: 'done-together',
    name: 'DoneTogether',
    tagline: 'Real-time collaborative planning app for teams and friends, built with React, TypeScript, and Firebase.',
    description: 'Intelligent collaborative task manager with instant real-time synchronization, smart deadline reminders, and responsive cross-platform UI. Use in the browser or install the Android app from Google Play.',
    detailedAbout: 'DoneTogether is a modern collaborative planning application designed for teams, couples, and friends. Built with React, TypeScript, and Firebase, it provides real-time state synchronization, smart milestone tracking, custom tag workflows, and dark-themed aesthetics.\n\nOpen directly in your browser, install as a PWA, or install the official Android app from Google Play.',
    version: 'v1.3.5',
    releaseDate: '2026-11-24',
    category: 'Android',
    tags: ['Mobil', 'Webb', 'Android', 'Google Play'],
    platformBadge: 'APK',
    projectType: 'web_app',
    liveDemoUrl: 'https://nrnworld.one/DoneTogether/',
    storeUrl: 'https://play.google.com/store/apps/details?id=nrn.DoneTogether.com',
    featured: true,
    rating: 4.90,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.doneTogether],
    videoUrl: '/media/projects/donetogether.mp4',
    downloadOptions: [],
    specs: [
      { label: 'Sync Engine', value: 'Real-Time Firebase Synchronization', icon: 'wifi' },
      { label: 'Offline Mode', value: 'Optimistic Caching & Offline PWA', icon: 'memory' },
      { label: 'Platforms', value: 'Web PWA / Google Play / iOS', icon: 'smartphone' },
    ],
    changelog: [
      {
        version: 'v1.3.5',
        date: '2026.11.24',
        isCurrent: true,
        items: [
          'Android 1.3.5 is live on Google Play',
          'Share dialog copy button fits the frame again',
          'Notification icon and push logging fixes',
        ],
      },
      {
        version: 'v1.3.4',
        date: '2026.08.19',
        items: [
          'Native push notifications and plan-complete notice',
          'Dark theme initialisation and ad-free policy',
        ],
      },
      {
        version: 'v1.2.2',
        date: '2026.09.03',
        items: [
          'Official Android APK release on GitHub Releases',
          'Direct mobile install link for phones and tablets',
          'Web app remains available on GitHub Pages',
        ],
      },
      {
        version: 'v1.3.2',
        date: '2026.08.19',
        items: [
          'Direct online web app live on GitHub Pages',
          'Real-time cursor & presence badges for collaborators',
          'Polished midnight obsidian theme palette',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/DoneTogether',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Recently Updated',
    systemRequirements: {
      os: 'Modern browser, or Android 8+ for APK',
      ram: '2 GB RAM',
      storage: 'Web: browser only · APK: ~5 MB',
    }
  },

  // 9. NexNote (Direct Web App)
  {
    id: 'nex-note',
    name: 'NexNote',
    tagline: 'Minimalist, distraction-free markdown note-taking suite with instant live preview and KaTeX math.',
    description: 'Lightweight, ultra-fast Markdown editor with split-screen live KaTeX math rendering, vim keybindings, local folder synchronization, and instant export.',
    detailedAbout: 'NexNote delivers a clean, frictionless writing environment for developers, researchers, and technical writers.\n\nHighlights:\n• Instant KaTeX Math & Mermaid Diagrams: Split-screen live preview with high-speed rendering.\n• Plain-Text Markdown Vault: Stores your files directly with instant export.\n• Vim & Emacs Keybinding Modes: Full keyboard navigation for power users.\n• Zero Cloud Requirement: Completely private and local offline note-taking.',
    version: 'v1.1.30-live',
    releaseDate: '2026-08-14',
    category: 'Websites',
    tags: ['Verktyg', 'Webb', 'Editor', 'Markdown'],
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://nrnworld.one/NexNote/',
    featured: true,
    rating: 4.95,
    downloadsCount: 0,
    starsCount: 7,
    images: [...PROJECT_IMAGES.nexNote],
    downloadOptions: [],
    specs: [
      { label: 'Startup Latency', value: '< 50ms Instant Load', icon: 'speed' },
      { label: 'Syntax Engine', value: 'CommonMark + KaTeX + Mermaid', icon: 'layers' },
      { label: 'Storage', value: 'Local Browser Storage & Direct Export', icon: 'memory' },
    ],
    changelog: [
      {
        version: 'v1.1.30',
        date: '2026.08.14',
        isCurrent: true,
        items: [
          'Live deployment on Vercel with KaTeX split preview',
          'Added instant PDF and HTML export with custom CSS themes',
          'Vim & Emacs navigation keybinding modes',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/NexNote',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern web browser',
      ram: '1 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 10. SecretPrompts (Direct Web App)
  {
    id: 'secret-prompts',
    name: 'SecretPrompts',
    tagline: 'Curated AI image prompt library with model settings, variations, and reference outputs.',
    description: 'Browse original AI image prompts with tested settings, expected visual outcomes, and one-click copy for Midjourney, Gemini, ChatGPT, and DALL-E.',
    detailedAbout: 'SecretPrompts is an editorial AI prompt library maintained by nRnWorld. Each prompt includes a dedicated explanation covering purpose, recommended model, aspect ratio and style parameters, practical variations, and what to expect in the output.',
    version: 'v1.0.0-live',
    releaseDate: '2026-08-20',
    category: 'Websites',
    tags: ['AI', 'Prompting', 'Webb', 'Verktyg'],
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://nrnworld.one/SecretPrompts/',
    featured: true,
    rating: 4.90,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.secretPrompts],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Live Web App on Vercel', icon: 'globe' },
      { label: 'AI Support', value: 'Claude 3.5, GPT-4o, Gemini 1.5/2.0', icon: 'cpu' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.08.20',
        isCurrent: true,
        items: ['Live web release on Vercel with copyable prompt templates']
      }
    ],
    githubUrl: 'https://github.com/nRn-World/SecretPrompts',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern web browser',
      ram: '1 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 11. SiteScannerPro (Direct Web App)
  {
    id: 'site-scanner-pro',
    name: 'SiteScannerPro',
    tagline: 'Website health analysis for SEO, performance, security, accessibility, and code quality.',
    description: 'Instantly audit websites for security headers, SSL certificate status, meta SEO optimization, broken links, and core web vitals.',
    detailedAbout: 'SiteScannerPro is a web inspection suite that audits domain security, HTTP headers (CSP, HSTS, X-Frame-Options), SEO markup, OpenGraph cards, and accessibility performance directly from your browser.',
    version: 'v1.1.0-live',
    releaseDate: '2026-08-22',
    category: 'Websites',
    tags: ['Säkerhet', 'SEO', 'Webb', 'Analys'],
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://nrnworld.one/SiteScannerPro/',
    featured: true,
    rating: 4.93,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.siteScannerPro],
    downloadOptions: [],
    specs: [
      { label: 'Analysis Engine', value: 'Client-side & Header Fetch Pipeline', icon: 'speed' },
      { label: 'Security Checks', value: 'SSL, CSP, HSTS, Referrer Policy', icon: 'shield' },
    ],
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026.08.22',
        isCurrent: true,
        items: ['Live release on GitHub Pages with instant domain health scanner']
      }
    ],
    githubUrl: 'https://github.com/nRn-World/SiteScannerPro',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern web browser',
      ram: '2 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 12. GLOBAL_EMERGENCY (Direct Web App)
  {
    id: 'global-emergency',
    name: 'GLOBAL_EMERGENCY',
    tagline: 'Global Emergency, source-backed country emergency information and travel safety PWA.',
    description: 'Instant offline-ready directory of international emergency phone numbers (Police, Ambulance, Fire), embassy contacts, and localized crisis assistance.',
    detailedAbout: 'GLOBAL_EMERGENCY is an emergency directory and travel safety PWA designed to function completely offline without internet connection when traveling abroad.',
    version: 'v1.0.0-live',
    releaseDate: '2026-08-21',
    category: 'Websites',
    tags: ['Säkerhet', 'Resor', 'Webb', 'PWA'],
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://nrnworld.one/GLOBAL_EMERGENCY/',
    featured: false,
    rating: 4.94,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.globalEmergency],
    downloadOptions: [],
    specs: [
      { label: 'Coverage', value: '190+ Countries & Territories', icon: 'globe' },
      { label: 'Offline Mode', value: '100% Offline PWA Caching', icon: 'memory' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.08.21',
        isCurrent: true,
        items: ['Live web release on GitHub Pages with offline PWA support']
      }
    ],
    githubUrl: 'https://github.com/nRn-World/GLOBAL_EMERGENCY',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any web browser or smartphone',
      ram: '512 MB RAM',
      storage: 'Runs in browser',
    }
  },

  // 13. PrivateLinkSaver (Chrome Web Store Extension)
  {
    id: 'private-link-saver',
    name: 'PrivateLinkSaver',
    tagline: 'A secure Chrome extension to privately save, organize, and manage bookmarks with password protection.',
    description: 'Zero-knowledge encrypted link manager and Chrome extension. Safely save, categorize, and password-protect your links directly in your browser.',
    detailedAbout: 'PrivateLinkSaver is a privacy-first browser extension published on the official Google Chrome Web Store. It keeps your personal research, secret bookmarks, and workflow links confidential with master password protection.',
    version: 'v2.5.3-store',
    releaseDate: '2026-08-23',
    category: 'Chrome Extensions',
    tags: ['Chrome', 'Extension', 'Security', 'Webb'],
    platformBadge: 'TOOL',
    projectType: 'browser_extension',
    liveDemoUrl: 'https://chromewebstore.google.com/detail/privatelinksaver/kdnhcpdhlpopdggnbkechdkcdbolkinf?hl=sv',
    featured: true,
    rating: 4.92,
    downloadsCount: 0,
    starsCount: 3,
    images: [...PROJECT_IMAGES.privateLinkSaver],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Google Chrome Web Store Extension', icon: 'globe' },
      { label: 'Encryption', value: 'AES-256-GCM + PBKDF2 Password Protection', icon: 'shield' },
      { label: 'Compatibility', value: 'Chrome, Brave, Edge, Opera, Vivaldi', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v2.5.3',
        date: '2026.08.23',
        isCurrent: true,
        items: [
          'Manifest version aligned with Chrome Web Store package 2.5.3',
          'Biometric and master password vault unlock',
          'Offline encrypted JSON backup & restore',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/PrivateLinkSaver',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Chrome Web Store',
    systemRequirements: {
      os: 'Google Chrome, Brave, Microsoft Edge, or Chromium browser',
      ram: '512 MB RAM',
      storage: '20 MB',
    }
  },

  // 14. BUGRAIDER (AI Agent Bug Hunter Prompt/Tool)
  {
    id: 'bugraider',
    name: 'BUGRAIDER',
    tagline: 'Drop it into any AI agent and watch it hunt every bug, security flaw, and dead code in your project.',
    description: 'Autonomous AI vulnerability and bug scanning system. Analyzes codebases, identifies edge cases, and provides surgical bug fixes.',
    detailedAbout: 'BUGRAIDER is a specialized agent framework developed to audit code repositories for logic bugs, memory leaks, security vulnerabilities, and deprecated patterns.',
    version: 'v1.0.0-repo',
    releaseDate: '2026-08-25',
    category: 'Windows',
    tags: ['AI-Agenter', 'Säkerhet', 'CLI', 'BugHunter'],
    platformBadge: 'CLI',
    projectType: 'github_repo',
    featured: true,
    rating: 4.96,
    downloadsCount: 0,
    starsCount: 8,
    images: [...PROJECT_IMAGES.bugraider],
    downloadOptions: [],
    specs: [
      { label: 'System', value: 'AI Agent Prompt / Tool Suite', icon: 'cpu' },
      { label: 'Compatibility', value: 'Claude, Gemini, GPT-4, Cursor, Windsurf', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.08.25',
        isCurrent: true,
        items: ['Initial public release on GitHub with agent instructions']
      }
    ],
    githubUrl: 'https://github.com/nRn-World/BUGRAIDER',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Active Repo',
    systemRequirements: {
      os: 'Any platform with an AI coding agent or LLM interface',
      ram: 'N/A',
      storage: 'Repository',
    }
  },

  // 15. BluetoothSafetyLock (Windows BLE Daemon)
  {
    id: 'bluetooth-safety-lock',
    name: 'BluetoothSafetyLock',
    tagline: 'Automated proximity lock utility that secures your Windows workstation when your Bluetooth device disconnects.',
    description: 'Lightweight background utility for Windows that monitors paired Bluetooth devices and instantly locks your PC when you step away.',
    detailedAbout: 'BluetoothSafetyLock continuously monitors the RSSI signal strength of paired Bluetooth tokens or phones, automatically triggering Windows Lock Workstation on signal loss.',
    version: 'v1.0-stable',
    releaseDate: '2026-08-20',
    category: 'Windows',
    tags: ['Säkerhet', 'Bluetooth', 'Windows', 'C#'],
    platformBadge: 'WIN',
    projectType: 'downloadable',
    featured: false,
    rating: 4.93,
    downloadsCount: 0,
    starsCount: 2,
    images: [...PROJECT_IMAGES.bluetoothSafetyLock],
    downloadOptions: [
      {
        id: 'btlock-zip',
        platform: 'Windows',
        label: 'Windows Portable Archive (.ZIP)',
        fileType: 'zip',
        size: '84.5 MB',
        filename: 'BluetoothSafetyLock-v1.0.zip',
        directUrl: 'https://github.com/nRn-World/BluetoothSafetyLock/releases/download/v1.0/BluetoothSafetyLock-v1.0.zip',
        githubReleaseUrl: 'https://github.com/nRn-World/BluetoothSafetyLock/releases/download/v1.0/BluetoothSafetyLock-v1.0.zip',
        md5Checksum: 'a1b2c3d4e5f6789012345678abcdef01',
        architecture: 'x64',
        isPrimary: true,
      }
    ],
    specs: [
      { label: 'Bluetooth Stack', value: 'Windows.Devices.Bluetooth API', icon: 'wifi' },
      { label: 'Lock Latency', value: '< 400ms on Signal Loss', icon: 'speed' },
    ],
    changelog: [
      {
        version: 'v1.0',
        date: '2026.08.20',
        isCurrent: true,
        items: [
          'Release v1.0 with Windows portable ZIP download',
          'Bluetooth proximity daemon with automatic workstation lock',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/BluetoothSafetyLock',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Recently Updated',
    systemRequirements: {
      os: 'Windows 10 / 11 with Bluetooth adapter',
      ram: '2 GB RAM',
      storage: '40 MB',
    }
  },

  // 16. FlashVideoDownloader (Chrome Web Store Extension)
  {
    id: 'flash-video-downloader',
    name: 'FlashVideoDownloader',
    tagline: 'Save open, unencrypted web videos (MP4, WEBM, M3U8) you own or have permission to download.',
    description: 'Browser extension for lawful offline saving of open, non-DRM videos (MP4, WEBM, M3U8) from the active tab. Local history only, no cloud, no tracking. Do not download copyrighted content without rights or permission.',
    detailedAbout: 'FlashVideoDownloader is a browser extension for saving open, unencrypted web video streams (MP4, WEBM, and non-DRM M3U8) that you own, created, or have explicit permission to archive offline. It never bypasses DRM or paywalls, keeps download history locally in your browser, and includes clear lawful-use boundaries: never use it to download copyrighted videos without authorization or in violation of a website\'s terms.',
    version: 'v3.3.2-store',
    releaseDate: '2026-09-10',
    category: 'Chrome Extensions',
    tags: ['Chrome', 'Extension', 'Video', 'Download'],
    platformBadge: 'TOOL',
    projectType: 'browser_extension',
    liveDemoUrl: 'https://chromewebstore.google.com/detail/flash-video-downloader/blbajmihakahbldejkginpccillhakdg',
    featured: false,
    rating: 4.85,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.flashVideoDownloader],
    videoUrl: '/media/projects/flashvideodownloader.mp4',
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Google Chrome Web Store Extension', icon: 'globe' },
      { label: 'Formats', value: 'MP4, WEBM, M3U8', icon: 'layers' },
      { label: 'Compatibility', value: 'Chrome, Brave, Edge, Opera, Vivaldi', icon: 'shield' },
    ],
    changelog: [
      {
        version: 'v3.3.2',
        date: '2026.09.10',
        isCurrent: true,
        items: [
          'Bump to 3.3.2 for Chrome Web Store package replacement',
          'Freemium / Ko-fi Pro licensing aligned with live product',
          'Detect and download open videos (MP4, WEBM, M3U8)',
          'Preview, pause and cancel downloads with local history',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/FlashVideoDownloader',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Chrome Web Store',
    systemRequirements: {
      os: 'Google Chrome, Brave, Microsoft Edge, or Chromium browser',
      ram: '512 MB RAM',
      storage: '20 MB',
    }
  },

  // 17. NotePin
  {
    id: 'note-pin',
    name: 'NotePin',
    tagline: 'Chrome extension that pins sticky notes to any webpage, private and offline.',
    description: 'Pin sticky notes to any webpage and anchor them to page elements. Notes stay in your browser, work offline and are never uploaded.',
    detailedAbout: 'NotePin is a Chrome extension that lets you stick lightweight notes on any website, anchored to the element you choose, stored locally and fully private.',
    version: 'v1.0.0-repo',
    releaseDate: '2026-08-16',
    category: 'Chrome Extensions',
    tags: ['Chrome', 'Extension', 'Anteckningar', 'Verktyg'],
    platformBadge: 'TOOL',
    projectType: 'browser_extension',
    liveDemoUrl: 'https://chromewebstore.google.com/detail/notepin/fbodkflennhdbmabddjjmpfccpdghlmo?hl=sv',
    featured: false,
    rating: 4.88,
    downloadsCount: 0,
    starsCount: 2,
    images: [...PROJECT_IMAGES.notePin],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'TypeScript / Desktop', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.08.16',
        isCurrent: true,
        items: ['Initial repository release on GitHub']
      }
    ],
    githubUrl: 'https://github.com/nRn-World/NotePin',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Active Repo',
    systemRequirements: {
      os: 'Windows / Mac / Linux',
      ram: '1 GB RAM',
      storage: '20 MB',
    }
  },

  // 18. ParkiSthlm (Stockholm Parking Map)
  {
    id: 'parkisthlm',
    name: 'ParkiSthlm',
    tagline: 'Realtidskarta för gatuparkering i Stockholm med officiella taxezoner och priser.',
    description: 'Interaktiv webbkarta som visar Stockholms fem officiella parkeringstaxor, realtidsdata och offline-stöd direkt i webbläsaren.',
    detailedAbout: 'ParkiSthlm är en mobilanpassad webbapp som hjälper dig hitta parkering och se gällande taxor i Stockholms stad. Visar Taxa 1–5 med korrekta priser och tider enligt Trafikkontorets bestämmelser, plus realtidsdata via OpenStreetMap.',
    version: 'v1.0.0-live',
    releaseDate: '2026-08-18',
    category: 'Android',
    tags: ['Mobil', 'Webb', 'Karta', 'Stockholm'],
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://nrnworld.one/ParkiSthlm/',
    storeUrl: 'https://play.google.com/store/apps/details?id=one.nrnworld.parkisthlm',
    featured: false,
    rating: 4.89,
    downloadsCount: 0,
    starsCount: 0,
    images: [...PROJECT_IMAGES.parkiSthlm],
    videoUrl: '/media/projects/parkisthlm.mp4',
    downloadOptions: [],
    specs: [
      { label: 'Map Engine', value: 'OpenStreetMap + React 19', icon: 'globe' },
      { label: 'Coverage', value: 'Stockholm Tax Zones 1–5', icon: 'layers' },
      { label: 'Offline', value: 'PWA Caching Support', icon: 'memory' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.08.18',
        isCurrent: true,
        items: ['Live release on GitHub Pages with interactive parking zone map']
      }
    ],
    githubUrl: 'https://github.com/nRn-World/ParkiSthlm',
    license: 'Non-Commercial',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Modern browser on Desktop or Mobile',
      ram: '2 GB RAM',
      storage: 'Runs in browser',
    }
  },

  // 19. AutoAccountMaker (Chrome Extension)
  {
    id: 'auto-account-maker',
    name: 'AutoAccountMaker',
    tagline: 'Streamline QA testing and privacy-conscious signups with disposable email addresses where permitted.',
    description: 'Browser extension for lawful testing, QA workflows, and privacy-respecting registrations using temporary email addresses and an encrypted local vault. Do not use to violate a website\'s terms of service or bypass limits.',
    detailedAbout: 'AutoAccountMaker is a browser extension built by nRnWorld for developers, QA testers, and privacy-conscious users who need a clean way to test signup flows or register on services that permit disposable email addresses.\n\nKey features:\n• Form Detection & Autofill: Detects standard registration fields on staging or permitted web pages and fills them with a single click.\n• Disposable Email Integration: Connects with mail.tm so you can verify test or privacy-separated accounts without exposing your primary inbox.\n• Local Encrypted Vault: Stores generated credentials locally on your device with optional encrypted (.enc), CSV, or PDF export.\n• Lawful Use Only: Intended strictly for legitimate software testing and personal privacy where allowed. Never use AutoAccountMaker to bypass service limits, evade bans, or create accounts in violation of a website\'s terms of service.',
    version: 'v1.12.0',
    releaseDate: '2026-09-28',
    category: 'Chrome Extensions',
    tags: ['Chrome', 'Extension', 'Verktyg', 'Automation', 'Säkerhet'],
    platformBadge: 'TOOL',
    projectType: 'browser_extension',
    featured: true,
    rating: 4.95,
    downloadsCount: 0,
    starsCount: 0,
    images: [...PROJECT_IMAGES.autoAccountMaker],
    videoUrl: '/media/projects/autoaccountmaker.mp4',
    liveDemoUrl: 'https://chromewebstore.google.com/detail/autoaccountmaker/dhoolninihkdkblbkmddananbaifjpii',
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Chromium Browser Extension (Manifest V3)', icon: 'globe' },
      { label: 'Mail Engine', value: 'mail.tm & RapidAPI Temp-Mail', icon: 'layers' },
      { label: 'Vault Export', value: 'Encrypted (.enc), CSV, PDF', icon: 'shield' },
      { label: 'Languages', value: '7 Languages Supported', icon: 'terminal' },
    ],
    changelog: [
      {
        version: 'v1.12.0',
        date: '2026.09.28',
        isCurrent: true,
        items: [
          'Initial open release of AutoAccountMaker with Manifest V3 support',
          'Automated registration flow with mail.tm integration',
          'Built-in secure account vault with encrypted export/import',
          'Added side panel and options page with multi-language selector',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/AutoAccountMaker',
    license: 'BUSL-1.1',
    maintainer: 'nRnWorld',
    lastUpdated: 'Active Repo',
    systemRequirements: {
      os: 'Google Chrome, Microsoft Edge, Brave, Opera, or Chromium browser',
      ram: '512 MB RAM',
      storage: '25 MB',
    }
  },

  // 20. GitHubRepoAnalyzer (Chrome Extension)
  {
    id: 'github-repo-analyzer',
    name: 'GitHubRepoAnalyzer',
    tagline: 'Understand any GitHub repository in seconds. Fully local Chrome extension with no AI services, no external APIs and no network calls.',
    description: 'Manifest V3 browser extension that reads a GitHub repository page and summarizes what the project actually is: purpose, README highlights, topics, stars, license and languages, all extracted and translated on-device.',
    detailedAbout: 'GitHubRepoAnalyzer is a Manifest V3 Chrome extension developed by nRnWorld that turns any github.com repository page into a short, human-readable digest in seconds.\n\nKey features:\n• In short: one or two sentences on what the project is and why it exists, built from deterministic classification of README headings, topics and description.\n• What it is: a human summary taken straight from the README plus the tagline, and up to five key points in the words of the project authors.\n• Facts: sidebar description, topic chips, stars, license and main languages, with a deep analysis view one click away.\n• Ask your AI: copies a ready-to-paste question plus everything the popup already knows for your favourite AI chat.\n• 100% local: extraction, classification and translation run on-device through the Chrome Translator and LanguageDetector APIs. No AI services, no external APIs, no network calls, no telemetry.\n• Five UI languages: English, Svenska, Türkçe, العربية (full right-to-left layout) and Español, while code, paths and identifiers stay untranslated.',
    version: 'v1.0.0-repo',
    releaseDate: '2026-10-01',
    category: 'Chrome Extensions',
    tags: ['Chrome', 'Extension', 'GitHub', 'Analys'],
    platformBadge: 'TOOL',
    projectType: 'browser_extension',
    featured: true,
    rating: 4.9,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.githubRepoAnalyzer],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Chromium Browser Extension (Manifest V3)', icon: 'globe' },
      { label: 'Privacy', value: '100% On-Device, Zero Network Calls', icon: 'shield' },
      { label: 'Engine', value: 'Chrome Translator & LanguageDetector APIs', icon: 'cpu' },
      { label: 'Languages', value: 'English, Svenska, Türkçe, العربية, Español', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.10.01',
        isCurrent: true,
        items: [
          'Initial open release of GitHubRepoAnalyzer with Manifest V3 support',
          'One-click repository digest: in short, what it is, key points and facts',
          'Fully on-device analysis via Chrome Translator and LanguageDetector APIs',
          'Five built-in UI languages with full right-to-left Arabic layout',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/GitHubRepoAnalyzer',
    license: 'nRnWorld Source-Available License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Active Repo',
    systemRequirements: {
      os: 'Google Chrome, Microsoft Edge, Brave, Opera, or Chromium browser',
      ram: '512 MB RAM',
      storage: '20 MB',
    }
  },

  // 21. Svalna (Private-repo PWA — GitHub UI hidden)
  {
    id: 'svalna',
    name: 'Svalna',
    tagline: 'Din kyl minns åt dig – helt offline och helt privat.',
    description: 'Progressive web app som håller ordning på kylskåpets innehåll, minskar matsvinn och håller koll på inköp och veckomenyer – allt lokalt på enheten.',
    detailedAbout: 'Svalna är en progressiv webbapp (PWA) utvecklad av nRnWorld som hjälper hushåll att hålla ordning på kylskåpets innehåll, minska matsvinn och planera inköp. Allt körs lokalt på enheten – inget konto, ingen analys, ingen server krävs, med valfri livesynk via en privat hushållskod.\n\nHuvudfunktioner:\n• Kylskåpsinventering: Lägg till varor manuellt, via foto eller genom att skanna en streckkod.\n• Streckkodsscanning: Livekamera via Web BarcodeDetector med ZXing som fallback, plus OCR via Tesseract.js för bäst-före-datum.\n• Inköpslista & matplan: Smarta inköpsförslag utifrån varor som snart går ut, manuell lista och en 7-dagars matplanerare.\n• Statistik: Stapeldiagram över använda kontra slängda varor, kategorinedbrytning och räddningsgrad över tid.\n• Hushållsdelning (valfritt): Skapa ett hushåll med en privat kod (SVAL-XXXX-XXXX-XXXX) och synka kylen i realtid – utan personuppgifter.\n• Integritet först: All data lagras i IndexedDB på enheten, inga konton, ingen spårning, inga foton som lämnar enheten och JSON-export/import när du vill.\n• Installerbar PWA: Fungerar offline och installeras som en nativ app på iOS, Android och skrivbordet.\n• Fyra språk och ljust/mörkt/systemtema.',
    version: 'v1.0.0-live',
    releaseDate: '2026-08-23',
    category: 'Websites',
    tags: ['Verktyg', 'PWA', 'Offline', 'Integritet'],
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://svalna-nrnworld.web.app/',
    featured: false,
    rating: 4.9,
    downloadsCount: 0,
    starsCount: 1,
    images: [...PROJECT_IMAGES.svalna],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Installable PWA – iOS, Android & Desktop', icon: 'globe' },
      { label: 'Storage', value: 'IndexedDB, Fully On-Device', icon: 'memory' },
      { label: 'Scanning', value: 'BarcodeDetector + ZXing + Tesseract OCR', icon: 'cpu' },
      { label: 'Privacy', value: 'No Accounts, No Analytics, No Server', icon: 'shield' },
      { label: 'Languages', value: 'English, Svenska, Español, Türkçe', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.08.23',
        isCurrent: true,
        items: [
          'Live release hosted on Firebase Hosting',
          'Fridge inventory with shelves, freshness colour coding and drag-to-move',
          'Barcode scanning with Open Food Facts suggestions and OCR best-before reading',
          'Shopping list, 7-day meal planner and waste statistics',
          'Optional household sync with a private household code',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/Svalna',
    hideGithubLinks: true,
    license: 'Proprietary',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern browser on iOS, Android or Desktop',
      ram: '2 GB RAM',
      storage: 'Runs in browser (offline cache ~15 MB)',
    }
  },
  // 22. NewNewz (3D globe local news PWA)
  {
    id: 'newzlocal',
    name: 'NewNewz',
    tagline: 'Spin the globe, click any place and read what is happening there right now.',
    description: 'A 3D-globe web app (PWA) that shows the latest local news and forum posts for the exact place you click, from country down to street, in 7 languages.',
    detailedAbout: "NewNewz is a web app with a real 3D globe. Zoom from the whole world down to country, region, city, district and even a single street, and get the newest news and forum threads about exactly that place, in a newspaper-style design.\n\nMain features:\n• Real 3D globe: Satellite imagery, atmosphere and 3D buildings with MapLibre.\n• Exact local news: Only headlines that mention the place, up to the 100 newest.\n• Forum tab: Threads from Flashback, Reddit, Hacker News and Stack Exchange.\n• Favourites & categories: Save places, sort them with drag and drop, get alerts for new headlines.\n• My newspaper: All your favourites on one old-style front page.\n• News heat on the map, time slider, compare two places and neighbourhood report.\n• Installable PWA with offline copy of the latest list.\n• 7 languages: English, Svenska, Türkçe, العربية, Español, Français, Deutsch.",
    version: 'v0.1.0',
    releaseDate: '2026-10-19',
    category: 'Websites',
    tags: ['News', 'Maps', 'PWA', 'Globe'],
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://nrnworld.one/NewNewz/',
    featured: false,
    rating: 4.9,
    downloadsCount: 0,
    starsCount: 0,
    images: [...PROJECT_IMAGES.newzLocal],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Installable PWA – Desktop & Mobile', icon: 'globe' },
      { label: 'Map', value: 'MapLibre 3D Globe + 3D Buildings', icon: 'layers' },
      { label: 'Sources', value: 'News, Reddit, Hacker News, Flashback', icon: 'cpu' },
      { label: 'Privacy', value: 'No Accounts, Favourites Stay In Your Browser', icon: 'shield' },
      { label: 'Languages', value: 'English, Svenska, Türkçe, العربية, Español, Français, Deutsch', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v0.1.0',
        date: '2026.10.19',
        isCurrent: true,
        items: [
          'First public source release on GitHub',
          '3D globe with country-to-street drill-down',
          'Exact local news and forum tabs',
          'Favourites, categories, alerts and My newspaper',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/NewNewz',
    license: 'Non-Commercial + Attribution',
    maintainer: 'nRnWorld',
    lastUpdated: 'Oct 2026',
    systemRequirements: {
      os: 'Any modern browser on desktop or mobile',
      ram: '4 GB RAM',
      storage: 'Runs in browser',
    }
  },
  // 23. Ribegatan (community website for Ribe Samfällighet)
  {
    id: 'ribegatan',
    name: 'Ribegatan',
    tagline: 'Reference: a website I built for a residential community in Kista. Want one like it? Get in touch.',
    description: 'Reference website built by nRnWorld for Ribe Samfällighetsförening: clear, fast and easy for residents to use.',
    detailedAbout: "Ribegatan.se is the website of Ribe Samfällighetsförening, a green and child-friendly residential community in Kista, Stockholm. It gives residents one calm place to find what they need, on any device.\n\nMain features:\n• Clear start page with live clock, name day, week number and key dates for the year.\n• Document archive: statutes, board minutes, meeting minutes, forms and instructions.\n• Practical guides: laundry rooms, parking, EV charging, waste, snow clearing, windows, panels, heating and more.\n• Board, fees, TV and broadband, broker and ownership-change information.\n• Picture gallery and the history of the area from the first construction start in 1979.\n• Calendar, site-wide search and a built-in help assistant.\n• Responsive design in the community's green colours.",
    version: 'v1.0.0-live',
    releaseDate: '2026-09-21',
    category: 'Websites',
    tags: ['Reference', 'Website', 'Design'],
    isReference: true,
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://ribegatan.se/',
    featured: false,
    rating: 4.9,
    downloadsCount: 0,
    starsCount: 0,
    images: [...PROJECT_IMAGES.ribegatan],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Website – Desktop, Tablet & Mobile', icon: 'globe' },
      { label: 'Content', value: 'Documents, Guides, Calendar, Gallery', icon: 'layers' },
      { label: 'Features', value: 'Search, Help Assistant, Live Clock & Name Day', icon: 'cpu' },
      { label: 'Language', value: 'Svenska', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.09.21',
        isCurrent: true,
        items: [
          'Live release at ribegatan.se',
          'Start page with clock, name day and important dates',
          'Document archive, guides, gallery and history',
          'Calendar, site search and help assistant',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/ribegatan',
    hideGithubLinks: true,
    license: 'Proprietary',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern browser on desktop or mobile',
      ram: '2 GB RAM',
      storage: 'Runs in browser',
    }
  },
  // 26. step.by.step (web app plus Android/iOS build, listed under Websites and Android)
  {
    id: 'step-by-step',
    name: 'step.by.step',
    tagline: 'Walk together in a group: steps, distance, goals and a leaderboard without GPS, email addresses or maps of people.',
    description: 'A walking app for groups that runs in the browser and as an installed Android/iOS app. Steps come from the phone health store, distance is calculated on the device, and every group gets its own leaderboard, goals and celebrations.',
    detailedAbout: 'step.by.step gathers a group for a walk. Everyone walks their own route or together, and the group sees how it is going without anyone having to hand over their position.\n\nTwo ways to walk:\n• Close by: an offline group walk with no account, no GPS and no server. Names and step totals travel directly between phones over Bluetooth Low Energy and live only in memory while the view is open.\n• Together live: shows how many people are active plus group steps and estimated distance. The server receives metres and measurement quality, and rejects calls that contain coordinates.\n\nWhat every group gets:\n• Its own leaderboard with steps, kilometres and cheer hearts, medals and a crown on the podium.\n• Goals for day, week, weekend, month and a year, plus a shared group goal.\n• Animated celebrations when a goal is reached, with a separate scene per period.\n• Optional pairing with one other group that reveals only the shared goal and the member count.\n• Nickname accounts without email; passwords are stored as scrypt hashes with a salt.\n• A marked test mode with sample data that makes no calls and saves nothing.\n\nThe interface ships in Swedish, Danish and English, with its own fonts, icons and illustrations bundled locally and no external font service.',
    version: 'v1.0.0',
    releaseDate: '2026-10-31',
    category: 'Websites',
    tags: ['Hälsa', 'Promenad', 'Webb', 'Android'],
    platformBadge: 'CROSS',
    projectType: 'web_app',
    downloadsCount: 0,
    liveDemoUrl: 'https://nrnworld.one/step.by.step/',
    images: [...PROJECT_IMAGES.stepByStep],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Web browser, Android 8+ and iOS', icon: 'globe' },
      { label: 'Stack', value: 'React 19, TypeScript 5.8, Vite 6, Express', icon: 'terminal' },
      { label: 'Mobile', value: 'Capacitor 8 with HealthKit and Health Connect', icon: 'layers' },
      { label: 'Privacy', value: 'No GPS sharing, no coordinates on the server', icon: 'shield' },
      { label: 'Languages', value: 'Swedish, Danish and English', icon: 'globe' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.10.31',
        isCurrent: true,
        items: [
          'First public version with the close by group walk and the live group mode',
          'Group leaderboards, period goals, shared goal and goal celebrations',
          'Nickname accounts with scrypt hashes and a marked test mode without calls',
          'Swedish, Danish and English interface, light and dark themes',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/step.by.step',
    license: 'step.by.step Educational License (source available, noncommercial)',
    maintainer: 'nRnWorld',
    lastUpdated: '2026-10-31',
    systemRequirements: {
      os: 'Any modern browser, or Android 8+ / iOS for the installed app',
      ram: '2 GB RAM',
      storage: 'Runs in the browser, or about 40 MB installed',
    }
  },

  // 27. LiveRecension (Direct Web App)
  {
    id: 'live-recension',
    name: 'LiveRecension',
    tagline: 'Live restaurant review display with instant QR code feedback from guests directly on screen.',
    description: 'A real-time review showcase for restaurants and hospitality venues. Displays curated reviews on a tablet or TV screen while guests scan a dynamic QR code to rate, write a review, and upload a photo that appears live.',
    detailedAbout: 'LiveRecension turns guest feedback into an engaging, live in-venue display.\n\nHighlights:\n• Dynamic QR Flow: Guests scan the on-screen QR code to open a mobile-first rating form and publish reviews in seconds.\n• Real-Time Screen Updates: New reviews trigger a celebration takeover animation and join the rotating showcase.\n• Optional Photo & Privacy Controls: Guests can attach a photo or choose to keep feedback private for the venue.\n• Google Places Ready: Supports live Google Maps reviews and venue photos when configured.',
    version: 'v1.0.0',
    releaseDate: '2026-12-01',
    category: 'Websites',
    tags: ['Webb', 'QR', 'Recensioner', 'Restaurang'],
    platformBadge: 'WEB',
    projectType: 'web_app',
    liveDemoUrl: 'https://live-recension.vercel.app/',
    featured: true,
    downloadsCount: 0,
    images: [...PROJECT_IMAGES.liveRecension],
    downloadOptions: [],
    specs: [
      { label: 'Platform', value: 'Any modern browser (Tablet, TV & Mobile)', icon: 'globe' },
      { label: 'Stack', value: 'Node.js, Vanilla JS, Vercel Serverless', icon: 'terminal' },
      { label: 'QR Flow', value: 'Dynamic PNG QR generation & mobile rating form', icon: 'layers' },
    ],
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026.12.01',
        isCurrent: true,
        items: [
          'Live tablet display with rotating review showcase and celebration takeover',
          'Mobile-friendly QR rating form with optional photo upload and privacy toggle',
          'Deployed on Vercel for instant testing outside local Wi-Fi',
        ]
      }
    ],
    githubUrl: 'https://github.com/nRn-World/LiveRecension',
    license: 'MIT License',
    maintainer: 'nRnWorld',
    lastUpdated: 'Live Online',
    systemRequirements: {
      os: 'Any modern web browser',
      ram: '1 GB RAM',
      storage: 'Runs in browser',
    }
  },
];

export const ALL_PROJECTS: Project[] = INITIAL_PROJECTS;
