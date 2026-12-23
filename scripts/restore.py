"""Restore editorial sources from pinned Git revisions. Run from the project root."""
from pathlib import Path
from hashlib import sha256
import base64
import json
import re
import subprocess

root=Path('work')
manifest=json.loads(Path('docs/sources.json').read_text())

def git(path,*args):
    return subprocess.check_output(['git','-C',str(path),*args])

def retrieve(row):
    repo,rev,name=re.fullmatch(r'https://github.com/([\w.-]+/[\w.-]+)/blob/([a-f0-9]{40})/(.+)',row['mirror']).groups()
    cache=root/'mirrors'/repo
    if not (cache/'.git').exists():
        cache.mkdir(parents=True,exist_ok=True)
        git(cache,'init','-q')
        git(cache,'remote','add','origin','https://github.com/'+repo+'.git')
        git(cache,'config','remote.origin.promisor','true')
        git(cache,'config','remote.origin.partialclonefilter','blob:none')
    if not (cache/rev).exists():
        git(cache,'fetch','--depth=1','--filter=blob:none','origin',rev)
        (cache/rev).touch()
    data=git(cache,'show',rev+':'+name)
    if row['method']=='base64':
        data=base64.b64decode(re.search(rb'"([A-Za-z0-9+/=]{500,})"',data)[1],validate=True)
    return data

for local,record in manifest.items():
    dest=root/local
    if '..' in dest.parts or not dest.is_relative_to(root):
        raise ValueError(local)
    data=dest.read_bytes() if dest.exists() else retrieve(record)
    if sha256(data).hexdigest()!=record['sha256']:
        raise ValueError(f'Unexpected source bytes for {local}. Existing files left unchanged.')
    if not dest.exists():
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_bytes(data)
print(f'Verified {len(manifest)} original inputs.')
