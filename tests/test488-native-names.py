#!/usr/bin/env python3
"""Native CPU check of actual D81 extensionless filename handling.
Mocks directory byte stream and stops at IEC/Krill handoff, not full VICE."""
from pathlib import Path
from py65.devices.mpu6502 import MPU
import argparse
def read_disk(disk):
    def sec(t,s):return ((t-1)*40+s)*256
    t,s=40,3
    out={}
    while t:
        o=sec(t,s)
        for i in range(8):
            j=o+i*32
            if not disk[j+2]:continue
            n=disk[j+5:j+21].rstrip(b'\xa0').decode('latin1')
            tt,ss=disk[j+3:j+5];data=bytearray();chain=[]
            while tt:
                k=sec(tt,ss);tt,ss=disk[k:k+2]
                end=k+256 if tt else k+ss+1
                data+=disk[k+2:end];chain.append((k+2,end))
            out[n]=(bytes(data),chain)
        t,s=disk[o:o+2]
    return out
class BankMemory:
    # Only model the VIC registers used here whose addresses overlay dir RAM.
    def __init__(self,ram):self.ram=list(ram);self.io={0xd017:0,0xd020:0}
    def __getitem__(self,a):
        if isinstance(a,int) and a in self.io and (self.ram[1]&4) and (self.ram[1]&3):return self.io[a]
        return self.ram[a]
    def __setitem__(self,a,v):
        if isinstance(a,int) and a in self.io and (self.ram[1]&4) and (self.ram[1]&3):self.io[a]=v
        else:self.ram[a]=v
def run(ram,disk):
    entries=read_disk(disk)
    names=[n for n,(b,_) in entries.items() if b.startswith(b'PSID')]
    assert names and all(1<=len(n)<=16 and '.' not in n for n in names)
    assert len(set(names))==len(names)
    assert len(entries)==len(names)+2
    for row,name in enumerate(names,1):
        b=name.encode('ascii')
        mem=BankMemory(ram);m=MPU(memory=mem);m.sp=0xf8;m.p=0x20;mem[1]=0x38
        addr=0xd000+row*16
        mem[0xfc]=addr&255;mem[0xfd]=addr>>8;mem[3]=row
        # BASIC directory listing: bytes between opening quote and type field.
        stream=iter((b+b'"'+b' '*17)[:17])
        m.pc=0xc88c
        for _ in range(1000):
            if m.pc==0xc8ab:break
            if m.pc==0x0127:
                m.a=next(stream);m.pc=(m.stPopWord()+1)&65535;continue
            m.step()
        else:raise AssertionError('directory decode timeout')
        assert mem[0xda31+row]==len(b),(name,mem[0xda31+row])
        assert bytes(mem[addr:addr+16])==b.ljust(16,b' '),(name,bytes(mem[addr:addr+16]))
        # The normal KERNAL LOAD path prepares a length-delimited filename.
        m=MPU(memory=mem);m.sp=0xf8;m.p=0x20;m.y=1
        mem[1]=0x36;mem[2]=row;mem[0xd017]=0;mem[0x0156]=0xc4
        m.pc=0xccbf
        for _ in range(2000):
            if m.pc==0xffbd:break
            if m.pc in (0xcd21,0xcd92):raise AssertionError('directory/error route')
            m.step()
        else:raise AssertionError('SETNAM handoff timeout')
        assert (m.a,m.x,m.y)==(len(b),0,2),(name,m.a,m.x,m.y)
        assert bytes(mem[0x200:0x200+len(b)])==b
        # Background prefetch/ENTER uses a separate NUL-terminated name.
        m=MPU(memory=mem);m.sp=0xf8;m.p=0x20
        mem[0x3004]=row-1
        m.pc=0x32ed
        for _ in range(100000):
            if m.pc==0x3c00:break
            m.step()
        else:raise AssertionError('Krill handoff timeout')
        assert (m.a,m.x,m.y)==(0,5,0x30)
        assert bytes(mem[0x3005:0x3005+len(b)+1])==b+b'\0',(name,bytes(mem[0x3005:0x3016]))
        # Actual 16-column renderer, with original screen-code conversion.
        m=MPU(memory=mem);m.sp=0xf8;m.p=0x20
        mem[1]=0x38;mem[6]=addr&255;mem[7]=addr>>8;mem[4]=0;mem[5]=4;mem[0xdf33]=0
        mem[0x400:0x411]=[0xff]*17;m.pc=0xc974
        for _ in range(1000):
            if m.pc==0xc983:break
            m.step()
        else:raise AssertionError('render timeout')
        expect=[v^0x20 if 0x61<=v<=0x7a else 0x64 if v==0x5f else v for v in b.ljust(16,b' ')]
        assert mem[0x400:0x410]==expect,(name,mem[0x400:0x410],expect)
        assert mem[0x410]==0xff
    print('PASS:',len(names),'complete directory names, KERNAL SETNAM, Krill NUL handoff and 16-column native renderer; full-length names:',sum(len(n)==16 for n in names))
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('ram',type=Path);ap.add_argument('disk',type=Path);a=ap.parse_args();run(a.ram.read_bytes(),a.disk.read_bytes())
