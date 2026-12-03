function retry(id: string) {
  const results: string[] = [];
  for (let i = 0; i < 2; i++) {
    try {
      results.push(require(id).value ?? "loaded");
    } catch {
      results.push("threw");
    }
  }
  return results.join(",");
}

console.log("runtime:", retry("./fail-runtime"));

export default {};
