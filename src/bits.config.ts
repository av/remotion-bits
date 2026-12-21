/**
 * Unified Bit Metadata Configuration
 * Single source of truth for all bit definitions, metadata, and examples
 */

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface ControlOption {
  label: string;
  value: any;
}

export interface Control {
  key: string;
  type: 'string' | 'number' | 'boolean' | 'color' | 'select';
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: ControlOption[];
}

export interface BitExample {
  id: string;
  name: string;
  description: string;
  tags: string[];
  duration: number;
  width?: number;
  height?: number;
  props?: Record<string, any>;
  controls?: Control[];
  sourceFile: string; // Path relative to docs/src/bits/
}

export interface BitMetadata {
  // Identity
  id: string; // kebab-case identifier
  name: string; // Display name
  description: string; // Brief description
  category: BitCategory; // Category for organization
  tags: string[]; // Searchable tags

  // Component info
  componentName: string; // TypeScript component name (e.g., AnimatedText)
  componentPath: string; // Relative path to component (e.g., src/components/AnimatedText.tsx)

  // Installation metadata
  registryName: string; // Registry identifier (kebab-case)
  registryDependencies: string[]; // Dependencies on other registry items
  npmDependencies?: string[]; // NPM package dependencies

  // Examples
  examples?: BitExample[]; // Associated example bits

  // Documentation
  apiReference?: string; // Path to API reference doc
}

export type BitCategory =
  | 'text-animation'
  | 'motion-animation'
  | 'background-effects'
  | 'motion-backgrounds'
  | 'particle-effects'
  | '3d-scenes'
  | 'hooks'
  | 'utilities';

// ============================================================================
// COMPONENTS
// ============================================================================

export const animated_text: BitMetadata = {
  id: 'animated-text',
  name: 'Animated Text',
  description: 'Character-by-character, word-by-word, or full text animations with staggering, easing, and transform controls.',
  category: 'text-animation',
  tags: ['text', 'animation', 'stagger', 'fade', 'transform', 'character', 'word'],

  componentName: 'AnimatedText',
  componentPath: 'src/components/AnimatedText.tsx',

  registryName: 'animated-text',
  registryDependencies: ['interpolate', 'color'],

  examples: [
    {
      id: 'fade-in',
      name: 'Fade In',
      description: 'Simple fade-in text animation from transparent to opaque',
      tags: ['text', 'fade', 'basic'],
      duration: 90,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/animated-text/FadeIn.tsx',
    },
    {
      id: 'word-by-word',
      name: 'Word By Word',
      description: 'Animate text word by word with customizable timing',
      tags: ['text', 'word', 'stagger'],
      duration: 120,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/animated-text/WordByWord.tsx',
    },
    {
      id: 'char-by-char',
      name: 'Char By Char',
      description: 'Animate text character by character with timing control',
      tags: ['text', 'character', 'stagger'],
      duration: 150,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/animated-text/CharByChar.tsx',
    },
    {
      id: 'blur-slide-word',
      name: 'Blur Slide Word',
      description: 'Blur and slide word animation for text transitions',
      tags: ['text', 'blur', 'slide', 'word'],
      duration: 100,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/animated-text/BlurSlideWord.tsx',
    },
  ],

  apiReference: 'docs/src/content/docs/reference/animated-text.mdx',
};

export const type_writer: BitMetadata = {
  id: 'type-writer',
  name: 'Type Writer',
  description: 'Classic typewriter effect with cursor blinking, typos simulation, and variable speeds.',
  category: 'text-animation',
  tags: ['text', 'typewriter', 'typing', 'cursor', 'animation'],

  componentName: 'TypeWriter',
  componentPath: 'src/components/TypeWriter.tsx',

  registryName: 'type-writer',
  registryDependencies: ['motion', 'random'],

  examples: [
    {
      id: 'basic-typewriter',
      name: 'Basic Typewriter',
      description: 'Simple typing animation with cursor.',
      tags: ['text', 'typewriter', 'basic'],
      duration: 150,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/typewriter/BasicTypewriter.tsx',
    },
    {
      id: 'multitext-typewriter',
      name: 'Multi-Text Sequence',
      description: 'Typing multiple sentences in sequence with deleting phase.',
      tags: ['text', 'typewriter', 'sequence', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/typewriter/MultiTextTypewriter.tsx',
    },
    {
      id: 'variable-speed-typewriter',
      name: 'Variable Speed & Typos',
      description: 'Advanced typewriter with variable speed curves and error simulation.',
      tags: ['text', 'typewriter', 'speed', 'errors'],
      duration: 200,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/typewriter/VariableSpeedTypewriter.tsx',
    },
    {
      id: 'cli-simulation',
      name: 'CLI Simulation',
      description: 'Simulates a command-line interface with user typing and system output.',
      tags: ['text', 'typewriter', 'cli', 'terminal'],
      duration: 450,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/typewriter/CLISimulation.tsx',
    },
  ],

  apiReference: 'docs/src/content/docs/reference/typewriter.mdx',
};

export const staggered_motion: BitMetadata = {
  id: 'staggered-motion',
  name: 'Staggered Motion',
  description: 'Advanced motion and transform animations for child elements with stagger effects, directional timing, and easing control.',
  category: 'motion-animation',
  tags: ['motion', 'stagger', 'transform', 'children', 'animation', 'timing'],

  componentName: 'StaggeredMotion',
  componentPath: 'src/components/StaggeredMotion.tsx',

  registryName: 'staggered-motion',
  registryDependencies: ['interpolate', 'motion'],

  examples: [
    {
      id: 'staggered-fade-in',
      name: 'Staggered Fade In',
      description: 'Fade in child elements with staggered timing',
      tags: ['fade', 'stagger', 'children'],
      duration: 120,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/staggered-motion/StaggeredFadeIn.tsx',
    },
    {
      id: 'slide-from-left',
      name: 'Slide From Left',
      description: 'Slide child elements from left with staggered animation',
      tags: ['slide', 'transform', 'stagger'],
      duration: 100,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/staggered-motion/SlideFromLeft.tsx',
    },
  ],

  apiReference: 'docs/src/content/docs/reference/staggered-motion.mdx',
};

export const gradient_transition: BitMetadata = {
  id: 'gradient-transition',
  name: 'Gradient Transition',
  description: 'Smooth CSS gradient transitions with intelligent interpolation (linear, radial, conic).',
  category: 'background-effects',
  tags: ['gradient', 'background', 'color', 'transition', 'interpolation', 'css'],

  componentName: 'GradientTransition',
  componentPath: 'src/components/GradientTransition.tsx',

  registryName: 'gradient-transition',
  registryDependencies: ['interpolate', 'gradient'],
  npmDependencies: ['culori'],

  examples: [
    {
      id: 'linear-gradient',
      name: 'Linear Gradient',
      description: 'Linear gradient animation with smooth color transitions',
      tags: ['gradient', 'linear', 'color'],
      duration: 120,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/gradient-transition/LinearGradient.tsx',
    },
    {
      id: 'radial-gradient',
      name: 'Radial Gradient',
      description: 'Radial gradient animation from center outward',
      tags: ['gradient', 'radial', 'color'],
      duration: 120,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/gradient-transition/RadialGradient.tsx',
    },
    {
      id: 'conic-gradient',
      name: 'Conic Gradient',
      description: 'Conic gradient animation for rotating color effects',
      tags: ['gradient', 'conic', 'color'],
      duration: 120,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/gradient-transition/ConicGradient.tsx',
    },
  ],

  apiReference: 'docs/src/content/docs/reference/gradient-transition.mdx',
};

export const particle_system: BitMetadata = {
  id: 'particle-system',
  name: 'Particle System',
  description: 'Complete particle effect system with spawners, behaviors (gravity, drag, wiggle, scale, opacity), and deterministic simulation.',
  category: 'particle-effects',
  tags: ['particles', 'effects', 'physics', 'animation', 'spawner', 'simulation'],

  componentName: 'ParticleSystem',
  componentPath: 'src/components/ParticleSystem/index.ts',

  registryName: 'particle-system',
  registryDependencies: ['random', 'particles-utilities'],

  examples: [
    {
      id: 'particles-snow',
      name: 'Snow Effect',
      description: 'Falling snow particle animation',
      tags: ['particles', 'snow', 'effects'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/particle-system/ParticlesSnow.tsx',
    },
    {
      id: 'particles-fountain',
      name: 'Fountain Effect',
      description: 'Particle fountain with gravity physics',
      tags: ['particles', 'fountain', 'physics'],
      duration: 240,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/particle-system/ParticlesFountain.tsx',
    },
    {
      id: 'particles-grid',
      name: 'Grid Pattern',
      description: 'Grid-aligned particle animation',
      tags: ['particles', 'grid', 'pattern'],
      duration: 180,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/particle-system/ParticlesGrid.tsx',
    },
  ],

  apiReference: 'docs/src/content/docs/reference/particle-system.mdx',
};

export const scene_3d: BitMetadata = {
  id: 'scene-3d',
  name: '3D Scene',
  description: '3D presentation scenes with camera controls, steps, elements, transforms, and transitions (impress.js-style).',
  category: '3d-scenes',
  tags: ['3d', 'camera', 'presentation', 'transform', 'scene', 'animation'],

  componentName: 'Scene3D',
  componentPath: 'src/components/Scene3D/index.ts',

  registryName: 'scene-3d',
  registryDependencies: ['interpolate'],

  examples: [
    {
      id: '3d-basic',
      name: '3D Basic',
      description: 'Basic 3D camera transitions between steps',
      tags: ['3d', 'camera', 'basic'],
      duration: 150,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/scene-3d/3DBasic.tsx',
    },
    {
      id: 'flying-through-words',
      name: 'Flying Through Words',
      description: 'Fly through 3D text elements with camera',
      tags: ['3d', 'text', 'camera'],
      duration: 180,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/scene-3d/FlyingThroughWords.tsx',
    },
    {
      id: '3d-elements',
      name: '3D Elements',
      description: 'Multiple 3D elements with camera transitions',
      tags: ['3d', 'elements', 'camera'],
      duration: 200,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/scene-3d/3DElements.tsx',
    },
  ],

  apiReference: 'docs/src/content/docs/reference/scene-3d.mdx',
};

// ============================================================================
// MOTION BACKGROUNDS
// ============================================================================

export const motion_backgrounds: BitMetadata = {
  id: 'motion-backgrounds',
  name: 'Motion Backgrounds',
  description: 'Self-contained looping full-bleed backgrounds drawn with shaders, canvas, SVG and CSS in the remotion-bits palette.',
  category: 'motion-backgrounds',
  tags: ['motion-background', 'background', 'loop', 'shader', 'canvas', 'svg'],

  componentName: 'Component',
  componentPath: 'docs/src/bits/examples/motion-backgrounds',

  registryName: 'motion-backgrounds',
  registryDependencies: ['use-viewport-rect'],

  examples: [
    {
      id: 'agent-graph',
      name: 'Agent Graph',
      description: 'A layered node graph where pulses of light hand off between agents along curved edges',
      tags: ['motion-background', 'structure', 'network', 'graph', 'agents', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/AgentGraph.tsx',
    },
    {
      id: 'anamorphic-flare',
      name: 'Anamorphic Flare',
      description: 'A light source crosses the frame trailing a long horizontal streak and a line of lens ghosts',
      tags: ['motion-background', 'light', 'flare', 'lens', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/AnamorphicFlare.tsx',
    },
    {
      id: 'bento-glow',
      name: 'Bento Glow',
      description: 'A bento grid of dark cards with light travelling underneath so the seams and edges glow',
      tags: ['motion-background', 'structure', 'grid', 'cards', 'ui', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/BentoGlow.tsx',
    },
    {
      id: 'brushed-dial',
      name: 'Brushed Dial',
      description: 'A circular brushed metal dial with an anisotropic highlight that turns full circle',
      tags: ['motion-background', 'matter', 'metal', 'dial', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/BrushedDial.tsx',
    },
    {
      id: 'caustics',
      name: 'Caustics',
      description: 'Pool-floor caustic light shimmers across warm paper',
      tags: ['motion-background', 'light', 'caustics', 'water', 'light-ground', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/Caustics.tsx',
    },
    {
      id: 'circuit-trace',
      name: 'Circuit Trace',
      description: 'Routed circuit traces with 45 degree turns carry pulses of light between pads',
      tags: ['motion-background', 'structure', 'circuit', 'lines', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/CircuitTrace.tsx',
    },
    {
      id: 'contour-map',
      name: 'Contour Map',
      description: 'Topographic isolines shift over slow terrain while a band of light passes across the map',
      tags: ['motion-background', 'structure', 'lines', 'topography', 'map', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/ContourMap.tsx',
    },
    {
      id: 'dappled-light',
      name: 'Dappled Light',
      description: 'Late sun through a window and swaying leaves falls across a warm plaster wall',
      tags: ['motion-background', 'light', 'shadow', 'window', 'light-ground', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/DappledLight.tsx',
    },
    {
      id: 'dither-sun',
      name: 'Dither Sun',
      description: 'A low sun and its reflection drawn in three-tone ordered dither',
      tags: ['motion-background', 'texture', 'dither', 'pixel', 'sun', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/DitherSun.tsx',
    },
    {
      id: 'dot-globe',
      name: 'Dot Globe',
      description: 'A rotating globe of dots with arcs that draw between points on its surface',
      tags: ['motion-background', 'matter', 'globe', 'network', 'dots', 'canvas', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/DotGlobe.tsx',
    },
    {
      id: 'dune-light',
      name: 'Dune Light',
      description: 'Raking low light moves across sharp-crested dunes seen from above',
      tags: ['motion-background', 'light', 'terrain', 'sand', 'light-ground', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/DuneLight.tsx',
    },
    {
      id: 'embedding-map',
      name: 'Embedding Map',
      description: 'Clusters of points drift on a dark map while a query moves between them and links its neighbours',
      tags: ['motion-background', 'structure', 'points', 'data', 'map', 'canvas', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/EmbeddingMap.tsx',
    },
    {
      id: 'ember-smoke',
      name: 'Ember Smoke',
      description: 'Domain-warped smoke lit from inside with amber, fading into an ink vignette',
      tags: ['motion-background', 'light', 'smoke', 'atmosphere', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/EmberSmoke.tsx',
    },
    {
      id: 'engraving',
      name: 'Engraving',
      description: 'A lit sphere drawn in engraved hatch lines on warm paper as the light circles it',
      tags: ['motion-background', 'texture', 'hatch', 'paper', 'light-ground', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/Engraving.tsx',
    },
    {
      id: 'floor-grid',
      name: 'Floor Grid',
      description: 'A hairline floor grid glides toward the viewer and dissolves into a warm horizon haze',
      tags: ['motion-background', 'structure', 'grid', 'perspective', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/FloorGrid.tsx',
    },
    {
      id: 'flow-lines',
      name: 'Flow Lines',
      description: 'Hundreds of hairline streamlines follow a smooth field while light pulses travel along them',
      tags: ['motion-background', 'structure', 'lines', 'flow', 'canvas', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/FlowLines.tsx',
    },
    {
      id: 'fluted-glass',
      name: 'Fluted Glass',
      description: 'Warm light drifts behind a pane of reeded glass that bends it into soft vertical bands',
      tags: ['motion-background', 'light', 'glass', 'refraction', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/FlutedGlass.tsx',
    },
    {
      id: 'glass-orb',
      name: 'Glass Orb',
      description: 'A clear glass sphere drifts across a lit hairline field, flipping it through its lens',
      tags: ['motion-background', 'matter', 'glass', 'refraction', 'sphere', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/GlassOrb.tsx',
    },
    {
      id: 'glass-panes',
      name: 'Glass Panes',
      description: 'Frosted glass panels float at different depths over moving warm light',
      tags: ['motion-background', 'light', 'glass', 'depth', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/GlassPanes.tsx',
    },
    {
      id: 'glow-pillars',
      name: 'Glow Pillars',
      description: 'Tall rounded pillars of graded light rise and settle in a slow wave over a reflective floor',
      tags: ['motion-background', 'light', 'bars', 'gradient', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/GlowPillars.tsx',
    },
    {
      id: 'glyph-field',
      name: 'Glyph Field',
      description: 'A drifting noise field rendered in monospace glyphs, lit by a slow travelling glow',
      tags: ['motion-background', 'texture', 'ascii', 'type', 'canvas', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/GlyphField.tsx',
    },
    {
      id: 'halftone-moon',
      name: 'Halftone Moon',
      description: 'A two-screen halftone print of a lit sphere on warm paper as the light travels around it',
      tags: ['motion-background', 'texture', 'halftone', 'print', 'light-ground', 'canvas', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/HalftoneMoon.tsx',
    },
    {
      id: 'halo-rings',
      name: 'Halo Rings',
      description: 'Concentric dashed and partial arcs turn at different speeds around an off-centre point',
      tags: ['motion-background', 'structure', 'rings', 'arcs', 'hud', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/HaloRings.tsx',
    },
    {
      id: 'horizon-eclipse',
      name: 'Horizon Eclipse',
      description: 'A planet limb catches a slow sweep of light, with a hairline rim and layered atmospheric halo',
      tags: ['motion-background', 'light', 'horizon', 'planet', 'atmosphere', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/HorizonEclipse.tsx',
    },
    {
      id: 'ink-bloom',
      name: 'Ink Bloom',
      description: 'Watercolour pigment blooms open and recede on warm paper with darkened drying edges',
      tags: ['motion-background', 'texture', 'watercolour', 'paper', 'light-ground', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/InkBloom.tsx',
    },
    {
      id: 'iso-blocks',
      name: 'Iso Blocks',
      description: 'An isometric field of columns rises and falls in a slow wave, lit amber at the crest',
      tags: ['motion-background', 'structure', 'isometric', 'data', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/IsoBlocks.tsx',
    },
    {
      id: 'latent-cloud',
      name: 'Latent Cloud',
      description: 'A rotating point cloud that breathes between a sphere and a torus, lit by depth',
      tags: ['motion-background', 'matter', 'points', '3d', 'data', 'canvas', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/LatentCloud.tsx',
    },
    {
      id: 'lava-drift',
      name: 'Lava Drift',
      description: 'Gooey amber blobs merge and split like a slow lava lamp under a soft glow',
      tags: ['motion-background', 'matter', 'blobs', 'liquid', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/LavaDrift.tsx',
    },
    {
      id: 'led-wall',
      name: 'LED Wall',
      description: 'A soft gradient field quantized into rounded LED cells with a faint bloom',
      tags: ['motion-background', 'texture', 'pixel', 'grid', 'led', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/LedWall.tsx',
    },
    {
      id: 'light-leak',
      name: 'Light Leak',
      description: 'Warm film light leaks bloom in from the frame edge and burn out again with a faint gate flicker',
      tags: ['motion-background', 'light', 'film', 'analog', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/LightLeak.tsx',
    },
    {
      id: 'light-pillars',
      name: 'Light Pillars',
      description: 'Columns of amber light rise and drift behind a dark ridge line',
      tags: ['motion-background', 'light', 'pillars', 'atmosphere', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/LightPillars.tsx',
    },
    {
      id: 'light-slit',
      name: 'Light Slit',
      description: 'A door-thin slit of light opens and narrows in the dark, spilling onto a reflective floor',
      tags: ['motion-background', 'light', 'door', 'volumetric', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/LightSlit.tsx',
    },
    {
      id: 'liquid-chrome',
      name: 'Liquid Chrome',
      description: 'A molten metal surface reflects bands of warm studio light as it flows',
      tags: ['motion-background', 'matter', 'chrome', 'metal', 'liquid', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/LiquidChrome.tsx',
    },
    {
      id: 'low-sun',
      name: 'Low Sun',
      description: 'A soft sun sits low in a warm paper sky while thin haze bands drift across it',
      tags: ['motion-background', 'light', 'sun', 'sky', 'light-ground', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/LowSun.tsx',
    },
    {
      id: 'moire-rings',
      name: 'Moire Rings',
      description: 'Two fields of hairline rings drift against each other and throw slow moire interference',
      tags: ['motion-background', 'structure', 'moire', 'rings', 'optical', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/MoireRings.tsx',
    },
    {
      id: 'orbit-plane',
      name: 'Orbit Plane',
      description: 'Hairline orbits on a tilted plane with small bodies tracing them around a warm centre',
      tags: ['motion-background', 'structure', 'orbit', 'rings', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/OrbitPlane.tsx',
    },
    {
      id: 'paper-relief',
      name: 'Paper Relief',
      description: 'Embossed paper relief whose raking light circles slowly, so the surface seems to turn',
      tags: ['motion-background', 'texture', 'paper', 'relief', 'light-ground', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/PaperRelief.tsx',
    },
    {
      id: 'pen-plot',
      name: 'Pen Plot',
      description: 'Plotter-drawn concentric loops wobble on warm paper with one ring inked in amber',
      tags: ['motion-background', 'texture', 'plotter', 'lines', 'light-ground', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/PenPlot.tsx',
    },
    {
      id: 'plasma-core',
      name: 'Plasma Core',
      description: 'A glowing core of turbulent filaments turns inside a sphere, ringed by a hairline orbit',
      tags: ['motion-background', 'light', 'orb', 'sphere', 'core', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/PlasmaCore.tsx',
    },
    {
      id: 'portal-tunnel',
      name: 'Portal Tunnel',
      description: 'Rounded frames recede endlessly toward a warm vanishing point',
      tags: ['motion-background', 'structure', 'tunnel', 'depth', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/PortalTunnel.tsx',
    },
    {
      id: 'radar-sweep',
      name: 'Radar Sweep',
      description: 'A polar grid swept by a soft amber beam that wakes up targets as it passes',
      tags: ['motion-background', 'structure', 'radar', 'polar', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/RadarSweep.tsx',
    },
    {
      id: 'registration-grid',
      name: 'Registration Grid',
      description: 'A hairline grid with registration crosses, lit by a soft scanning band',
      tags: ['motion-background', 'structure', 'grid', 'blueprint', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/RegistrationGrid.tsx',
    },
    {
      id: 'ridgelines',
      name: 'Ridgelines',
      description: 'Stacked signal ridgelines rise in the middle of the frame and roll like a slow pulse',
      tags: ['motion-background', 'structure', 'lines', 'signal', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/Ridgelines.tsx',
    },
    {
      id: 'riso-shapes',
      name: 'Riso Shapes',
      description: 'Two-ink risograph shapes drift and overprint on warm paper with slight misregistration',
      tags: ['motion-background', 'texture', 'print', 'riso', 'light-ground', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/RisoShapes.tsx',
    },
    {
      id: 'server-hall',
      name: 'Server Hall',
      description: 'A slow dolly down a dark corridor of racks with amber status lights',
      tags: ['motion-background', 'structure', 'perspective', 'corridor', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/ServerHall.tsx',
    },
    {
      id: 'signal-dots',
      name: 'Signal Dots',
      description: 'A field of dots swells and dims as two ripples spread and interfere across it',
      tags: ['motion-background', 'structure', 'dots', 'ripple', 'grid', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/SignalDots.tsx',
    },
    {
      id: 'silk-fold',
      name: 'Silk Fold',
      description: 'Heavy satin folds roll slowly under a soft key light',
      tags: ['motion-background', 'matter', 'fabric', 'silk', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/SilkFold.tsx',
    },
    {
      id: 'soft-bloom',
      name: 'Soft Bloom',
      description: 'Three large out-of-focus blooms orbit slowly over ink, the classic quiet hero background',
      tags: ['motion-background', 'light', 'gradient', 'bloom', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/SoftBloom.tsx',
    },
    {
      id: 'stage-light',
      name: 'Stage Light',
      description: 'A single swaying spotlight cuts through haze and pools on a dark floor',
      tags: ['motion-background', 'light', 'spotlight', 'volumetric', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/StageLight.tsx',
    },
    {
      id: 'string-ribbon',
      name: 'String Ribbon',
      description: 'A twisted ribbon drawn from a hundred hairline strings that folds through itself',
      tags: ['motion-background', 'structure', 'lines', 'ribbon', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/StringRibbon.tsx',
    },
    {
      id: 'sunburst',
      name: 'Sunburst',
      description: 'Hundreds of hairline rays fan up from below the frame while bands of light rotate through them',
      tags: ['motion-background', 'structure', 'rays', 'light', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/Sunburst.tsx',
    },
    {
      id: 'tile-flip',
      name: 'Tile Flip',
      description: 'A mosaic of dark tiles flips in a diagonal wave to reveal their amber backs',
      tags: ['motion-background', 'structure', 'tiles', '3d', 'mosaic', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/TileFlip.tsx',
    },
    {
      id: 'token-stream',
      name: 'Token Stream',
      description: 'Rows of monospace tokens stream past at different speeds, with a few lit in amber',
      tags: ['motion-background', 'texture', 'type', 'tokens', 'text', 'canvas', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/TokenStream.tsx',
    },
    {
      id: 'voice-wave',
      name: 'Voice Wave',
      description: 'A calm voice waveform of rounded bars breathes in the centre of the frame over a soft glow',
      tags: ['motion-background', 'structure', 'audio', 'voice', 'waveform', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/VoiceWave.tsx',
    },
    {
      id: 'window-light',
      name: 'Window Light',
      description: 'Slatted light falls through a dark room, catching drifting dust in each beam',
      tags: ['motion-background', 'light', 'volumetric', 'dust', 'atmosphere', 'shader', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/WindowLight.tsx',
    },
    {
      id: 'wire-torus',
      name: 'Wire Torus',
      description: 'A large hairline torus turns slowly through the frame, fading with depth',
      tags: ['motion-background', 'structure', 'wireframe', '3d', 'canvas', 'loop'],
      duration: 300,
      width: 1920,
      height: 1080,
      sourceFile: 'examples/motion-backgrounds/WireTorus.tsx',
    },

  ],
};

// ============================================================================
// HOOKS
// ============================================================================

export const use_viewport_rect: BitMetadata = {
  id: 'use-viewport-rect',
  name: 'useViewportRect Hook',
  description: 'Hook to get the current video composition\'s viewport rectangle with responsive sizing utilities.',
  category: 'hooks',
  tags: ['hook', 'viewport', 'responsive', 'utility'],

  componentName: 'useViewportRect',
  componentPath: 'src/hooks/useViewportRect.ts',

  registryName: 'use-viewport-rect',
  registryDependencies: ['geometry'],

  apiReference: 'docs/src/content/docs/reference/use-viewport-rect.mdx',
};

// ============================================================================
// UTILITIES
// ============================================================================

export const interpolate: BitMetadata = {
  id: 'interpolate',
  name: 'Interpolate',
  description: 'Custom interpolate function with easing support and non-monotonic input ranges.',
  category: 'utilities',
  tags: ['utility', 'interpolation', 'easing', 'animation'],

  componentName: 'interpolate',
  componentPath: 'src/utils/interpolate.ts',

  registryName: 'interpolate',
  registryDependencies: [],

  apiReference: 'docs/src/content/docs/reference/interpolate.mdx',
};

export const color: BitMetadata = {
  id: 'color',
  name: 'Color Interpolation',
  description: 'Perceptually uniform color interpolation using Oklch color space via culori.',
  category: 'utilities',
  tags: ['utility', 'color', 'interpolation'],

  componentName: 'color',
  componentPath: 'src/utils/color.ts',

  registryName: 'color',
  registryDependencies: [],
  npmDependencies: ['culori'],

  apiReference: 'docs/src/content/docs/reference/color.mdx',
};

export const gradient: BitMetadata = {
  id: 'gradient',
  name: 'Gradient Interpolation',
  description: 'CSS gradient parser and interpolation with Granim.js-inspired mathematics.',
  category: 'utilities',
  tags: ['utility', 'gradient', 'interpolation', 'css'],

  componentName: 'gradient',
  componentPath: 'src/utils/gradient.ts',

  registryName: 'gradient',
  registryDependencies: ['interpolate', 'color'],
  npmDependencies: ['culori'],

  apiReference: 'docs/src/content/docs/reference/gradient.mdx',
};

export const motion: BitMetadata = {
  id: 'motion',
  name: 'Motion Utilities',
  description: 'Utilities for keyframe interpolation, easing, transform and style building, and motion timing calculations.',
  category: 'utilities',
  tags: ['utility', 'motion', 'transform', 'easing'],

  componentName: 'motion',
  componentPath: 'src/utils/motion/index.ts',

  registryName: 'motion',
  registryDependencies: ['interpolate', 'step-context'],

  apiReference: 'docs/src/content/docs/reference/motion.mdx',
};

export const geometry: BitMetadata = {
  id: 'geometry',
  name: 'Geometry Utilities',
  description: 'Utilities for geometric calculations: Rect class with viewport units (vh, vw, vmin, vmax), point/size handling, and relative value parsing.',
  category: 'utilities',
  tags: ['utility', 'geometry', 'viewport', 'calculations'],

  componentName: 'geometry',
  componentPath: 'src/utils/geometry.ts',

  registryName: 'geometry',
  registryDependencies: [],

  apiReference: 'docs/src/content/docs/reference/geometry.mdx',
};

export const random: BitMetadata = {
  id: 'random',
  name: 'Random Utilities',
  description: 'Utility functions for generating random floats, integers, and selecting random array elements.',
  category: 'utilities',
  tags: ['utility', 'random', 'math'],

  componentName: 'random',
  componentPath: 'src/utils/random.ts',

  registryName: 'random',
  registryDependencies: [],

  apiReference: 'docs/src/content/docs/reference/random.mdx',
};

export const step_context: BitMetadata = {
  id: 'step-context',
  name: 'Step Context Utilities',
  description: 'Context and hooks for accessing Scene3D Step timing information in nested components.',
  category: 'utilities',
  tags: ['utility', 'context', 'step', '3d', 'timing'],

  componentName: 'StepContext',
  componentPath: 'src/utils/StepContext.ts',

  registryName: 'step-context',
  registryDependencies: [],

  apiReference: 'docs/src/content/docs/reference/step-context.mdx',
};

export const particles_utilities: BitMetadata = {
  id: 'particles-utilities',
  name: 'Particles Utilities',
  description: 'Core utilities for particle systems: types, behaviors (gravity, drag, wiggle, scale, opacity), and deterministic simulation.',
  category: 'utilities',
  tags: ['utility', 'particles', 'physics', 'simulation'],

  componentName: 'particles',
  componentPath: 'src/utils/particles/index.ts',

  registryName: 'particles-utilities',
  registryDependencies: ['random'],

  apiReference: 'docs/src/content/docs/reference/particles-utilities.mdx',
};

// ============================================================================
// REGISTRY
// ============================================================================

export const bits = {
  'animated-text': animated_text,
  'type-writer': type_writer,
  'staggered-motion': staggered_motion,
  'gradient-transition': gradient_transition,
  'particle-system': particle_system,
  'scene-3d': scene_3d,
  'motion-backgrounds': motion_backgrounds,
  'use-viewport-rect': use_viewport_rect,
  'interpolate': interpolate,
  'color': color,
  'gradient': gradient,
  'motion': motion,
  'geometry': geometry,
  'random': random,
  'step-context': step_context,
  'particles-utilities': particles_utilities,
} as const;

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get a bit by its ID
 */
export function getBitById(id: keyof typeof bits): BitMetadata | undefined {
  return bits[id];
}

/**
 * Get a bit by its registry name
 */
export function getBitByRegistryName(name: string): BitMetadata | undefined {
  return Object.values(bits).find(bit => bit.registryName === name);
}

/**
 * Get all bits in a category
 */
export function getBitsByCategory(category: BitCategory): BitMetadata[] {
  return Object.values(bits).filter(bit => bit.category === category);
}

/**
 * Get all components (non-utility, non-hook bits)
 */
export function getAllComponents(): BitMetadata[] {
  return Object.values(bits).filter(
    bit => bit.category !== 'utilities' && bit.category !== 'hooks'
  );
}

/**
 * Get all utilities
 */
export function getAllUtilities(): BitMetadata[] {
  return getBitsByCategory('utilities');
}

/**
 * Get all hooks
 */
export function getAllHooks(): BitMetadata[] {
  return getBitsByCategory('hooks');
}

/**
 * Get all bits with examples
 */
export function getAllExamples(): BitExample[] {
  const examples: BitExample[] = [];
  Object.values(bits).forEach(bit => {
    if (bit.examples) {
      examples.push(...bit.examples);
    }
  });
  return examples;
}

/**
 * Get an example by its ID
 */
export function getExampleById(id: string): BitExample | undefined {
  return getAllExamples().find(ex => ex.id === id);
}

/**
 * Get examples for a specific bit
 */
export function getBitExamples(bitId: keyof typeof bits): BitExample[] {
  const bit = bits[bitId];
  return bit?.examples ?? [];
}

/**
 * Get bits by tag
 */
export function getBitsByTag(tag: string): BitMetadata[] {
  return Object.values(bits).filter(bit => bit.tags.includes(tag));
}
