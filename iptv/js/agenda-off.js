// Stand-in for agenda.js when that file can't be loaded (empty or missing on the server, a stale cache…):
// same exports, no events. The app works the same, just without the sports agenda.
export const NOW = 'ag:now', DAY = 'ag:day:', SPORT = 'ag:sport:', MINE = 'ag:mine', COMPS = 'ag:comps', COMP = 'ag:comp:';
export const icon = () => '🏅';
export const cleanChannel = n => n;
export const channelVariants = n => [n];
export const crest = () => '';
export const matchTitle = e => `<span class="ag-team">${String(e.title || '').replace(/</g, '&lt;')}</span>`;
export const elapsed = () => 0;
export const hhmmOf = () => '';
export const dayOf = () => '';
export const eventRow = () => '';
export class Agenda {
  constructor() { this.events = []; this.updated = 0; this.error = 'Agenda no disponible (no se pudo cargar agenda.js)'; }
  async load() {}
  folders() { return []; }
  list() { return { list: [], title: 'Agenda' }; }
}
