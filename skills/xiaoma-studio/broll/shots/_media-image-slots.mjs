// Content imagery is resolved before composition authoring. Never replace a missing
// photograph, avatar or document with CSS bars, initials or geometric stand-ins.
// A slot filled with a video file plays as silent footage; the builder gives it its clip timing.
export function imageSlot(ctx,key,alt='',className='content-image') {
  const source=ctx.images?.[key];
  if(!source) throw new Error(`Missing image slot "${key}". Supply it with --images or install the bundled default image assets.`);
  if(/\.(mp4|webm|mov|m4v)$/i.test(source)) return `<video class="${ctx.esc(className)}" src="${ctx.esc(source)}" aria-label="${ctx.esc(alt)}" muted playsinline loop preload="auto" data-image-slot="${ctx.esc(key)}"></video>`;
  return `<img class="${ctx.esc(className)}" src="${ctx.esc(source)}" alt="${ctx.esc(alt)}" data-image-slot="${ctx.esc(key)}">`;
}
