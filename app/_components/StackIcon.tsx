import { createElement, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  LuBoxes,
  LuCloud,
  LuCode,
  LuCpu,
  LuDatabase,
  LuGlobe,
  LuLayers,
  LuLayoutTemplate,
  LuPalette,
  LuServer,
  LuShield,
  LuSmartphone,
  LuWorkflow,
  LuWrench,
} from "react-icons/lu";
import type { SimpleIcon } from "simple-icons";
import {
  siAngular,
  siAnsible,
  siAntdesign,
  siApache,
  siApollographql,
  siApple,
  siArduino,
  siAstro,
  siAuth0,
  siAxios,
  siBitbucket,
  siBlender,
  siBootstrap,
  siBun,
  siC,
  siCaddy,
  siCapacitor,
  siChakraui,
  siClerk,
  siCloudflare,
  siCodeigniter,
  siContentful,
  siCplusplus,
  siCss,
  siCssmodules,
  siCursor,
  siCypress,
  siDart,
  siDatadog,
  siDebian,
  siDeno,
  siDigitalocean,
  siDiscord,
  siDjango,
  siDocker,
  siDotnet,
  siDrizzle,
  siDrupal,
  siElasticsearch,
  siElectron,
  siElixir,
  siEmberdotjs,
  siErlang,
  siEsbuild,
  siExpo,
  siExpress,
  siFastapi,
  siFedora,
  siFigma,
  siFirebase,
  siFlask,
  siFlutter,
  siFlydotio,
  siFramer,
  siGatsby,
  siGit,
  siGithub,
  siGithubactions,
  siGithubcopilot,
  siGitlab,
  siGnu,
  siGnubash,
  siGo,
  siGodotengine,
  siGrafana,
  siGraphql,
  siGreensock,
  siHaskell,
  siHibernate,
  siHtml5,
  siInsomnia,
  siIonic,
  siJavascript,
  siJekyll,
  siJenkins,
  siJest,
  siJetbrains,
  siJira,
  siJoomla,
  siJquery,
  siJupyter,
  siKotlin,
  siKubernetes,
  siLangchain,
  siLaravel,
  siLess,
  siLinux,
  siMongodb,
  siMui,
  siMysql,
  siNeovim,
  siNestjs,
  siNetlify,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNotion,
  siNpm,
  siNumpy,
  siNuxt,
  siOllama,
  siOpenapiinitiative,
  siPandas,
  siPerl,
  siPhp,
  siPlanetscale,
  siPnpm,
  siPostcss,
  siPostgresql,
  siPostman,
  siPrisma,
  siPrometheus,
  siPulumi,
  siPytest,
  siPython,
  siPytorch,
  siRabbitmq,
  siRadixui,
  siRailway,
  siRaspberrypi,
  siReact,
  siReactquery,
  siRedis,
  siRedux,
  siRemix,
  siRender,
  siResend,
  siRollupdotjs,
  siRuby,
  siRubyonrails,
  siRust,
  siSanity,
  siSass,
  siScala,
  siSelenium,
  siSentry,
  siShadcnui,
  siShopify,
  siSocketdotio,
  siSolid,
  siSpring,
  siSpringboot,
  siSqlite,
  siStorybook,
  siStrapi,
  siStripe,
  siSupabase,
  siSvelte,
  siSwift,
  siSymfony,
  siTailwindcss,
  siTanstack,
  siTauri,
  siTensorflow,
  siTerraform,
  siThreedotjs,
  siTrello,
  siTrpc,
  siTurborepo,
  siTypescript,
  siUbuntu,
  siUnity,
  siUnrealengine,
  siVercel,
  siVim,
  siVite,
  siVitest,
  siVuedotjs,
  siWebflow,
  siWebpack,
  siWindsurf,
  siWoo,
  siWordpress,
  siXcode,
  siYarn,
  siZod,
} from "simple-icons";
import { cn } from "../lib/utils";

const STACK_ICONS: Record<string, SimpleIcon> = {
  // Frontend
  react: siReact,
  reactnative: siReact,
  reactjs: siReact,
  nextjs: siNextdotjs,
  next: siNextdotjs,
  vue: siVuedotjs,
  vuejs: siVuedotjs,
  nuxt: siNuxt,
  nuxtjs: siNuxt,
  angular: siAngular,
  svelte: siSvelte,
  astro: siAstro,
  remix: siRemix,
  solid: siSolid,
  solidjs: siSolid,
  ember: siEmberdotjs,
  emberjs: siEmberdotjs,
  gatsby: siGatsby,
  jquery: siJquery,
  typescript: siTypescript,
  ts: siTypescript,
  javascript: siJavascript,
  js: siJavascript,
  html: siHtml5,
  html5: siHtml5,
  css: siCss,
  css3: siCss,
  sass: siSass,
  scss: siSass,
  less: siLess,
  postcss: siPostcss,
  cssmodules: siCssmodules,
  tailwind: siTailwindcss,
  tailwindcss: siTailwindcss,
  bootstrap: siBootstrap,
  mui: siMui,
  materialui: siMui,
  chakra: siChakraui,
  chakraui: siChakraui,
  antdesign: siAntdesign,
  radix: siRadixui,
  radixui: siRadixui,
  shadcn: siShadcnui,
  shadcnui: siShadcnui,
  redux: siRedux,
  tanstack: siTanstack,
  reactquery: siReactquery,
  trpc: siTrpc,
  zod: siZod,
  framer: siFramer,
  framermotion: siFramer,
  motion: siFramer,
  gsap: siGreensock,
  greensock: siGreensock,
  threejs: siThreedotjs,
  threedotjs: siThreedotjs,
  apollo: siApollographql,
  apollographql: siApollographql,
  graphql: siGraphql,
  socketio: siSocketdotio,
  axios: siAxios,

  // Backend & languages
  node: siNodedotjs,
  nodejs: siNodedotjs,
  express: siExpress,
  expressjs: siExpress,
  nest: siNestjs,
  nestjs: siNestjs,
  bun: siBun,
  deno: siDeno,
  electron: siElectron,
  tauri: siTauri,
  expo: siExpo,
  python: siPython,
  django: siDjango,
  flask: siFlask,
  fastapi: siFastapi,
  go: siGo,
  golang: siGo,
  rust: siRust,
  java: siSpring,
  spring: siSpring,
  springboot: siSpringboot,
  hibernate: siHibernate,
  c: siC,
  cplusplus: siCplusplus,
  cpp: siCplusplus,
  csharp: siDotnet,
  dotnet: siDotnet,
  net: siDotnet,
  php: siPhp,
  laravel: siLaravel,
  symfony: siSymfony,
  codeigniter: siCodeigniter,
  ruby: siRuby,
  rails: siRubyonrails,
  rubyonrails: siRubyonrails,
  elixir: siElixir,
  erlang: siErlang,
  scala: siScala,
  haskell: siHaskell,
  perl: siPerl,
  kotlin: siKotlin,
  swift: siSwift,
  dart: siDart,
  flutter: siFlutter,
  ionic: siIonic,
  capacitor: siCapacitor,
  unity: siUnity,
  unreal: siUnrealengine,
  unrealengine: siUnrealengine,
  godot: siGodotengine,

  // Databases & data
  mongodb: siMongodb,
  mongo: siMongodb,
  postgres: siPostgresql,
  postgresql: siPostgresql,
  mysql: siMysql,
  mariadb: siMysql,
  redis: siRedis,
  sqlite: siSqlite,
  elasticsearch: siElasticsearch,
  prisma: siPrisma,
  drizzle: siDrizzle,
  supabase: siSupabase,
  firebase: siFirebase,
  planetscale: siPlanetscale,
  rabbitmq: siRabbitmq,
  kafka: siApache,

  // DevOps, cloud & tooling
  docker: siDocker,
  kubernetes: siKubernetes,
  k8s: siKubernetes,
  terraform: siTerraform,
  ansible: siAnsible,
  pulumi: siPulumi,
  cloudflare: siCloudflare,
  digitalocean: siDigitalocean,
  vercel: siVercel,
  netlify: siNetlify,
  railway: siRailway,
  render: siRender,
  flyio: siFlydotio,
  nginx: siNginx,
  apache: siApache,
  caddy: siCaddy,
  linux: siLinux,
  ubuntu: siUbuntu,
  debian: siDebian,
  fedora: siFedora,
  raspberrypi: siRaspberrypi,
  bash: siGnubash,
  gnu: siGnu,
  git: siGit,
  github: siGithub,
  githubactions: siGithubactions,
  githubcopilot: siGithubcopilot,
  gitlab: siGitlab,
  bitbucket: siBitbucket,
  jenkins: siJenkins,
  jira: siJira,
  trello: siTrello,
  notion: siNotion,
  discord: siDiscord,
  figma: siFigma,
  postman: siPostman,
  insomnia: siInsomnia,
  swagger: siOpenapiinitiative,
  openapi: siOpenapiinitiative,
  npm: siNpm,
  yarn: siYarn,
  pnpm: siPnpm,
  vite: siVite,
  webpack: siWebpack,
  esbuild: siEsbuild,
  rollup: siRollupdotjs,
  turborepo: siTurborepo,
  jest: siJest,
  vitest: siVitest,
  cypress: siCypress,
  selenium: siSelenium,
  storybook: siStorybook,
  pytest: siPytest,
  sentry: siSentry,
  datadog: siDatadog,
  grafana: siGrafana,
  prometheus: siPrometheus,
  stripe: siStripe,
  clerk: siClerk,
  auth0: siAuth0,
  resend: siResend,
  sanity: siSanity,
  contentful: siContentful,
  strapi: siStrapi,
  wordpress: siWordpress,
  webflow: siWebflow,
  shopify: siShopify,
  woocommerce: siWoo,
  drupal: siDrupal,
  joomla: siJoomla,
  jekyll: siJekyll,
  vim: siVim,
  neovim: siNeovim,
  jetbrains: siJetbrains,
  cursor: siCursor,
  windsurf: siWindsurf,
  blender: siBlender,
  arduino: siArduino,
  xcode: siXcode,
  apple: siApple,
  jupyter: siJupyter,
  pandas: siPandas,
  numpy: siNumpy,
  tensorflow: siTensorflow,
  pytorch: siPytorch,
  langchain: siLangchain,
  ollama: siOllama,
};


const LUCIDE_ICONS: Record<string, IconType> = {
  frontend: LuLayoutTemplate,
  aws: LuCloud,
  amazonwebservices: LuCloud,
  amazon: LuCloud,
  cloudwatch: LuCloud,
  backend: LuServer,
  workflows: LuWorkflow,
  workflow: LuWorkflow,
  fullstack: LuLayers,
  devops: LuCloud,
  cloud: LuCloud,
  mobile: LuSmartphone,
  design: LuPalette,
  database: LuDatabase,
  data: LuDatabase,
  ai: LuCpu,
  ml: LuCpu,
  testing: LuShield,
  tools: LuWrench,
  web: LuGlobe,
  other: LuBoxes,
};

const LIGHT_SURFACE = "#fefefe";
const DARK_SURFACE = "#22201b";
const MIN_CONTRAST = 3;

type RGB = { r: number; g: number; b: number };
type HSL = { h: number; s: number; l: number };

function hexToRgb(hex: string): RGB {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }: RGB) {
  const toHex = (v: number) =>
    Math.round(Math.min(255, Math.max(0, v)))
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;
  return { h, s, l };
}

function hslToRgb({ h, s, l }: HSL): RGB {
  if (s === 0) {
    const v = l * 255;
    return { r: v, g: v, b: v };
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hueToRgb = (t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return {
    r: hueToRgb(h + 1 / 3) * 255,
    g: hueToRgb(h) * 255,
    b: hueToRgb(h - 1 / 3) * 255,
  };
}

function channelLuminance(c: number) {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  return (
    0.2126 * channelLuminance(r) +
    0.7152 * channelLuminance(g) +
    0.0722 * channelLuminance(b)
  );
}

function contrastRatio(a: string, b: string) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/**
 * Keeps the brand colour when it already reads well on the surface.
 * Otherwise shifts only its lightness (preserving hue and saturation)
 * until it meets the 3:1 contrast floor for non-text graphics.
 */
function readableOn(hex: string, surface: string, lighten: boolean) {
  const brand = `#${hex.replace("#", "")}`;
  if (contrastRatio(brand, surface) >= MIN_CONTRAST) return brand;

  const hsl = rgbToHsl(hexToRgb(brand));
  let lo = lighten ? hsl.l : 0;
  let hi = lighten ? 1 : hsl.l;

  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    const candidate = rgbToHex(hslToRgb({ ...hsl, l: mid }));
    const ok = contrastRatio(candidate, surface) >= MIN_CONTRAST;
    if (lighten) {
      if (ok) hi = mid;
      else lo = mid;
    } else {
      if (ok) lo = mid;
      else hi = mid;
    }
  }

  return rgbToHex(hslToRgb({ ...hsl, l: lighten ? hi : lo }));
}

const themedColorCache = new Map<string, { light: string; dark: string }>();

function getThemedBrandColors(hex: string) {
  const cached = themedColorCache.get(hex);
  if (cached) return cached;
  const colors = {
    light: readableOn(hex, LIGHT_SURFACE, false),
    dark: readableOn(hex, DARK_SURFACE, true),
  };
  themedColorCache.set(hex, colors);
  return colors;
}

function normalize(name: string) {
  return name
    .toLowerCase()
    .replace(/\+\+/g, "plusplus")
    .replace(/#/g, "sharp")
    .replace(/[^a-z0-9]/g, "");
}

type Props = {
  name: string;
  className?: string;
};

const BrandIcon = ({ icon, className }: { icon: SimpleIcon; className?: string }) => {
  const { light, dark } = getThemedBrandColors(icon.hex);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("brand-icon h-[18px] w-[18px] shrink-0", className)}
      style={
        {
          "--brand-light": light,
          "--brand-dark": dark,
        } as CSSProperties
      }
    >
      <path d={icon.path} />
    </svg>
  );
};

export function getStackIcon(name: string): SimpleIcon | IconType {
  const key = normalize(name);
  return STACK_ICONS[key] ?? LUCIDE_ICONS[key] ?? LuCode;
}

const StackIcon = ({ name, className }: Props) => {
  const icon = getStackIcon(name);
  if (typeof icon !== "function") {
    return <BrandIcon icon={icon} className={className} />;
  }
  return createElement(icon, {
    "aria-hidden": true,
    className: cn("h-[18px] w-[18px] shrink-0", className),
  });
};

export default StackIcon;
