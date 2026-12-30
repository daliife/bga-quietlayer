const GAME_NAME = /^[a-z0-9]+$/i;

export function detectGameName(
  doc: Document = document,
  loc: Pick<Location, 'href'> = window.location,
): string | null {
  const fromQuery = new URL(loc.href).searchParams.get('game');
  if (fromQuery && GAME_NAME.test(fromQuery)) {
    return fromQuery.toLowerCase();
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
