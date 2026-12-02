function createLine(key: string, value: string): string {
  const whiteSpace = ' '.repeat(15 - key.length);
  const joined = (key + whiteSpace + value).trim();

  return `// @${joined}`;
}

function createMetadataBlock(
  metadata: Record<string, string | string[]>,
): string {
  const metadataBlock: string[] = [];
  metadataBlock.push('// ==UserScript==');

  for (const [key, value] of Object.entries(metadata)) {
    if (Array.isArray(value)) {
      for (const valueInArray of value) {
        metadataBlock.push(createLine(key, valueInArray as string));
      }
    } else {
      metadataBlock.push(createLine(key, value as string));
    }
  }

  metadataBlock.push('// ==/UserScript==\n');

  return metadataBlock.join('\n');
}

export { createMetadataBlock };
