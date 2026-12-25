# Whitespace Squeezer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/gunawanp-ux/whitespace-squeezer-20261225/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/gunawanp-ux/whitespace-squeezer-20261225/reward.svg)

Fastest Node 22 whitespace normalizer: every run of spaces/tabs
collapses to one space, each line is trimmed of leading/trailing
blanks, and the LF structure is preserved exactly (no newline added
or removed, empty input gives empty output).

Approach: one pass over the raw bytes of the input `Buffer` into a
preallocated output buffer. UTF-8 lead/continuation bytes are all
>= 0x80, so they can never alias space, tab or LF; characters such
as U+00A0, U+2028 or a byte-order mark pass through untouched, and
a blank beside them is squeezed like any inner blank. A tiny state
machine (pending space / line has content) handles trimming, so
200,000-blank runs cost linear time. No regex, no string decoding.

Run: `node main.ts` with `/input/<id>.in` present; the answer lands
in `/output/<id>.out`. Locally, with no `/input`, it reads stdin and
writes stdout.
