#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const dataPath = path.join(repoRoot, 'data', 'gallery-index.json');
const { categories, cases } = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const REPO = 'awesome-gpt-image-2-6-prompts';
const UTM_README = `utm_source=github&utm_medium=referral&utm_campaign=${REPO}`;
const UTM_CARD = `utm_source=github&utm_medium=referral&utm_campaign=${REPO}`;

function escHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderGrid(items, lang) {
  const cardGalleryUrl =
    lang === 'zh'
      ? `https://beatapi.io/zh/gpt-image-2-6-prompts?${UTM_CARD}`
      : `https://beatapi.io/gpt-image-2-6-prompts?${UTM_CARD}`;
  const webLabel = lang === 'zh' ? '在线画廊' : 'Web Gallery';

  const rows = [];
  for (let i = 0; i < items.length; i += 3) {
    const chunk = items.slice(i, i + 3);
    const cells = chunk.map((item) => {
      const detailHref = `./${item.casePath}`;
      const title = escHtml(lang === 'zh' ? item.titleZh : item.titleEn);
      const creator = escHtml(item.creator);
      const actionLabel = item.hasPrompt
        ? lang === 'zh'
          ? '完整提示词'
          : 'Full prompt'
        : lang === 'zh'
          ? '查看详情'
          : 'Details';
      const tag = escHtml(lang === 'zh' ? item.tagZh : item.tagEn);
      return [
        '<td width="33%" valign="top">',
        `<a href="${detailHref}"><img src="${escHtml(item.image)}" alt="${title}" width="100%" /></a><br />`,
        `<a href="${detailHref}"><strong>${title}</strong></a><br />`,
        `<a href="${escHtml(item.sourceUrl)}">${creator}</a> · <a href="${detailHref}">${actionLabel}</a><br />`,
        `<sub>${tag} · <a href="${cardGalleryUrl}">${webLabel}</a></sub>`,
        '</td>',
      ].join('\n');
    });
    while (cells.length < 3) {
      cells.push('<td width="33%"></td>');
    }
    rows.push(`<tr>\n${cells.join('\n')}\n</tr>`);
  }
  return `<table>\n${rows.join('\n')}\n</table>`;
}

function buildEn() {
  const galleryUrl = `https://beatapi.io/gpt-image-2-6-prompts?${UTM_README}`;
  const apiUrl = `https://beatapi.io/gpt-image-2-6-api?${UTM_README}`;
  const pricingUrl = `https://beatapi.io/pricing?${UTM_README}`;
  const docsUrl = `https://beatapi.io/docs/quick-guide?${UTM_README}`;

  const promptCount = cases.filter((c) => c.hasPrompt).length;
  const showcaseCount = cases.length - promptCount;

  const byCat = new Map(categories.map((cat) => [cat.id, []]));
  for (const item of cases) {
    byCat.get(item.categoryId).push(item);
  }

  const navLinks = categories
    .map((cat) => `[${cat.en} (${byCat.get(cat.id).length})](#${cat.id})`)
    .join(' · ');

  const sections = categories.map((cat) => {
    const items = byCat.get(cat.id);
    return `<a id="${cat.id}"></a>\n\n## ${cat.en} (${items.length})\n\n${renderGrid(items, 'en')}`;
  });

  return [
    `<p align="center"><a href="${galleryUrl}"><img src="./assets/readme-hero.png" alt="Awesome GPT Image 2.6 Prompts by BeatAPI" width="100%" /></a></p>`,
    '',
    '# Awesome GPT Image 2.6 Prompts',
    '',
    `Source-attributed GPT Image 2.6 images, looping GIFs, and prompts curated by [BeatAPI](${galleryUrl}). **${cases.length} examples** (${promptCount} complete prompts · ${showcaseCount} creator showcases) — click any card to open its full prompt and reference media.`,
    '',
    `**[Live Prompt Gallery](${galleryUrl})** · **[Use GPT Image 2.6 API](${apiUrl})** · **[Pricing](${pricingUrl})** · **[API Docs](${docsUrl})** · [简体中文](./README.zh-CN.md) · [Contribute](./CONTRIBUTING.md)`,
    '',
    `**Browse by category:** ${navLinks}`,
    '',
    sections.join('\n\n'),
    '',
    '## Scope and attribution',
    '',
    'Each case preserves the prompt published by its creator and links to the original media and model evidence. The creator reports the model; the specific variant is not independently established for community examples.',
    '',
    'The three OpenAI prompts are also available in the MIT-licensed OpenAI Cookbook; see [the prompt license](./PROMPT-LICENSE.txt). That license does not automatically cover the example images.',
    '',
    'The 113 GIF cases are by [ailingqu](https://github.com/ailingqu/awesome-ai-gif-prompts) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). GIFs are unmodified. In cases generated with the source script, the displayed prompt includes the script’s shared suffix; other cases show the prompt published by the creator. No endorsement is implied.',
    '',
    'Cover artwork is illustrative and is not presented as a model-generated case.',
    '',
    '## License and contributions',
    '',
    'Original BeatAPI-authored repository documentation is available under [MIT](./LICENSE). Third-party prompts and media retain their respective licenses or permissions; see each case for the applicable source and attribution. See [CONTRIBUTING.md](./CONTRIBUTING.md) for the evidence required for new cases.',
    '',
    '## More galleries',
    '',
    '- [Nano Banana 3](https://beatapi.io/nano-banana-3-prompts) · [GitHub](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)',
    '- [Fable 5.2](https://beatapi.io/fable-5-2-videos) · [GitHub](https://github.com/BeatAPI/awesome-fable-5-2-videos)',
    '- [Seedream 5.5](https://beatapi.io/seedream-5-5-prompts) · [GitHub](https://github.com/BeatAPI/awesome-seedream-5-5-prompts)',
    '- [GPT Image 2.6](https://beatapi.io/gpt-image-2-6-prompts) · [GitHub](https://github.com/BeatAPI/awesome-gpt-image-2-6-prompts)',
    '- [MiniMax H3 Image](https://beatapi.io/minimax-h3-image-prompts) · [GitHub](https://github.com/BeatAPI/awesome-minimax-h3-image-prompts)',
    '- [MiniMax H3 Video](https://beatapi.io/minimax-h3-prompts) · [GitHub](https://github.com/BeatAPI/awesome-minimax-h3-prompts)',
    '',
    `[BeatAPI](${galleryUrl}) · [GPT Image 2.6 API](${apiUrl}) · [Pricing](${pricingUrl}) · [API Docs](${docsUrl})`,
    '',
  ].join('\n');
}

function buildZh() {
  const galleryUrl = `https://beatapi.io/zh/gpt-image-2-6-prompts?${UTM_README}`;
  const apiUrl = `https://beatapi.io/zh/gpt-image-2-6-api?${UTM_README}`;
  const pricingUrl = `https://beatapi.io/zh/pricing?${UTM_README}`;
  const docsUrl = `https://beatapi.io/docs/quick-guide?${UTM_README}`;

  const promptCount = cases.filter((c) => c.hasPrompt).length;
  const showcaseCount = cases.length - promptCount;

  const byCat = new Map(categories.map((cat) => [cat.id, []]));
  for (const item of cases) {
    byCat.get(item.categoryId).push(item);
  }

  const navLinks = categories
    .map((cat) => `[${cat.zh} (${byCat.get(cat.id).length})](#${cat.id})`)
    .join(' · ');

  const sections = categories.map((cat) => {
    const items = byCat.get(cat.id);
    return `<a id="${cat.id}"></a>\n\n## ${cat.zh} (${items.length})\n\n${renderGrid(items, 'zh')}`;
  });

  return [
    `<p align="center"><a href="${galleryUrl}"><img src="./assets/readme-hero.png" alt="GPT Image 2.6 提示词精选 — BeatAPI" width="100%" /></a></p>`,
    '',
    '# GPT Image 2.6 提示词精选',
    '',
    `由 [BeatAPI](${galleryUrl}) 整理的 GPT Image 2.6 真实提示词与对应素材，保留原作者、来源与许可。共收录 **${cases.length} 组案例**（${promptCount} 条完整提示词 · ${showcaseCount} 组作者作品展示），点击任意卡片查看完整提示词与参考图。`,
    '',
    `**[在线提示词画廊](${galleryUrl})** · **[调用 GPT Image 2.6 API](${apiUrl})** · **[查看定价](${pricingUrl})** · **[API 文档](${docsUrl})** · [English](./README.md) · [参与贡献](./CONTRIBUTING.md)`,
    '',
    `**按分类浏览：** ${navLinks}`,
    '',
    sections.join('\n\n'),
    '',
    '## 许可说明',
    '',
    '每个案例页面列出作者、来源和适用许可。ailingqu 案例的提示词与 GIF 按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名，原 GIF 未修改；OpenAI 示例的图片使用权与提示词许可（见 [PROMPT-LICENSE.txt](./PROMPT-LICENSE.txt)）分别记录。BeatAPI 原创文档采用 [MIT 许可](./LICENSE)。封面为示意插画，不作为模型生成成品。',
    '',
    '## 更多案例库',
    '',
    '- [Nano Banana 3](https://beatapi.io/zh/nano-banana-3-prompts) · [GitHub](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)',
    '- [Fable 5.2](https://beatapi.io/zh/fable-5-2-videos) · [GitHub](https://github.com/BeatAPI/awesome-fable-5-2-videos)',
    '- [Seedream 5.5](https://beatapi.io/zh/seedream-5-5-prompts) · [GitHub](https://github.com/BeatAPI/awesome-seedream-5-5-prompts)',
    '- [GPT Image 2.6](https://beatapi.io/zh/gpt-image-2-6-prompts) · [GitHub](https://github.com/BeatAPI/awesome-gpt-image-2-6-prompts)',
    '- [MiniMax H3 Image](https://beatapi.io/zh/minimax-h3-image-prompts) · [GitHub](https://github.com/BeatAPI/awesome-minimax-h3-image-prompts)',
    '- [MiniMax H3 Video](https://beatapi.io/zh/minimax-h3-prompts) · [GitHub](https://github.com/BeatAPI/awesome-minimax-h3-prompts)',
    '',
    `[BeatAPI](${galleryUrl}) · [GPT Image 2.6 API](${apiUrl}) · [查看定价](${pricingUrl}) · [API 文档](${docsUrl})`,
    '',
  ].join('\n');
}

// Verify all referenced case files exist before writing
for (const item of cases) {
  const full = path.join(repoRoot, item.casePath);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing case file: ${item.casePath}`);
  }
}

const checkOnly = process.argv.includes('--check');
const enOut = buildEn();
const zhOut = buildZh();
const enPath = path.join(repoRoot, 'README.md');
const zhPath = path.join(repoRoot, 'README.zh-CN.md');
if (checkOnly) {
  if (fs.readFileSync(enPath, 'utf8') !== enOut || fs.readFileSync(zhPath, 'utf8') !== zhOut) {
    throw new Error('README.md or README.zh-CN.md is out of date; run node scripts/build-readme.mjs');
  }
  console.log(`Checked README.md and README.zh-CN.md for ${REPO} (${cases.length} cases across ${categories.length} categories).`);
} else {
  fs.writeFileSync(enPath, enOut, 'utf8');
  fs.writeFileSync(zhPath, zhOut, 'utf8');
  console.log(`Built README.md and README.zh-CN.md for ${REPO} (${cases.length} cases across ${categories.length} categories).`);
}
