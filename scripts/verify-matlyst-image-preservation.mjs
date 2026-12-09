import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import process from "node:process";
import { pathToFileURL } from "node:url";

const originalDishCount = 44;
const approvedFields = [
  "atlas",
  "kind",
  "largeSource",
  "largeSourceSha256",
  "largeSourceOriginalPath",
  "largeSourceOriginalSha256",
  "largeSourceNativeWidth",
  "largeSourceNativeHeight",
  "largeSourceMethod",
  "largeSourceReview",
  "photoCredit",
  "photoSource",
  "photoLicense",
  "photoLicenseNotice",
  "generatedFoodPixels",
  "generationTaskId",
];

// PR #1379 approves this exact transition, with the prior photo archived byte for byte.
const carbonaraBefore = {
  atlas: "carbonara-thumb-512.avif",
  kind: "Redaksjonelt rettfoto",
  largeSource: "pasta-carbonara-master-2600.avif",
  largeSourceSha256: "4c5a90ad542a6932e337eaca948ad6792458cf8766dd0c5fa622487654e0058e",
  largeSourceOriginalPath: "assets/fysen-dish-originals/pasta-carbonara.png",
  largeSourceOriginalSha256: "4618cfa07a28069c4e60938d0a399ee68b748a8221f21bce30e2ed608a9a8241",
  largeSourceNativeWidth: 2600,
  largeSourceNativeHeight: 2600,
  largeSourceMethod: "independent-original",
  largeSourceReview: "docs/fysen-image-reviews/pasta-carbonara.md",
  photoCredit: "Froimar Andrea Rodriguez / Pexels",
  photoSource: "https://www.pexels.com/photo/spaghetti-carbonara-on-plate-12116165/",
  photoLicense: "https://www.pexels.com/legal-pages/license/"
};
const carbonaraAfter = {
  atlas: "carbonara-thumb-512.avif",
  kind: "KI-illustrasjon",
  generatedFoodPixels: true,
  largeSource: "pasta-carbonara-runway-master-2048.avif",
  largeSourceSha256: "fa2abe713ba080c57f5a180b527ff518177a8c3893d8c604115ffcc898584165",
  largeSourceOriginalPath: "assets/fysen-dish-originals/pasta-carbonara.png",
  largeSourceOriginalSha256: "80d62568d400c03e3042c7f3a5b2d2ce50ab07a150e2152429f415db4b7cb6b0",
  largeSourceNativeWidth: 2048,
  largeSourceNativeHeight: 2048,
  largeSourceMethod: "high-resolution-redraw",
  largeSourceReview: "docs/fysen-image-reviews/pasta-carbonara.md"
};

function isCarbonaraReplacement(previous, current) {
  return previous.id === "pasta-carbonara" && current.generatedFoodPixels === true &&
    approvedFields.every(field => previous[field] === carbonaraBefore[field] &&
      current[field] === carbonaraAfter[field]);
}

function verifyArchivedCarbonara() {
  const files = [
    ["pasta-carbonara.png", "4618cfa07a28069c4e60938d0a399ee68b748a8221f21bce30e2ed608a9a8241"],
    ["pasta-carbonara-master-2600.avif", "4c5a90ad542a6932e337eaca948ad6792458cf8766dd0c5fa622487654e0058e"],
    ["carbonara-thumb-512.avif", "6cc1d298c35f23f6a96a4d40473d236a43ff2e6d85018733aed74d706cef1813"],
    ["pasta-carbonara.md", "e313aaf5125aa4c1c397dbfa0c6202428d7adc21b6a7937ef897e77b4c00391c"],
  ];
  const archive = new URL("../assets/fysen-image-candidates/carbonara-pexels-2600/", import.meta.url);
  for (const [file, expected] of files) {
    const actual = createHash("sha256").update(readFileSync(new URL(file, archive))).digest("hex");
    if (actual !== expected) throw new Error("Archived Carbonara photo evidence hash mismatch: " + file);
  }
}

function verifyShape(manifest, label) {
  if (!manifest || !Array.isArray(manifest.images) || manifest.images.length < originalDishCount) {
    throw new Error(label + ": Matlyst must retain at least " + originalDishCount + " dishes");
  }
  const seen = new Set();
  for (const [index, dish] of manifest.images.entries()) {
    if (!dish || typeof dish.id !== "string" || !/^[a-z0-9-]+$/u.test(dish.id) ||
        seen.has(dish.id) || dish.index !== index) {
      throw new Error(label + ": duplicate, reordered or invalid dish at position " + index);
    }
    seen.add(dish.id);
  }
}

function requireArchivedThumbnail(dish) {
  if (dish.largeViewEnabled !== false || dish.largeSource != null ||
      dish.kind !== "KI-illustrasjon" || dish.atlas !== `${dish.id}-thumb-512.avif` ||
      !/^[0-9a-f]{64}$/u.test(dish.thumbnailSha256 ?? "")) {
    throw new Error(dish.id + ": requires an approved master or a verified archived thumbnail");
  }
  const publicImage = readFileSync(new URL(`../apps/web/public/dish-images/${dish.atlas}`, import.meta.url));
  const archivedImage = readFileSync(new URL(`../assets/fysen-dish-derivatives/${dish.atlas}`, import.meta.url));
  const dimensions = publicImage.indexOf("ispe");
  if (publicImage.toString("ascii", 4, 12) !== "ftypavif" ||
      dimensions < 0 || publicImage.length < dimensions + 16 ||
      publicImage.readUInt32BE(dimensions + 8) !== 512 || publicImage.readUInt32BE(dimensions + 12) !== 512 ||
      !publicImage.equals(archivedImage) ||
      createHash("sha256").update(publicImage).digest("hex") !== dish.thumbnailSha256) {
    throw new Error(dish.id + ": thumbnail differs from the verified 512px AVIF archive");
  }
}

// Reviewed, exact Pozole alpha-only refinement; all other thumbnail replacements remain blocked.
function isReviewedPozoleThumbnailRefinement(previous, current) {
  return previous.id === "pozole" && current.id === "pozole" &&
    previous.catalogId === "pozole" && current.catalogId === "pozole" &&
    previous.kind === "KI-illustrasjon" && current.kind === previous.kind &&
    previous.largeViewEnabled === false && current.largeViewEnabled === false &&
    previous.atlas === "pozole-thumb-512.avif" && current.atlas === previous.atlas &&
    previous.thumbnailSha256 === "5145859aa9539e71932503b2e01ea9e1f0ea30da33b339b36d3b29377e3d2f4d" &&
    current.thumbnailSha256 === "6939554f41c29a392b8361d53fbc896203f6626f766c7f731bca402da58319a4";
}

function verifyPozoleThumbnailArchives() {
  const files = [
    ["../assets/fysen-image-candidates/pozole/recovered-20261128/pozole-thumb-512.avif", "5145859aa9539e71932503b2e01ea9e1f0ea30da33b339b36d3b29377e3d2f4d"],
    ["../assets/fysen-image-candidates/pozole/recovered-20261128/pozole-original.png", "5b7dde5e7016af7a0102f089e61db687c7523479102161a9abd945371e56ada3"],
    ["../assets/fysen-image-candidates/pozole/alpha-candidate-20261209/pozole-thumb-512.avif", "6939554f41c29a392b8361d53fbc896203f6626f766c7f731bca402da58319a4"],
    ["../assets/fysen-image-candidates/pozole/alpha-candidate-20261209/pozole-master-1254.avif", "5351e9b1564b7e4d3d8c827cf7b5cea2573f542b01d030bf9c0f44f53b69422b"],
  ];
  for (const [file, expected] of files) {
    if (createHash("sha256").update(readFileSync(new URL(file, import.meta.url))).digest("hex") !== expected) {
      throw new Error("Pozole refinement archive hash mismatch: " + file);
    }
  }
}

function requireNewApprovalEvidence(dish) {
  const required = [
    "largeSource", "largeSourceSha256", "largeSourceOriginalPath",
    "largeSourceOriginalSha256", "largeSourceReview", "largeSourceMethod",
    ...(dish.kind === "KI-illustrasjon" ? ["generationTaskId"] : ["photoCredit", "photoSource", "photoLicense"]),
  ];
  for (const field of required) {
    if (typeof dish[field] !== "string" || dish[field].trim().length === 0) {
      throw new Error(dish.id + ": new large view missing " + field);
    }
  }
  for (const field of ["largeSourceSha256", "largeSourceOriginalSha256"]) {
    if (!/^[0-9a-f]{64}$/u.test(dish[field])) {
      throw new Error(dish.id + ": invalid " + field);
    }
  }
  if (!Number.isInteger(dish.largeSourceNativeWidth) ||
      !Number.isInteger(dish.largeSourceNativeHeight) ||
      dish.largeSourceNativeWidth < 1600 || dish.largeSourceNativeHeight < 1600) {
    throw new Error(dish.id + ": unverified native full-size resolution");
  }
  if (!/^[a-z0-9-]+-master-[0-9]+[.]avif$/u.test(dish.largeSource) ||
      !/^[a-z0-9-]+-thumb-[0-9]+[.]avif$/u.test(dish.atlas)) {
    throw new Error(dish.id + ": master or thumbnail is invalid");
  }
  if (dish.kind === "KI-illustrasjon") {
    if (dish.generatedFoodPixels !== true || dish.largeSourceMethod !== "high-resolution-redraw" ||
        !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/u.test(dish.generationTaskId) ||
        dish.largeSourceOriginalPath !== `assets/fysen-dish-originals/${dish.id}.png` ||
        dish.largeSourceReview !== `docs/fysen-image-reviews/${dish.id}.md` ||
        ["photoCredit", "photoSource", "photoLicense", "photoLicenseNotice"].some(field => dish[field] !== undefined)) {
      throw new Error(dish.id + ": invalid generated image provenance");
    }
  } else if (!dish.photoSource.startsWith("https://") || !dish.photoLicense.startsWith("https://")) {
    throw new Error(dish.id + ": photo source or license is invalid");
  }
}

export function verifyPreservedMatlystApprovals(baseline, candidate) {
  verifyShape(baseline, "Base");
  verifyShape(candidate, "Candidate");
  if (candidate.images.length < baseline.images.length) throw new Error("Matlyst cannot remove existing image slots");
  let preserved = 0;
  let added = 0;
  for (let i = 0; i < baseline.images.length; i += 1) {
    const previous = baseline.images[i];
    const current = candidate.images[i];
    if (previous.id !== current.id) {
      throw new Error("Matlyst dish order changed at " + i + ": " + previous.id + " -> " + current.id);
    }
    if (previous.largeViewEnabled === true) {
      if (current.largeViewEnabled !== true) {
        throw new Error(previous.id + ": already-approved full-size image was disabled");
      }
      if (isCarbonaraReplacement(previous, current)) {
        verifyArchivedCarbonara();
        preserved += 1;
        continue;
      }
      for (const field of approvedFields) {
        if (previous[field] !== current[field]) {
          throw new Error(previous.id + ": approved " + field + " was replaced or lost");
        }
      }
      preserved += 1;
    } else if (current.largeViewEnabled === true) {
      requireNewApprovalEvidence(current);
      added += 1;
    } else if (previous.thumbnailSha256) {
      if (previous.thumbnailSha256 !== current.thumbnailSha256 || previous.atlas !== current.atlas) {
        if (!isReviewedPozoleThumbnailRefinement(previous, current)) {
          throw new Error(previous.id + ": archived thumbnail was replaced or lost");
        }
        verifyPozoleThumbnailArchives();
      }
      requireArchivedThumbnail(current);
    }
  }
  const mappedIds = new Set(candidate.images.slice(0, baseline.images.length).flatMap(image => [image.id, image.catalogId].filter(Boolean)));
  for (const image of candidate.images.slice(baseline.images.length)) {
    if (image.catalogId !== image.id || mappedIds.has(image.id) || !image.label?.trim() || !image.query?.trim() || image.surface !== "Matlyst") {
      throw new Error(image.id + ": appended image needs unique exact catalog ID, label and query");
    }
    if (image.largeViewEnabled === true) {
      requireNewApprovalEvidence(image);
      added += 1;
    } else {
      requireArchivedThumbnail(image);
    }
    mappedIds.add(image.id);
  }
  return { dishes: candidate.images.length, preserved, added, totalApproved: preserved + added };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.length !== 4) {
    throw new Error("Usage: node verify-matlyst-image-preservation.mjs BASE.json CANDIDATE.json");
  }
  const baseline = JSON.parse(readFileSync(process.argv[2], "utf8"));
  const candidate = JSON.parse(readFileSync(process.argv[3], "utf8"));
  process.stdout.write("PASS: " + JSON.stringify(verifyPreservedMatlystApprovals(baseline, candidate)) + "\n");
}
