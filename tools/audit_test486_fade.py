#!/usr/bin/env python3
"""Offline PSID fade-site audit. Read only supplied files; emit metadata, no audio.
Requires py65. Candidate does not mean VICE or hardware verified."""
import argparse, collections, io, json, struct, zipfile
from pathlib import Path
from py65.devices.mpu6502 import MPU

def d81(data):
    if len(data)!=819200: raise ValueError("Expected D81")
    def sec(t,s):
        if not 1<=t<=80 or not 0<=s<40:raise ValueError("Invalid sector")
        return ((t-1)*40+s)*256
    t,s=40,3; dirs=set()
    while t:
        if (t,s) in dirs:raise ValueError("Directory cycle")
        dirs.add((t,s));o=sec(t,s)
        for i in range(8):
            j=o+i*32
            if not data[j+2]:continue
            name=data[j+5:j+21].rstrip(b'\xa0').decode('latin1')
            if not name.lower().endswith('.sid'):continue
            tt,ss=data[j+3:j+5];parts=[];seen=set()
            while tt:
                if (tt,ss) in seen:raise ValueError('File cycle')
                seen.add((tt,ss));k=sec(tt,ss);tt,ss=data[k:k+2]
                parts.append(data[k+2:k+256 if tt else k+ss+1])
            yield name,b''.join(parts),True
        t,s=data[o:o+2]

def source(name,data):
    if name.lower().endswith('.d81'):
        for n,b,injected in d81(data):yield f'{name}/{n}',b,injected
    elif name.lower().endswith('.sid'):yield name,data,False
    elif name.lower().endswith('.zip'):
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            for member in z.infolist():
                if not member.is_dir() and member.filename.lower().endswith(('.d81','.sid')):
                    yield from source(member.filename,z.read(member))

def parse(b,injected):
    w=lambda pos:int.from_bytes(b[pos:pos+2],'big')
    if len(b)<127 or b[:4]!=b'PSID':return 'RSID or invalid PSID'
    if w(4)!=2 or w(6)!=124 or w(8)!=0:return 'Unsupported PSID header/load'
    if (not injected and any(b[122:124])) or w(118)&2:return 'Multi SID / PSID specific'
    if ((w(118)>>2)&3)==2:return 'NTSC only'
    if not 1<=w(16)<=w(14)<=256:return 'Subtune header'
    load=int.from_bytes(b[124:126],'little');end=load+len(b)-126;init=w(10);play=w(12)
    if not load<=init<end or not load<=play<end:return 'INIT/PLAY outside payload or zero'
    if load<0x1000 or end>0x3000 or load&255==255:return 'Outside safe bank'
    return load,init,play,b[126:],w(16)-1

class Mem:
    def __init__(self):
        self.ram=bytearray(65536);self.ram[0]=0x2f;self.ram[1]=0x37
        self.m=None;self.pc=0;self.phase='init';self.writes=collections.Counter();self.opcodes={};self.dynamic=collections.Counter();self.site_frames=collections.defaultdict(set);self.frame=0
    def __getitem__(self,a):return self.ram[a]
    def __setitem__(self,a,v):
        if a==0xd418:
            op=bytes(self.ram[self.pc:self.pc+3])
            self.writes[self.phase,self.pc,op.hex()]+=1
            if self.phase=='play':
                self.dynamic[self.pc]+=1;self.opcodes.setdefault(self.pc,set()).add(op);self.site_frames[self.pc].add(self.frame)
        self.ram[a]=v
def call(m,mem,addr,maxsteps=30000):
    m.pc=addr;m.sp=0xfd;m.stPushWord(0xefff)
    for _ in range(maxsteps):
        if m.pc==0xf000:return
        mem.pc=m.pc
        op=mem[m.pc]
        if op==0xc7: # DCP zp: DEC followed by CMP A
            a=mem[m.pc+1];v=(mem[a]-1)&255;mem[a]=v
            m.p=(m.p&~m.CARRY)|(m.CARRY if m.a>=v else 0)
            m.FlagsNZ((m.a-v)&255);m.pc+=2
        elif op==0xcb: # SBX/AXS immediate: X = (A & X) - immediate
            v=m.a&m.x;n=mem[m.pc+1]
            m.p=(m.p&~m.CARRY)|(m.CARRY if v>=n else 0)
            m.x=(v-n)&255;m.FlagsNZ(m.x);m.pc+=2
        elif op==0xbf: # LAX abs,Y
            a=((mem[m.pc+1]+256*mem[m.pc+2])+m.y)&65535
            m.a=m.x=mem[a];m.FlagsNZ(m.a);m.pc+=3
        elif m.disassemble[op][0]=='???' or op==0:raise ValueError(f'unsupported opcode {op:02x} at {m.pc:04x}')
        else:m.step()
    raise ValueError('CPU step limit')
def audit(b,frames,injected):
    p=parse(b,injected)
    if isinstance(p,str):return {'status':'incompatible','reason':p}
    load,init,play,payload,sub=p
    info={'load':f'{load:04x}','init':f'{init:04x}','play':f'{play:04x}'}
    mem=Mem();mem.ram[load:load+len(payload)]=payload;m=MPU(memory=mem);mem.m=m;m.a=sub;m.x=0;m.y=0
    try:
        call(m,mem,init)
        mem.phase='play'
        for i in range(frames):
            mem.frame=i;call(m,mem,play)
    except ValueError as e:return {**info,'status':'unresolved','reason':str(e)}
    sites=list(mem.dynamic)
    info['sites']=[{'address':f'{s:04x}','writes':mem.dynamic[s],'frames':len(mem.site_frames[s]),'instructions':[v.hex() for v in sorted(mem.opcodes[s])]} for s in sites]
    if len(sites)!=1:return {**info,'status':'no safe single store','reason':'multiple writes' if sites else 'no PLAY writes'}
    site=sites[0];off=site-load;original=bytes(payload[off:off+3]) if off>=0 else b''
    if not load<=site<=load+len(payload)-3 or original not in (b'\x8d\x18\xd4',b'\x9d\x00\xd4') or mem.opcodes[site]!={original}:
        return {**info,'status':'no safe single store','reason':'unsupported or modified store'}
    if len(mem.site_frames[site])<max(2,frames//2):return {**info,'status':'unresolved','reason':'infrequent volume store'}
    return {**info,'status':'candidate','address':site}
def main():
    ap=argparse.ArgumentParser();ap.add_argument('files',nargs='+',type=Path);ap.add_argument('--frames',default=300,type=int);ap.add_argument('--output',type=Path);a=ap.parse_args()
    out=[];counts=collections.Counter()
    for f in a.files:
        for name,b,inj in source(f.name,f.read_bytes()):
            r=audit(b,a.frames,inj);out.append({'file':name,**r});counts[r['status']]+=1
    print(dict(counts))
    if a.output:a.output.write_text(json.dumps(out,indent=2))
if __name__=='__main__':main()
