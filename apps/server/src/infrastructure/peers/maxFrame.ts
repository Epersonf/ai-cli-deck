/** Largest message a link accepts: a bigger one ends the link and everything on it. */
export const MAX_FRAME = 16 << 20;
/** Largest payload one frame may carry, leaving room for its head and seal. */
export const MAX_MESSAGE = MAX_FRAME - 1024;
