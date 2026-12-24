# Blender headless: Notizbuch R21 — ein Modell, 48 Frames.
# ACHTUNG R22: dieses Modell ist das R21-EXPERIMENT und wurde vom Owner nach
# Frame-Review zurückgewiesen (Rollback auf die R19-Frames). Es ist NICHT die
# Quelle der ausgelieferten nb-seq-Frames; bleibt als dokumentierter
# Zwischenschritt im Repo, bis ein R23-Rebuild die Owner-Punkte erfüllt.
# R20-Korrekturen (Owner-Befund, conflicts.md §4 / book-anatomy.md):
#  - Gelenk: Deckel dreht um die Gelenk-Linie (innere Board-Ecke), Rücken als
#    Voll-Zylinder (rechte Hälfte im Block versteckt), Scharnier-Falz als
#    Quartalschalale zwischen Rücken und Board-Ecke, Joint-Schlitz ~3,5 mm.
#  - Leseband: Wurzel am Kopf des Blockrückens, offen entlang der Gutter nahe
#    am Gelenk, Spitze über den Fuß-Schnitt; zu geschlossen nur die Spitze.
#  - Kapitalbänder: Umwraps (Schalen um den Rücken-Bogen), Überstand <=1 mm.
#  - Gummiband: Abnahme-Phase vor dem Öffnen: zur Seite ziehen, dehnen,
#    flach unter den Hinterdeckel schieben; im Offenzustand unsichtbar.
# Output: /tmp/nbseq21/frame_0001..0048.png (transparent + Schattenfänger)
import bpy, math, os

OUT = '/tmp/nbseq21'
os.makedirs(OUT, exist_ok=True)

for obj in list(bpy.data.objects):
    bpy.data.objects.remove(obj, do_unlink=True)
for block in list(bpy.data.meshes):
    if block.users == 0:
        bpy.data.meshes.remove(block)

# --- Maße (Meter) — Z-Stack wie R19 (book-anatomy 1.1–2.4) ---
W = 0.17
H = 0.22
BT = 0.016
T = 0.003
EP = 0.0004
OVER = 0.0025
ZB = 0.0018
WC = W + OVER
HC = H + 2 * OVER
Z0 = ZB
Z1 = Z0 + T
Z2 = Z1 + EP
Z3 = Z2 + BT
Z4 = Z3 + T
ZH = (Z0 + Z4) / 2.0
RS = (Z4 - Z0) / 2.0          # Rücken-Radius = Stack-Halbtiefe (bündig)
JG = 0.0035                   # Gelenk-Schlitz (Hinge-Design-Guides: 3–4,5 mm)

def box_mesh(name, x0, x1, y0, y1, z0, z1):
    mesh = bpy.data.meshes.new(name)
    verts = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0),
             (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
    faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
             (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj

# --- Materialien (wie R19, gemessen/verifiziert) ---
def new_mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    return m, m.node_tree.nodes, m.node_tree.links

def mix_node(n):
    m = n.new('ShaderNodeMix')
    m.data_type = 'RGBA'
    return m, m.inputs[0], m.inputs[6], m.inputs[7], m.outputs[2]

kraft, n, l = new_mat('kraft')
bsdf = n['Principled BSDF']
tex = n.new('ShaderNodeTexNoise')
tex.inputs['Scale'].default_value = 35.0
tex.inputs['Detail'].default_value = 4.0
ramp = n.new('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].color = (0.58, 0.40, 0.22, 1)
ramp.color_ramp.elements[1].color = (0.84, 0.68, 0.46, 1)
l.new(tex.outputs['Fac'], ramp.inputs['Fac'])
bump = n.new('ShaderNodeBump')
bump.inputs['Strength'].default_value = 0.2
bump.inputs['Distance'].default_value = 0.0004
bump_tex = n.new('ShaderNodeTexNoise')
bump_tex.inputs['Scale'].default_value = 90.0
bump_tex.inputs['Detail'].default_value = 6.0
l.new(bump_tex.outputs['Fac'], bump.inputs['Height'])
l.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
stain = n.new('ShaderNodeTexNoise')
stain.inputs['Scale'].default_value = 3.5
stain.inputs['Detail'].default_value = 3.0
sramp = n.new('ShaderNodeValToRGB')
sramp.color_ramp.elements[0].position = 0.45
sramp.color_ramp.elements[1].position = 0.75
l.new(stain.outputs['Fac'], sramp.inputs['Fac'])
smul = n.new('ShaderNodeMapRange')
smul.inputs['To Min'].default_value = 0.0
smul.inputs['To Max'].default_value = 0.28
l.new(sramp.outputs['Color'], smul.inputs['Value'])
stainmix, sf_in, sa_in, sb_in, sr_out = mix_node(n)
sb_in.default_value = (0.50, 0.36, 0.20, 1)
l.new(smul.outputs['Result'], sf_in)
l.new(ramp.outputs['Color'], sa_in)
l.new(sr_out, bsdf.inputs['Base Color'])
grain = n.new('ShaderNodeTexNoise')
grain.inputs['Scale'].default_value = 9.0
rmap = n.new('ShaderNodeMapRange')
rmap.inputs['To Min'].default_value = 0.38
rmap.inputs['To Max'].default_value = 0.6
l.new(grain.outputs['Fac'], rmap.inputs['Value'])
l.new(rmap.outputs['Result'], bsdf.inputs['Roughness'])

edges, n, l = new_mat('page-edges')
bsdf = n['Principled BSDF']
tc = n.new('ShaderNodeTexCoord')
sep = n.new('ShaderNodeSeparateXYZ')
mul = n.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 1 / 0.0012
frac = n.new('ShaderNodeMath'); frac.operation = 'FRACT'
jit = n.new('ShaderNodeTexNoise'); jit.inputs['Scale'].default_value = 40.0
jmul = n.new('ShaderNodeMath'); jmul.operation = 'MULTIPLY'; jmul.inputs[1].default_value = 0.10
jsub = n.new('ShaderNodeMath'); jsub.operation = 'SUBTRACT'; jsub.inputs[0].default_value = 0.5
jadd = n.new('ShaderNodeMath'); jadd.operation = 'ADD'
thr = n.new('ShaderNodeMath'); thr.operation = 'ADD'; thr.inputs[0].default_value = 0.26
lt = n.new('ShaderNodeMath'); lt.operation = 'LESS_THAN'
mix, f_in, a_in, b_in, r_out = mix_node(n)
a_in.default_value = (0.88, 0.84, 0.74, 1)
b_in.default_value = (0.52, 0.45, 0.35, 1)
l.new(tc.outputs['Object'], sep.inputs['Vector'])
l.new(sep.outputs['Z'], mul.inputs[0])
l.new(mul.outputs[0], frac.inputs[0])
l.new(jit.outputs['Fac'], jsub.inputs[0])
l.new(jsub.outputs[0], jmul.inputs[0])
l.new(frac.outputs[0], jadd.inputs[0])
l.new(jmul.outputs[0], jadd.inputs[1])
l.new(jadd.outputs[0], thr.inputs[1])
l.new(thr.outputs[0], lt.inputs[0])
l.new(lt.outputs[0], f_in)
l.new(r_out, bsdf.inputs['Base Color'])
bsdf.inputs['Roughness'].default_value = 0.7

paper, n, l = new_mat('ruled-paper')
bsdf = n['Principled BSDF']
tc = n.new('ShaderNodeTexCoord')
sep = n.new('ShaderNodeSeparateXYZ')
mul = n.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 1 / 0.008
frac = n.new('ShaderNodeMath'); frac.operation = 'FRACT'
lt = n.new('ShaderNodeMath'); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = 0.09
xgt = n.new('ShaderNodeMath'); xgt.operation = 'GREATER_THAN'; xgt.inputs[1].default_value = 0.014
xlt = n.new('ShaderNodeMath'); xlt.operation = 'LESS_THAN'; xlt.inputs[1].default_value = W - 0.010
xmul = n.new('ShaderNodeMath'); xmul.operation = 'MULTIPLY'
ygt = n.new('ShaderNodeMath'); ygt.operation = 'GREATER_THAN'; ygt.inputs[1].default_value = -H / 2 + 0.010
ylt = n.new('ShaderNodeMath'); ylt.operation = 'LESS_THAN'; ylt.inputs[1].default_value = H / 2 - 0.008
ymul = n.new('ShaderNodeMath'); ymul.operation = 'MULTIPLY'
xm1 = n.new('ShaderNodeMath'); xm1.operation = 'MULTIPLY'
xm2 = n.new('ShaderNodeMath'); xm2.operation = 'MULTIPLY'
mixh, f_in, a_in, b_in, r_out = mix_node(n)
a_in.default_value = (0.93, 0.87, 0.72, 1)
b_in.default_value = (0.58, 0.63, 0.72, 1)
l.new(tc.outputs['Object'], sep.inputs['Vector'])
l.new(sep.outputs['Y'], mul.inputs[0])
l.new(mul.outputs[0], frac.inputs[0])
l.new(frac.outputs[0], lt.inputs[0])
l.new(sep.outputs['X'], xgt.inputs[0])
l.new(sep.outputs['X'], xlt.inputs[0])
l.new(xgt.outputs[0], xmul.inputs[0])
l.new(xlt.outputs[0], xmul.inputs[1])
l.new(sep.outputs['Y'], ygt.inputs[0])
l.new(sep.outputs['Y'], ylt.inputs[0])
l.new(ygt.outputs[0], ymul.inputs[0])
l.new(ylt.outputs[0], ymul.inputs[1])
l.new(lt.outputs[0], xm1.inputs[0])
l.new(xmul.outputs[0], xm1.inputs[1])
l.new(xm1.outputs[0], xm2.inputs[0])
l.new(ymul.outputs[0], xm2.inputs[1])
l.new(xm2.outputs[0], f_in)
vsub = n.new('ShaderNodeMath'); vsub.operation = 'SUBTRACT'; vsub.inputs[1].default_value = 0.010
vabs = n.new('ShaderNodeMath'); vabs.operation = 'ABSOLUTE'
vlt = n.new('ShaderNodeMath'); vlt.operation = 'LESS_THAN'; vlt.inputs[1].default_value = 0.0005
vmix, vf_in, va_in, vb_in, vr_out = mix_node(n)
vb_in.default_value = (0.72, 0.42, 0.40, 1)
l.new(sep.outputs['X'], vsub.inputs[0])
l.new(vsub.outputs[0], vabs.inputs[0])
l.new(vabs.outputs[0], vlt.inputs[0])
l.new(vlt.outputs[0], vf_in)
l.new(r_out, va_in)
l.new(vr_out, bsdf.inputs['Base Color'])
bsdf.inputs['Roughness'].default_value = 0.65

endp, n, l = new_mat('endpaper')
bsdf = n['Principled BSDF']
bsdf.inputs['Base Color'].default_value = (0.93, 0.89, 0.80, 1)
bsdf.inputs['Roughness'].default_value = 0.6
en = n.new('ShaderNodeTexNoise'); en.inputs['Scale'].default_value = 60.0
eb = n.new('ShaderNodeBump'); eb.inputs['Strength'].default_value = 0.08
l.new(en.outputs['Fac'], eb.inputs['Height'])
l.new(eb.outputs['Normal'], bsdf.inputs['Normal'])

fabric, n, l = new_mat('fabric')
bsdf = n['Principled BSDF']
bsdf.inputs['Base Color'].default_value = (0.42, 0.10, 0.10, 1)
bsdf.inputs['Roughness'].default_value = 0.55

gummi, n, l = new_mat('band')
bsdf = n['Principled BSDF']
bsdf.inputs['Base Color'].default_value = (0.04, 0.04, 0.045, 1)
bsdf.inputs['Roughness'].default_value = 0.42

# --- Objekte ---
# Hinterdeckel: innere Kante am Gelenk-Schlitz (x=JG), wie der Vorderdeckel
back = box_mesh('back', JG, WC, -HC / 2, HC / 2, Z0, Z1)
back.data.materials.append(kraft)
bev = back.modifiers.new('bevel', 'BEVEL'); bev.width = 0.0018; bev.segments = 3

bep = box_mesh('back-endpaper', JG + 0.001, W - 0.001, -H / 2 + 0.001, H / 2 - 0.001, Z1, Z2)
bep.data.materials.append(endp)

block = box_mesh('block', 0, W, -H / 2, H / 2, Z2, Z3)
block.data.materials.append(edges)
bev = block.modifiers.new('bevel', 'BEVEL'); bev.width = 0.0006; bev.segments = 2

top = box_mesh('paper-top', 0.0008, W - 0.0008, -H / 2 + 0.0008, H / 2 - 0.0008, Z3 + 0.0001, Z3 + 0.0004)
top.data.materials.append(paper)

# Buchrücken: VOLL-Zylinder um die Stack-Mitte; die rechte Hälfte liegt im
# Block/den Boards versteckt, sichtbar ist der runde Rücken-Bogen (links).
# Gelenk-Linie = Tangente an der Board-Innerecke (x=JG, z=Z3..Z4).
def cyl(name, R, y0, y1, zc, a0, a1, seg=32, thick=0.0):
    verts, faces = [], []
    a0, a1 = math.radians(a0), math.radians(a1)
    rows = 2 if thick else 1
    for rr in range(rows):
        r = R - rr * thick if thick else R
        for yy in (y0, y1):
            for i in range(seg + 1):
                a = a0 + (a1 - a0) * i / seg
                verts.append((r * math.cos(a), yy, zc + r * math.sin(a)))
    npts = seg + 1
    def idx(row, yy, i):
        return row * 2 * npts + (0 if yy == y0 else npts) + i
    for i in range(seg):
        faces.append((idx(0, y0, i), idx(0, y0, i + 1), idx(0, y1, i + 1), idx(0, y1, i)))
        if thick:
            faces.append((idx(1, y0, i + 1), idx(1, y0, i), idx(1, y1, i), idx(1, y1, i + 1)))
    if thick:
        for i in range(seg):
            faces.append((idx(0, y0, i), idx(1, y0, i), idx(1, y0, i + 1), idx(0, y0, i + 1)))
            faces.append((idx(0, y1, i + 1), idx(1, y1, i + 1), idx(1, y1, i), idx(0, y1, i)))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj

spine = cyl('spine', RS, -(HC / 2 - 0.0005), HC / 2 - 0.0005, ZH, 90, 270)
spine.data.materials.append(kraft)

# Kapitalbänder: Umwraps um den Rücken-Bogen an Kopf und Fuß, 0,8 mm
# Überstand, 2 mm breit — keine Vorstümpfe mehr (book-anatomy 3.2)
for nm, ys in (('headband', 1), ('tailband', -1)):
    y_in, y_out = ys * (HC / 2 - 0.0032), ys * (HC / 2 - 0.0012)
    kb = cyl(nm, RS + 0.0008, min(y_in, y_out), max(y_in, y_out), ZH, 90, 270, thick=0.0012)
    kb.data.materials.append(fabric)

# Scharnier-Falz: Quartalschalale zwischen Rücken-Oberschenkel und der
# Board-Innerecke; Child des Covers => sitzt in JEDEM Frame in der Kerbe
# (book-anatomy 1.4, Hinge-Guides: Gelenk 3–4,5 mm)
# Lokale Koordinaten (zc=0): das Kind erbt die Cover-Position (0,0,ZH),
# ein world-koord. Mesh würde die Achse doppelt offsetten (Slat-Bug Diag-1)
fold_a0 = math.degrees(math.atan2(Z4 - ZH, JG)) + 4
fold_a1 = 90.0
fold = cyl('hinge-fold', RS + 0.0006, -(HC / 2 - 0.0005), HC / 2 - 0.0005,
           0.0, fold_a0, fold_a1, seg=10, thick=0.0010)
fold.data.materials.append(kraft)

# Vorderdeckel: innere Kante am Gelenk-Schlitz (x=JG); Drehachse = Gelenk-Linie
cover = box_mesh('cover', JG, WC, -HC / 2, HC / 2, Z3 - ZH, Z4 - ZH)
cover.location = (0, 0, ZH)
cover.data.materials.append(kraft)
bev = cover.modifiers.new('bevel', 'BEVEL'); bev.width = 0.0018; bev.segments = 3

fep = box_mesh('front-endpaper', JG + 0.004, WC - 0.004, -(HC / 2 - 0.004), HC / 2 - 0.004,
               Z3 - ZH - 0.0002, Z3 - ZH + 0.0001)
fep.data.materials.append(endp)
fep.parent = cover

fold.parent = cover
fold.location = (0, 0, 0)

# Leseband: Wurzel am Kopf des Blockrückens (mit dem Rücken verklebt,
# book-anatomy 3.3). Offen: Streifen entlang der Gutter nahe am Gelenk,
# Spitze über den Fuß-Schnitt. Geschlossen: versteckt im Block + kleine
# Spitze an der Fuß-Kante nahe am Rücken.
LB_W = 0.008
NSEG = 12
lb_verts_open, lb_verts_closed, lb_faces = [], [], []
for i in range(NSEG + 1):
    t = i / NSEG
    # offen: entlang der Gutter (x nahe am Gelenk), von Kopf nach Fuß, mit
    # leichter Krümmung und Taper an der Spitze
    xo = 0.006 + 0.002 * math.sin(t * math.pi)
    yo = HC / 2 - 0.006 - t * (HC - 0.004)
    zo = Z3 + 0.0007 + 0.0004 * math.sin(t * math.pi * 0.8)
    w = LB_W * (1.0 - 0.35 * t * t)
    lb_verts_open += [(xo - w / 2, yo, zo), (xo + w / 2, yo, zo)]
    # geschlossen: zusammengelegt IM Block (unsichtbar), nur die Spitze ragt
    xc = 0.006
    yc = HC / 2 - 0.008 + min(t, 0.15) * 0.004
    zc = Z2 + 0.0006 + (0.0012 if t > 0.95 else 0.0)
    lb_verts_closed += [(xc - w / 2, yc, zc), (xc + w / 2, yc, zc)]
for i in range(NSEG):
    a = i * 2
    lb_faces.append((a, a + 1, a + 3, a + 2))
lb_mesh = bpy.data.meshes.new('leeseband')
lb_mesh.from_pydata(lb_verts_closed, [], lb_faces)
lb_mesh.update()
lb = bpy.data.objects.new('leeseband', lb_mesh)
bpy.context.collection.objects.link(lb)
lb.data.materials.append(fabric)
lb_basis = lb.shape_key_add(name='Basis')
lb_open = lb.shape_key_add(name='open')
for i, v in enumerate(lb_verts_open):
    lb_open.data[i].co = v

# feste Spitze an der Fuß-Kante nahe am Rücken (zu + offen sichtbar)
tip = box_mesh('leeseband-tip', 0.004, 0.004 + LB_W, -HC / 2 - 0.004, -HC / 2 + 0.001, Z2, Z2 + 0.0008)
tip.data.materials.append(fabric)

# Gummiband: durchgehender Strap-Loop wie R19 (ruhend umlaufend), jetzt mit
# Abnahme-Phase: f1 drumum -> f4 seitlich gedehnt -> f8 flach UNTER dem
# Hinterdeckel (im Offenzustand unsichtbar, Owner O6)
BW, BHT = 0.0026, 0.0009
YY, Z0B, Z1B, RC = HC / 2 + 0.0012, 0.0012, Z4 + 0.0011, 0.0025

def _rounded_rect_path(YY, z0, z1, rc, seg=6):
    pts = []
    for i in range(seg + 1):
        pts.append((-YY + rc + (2 * YY - 2 * rc) * i / seg, z1))
    for i in range(1, seg + 1):
        a = math.pi / 2 * i / seg
        pts.append((YY - rc + rc * math.sin(a), z1 - rc + rc * math.cos(a)))
    for i in range(seg + 1):
        pts.append((YY, z1 - rc - (z1 - z0 - 2 * rc) * i / seg))
    for i in range(1, seg + 1):
        a = math.pi / 2 * i / seg
        pts.append((YY - rc + rc * math.cos(a), z0 + rc - rc * math.sin(a)))
    for i in range(seg + 1):
        pts.append((YY - rc - (2 * YY - 2 * rc) * i / seg, z0))
    for i in range(1, seg + 1):
        a = math.pi / 2 * i / seg
        pts.append((-YY + rc - rc * math.sin(a), z0 + rc - rc * math.cos(a)))
    for i in range(seg + 1):
        pts.append((-YY, z0 + rc + (z1 - z0 - 2 * rc) * i / seg))
    for i in range(1, seg):
        a = math.pi / 2 * i / seg
        pts.append((-YY + rc - rc * math.cos(a), z1 - rc + rc * math.sin(a)))
    return pts

_path = _rounded_rect_path(YY, Z0B, Z1B, RC)
NB = len(_path)
verts, faces = [], []
for i, (py, pz) in enumerate(_path):
    ny_, nz_ = _path[i - 1][1] - _path[(i + 1) % NB][1], _path[(i + 1) % NB][0] - _path[i - 1][0]
    nl = math.hypot(ny_, nz_) or 1.0
    ny_, nz_ = ny_ / nl, nz_ / nl
    zrel = pz - Z0B
    verts += [(-BW, py - ny_ * BHT, zrel - nz_ * BHT), (BW, py - ny_ * BHT, zrel - nz_ * BHT),
              (BW, py + ny_ * BHT, zrel + nz_ * BHT), (-BW, py + ny_ * BHT, zrel + nz_ * BHT)]
for i in range(NB):
    a, b = i * 4, ((i + 1) % NB) * 4
    for k in range(4):
        k2 = (k + 1) % 4
        faces.append((a + k, a + k2, b + k2, b + k))
band_mesh = bpy.data.meshes.new('band')
band_mesh.from_pydata(verts, [], faces)
band_mesh.update()
band = bpy.data.objects.new('band', band_mesh)
bpy.context.collection.objects.link(band)
band.data.materials.append(gummi)
band.location = (W - 0.02, 0, Z0B)

# --- Animation (48 Frames) ---
SC = bpy.context.scene
SC.frame_start = 1
SC.frame_end = 48

# Cover: wartet bis f9 (Band-Abnahme), dann 0 -> -178° um die Gelenk-Linie
cover.rotation_euler = (0, 0, 0)
cover.keyframe_insert('rotation_euler', frame=1)
cover.keyframe_insert('rotation_euler', frame=9)
cover.rotation_euler = (0, math.radians(-178), 0)
cover.keyframe_insert('rotation_euler', frame=48)

# Band: drumum -> seitlich gedehnt -> flach unter den Hinterdeckel
band.keyframe_insert('location', frame=1)
band.keyframe_insert('rotation_euler', frame=1)
band.keyframe_insert('scale', frame=1)
band.location = (W + 0.012, 0, Z0B + 0.001)
band.scale = (0.80, 1.10, 1.10)
band.rotation_euler = (0, 0, 0)
band.keyframe_insert('location', frame=4)
band.keyframe_insert('rotation_euler', frame=4)
band.keyframe_insert('scale', frame=4)
band.location = (W * 0.45, 0, 0.0006)
band.scale = (0.80, 0.50, 0.50)
band.rotation_euler = (0, math.radians(90), 0)
band.keyframe_insert('location', frame=8)
band.keyframe_insert('rotation_euler', frame=8)
band.keyframe_insert('scale', frame=8)
band.keyframe_insert('location', frame=48)
band.keyframe_insert('rotation_euler', frame=48)
band.keyframe_insert('scale', frame=48)

# Leseband: Morph geschlossen -> offen entlang der Gutter
lb_open.value = 0.0
lb_open.keyframe_insert('value', frame=1)
lb_open.value = 1.0
lb_open.keyframe_insert('value', frame=44)
lb_open.keyframe_insert('value', frame=48)

# --- Bisektion: Objekte per NB_HIDE=band,fold ausblenden ---
_hide = os.environ.get('NB_HIDE', '')
if _hide:
    for nm in _hide.split(','):
        ob = bpy.data.objects.get(nm.strip())
        if ob:
            bpy.data.objects.remove(ob, do_unlink=True)

# --- Schattenfänger ---
bpy.ops.mesh.primitive_plane_add(size=3, location=(0.1, 0, 0))
floor = bpy.context.active_object
floor.name = 'shadowcatcher'
floor.is_shadow_catcher = True

# --- Kamera ~30° von der Vertikalen (R18-Messung) ---
bpy.ops.object.camera_add(location=(-0.02, -0.34, 0.52))
cam = bpy.context.active_object
cam.data.lens = 40
bpy.ops.object.empty_add(location=(0.0, 0.05, 0.05))
tgt = bpy.context.active_object
con = cam.constraints.new('TRACK_TO')
con.target = tgt
con.track_axis = 'TRACK_NEGATIVE_Z'
con.up_axis = 'UP_Y'
SC.camera = cam

# --- Licht (R18: Key vorn oben, Fill seitlich) ---
bpy.ops.object.light_add(type='AREA', location=(-0.22, -0.14, 0.55))
key = bpy.context.active_object
key.data.energy = 3.0
key.data.size = 0.45
bpy.ops.object.light_add(type='AREA', location=(0.5, 0.1, 0.4))
fill = bpy.context.active_object
fill.data.energy = 0.5
fill.data.size = 0.4
world = bpy.data.worlds['World'] if 'World' in bpy.data.worlds else bpy.data.worlds.new('World')
SC.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (0.9, 0.9, 0.88, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = 0.06

# --- Render ---
SC.render.engine = 'CYCLES'
SC.view_settings.view_transform = 'Standard'
SC.cycles.samples = 96
SC.cycles.use_denoising = True
SC.render.film_transparent = True
SC.render.resolution_x = 1600
SC.render.resolution_y = 1100
SC.render.image_settings.file_format = 'PNG'
SC.render.image_settings.color_mode = 'RGBA'
SC.render.filepath = OUT + '/frame_'
SC.render.use_file_extension = True

if os.environ.get('NB_DIAG'):
    SC.cycles.samples = 32
    frames = [int(x) for x in os.environ.get('NB_DIAGFRAMES', '1,8,14,22,30,48').split(',')]
    SC.render.filepath = '/tmp/nbdiag21/frame_'
    os.makedirs('/tmp/nbdiag21', exist_ok=True)
    for fr in frames:
        SC.frame_set(fr)
        if os.environ.get('NB_PRINT'):
            for nm in ('band', 'hinge-fold', 'cover', 'leeseband'):
                ob = bpy.data.objects.get(nm)
                if not ob:
                    continue
                from mathutils import Vector
                bb = [ob.matrix_world @ Vector(c) for c in ob.bound_box]
                xs = [v.x for v in bb]; ys = [v.y for v in bb]; zs = [v.z for v in bb]
                print('BB', nm, fr, 'x %.4f..%.4f y %.4f..%.4f z %.4f..%.4f' %
                      (min(xs), max(xs), min(ys), max(ys), min(zs), max(zs)))
        SC.render.filepath = '/tmp/nbdiag21/frame_%04d.png' % fr
        bpy.ops.render.render(write_still=True)
    raise SystemExit(0)

bpy.ops.render.render(animation=True)
print('SEQ21 DONE')