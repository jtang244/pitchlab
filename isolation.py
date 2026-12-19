"""Reduce cross-bleed in six aligned mono estimates before solo playback."""
import numpy as np

def isolate(parts):
    # Soft competition across stems. Keep some shared energy so that unison
    # notes and attacks don't disappear when two instruments overlap.
    size, hop = 4096, 1024
    win = np.hanning(size).astype(np.float32)
    padded = np.pad(parts, ((0,0),(size,size)), mode='reflect')
    frames = np.lib.stride_tricks.sliding_window_view(padded, size, axis=1)[:,::hop]
    spectra = np.fft.rfft(frames * win)
    power = np.abs(spectra)**2
    # Smooth over adjacent frames and frequency bins to avoid abrupt gating.
    for axis in (1,2):
        pad = [(0,0)]*3
        pad[axis] = (1,1)
        halo = np.pad(power,pad,mode='edge')
        power = (power*2 + np.take(halo,range(power.shape[axis]),axis)
                 + np.take(halo,range(2,power.shape[axis]+2),axis))*.25
    share = power / (power.sum(axis=0) + 1e-10)
    frames = np.fft.irfft(spectra*(.16+.84*np.sqrt(share))) * win
    result = np.zeros_like(padded)
    weight = np.zeros(padded.shape[1],dtype=np.float32)
    for i in range(frames.shape[1]):
        section = slice(i*hop, i*hop+size)
        result[:,section] += frames[:,i]
        weight[section] += win**2
    return result[:,size:-size]/weight[size:-size]

if __name__ == '__main__':
    # Run once on original model exports. Preserve the original master.
    import base64, io, json, sys
    from pathlib import Path
    import soundfile as sf
    def encode(samples):
        b = io.BytesIO()
        sf.write(b,samples,44100,format='MP3',compression_level=.42)
        return base64.b64encode(b.getvalue()).decode()
    for p in sorted(Path('audio').glob('*.json')):
        pack = json.loads(p.read_bytes())
        if pack.get('isolation'): continue
        original = []
        for data in pack['stems']:
            samples, rate = sf.read(io.BytesIO(base64.b64decode(data)),dtype='float32')
            assert rate == 44100
            original.append(samples)
        clean = isolate(np.stack(original))
        assert np.isfinite(clean).all()
        pack.update(stems=list(map(encode,clean)),isolation=1)
        p.write_text(json.dumps(pack,separators=(',',':')))
        print(p.stem,flush=True)
