function createWordDeckStorage(key) {
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const equal = (left, right) => left === right || JSON.stringify(left) === JSON.stringify(right);
  let lastRaw;
  let lastValue;

  function read() {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    if (raw === lastRaw) return lastValue;
    const value = JSON.parse(raw);
    if (!isObject(value) || !Array.isArray(value.decks)) throw new Error("Invalid Word Deck storage");
    lastRaw = raw;
    lastValue = value;
    return value;
  }

  function mergeList(before = [], after, latest = [], path) {
    if (path[0] === "bookmarks") {
      const previous = new Set(before);
      const desired = new Set(after);
      const merged = new Set(latest);
      for (const item of previous) if (!desired.has(item)) merged.delete(item);
      for (const item of desired) if (!previous.has(item)) merged.add(item);
      return [...merged];
    }
    const hasIds = path[0] === "decks" || path[0] === "presets" || path.at(-1) === "histories";
    if (!hasIds) return after;
    const oldItems = new Map(before.map((item) => [item.id, item]));
    const newItems = new Map(after.map((item) => [item.id, item]));
    const currentItems = new Map(latest.map((item) => [item.id, item]));
    for (const id of oldItems.keys()) {
      if (!newItems.has(id)) currentItems.delete(id);
    }
    for (const [id, item] of newItems) {
      if (!equal(oldItems.get(id), item)) currentItems.set(id, item);
    }
    const added = after.filter((item) => !oldItems.has(item.id)).map((item) => item.id);
    const order = [...new Set([...added, ...latest.map((item) => item.id), ...after.map((item) => item.id)])];
    const merged = order.filter((id) => currentItems.has(id)).map((id) => currentItems.get(id));
    return path.at(-1) === "histories" ? merged.slice(0, 100) : merged;
  }

  function merge(before, after, latest, path = []) {
    if (equal(before, after)) return latest;
    if (after === undefined) return undefined;
    if (Array.isArray(after)) return mergeList(Array.isArray(before) ? before : [], after, Array.isArray(latest) ? latest : [], path);
    if (isObject(after)) {
      if (path[0] === "progress" && path.length === 2) return after;
      const merged = isObject(latest) ? { ...latest } : {};
      for (const field of new Set([...Object.keys(before ?? {}), ...Object.keys(after)])) {
        if (equal(before?.[field], after[field])) continue;
        const value = merge(before?.[field], after[field], latest?.[field], [...path, field]);
        if (value === undefined) delete merged[field];
        else Object.defineProperty(merged, field, { value, enumerable: true, configurable: true, writable: true });
      }
      return merged;
    }
    const isLearningCount = path[0] === "learning" && path.length === 4 && ["seen", "correct", "wrong", "timedOut"].includes(path[3]);
    const isDailyCount = path[0] === "stats" && path[2] === "days" && path.length === 5;
    if ((isLearningCount || isDailyCount) && typeof after === "number" && after > (before ?? 0)) {
      return (latest ?? 0) + after - (before ?? 0);
    }
    return after;
  }

  function write(before, after, { requireUnchanged = false } = {}) {
    const latest = read();
    if (requireUnchanged && latest !== before) throw new Error("Saved data changed during migration");
    const merged = latest ? merge(before, after, latest) : after;
    if (!equal(latest, merged)) {
      const data = JSON.stringify(merged);
      localStorage.setItem(key, data);
      lastRaw = data;
      lastValue = merged;
    }
    return merged;
  }

  return { read, write };
}
