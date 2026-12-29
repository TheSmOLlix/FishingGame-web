// The C library below Lua asks a system for these. A page has a clock, and nothing else of it.
let memory;
export function bind(of) { memory = of; }
const view = () => new DataView(memory.buffer);
const NOT_SUPPORTED = 52, BAD_FILE = 8;

export function clock_time_get(_clock, _precision, to) {
  view().setBigUint64(to, BigInt(Math.round((performance.timeOrigin + performance.now()) * 1e6)), true);
  return 0;
}
export function fd_write(_file, pieces, count, written) {
  let text = "", size = 0;
  for (let i = 0; i < count; i++) {
    const at = view().getUint32(pieces + 8 * i, true), length = view().getUint32(pieces + 8 * i + 4, true);
    text += new TextDecoder().decode(new Uint8Array(memory.buffer, at, length).slice());
    size += length;
  }
  if (text.trim()) console.log(text.trimEnd());
  view().setUint32(written, size, true);
  return 0;
}
export function environ_sizes_get(count, size) {
  view().setUint32(count, 0, true);
  view().setUint32(size, 0, true);
  return 0;
}
export const environ_get = () => 0;
export const fd_fdstat_get = () => BAD_FILE;
export const fd_fdstat_set_flags = () => BAD_FILE;
export const fd_prestat_get = () => BAD_FILE;
export const fd_prestat_dir_name = () => BAD_FILE;
export const fd_close = () => BAD_FILE;
export const fd_read = () => BAD_FILE;
export const fd_seek = () => BAD_FILE;
export const path_open = () => NOT_SUPPORTED;
export const path_filestat_get = () => NOT_SUPPORTED;
export const path_unlink_file = () => NOT_SUPPORTED;
export const path_remove_directory = () => NOT_SUPPORTED;
export const path_rename = () => NOT_SUPPORTED;
export const fd_renumber = () => NOT_SUPPORTED;
export function random_get(to, size) {
  crypto.getRandomValues(new Uint8Array(memory.buffer, to, size));
  return 0;
}
export function proc_exit(code) { throw new Error("the program ended with " + code); }
