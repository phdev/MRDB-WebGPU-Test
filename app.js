(() => {
  const badge = document.getElementById("badge");
  const reason = document.getElementById("reason");
  const details = document.getElementById("details");
  const hasGpuEl = document.getElementById("hasGpu");
  const hasAdapterEl = document.getElementById("hasAdapter");
  const vendorEl = document.getElementById("vendor");
  const archEl = document.getElementById("arch");
  const deviceEl = document.getElementById("device");
  const recheck = document.getElementById("recheck");

  const setState = (kind, label, why) => {
    badge.className = "badge badge--" + kind;
    badge.textContent = label;
    reason.textContent = why || "";
  };

  const setRow = (el, value) => {
    el.textContent = value === undefined || value === null || value === "" ? "—" : String(value);
  };

  async function probe() {
    setState("checking", "CHECKING…", "Probing navigator.gpu");
    details.hidden = true;
    setRow(hasGpuEl, "—");
    setRow(hasAdapterEl, "—");
    setRow(vendorEl, "—");
    setRow(archEl, "—");
    setRow(deviceEl, "—");

    const gpu = navigator.gpu;
    setRow(hasGpuEl, gpu ? "present" : "missing");

    if (!gpu) {
      details.hidden = false;
      setState("bad", "NOT SUPPORTED", "navigator.gpu is undefined");
      return;
    }

    let adapter = null;
    try {
      adapter = await gpu.requestAdapter();
    } catch (err) {
      details.hidden = false;
      setRow(hasAdapterEl, "error");
      setState("bad", "NOT SUPPORTED", "requestAdapter threw: " + (err && err.message ? err.message : err));
      return;
    }

    setRow(hasAdapterEl, adapter ? "granted" : "null");

    if (!adapter) {
      details.hidden = false;
      setState("bad", "NOT SUPPORTED", "requestAdapter returned null");
      return;
    }

    const info = adapter.info || {};
    setRow(vendorEl, info.vendor);
    setRow(archEl, info.architecture);

    let device = null;
    try {
      device = await adapter.requestDevice();
    } catch (err) {
      setRow(deviceEl, "error: " + (err && err.message ? err.message : err));
      details.hidden = false;
      setState("bad", "NOT SUPPORTED", "requestDevice failed");
      return;
    }

    setRow(deviceEl, device ? "granted" : "null");
    details.hidden = false;
    setState("ok", "SUPPORTED", "WebGPU is available");
  }

  recheck.addEventListener("click", probe);
  recheck.addEventListener("keydown", (e) => {
    if (e.key === "Enter") probe();
  });

  // D-pad: only one focusable element, but keep arrow handling so future ones work.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && document.activeElement === document.body) {
      probe();
    }
  });

  // Auto-focus the button so a single Enter press re-runs the probe.
  window.addEventListener("load", () => {
    recheck.focus();
    probe();
  });
})();
