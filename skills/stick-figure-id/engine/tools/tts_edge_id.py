#!/usr/bin/env python3
"""Indonesian voiceover + word timing for the stick-figure-id engine.

Edge neural voices (id-ID) give WordBoundary events, so captions are timed
without any ASR model. Writes audio/vo.wav and web/words.js.
"""
import asyncio
import json
import os
import subprocess
import sys

import edge_tts

DIR = os.path.abspath(sys.argv[1])
VOICE = sys.argv[2] if len(sys.argv) > 2 else "id-ID-GadisNeural"
RATE = sys.argv[3] if len(sys.argv) > 3 else "+4%"
GAP = 0.14

LINES = json.load(open(os.path.join(DIR, "script.json"), encoding="utf-8"))
if isinstance(LINES, str):
    LINES = [LINES]


async def synth(i, text):
    out = os.path.join(DIR, "audio", "line_%02d.mp3" % i)
    words = []
    comm = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary")
    with open(out, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append((chunk["text"], chunk["offset"] / 1e7, chunk["duration"] / 1e7))
    return out, words


def dur(path):
    return float(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=nw=1:nk=1", path]).decode().strip())


async def main():
    os.makedirs(os.path.join(DIR, "audio"), exist_ok=True)
    t, words_out, parts = 0.0, [], []
    for i, line in enumerate(LINES):
        mp3, words = await synth(i, line)
        d = dur(mp3)
        for w, s, wd in words:
            words_out.append({"w": w, "s": round(t + s, 3), "e": round(t + s + wd, 3), "line": i})
        t += d + GAP
        parts.append(mp3)
    listing = os.path.join(DIR, "audio", "concat.txt")
    with open(listing, "w") as f:
        for p in parts:
            f.write("file '%s'\n" % p)
    subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0",
                           "-i", listing, "-ac", "1", "-ar", "44100",
                           os.path.join(DIR, "audio", "vo.wav")])
    with open(os.path.join(DIR, "web", "words.js"), "w") as f:
        f.write("const WORDS=" + json.dumps(words_out, ensure_ascii=False) + ";\n")
    json.dump(words_out, open(os.path.join(DIR, "audio", "words.json"), "w"),
              ensure_ascii=False, indent=1)
    print("voice", VOICE, "lines", len(LINES), "words", len(words_out), "dur", round(t, 2))


if __name__ == "__main__":
    asyncio.run(main())
