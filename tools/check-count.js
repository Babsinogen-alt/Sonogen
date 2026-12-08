/* Retired in 3.56.0.

   This script existed to keep one hand-typed sentence honest: every release
   note ended by stating how many assertions the suite ran, and that number was
   right only until the next assertion was added (3.55.0 said 386 for a suite
   that had grown to 406). It ran the audit a second time and compared the two.

   The version history has since been removed from the app at the operator's
   request, so there is no note to check. Rather than delete the file and let
   `npm run check` reference something that no longer exists, it stays as
   documentation of the problem and exits 0 with an explicit "retired" result.
   If a version history ever comes back, resurrect the body from git history:
   `git show v3.55.5:tools/check-count.js`. */

console.log(JSON.stringify({
  ok: true,
  retired: "3.56.0",
  note: "the changelog was removed, so there is no release note left to check"
}, null, 2));
process.exit(0);
