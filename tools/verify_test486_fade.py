import json,collections,zipfile,time
from pathlib import Path
from audit_test486_fade import parse,Mem,call,audit
from py65.devices.mpu6502 import MPU

class CheckMemory(Mem):
    def __init__(self):
        super().__init__();self.valid=0;self.errors=[]
    def __setitem__(self,a,v):
        if a==0xd418 and self.phase=='play':
            if self.pc not in (0x3bb4,0x3bbb):
                self.errors.append(('unexpected D418 writer',hex(self.pc)))
            elif (v&15)>self.ram[0x3bc6]:
                self.errors.append(('volume above cap',v,self.ram[0x3bc6]))
            else:self.valid+=1
        super().__setitem__(a,v)
def verify(b,site,wrapper):
    p=parse(b,False)
    if isinstance(p,str):return False,p
    load,init,play,payload,sub=p
    mem=CheckMemory();mem.ram[load:load+len(payload)]=payload
    m=MPU(memory=mem);mem.m=m;m.a=sub;m.x=m.y=0
    try:
        call(m,mem,init)
        mem.ram[0x3b91:0x3bc0]=wrapper
        original=bytes(mem.ram[site:site+3])
        if original!=b'\x8d\x18\xd4':return False,'not direct safe store'
        mem.ram[0x3bc9]=0
        mem.phase='play'
        for i in range(400):
            mem.frame=i;mem.ram[0x3bc6]=max(0,15-((i+1)*16//400))
            if mem.ram[site:site+3]!=original:return False,'self-modified'
            mem.ram[site:site+3]=b'\x20\x91\x3b'
            call(m,mem,play)
            if mem.ram[site:site+3]!=b'\x20\x91\x3b':return False,'modified patched store'
            mem.ram[site:site+3]=original
            if mem.errors:return False,str(mem.errors[0])
        if mem.valid<200 or (mem.ram[0xd418]&15)!=0:return False,'no zero volume at fade end'
        return True,mem.valid
    except ValueError as e:return False,str(e)


if __name__=='__main__':
    import argparse
    ap=argparse.ArgumentParser(description='Audit playlist PSIDs and verify native TEST485 fade wrapper')
    ap.add_argument('--pack',type=Path,required=True)
    ap.add_argument('--playlist',type=Path,required=True)
    ap.add_argument('--ram',type=Path,required=True,help='64 KiB TEST485 decoded RAM')
    ap.add_argument('--output',type=Path,required=True)
    a=ap.parse_args()
    doc=json.loads(a.playlist.read_text())
    names=doc if isinstance(doc,list) else [r['file'] for r in doc['tracks']]
    wrapper=a.ram.read_bytes()
    assert len(wrapper)==65536
    wrapper=wrapper[0x3b91:0x3bc0]
    out=[]
    with zipfile.ZipFile(a.pack) as z:
        for n in names:
            b=z.read(n);r=audit(b,300,False)
            row={'name':n,**r}
            if r['status']=='candidate':
                row['pass_cpu'],row['detail']=verify(b,r['address'],wrapper)
            out.append(row)
    a.output.write_text(json.dumps(out,indent=2)+'\n')
    print(collections.Counter(r['status'] for r in out))
    print('Native fade passes:',sum(bool(r.get('pass_cpu')) for r in out))
