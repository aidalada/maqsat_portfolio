import fs from "node:fs";
import path from "node:path";

export type MediaCategory = "Сабақ барысы" | "Спорттық ойындар" | "Мектеп өмірі";
export type DocumentCategory = "kmzh" | "ktzh" | "didactics";

export interface PhotoMaterial {
  id: string;
  name: string;
  title: string;
  description: string;
  category: MediaCategory;
  relativePath: string;
  url: string;
  sizeBytes: number;
  ext: string;
}

export interface VideoMaterial {
  id: string;
  name: string;
  title: string;
  description: string;
  category: MediaCategory;
  relativePath: string;
  url: string;
  sizeBytes: number;
  ext: string;
  mimeType: string;
}

export interface DocumentMaterial {
  id: string;
  name: string;
  title: string;
  docCategory: DocumentCategory;
  relativePath: string;
  url: string;
  sizeBytes: number;
  ext: string;
  formatLabel: string;
}

export interface ScannedMaterials {
  photos: PhotoMaterial[];
  videos: VideoMaterial[];
  documents: {
    kmzh: DocumentMaterial[];
    ktzh: DocumentMaterial[];
    didactics: DocumentMaterial[];
  };
  scannedAt: string;
  totalFiles: number;
}

const PHOTO_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".mov", ".m4v"]);
const DOC_EXTENSIONS = new Set([".pdf", ".docx", ".doc", ".xlsx", ".xls", ".pptx", ".ppt"]);

const KNOWN_MEDIA_META: Record<
  string,
  { title: string; description: string; category: MediaCategory }
> = {
  "WhatsApp Image 2026-12-16 at 18.26.56.jpeg": {
    title: "Жеңіл атлетика: төменгі сөреден жүгіру",
    description:
      "Мектеп стадионында оқушылардың жылдамдық және сөрелік екпін алу техникасын дамыту сәті.",
    category: "Сабақ барысы",
  },
  "WhatsApp Image 2026-12-16 at 19.11.48.jpeg": {
    title: "«Сұңқар» спартакиадасы және марапаттау",
    description:
      "Жеңімпаз командамен бірге кубок, медаль және мадақтама табыстау салтанаты.",
    category: "Мектеп өмірі",
  },
  "WhatsApp Image 2026-12-16 at 19.12.45.jpeg": {
    title: "Спорт залындағы жалпы дамыту жаттығулары",
    description:
      "Сабақтың дайындық бөлімінде икемділік пен тірек-қимыл аппаратын қыздыру кешені.",
    category: "Сабақ барысы",
  },
  "WhatsApp Image 2026-12-16 at 19.47.10.jpeg": {
    title: "Жүзу сабағы және судағы қауіпсіздік",
    description:
      "Бассейнде оқушылармен тыныс алу, жүзу техникасы және сауықтыру жаттығуларын өткізу.",
    category: "Сабақ барысы",
  },
  "WhatsApp Image 2026-12-16 at 20.39.14.jpeg": {
    title: "Жүгіру дайындығы және қозғалмалы ойындар",
    description:
      "Оқушылардың төзімділігі мен шапшаңдығын арттыруға бағытталған белсенді қозғалыс кезеңі.",
    category: "Спорттық ойындар",
  },
  "WhatsApp Image 2026-12-16 at 21.09.17.jpeg": {
    title: "«Осенний листопад» облыстық туризм жарысы",
    description:
      "Табиғат аясында арқанды аспалы өткелден өту және командалық сақтандыру жарысы.",
    category: "Мектеп өмірі",
  },
  "WhatsApp Image 2026-12-16 at 21.09.18.jpeg": {
    title: "Туристік сақтандыру жүйесін баптау",
    description:
      "Тилеубай Мақсат — облыстық туризм жарысында карабин мен сақтандыру тораптарын тексеру сәті.",
    category: "Мектеп өмірі",
  },
  "WhatsApp Video 2026-12-16 at 19.12.44.mp4": {
    title: "Орында тұрып ұзындыққа секіру нормативі",
    description:
      "Сабақ барысында оқушылардың серпілу бұрышын бағалау және дене дайындығы нормативін қабылдау.",
    category: "Сабақ барысы",
  },
  "WhatsApp Video 2026-12-16 at 19.18.48.mp4": {
    title: "Волейбол және баскетбол: доп беру техникасы",
    description:
      "Екі қолмен доп қабылдау, жоғарыдан беру және қабырғаға дәл лақтыру әдістерін үйрету.",
    category: "Спорттық ойындар",
  },
  "WhatsApp Video 2026-12-16 at 19.26.37.mp4": {
    title: "Волейбол: тор арқылы командалық ойын",
    description:
      "Ойын алаңында оқушыларды орналастыру, доп алмасу және шабуыл-қорғаныс тактикасын бекіту.",
    category: "Спорттық ойындар",
  },
  "WhatsApp Video 2026-12-16 at 19.55.09.mp4": {
    title: "Бассейндегі доппен су ойындары",
    description:
      "Суда үйлесімділікті дамытатын ойын элементтері мен топтық эстафеталық жаттығулар.",
    category: "Сабақ барысы",
  },
  "WhatsApp Video 2026-12-16 at 20.36.56.mp4": {
    title: "Ашық алаңдағы жеңіл атлетикалық сөре",
    description:
      "Машықкердің команда беруімен оқушылардың жылдамдыққа жүгіру жарысын өткізу.",
    category: "Мектеп өмірі",
  },
};

function encodeFileUrl(relativePath: string): string {
  const segments = relativePath
    .split(/[\\/]+/)
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment));
  return `/api/files/${segments.join("/")}`;
}

function cleanTitleFromFilename(filename: string): string {
  const ext = path.extname(filename);
  const base = path.basename(filename, ext);
  return base.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim() || filename;
}

function inferMediaCategory(relativePath: string): MediaCategory {
  const lower = relativePath.toLowerCase();
  if (
    lower.includes("oyyn") ||
    lower.includes("game") ||
    lower.includes("basket") ||
    lower.includes("volley") ||
    lower.includes("foot") ||
    lower.includes("ойын") ||
    lower.includes("спорт")
  ) {
    return "Спорттық ойындар";
  }
  if (
    lower.includes("mektep") ||
    lower.includes("life") ||
    lower.includes("award") ||
    lower.includes("tour") ||
    lower.includes("мектеп") ||
    lower.includes("жарыс")
  ) {
    return "Мектеп өмірі";
  }
  return "Сабақ барысы";
}

function inferDocumentCategory(relativePath: string, filename: string): DocumentCategory {
  const lowerPath = relativePath.toLowerCase();
  const lowerName = filename.toLowerCase();

  if (
    lowerPath.includes("kmzh") ||
    lowerPath.includes("қмж") ||
    lowerPath.includes("кмж") ||
    lowerName.includes("kmzh") ||
    lowerName.includes("қмж") ||
    lowerName.includes("кмж")
  ) {
    return "kmzh";
  }

  if (
    lowerPath.includes("ktzh") ||
    lowerPath.includes("қтж") ||
    lowerPath.includes("ктж") ||
    lowerName.includes("ktzh") ||
    lowerName.includes("қтж") ||
    lowerName.includes("ктж")
  ) {
    return "ktzh";
  }

  if (
    lowerPath.includes("didactic") ||
    lowerPath.includes("дидактик") ||
    lowerName.includes("didactic") ||
    lowerName.includes("дидактик") ||
    lowerName.includes("норматив") ||
    lowerName.includes("тапсырма")
  ) {
    return "didactics";
  }

  return "didactics";
}

function getVideoMimeType(ext: string): string {
  switch (ext) {
    case ".mp4":
    case ".m4v":
      return "video/mp4";
    case ".webm":
      return "video/webm";
    case ".mov":
      return "video/quicktime";
    default:
      return "video/mp4";
  }
}

function getFormatLabel(ext: string): string {
  return ext.replace(".", "").toUpperCase();
}

function walkDirectory(rootDir: string, currentDir = rootDir): Array<{ fullPath: string; relativePath: string; sizeBytes: number }> {
  if (!fs.existsSync(rootDir)) return [];

  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  const results: Array<{ fullPath: string; relativePath: string; sizeBytes: number }> = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name.startsWith("~$")) {
      continue;
    }

    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDirectory(rootDir, fullPath));
    } else if (entry.isFile()) {
      const stat = fs.statSync(fullPath);
      const relativePath = path.relative(rootDir, fullPath).split(path.sep).join("/");
      results.push({ fullPath, relativePath, sizeBytes: stat.size });
    }
  }

  return results;
}

export function scanMaterials(): ScannedMaterials {
  const cwd = process.cwd();
  const primaryRoot = path.join(cwd, "materials");
  const publicRoot = path.join(cwd, "public", "materials");

  const seenPaths = new Set<string>();
  const collected: Array<{ relativePath: string; sizeBytes: number }> = [];

  for (const root of [primaryRoot, publicRoot]) {
    for (const file of walkDirectory(root)) {
      if (!seenPaths.has(file.relativePath)) {
        seenPaths.add(file.relativePath);
        collected.push({
          relativePath: file.relativePath,
          sizeBytes: file.sizeBytes,
        });
      }
    }
  }

  collected.sort((a, b) => a.relativePath.localeCompare(b.relativePath));

  const photos: PhotoMaterial[] = [];
  const videos: VideoMaterial[] = [];
  const kmzh: DocumentMaterial[] = [];
  const ktzh: DocumentMaterial[] = [];
  const didactics: DocumentMaterial[] = [];

  for (const file of collected) {
    const filename = path.posix.basename(file.relativePath);
    const ext = path.posix.extname(filename).toLowerCase();
    const url = encodeFileUrl(file.relativePath);
    const id = Buffer.from(file.relativePath).toString("base64url");

    if (PHOTO_EXTENSIONS.has(ext)) {
      const known = KNOWN_MEDIA_META[filename];
      photos.push({
        id,
        name: filename,
        title: known?.title ?? cleanTitleFromFilename(filename),
        description:
          known?.description ??
          "Педагогикалық практика барысында түсірілген фотоматериал.",
        category: known?.category ?? inferMediaCategory(file.relativePath),
        relativePath: file.relativePath,
        url,
        sizeBytes: file.sizeBytes,
        ext,
      });
    } else if (VIDEO_EXTENSIONS.has(ext)) {
      const known = KNOWN_MEDIA_META[filename];
      videos.push({
        id,
        name: filename,
        title: known?.title ?? cleanTitleFromFilename(filename),
        description:
          known?.description ??
          "Дене шынықтыру сабағы мен спорттық іс-шаралардан бейнеүзінді.",
        category: known?.category ?? inferMediaCategory(file.relativePath),
        relativePath: file.relativePath,
        url,
        sizeBytes: file.sizeBytes,
        ext,
        mimeType: getVideoMimeType(ext),
      });
    } else if (DOC_EXTENSIONS.has(ext)) {
      const docCategory = inferDocumentCategory(file.relativePath, filename);
      const doc: DocumentMaterial = {
        id,
        name: filename,
        title: cleanTitleFromFilename(filename),
        docCategory,
        relativePath: file.relativePath,
        url,
        sizeBytes: file.sizeBytes,
        ext,
        formatLabel: getFormatLabel(ext),
      };
      if (docCategory === "kmzh") kmzh.push(doc);
      else if (docCategory === "ktzh") ktzh.push(doc);
      else didactics.push(doc);
    }
  }

  return {
    photos,
    videos,
    documents: { kmzh, ktzh, didactics },
    scannedAt: new Date().toISOString(),
    totalFiles: photos.length + videos.length + kmzh.length + ktzh.length + didactics.length,
  };
}

export function resolveSafeMaterialPath(segments: string[]): { fullPath: string; ext: string } | null {
  if (!segments.length) return null;

  const decodedSegments = segments.map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  });
  for (const seg of decodedSegments) {
    if (!seg || seg === "." || seg === ".." || seg.includes("\0")) {
      return null;
    }
  }

  const cwd = process.cwd();
  const roots = [path.join(cwd, "materials"), path.join(cwd, "public", "materials")];

  for (const root of roots) {
    const resolvedRoot = path.resolve(root);
    const candidate = path.resolve(resolvedRoot, ...decodedSegments);
    if (candidate.startsWith(resolvedRoot + path.sep) && fs.existsSync(candidate)) {
      const stat = fs.statSync(candidate);
      if (stat.isFile()) {
        return { fullPath: candidate, ext: path.extname(candidate).toLowerCase() };
      }
    }
  }

  return null;
}
