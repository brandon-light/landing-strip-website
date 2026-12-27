"""Type scale C (Brandon, 27 Dec 2026): 14 16 20 26 36 48 68 96 150.
Usage: type_scale.py css|js|html <file> ...   Run once per file."""
import re, sys, math
S=[14,16,20,26,36,48,68,96,150]
def snap(v):
    v=float(v)
    if v>172 or v<8: return None
    return min(S,key=lambda s:abs(math.log(s/v)))
def px(m):
    n=snap(m.group(2)); return m.group(0) if n is None else '%s%dpx'%(m.group(1),n)
def clampfix(m):
    a,mid,b=m.group(1),m.group(2),m.group(3)
    na,nb=snap(a),snap(b)
    return 'clamp(%spx,%s,%spx)'%(na if na else a, mid, nb if nb else b)
def fix_decl(val):
    val=re.sub(r'clamp\(\s*([\d.]+)px\s*,\s*([^,]+?)\s*,\s*([\d.]+)px\s*\)',clampfix,val)
    if 'clamp(' in val or 'min(' in val or 'max(' in val: return val
    return re.sub(r'(^|\s)([\d.]+)px',px,val,count=1)
def fix_text(t):
    # font-size: X
    t=re.sub(r'(font-size:\s*)([^;}"\'`]+)',lambda m:m.group(1)+fix_decl(m.group(2)),t)
    # font: weight size/lh family
    t=re.sub(r'(font:\s*(?:italic\s+)?\d{3}\s+)([^/;}]+)(/)',lambda m:m.group(1)+fix_decl(m.group(2))+m.group(3),t)
    return t
SKIP=('.intro','.fl{','.fl ','.fl,','.hgr-name','.hgr-door','.mk')
kind=sys.argv[1]
for p in sys.argv[2:]:
    src=open(p).read(); out=[]; n=0
    if kind=='css':
        # rule by rule so skips apply to selectors, not whole lines
        def rule(m):
            sel=m.group(1)
            if any(k in sel+'{' or k in sel+' ' for k in SKIP): return m.group(0)
            return sel+'{'+fix_text(m.group(2))+'}'
        new=re.sub(r'([^{}]+)\{([^{}]*)\}',rule,src)
    elif kind=='js':
        lines=src.split('\n'); inside=False
        for i,l in enumerate(lines):
            if re.match(r'\s*(async\s+)?function intro\b|const intro\s*=',l): inside=True
            elif inside and re.match(r'^(function|const|async function|\}\)?;?$)',l) and not l.startswith(' '): inside=False if not l.startswith('}') else False
            lines[i]=l if inside else fix_text(l)
        new='\n'.join(lines)
    else:
        # html: inline style attributes only (leave <style>, <script>, embedded JSON alone)
        new=re.sub(r'style="([^"]*)"',lambda m:'style="'+fix_text(m.group(1))+'"',src)
    n=sum(1 for a,b in zip(src.split('\n'),new.split('\n')) if a!=b)
    open(p,'w').write(new)
    print(p,'lines changed:',n)
