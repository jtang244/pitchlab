# Pitchlab

[Open Pitchlab in your browser](https://jtang244.github.io/pitchlab/)

Practice modes and chord progressions by ear. Start in **Learn** and choose one of 31 lessons. Compare the piano examples, take a quiz in all 12 keys or one selected key, then replay the answer with piano. Tap a chord change to hear just that transition.

**Song examples** gives you seven listening cues per lesson. Apple Music previews need an internet connection, vary by region and may omit the section described. Use the full-track link when needed. The graded clips are generated exercises.

**Practice** includes a stem mixer for prepared passages in the built-in catalog. Imported audio stays in the browser tab. Progress is saved in this browser for this site, separately from other devices and local copies.

## Run locally

The website runs directly from the repository root. With Python installed, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). For a standalone copy, run `node build.cjs` and open the generated `Pitchlab.html`.

Separating new passages requires the optional local Studio server. Install NumPy, SoundFile and ONNX Runtime in your Python environment, place the [HTDemucs 6s ONNX model](https://huggingface.co/smank/htdemucs-onnx) at `studio.onnx`, build the standalone file, then run `python studio.py --open`. The model is excluded from Git. GitHub Pages serves the static browser app.

## Credits

Open **Library → Music & model credits** for recording sources and individual Creative Commons licenses. The practice excerpts are mono edits with prepared stems. Adaptations of CC BY-SA recordings retain their respective licenses. Lesson previews play through Apple Music.

- [Salamander Grand Piano V2](https://github.com/Tonejs/audio/tree/master/salamander) by Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The exercises transpose and mix these samples.
- [Inter](inter-OFL.txt) by The Inter Project Authors, SIL Open Font License 1.1.
