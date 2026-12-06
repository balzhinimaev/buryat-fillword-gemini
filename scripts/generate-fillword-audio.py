"""Render English fillword vocabulary with Piper and lameenc from a catalogue export."""
import argparse
import json
import re
from pathlib import Path

import lameenc
from piper import PiperVoice, SynthesisConfig


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("catalog", type=Path, help="published /api/courses/en-ru/fillwords/catalog JSON")
    parser.add_argument("model", type=Path, help="en_US-libritts-medium.onnx with its .onnx.json alongside")
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    audio = root / "public/audio/en-fillwords"
    audio.mkdir(parents=True, exist_ok=True)
    catalog = json.loads(args.catalog.read_text())["catalog"]
    senses = {s["id"]: s["text"].strip() for s in catalog["senses"]}
    words = sorted({senses[w["sense"]] for c in catalog["chapters"] for m in c["modules"]
                    for p in m["puzzles"] for w in p["words"]})
    voice = PiperVoice.load(args.model)
    config = SynthesisConfig(speaker_id=0, length_scale=1.04)
    keys = set()
    for word in words:
        key = word.lower()
        if not re.fullmatch(r"[a-z]+", key):
            continue
        keys.add(key)
        dest = audio / (key + ".mp3")
        if dest.exists():
            continue
        pcm = b"".join(chunk.audio_int16_bytes for chunk in voice.synthesize(word, config))
        if len(pcm) < voice.config.sample_rate // 4 or not any(pcm):
            raise ValueError(f"Empty or truncated audio for {word}")
        encoder = lameenc.Encoder()
        encoder.set_in_sample_rate(voice.config.sample_rate)
        encoder.set_channels(1)
        encoder.set_bit_rate(64)
        encoder.set_quality(2)
        temp = dest.with_suffix(".tmp")
        temp.write_bytes(encoder.encode(pcm) + encoder.flush())
        temp.replace(dest)
    (root / "src/data/englishFillwordRecordings.json").write_text(json.dumps(sorted(keys), indent=2) + "\n")
    print(f"{len(keys)} recordings ready")


if __name__ == "__main__":
    main()
