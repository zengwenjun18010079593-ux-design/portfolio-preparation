#!/usr/bin/env python3
"""Freeze a material release. Existing snapshots are immutable; shared media is content-hashed."""
from pathlib import Path
import argparse,json,re,hashlib
ap=argparse.ArgumentParser();ap.add_argument('--version',required=True);ap.add_argument('--title',required=True);ap.add_argument('--date',required=True);args=ap.parse_args()
if not re.fullmatch(r'\d+\.\d+',args.version):raise SystemExit('Version must be numeric, e.g. 2.0')
root=Path(__file__).resolve().parent.parent;dest=root/'versions'/args.version
if dest.exists():raise SystemExit('Existing version will not be overwritten: '+args.version)
manifest_path=root/'versions.json';manifest=json.loads(manifest_path.read_text()) if manifest_path.exists() else {'latest':args.version,'versions':[]}
if any(v['id']==args.version for v in manifest['versions']):raise SystemExit('Version already registered')
files=['index.html','review.html','performance.html']+[p.name for p in root.glob('*.js')]+[p.name for p in root.glob('*.css')]+['audio-chapters.json']
for name in ['index.html','review.html','performance.html']:
 p=root/name;s=p.read_text();s=re.sub(r'data-material-version="[^"]*"',f'data-material-version="{args.version}"',s);p.write_text(s)
dest.mkdir(parents=True)
hashes={}
for name in files:
 s=(root/name).read_text()
 if name.endswith('.html'):
  s=s.replace('data-site-root="./"','data-site-root="../../"')
  s=re.sub(r'''(?<=["'])assets/''','../../assets/',s)
 (dest/name).write_text(s);hashes[name]=hashlib.sha256(s.encode()).hexdigest()
(dest/'snapshot.json').write_text(json.dumps({'version':args.version,'date':args.date,'title':args.title,'sha256':hashes},ensure_ascii=False,indent=2)+'\n')
manifest['latest']=args.version;manifest['versions'].append({'id':args.version,'date':args.date,'title':args.title,'path':'versions/'+args.version+'/'})
manifest_path.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('Frozen',args.version,'in',dest)
