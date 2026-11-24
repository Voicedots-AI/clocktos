"""Render the real-footage campus film. Run: python tasks/render-campus-film.py"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / '.local-assets/hero'
OUT = ROOT / 'public/media'
DOWNLOADS = Path.home() / 'Downloads'
SHOTS = [
    ('university', WORK / 'university-7490429.mp4', 1, 3.4),
    ('classroom', DOWNLOADS / '8198516-hd_1920_1080_25fps.mp4', 2, 5.6),
    ('student-collaboration', DOWNLOADS / '8198508-hd_1920_1080_25fps.mp4', 5, 6),
]

def run(args):
    subprocess.run(args, check=True)

inputs, filters, ledger = [], [], []
start = 0
for i, (name, source, source_in, duration) in enumerate(SHOTS):
    inputs += ['-i', str(source)]
    filters.append(
        f'[{i}:v]trim=start={source_in}:duration={duration},setpts=PTS-STARTPTS,'
        'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,'
        f'setsar=1,fps=25,format=yuv420p[v{i}]'
    )
    ledger.append(dict(shot=name, source=str(source), source_in=source_in,
                       source_out=source_in + duration, sequence_start=start,
                       sequence_end=start + duration, speed=1))
    start += duration
filters.append('[v0][v1][v2]concat=n=3:v=1:a=0[v]')
master = OUT / 'campus-film-real-v2-1080p.mp4'
run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inputs,
     '-filter_complex', ';'.join(filters), '-map', '[v]', '-an',
     '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
     '-movflags', '+faststart', str(master)])
run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(master),
     '-vf', 'scale=1280:720', '-an', '-c:v', 'libx264', '-crf', '24',
     '-movflags', '+faststart', str(OUT / 'campus-film-real-v2-web.mp4')])
run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(master),
     '-frames:v', '1', '-vf', 'scale=1280:720', '-c:v', 'libwebp',
     str(OUT / 'campus-film-real-v2-poster.webp')])
(WORK / 'real-film-v2-timeline.json').write_text(json.dumps(ledger, indent=2), encoding='utf-8')
print('Rendered 15 seconds, 25 fps, silent, natural speed.')
