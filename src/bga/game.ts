const GAME_NAME = /^[a-z0-9]+$/i;

export function detectGameName(
  doc: Document = document,
  loc: Pick<Location, 'href'> = window.location,
): string | null {
  const url = new URL(loc.href);
  const fromQuery = url.searchParams.get('game');
  if (fromQuery && GAME_NAME.test(fromQuery)) {
    return fromQuery.toLowerCase();
  }

  const fromPath = url.pathname.match(/^\/\d+\/([a-z0-9]+)\/?$/i);
  if (fromPath?.[1] && GAME_NAME.test(fromPath[1])) {
    return fromPath[1].toLowerCase();
  }

  const hosts = [doc.querySelector('#table-module'), doc.body, doc.documentElement];
  for (const host of hosts) {
    const match = host?.className.match(/(?:^|\s)tablewithgame_([a-z0-9]+)(?:\s|$)/i);
    if (match?.[1]) {
      return match[1].toLowerCase();
    }
  }

  return null;
}

export function isGameInterface(doc: Document = document): boolean {
  return doc.body.classList.contains('game_interface');
}
