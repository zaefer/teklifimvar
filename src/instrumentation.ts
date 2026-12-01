/** Sunucu açılırken bir kez çalışır: arka plan işlerini (geri bildirim e-postaları) başlatır. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.NEXT_PHASE === "phase-production-build") return; // derleme sırasında çalışmasın
  const { startScheduler } = await import("./lib/scheduler");
  startScheduler();
}
