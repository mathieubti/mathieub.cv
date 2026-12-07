"""Génère l'audio d'un épisode (mp3) avec Kokoro (local).
Usage : python3 audio.py _episodes/01-xxx.md [--out assets/uploads/bd/audio]
Modèles : kokoro-v1.0.onnx + voices-v1.0.bin (GitHub thewh1teagle/kokoro-onnx, release model-files-v1.0)."""
import sys, os, re, yaml, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=os.environ.get('KOKORO_DIR','/tmp/tts')
VOIX={'fr':('ff_siwis','fr-fr'),'en':('af_heart','en-us')}
LBL={'fr':{'sum':'À retenir.','motto':''},'en':{'sum':'Remember.','motto':''}}
NUMS={'fr':['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf'],'en':['zero','one','two','three','four','five','six','seven','eight','nine']}
LANG='fr'
def clean(t):
    t=re.sub(r'\s+',' ',str(t)).strip()
    n=NUMS[LANG]
    t=re.sub(r'(?<![\d])([1-9])\.\s',lambda m:n[int(m.group(1))].capitalize()+'. ',t)      # « 1. » -> « Un. »
    t=re.sub(r'\b\d{4,}\b',lambda m:', '.join(n[int(c)] for c in m.group(0)),t)              # 7726 -> sept, sept, deux, six
    t=re.sub(r"\b[A-ZÀ-Ý]{2,}\b",lambda m:m.group(0).lower(),t)                              # MAJUSCULES -> minuscules (évite l'épellation)
    return t
def script(d,lang):
    seg=[clean(d['title']),clean(d['subtitle'])]
    for i,p in enumerate(d['panels'],1):
        seg.append(clean(p['title'])+'.')
        seg.append(clean(p['scene']))
        seg.append(clean(p['dialogue']))
    seg.append(LBL[lang]['sum'])
    seg+= [clean(x) for x in d['learn']]
    seg.append(clean(d['motto']))
    return seg
def main(path,out):
    global LANG
    t=open(path).read(); d=yaml.safe_load(t.split('---')[1]); lang=d['lang']; LANG=lang
    v,l=VOIX[lang]; k=Kokoro(f'{M}/kokoro-v1.0.onnx',f'{M}/voices-v1.0.bin')
    parts=[]; sr=24000
    for s in script(d,lang):
        a,sr=k.create(s,voice=v,speed=0.9,lang=l); parts.append(a); parts.append(np.zeros(int(sr*0.7),dtype=np.float32))
    wav=np.concatenate(parts); base=os.path.splitext(os.path.basename(path))[0]
    os.makedirs(out,exist_ok=True); w=f'/tmp/tts/{base}.wav'; sf.write(w,wav,sr)
    mp3=f'{out}/{base}.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-codec:a','libmp3lame','-b:a','96k','-ac','1',mp3],check=True)
    print(mp3, round(len(wav)/sr), 's')
if __name__=='__main__':
    out='assets/uploads/bd/audio'
    if '--out' in sys.argv: out=sys.argv[sys.argv.index('--out')+1]
    main(sys.argv[1],out)
