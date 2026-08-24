export class IntegrityMonitor {
  constructor() {
    this.status = "Initializing";
  }

  validate(state) {
    const ok = state !== null && typeof state === "object";
    this.status = ok ? "Integrity Stable" : "Integrity Fault";
    return this.status;
  }
}
