# Request validation and error handling

[Lesson](https://anant23452.github.io/Backend-Engineering/#m6-l9) · [Practice](https://anant23452.github.io/Backend-Engineering/#practice-m6-l9)

An Express route checks if (!req.body.text) and saves the message. A string containing only spaces passes. A number may pass and crash when the handler calls trim. A sender field copied from the body can even contradict the signed-in viewer. Each bug originates at the same boundary.

- 1. Validation, normalization and authorization
- 2. Begin before parsing
- 3. Use a clear error vocabulary
- 4. Validate the object first
- 5. Define what length means
- 6. Test absence, emptiness and zero
- 7. Give the client something stable
- 8. Translate once at the HTTP boundary
- 9. Handle asynchronous errors
- 10. Keep a failure observable
- 11. Decide whether to retry
- 12. Distinguish rejected from partially applied
- 13. Exercise a boundary matrix
- 14. Transfer the rule to Newbert

## PairDesk 21 · Validate a message at the boundary

The JSON body has already been parsed. Return 422 unless it is a non-array object with exactly one field named body containing a string. Trim surrounding whitespace, require 1–5 Unicode code points after trimming and return 200 for valid input. The tiny limit makes edge cases easy to test.

Test missing, null and array values before access. Use the string iterator to count code points. Reject extra fields even when the body is valid.

Separate the raw byte limit from the product rule. Map validation failures to safe field codes and construct a new command with only permitted properties.

## Interview questions

**Why is a frontend form validator insufficient?**

Other clients and old versions may submit different shapes. The service owns enforcement.

**Should all strings be trimmed?**

Only if the contract permits it. Whitespace can be meaningful in source code or other exact content.

**Why keep byte and code-point limits?**

The first bounds transfer or parser costs. The second expresses an application-level input rule.

**How do you avoid leaking internal errors?**

Return stable problem codes and a correlation ID. Record restricted diagnostic details separately.

**How do you handle an unexpected error after streaming begins?**

Use the stream’s documented error or termination behavior, release resources and let the client resume safely.
