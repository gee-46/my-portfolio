"""Build the village kit in metres. Run in Blender's background mode."""
import bpy, bmesh, random, math, struct
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
rng=random.Random(46)
wood=0x79402a
oak=0xb36c39
dark=0x44222a
stone=0x8c8984
trim=0x542f22
glass=0xffc152
cream=0xffdfa3
iron=0x27323f
brass=0xe69d34
slate=0x324355
skin=0xc77b49
materials={}
models={}
def begin():
 global bm,colors
 bm=bmesh.new();colors=[]
def box(x,y,z,w,h,d,c,angle=0,axis='Y'):
 # Draw with Y-up dimensions, then transform into Blender's Z-up coordinates.
 from mathutils import Matrix
 rot=Matrix.Rotation(angle,3,axis)
 verts=bmesh.ops.create_cube(bm,size=1)['verts']
 if c not in colors:colors.append(c)
 for v in verts:
  a,b,e=rot@Vector((v.co.x*w,v.co.y*h,v.co.z*d))
  v.co=Vector((x+a,-z-e,y+b))
  for f in v.link_faces:f.material_index=colors.index(c)
def finish(name,x=0,z=0,bevel=.012):
 mesh=bpy.data.meshes.new(name)
 bm.normal_update();bm.to_mesh(mesh);bm.free()
 for c in colors:
  if c not in materials:
   m=bpy.data.materials.new('%06x'%c)
   m.diffuse_color=tuple(((c>>shift&255)/255)**2.2 for shift in (16,8,0))+(1,)
   materials[c]=m
  mesh.materials.append(materials[c])
 obj=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(obj)
 obj.location=(x,-z,0)
 if bevel:
  mod=obj.modifiers.new('Edge highlights','BEVEL');mod.width=bevel;mod.segments=1;mod.use_clamp_overlap=True
 models[name]=(obj,colors)
# Pivoted backpacker kit. Feet at zero, eyes at 1.64 m, doors 2.25 m tall.
begin()
box(0,1.107,0,.507,.633,.315,0x1f6e87)
box(0,.833,0,.527,.094,.34,trim)
box(0,1.424,0,.56,.119,.39,0xcc4621)
box(-.16,1.312,-.193,.136,.233,.058,0xbf3517)
box(0,1.672,0,.455,.448,.423,skin)
box(0,1.863,-.023,.49,.159,.482,0x2a1820)
box(0,1.714,-.183,.48,.236,.161,0x2a1820)
for i in range(5):box((i-2)*.09,1.934,-.014,.093,.05+rng.random()*.066,.393,0x402322)
for s in (-1,1):
 box(.206*s,1.744,.01,.07,.165,.415,0x321a19)
 box(.091*s,1.663,.215,.068,.063,.018,cream)
 box(.084*s,1.665,.226,.039,.052,.018,iron)
 box(.177*s,1.175,0,.052,.473,.352,wood)
box(0,1.095,-.224,.404,.461,.191,wood)
box(0,1.224,-.26,.425,.143,.161,0xcf7b36)
box(0,1.01,-.312,.327,.15,.107,0x995325)
box(0,1.136,-.351,.086,.073,.028,brass)
box(0,1.345,-.257,.53,.11,.127,0x77834a)
for s in (-1,1):box(.125*s,1.345,-.257,.044,.123,.139,trim)
finish('body',bevel=.008)
begin()
box(0,-.236,0,.187,.464,.237,0x1f6e87)
box(0,-.455,0,.2,.071,.25,0xe1ab50)
box(0,-.552,0,.176,.161,.197,skin)
finish('arm',.362,0,.008)
begin()
box(0,-.268,0,.218,.54,.25,0x27364a)
box(0,-.628,.019,.232,.228,.312,0x54342c)
box(0,-.775,.038,.242,.07,.353,0x211e28)
box(0,-.555,.023,.241,.057,.319,0x96592d)
finish('leg',-.37,0,.009)
for i in range(3):
 begin()
 box(0,0,0,.56,4.4,.57,wood)
 if i<2:
  for j in range(6):
   size=(4.2-.59*j)*(1 if i==0 else .82)
   y=1.1+j*.875
   box(0,y,0,size,1.075,size,[0x164b39,0x236046,0x226747,0x367e48,0x469354,0x70a950][j])
   for s in (-1,1):
    for axis in [0,1]:
     d=size*.47*s
     box(d if axis else 0,y-.222,0 if axis else d,size*.43 if not axis else .6,.51,.61 if not axis else size*.39,0x28603e if j<3 else 0x478442)
 else:
  for j in range(19):
   box(rng.randint(-2,2)*.77,rng.randint(3,5)*.84,rng.randint(-2,2)*.77,1.83,1.66,1.82,rng.choice([0xda6523,0xfb9e23,0xf5bf3b,0xe38020,0xffb633]))
 finish('tree'+str(i),10+i*6,0,0)
begin()
box(0,1.44,0,.17,3,.17,wood)
box(0,2.86,0,.79,.14,.2,trim)
box(0,3.04,0,.33,.23,.35,iron)
box(0,2.61,0,.49,.58,.45,glass)
for s in [-1,1]:
 box(0,2.61+s*.317,0,.59,.088,.55,iron)
 for q in [-1,1]:box(s*.222,2.61,q*.2,.05,.64,.055,trim)
box(0,.357,0,.32,.72,.32,stone)
finish('lamp',-4)
begin()
for i in range(4):
 for s in [-1,1]:
  box(0,.14+i*.225,s*1.22,2.65,.219,.26,stone)
  box(s*1.19,.14+i*.225,0,.26,.219,2.23,0x787370)
for s in [-1,1]:box(1.2*s,1.72,0,.21,3.45,.21,wood)
box(0,.54,0,2.12,.05,2.1,0x3eabbd)
box(0,2.46,0,2.73,.126,.15,trim)
box(0,1.95,0,.04,1,.04,wood)
box(0,1.42,0,.44,.44,.44,oak)
for s in [-1,1]:
 for j in range(5):box(0,3.99-j*.21,s*(.16+j*.32),3.55,.248,.36,0xa83d22)
finish('well',-8)
# Timber frame, masonry footings, slate and clay courses, lintels, shutters.
for style in range(4):
 begin()
 wall=[0xf5ce8b,0xdcb980,0xd4dada,0xe8ceaa][style]
 tiles=[[0x9b301e,0xbb4326,0xd3572b],[0x23515a,0x32636c,0x47808a],[0x344363,0x405572,0x536384],[0x65416a,0x764b6d,0x8f5066]][style]
 rise=3.76+(2.5 if style in (1,3) else 0)
 box(0,rise/2,0,8,rise,6.36,wall)
 for s in [-1,1]:
  for q in [-1,1]:box(3.92*s,rise/2,3.13*q,.29,rise,.31,trim)
  for j in range(10):box((j-4.5)*.82,.155,3.21*s,.805,.46,.23,rng.choice([stone,0x71645c,0x978c7a]))
  for y in [.53,3.09,rise]:box(0,y,s*3.19,8.18,.174,.202,wood)
  for y in [.53,3.09,rise]:box(4*s,y,0,.177,.174,6.48,wood)
  for j in [-1,1]:
   box(1.04*s,rise/2,j*3.21,.178,rise,.181,trim)
   box(2.45*s,rise/2,j*3.21,.172,rise,.181,trim)
  for y in ([1.73,4.63] if rise>5 else [1.73]):
   for j in [-1,1]:
    x=s*2.45
    box(x,y,j*3.33,1.54,1.56,.133,wood)
    box(x,y,j*3.41,1.27,1.29,.06,glass)
    box(x,y,j*3.47,.088,1.36,.09,trim)
    box(x,y,j*3.47,1.31,.08,.09,trim)
    box(x,y-.8,j*3.46,1.8,.13,.44,oak)
    box(4.036*s,y,j*1.38,.13,1.45,1.34,trim)
    box(4.11*s,y,j*1.38,.06,1.21,1.11,glass)
    box(4.15*s,y,j*1.38,.09,1.31,.081,trim)
    box(4.15*s,y,j*1.38,.09,.077,1.16,trim)
    if j<0:
     for q in [-1,1]:box(x+q*.892,y,-3.36,.294,1.43,.186,oak)
     for k in range(6):
      box(x+(k-2.5)*.25,y-.61,-3.52,.26,.24,.26,0x63862f)
      box(x+(k-2.5)*.25,y-.47,-3.52,.15,.14,.15,rng.choice([0xfb4e56,0xffab29,0xfff4ca]))
  for j in range(10):
   box(s*(4.34-j*.46),rise+j*.313,0,.51,.369,7.76,trim)
   for k in range(8):box(s*(4.34-j*.46),rise+.148+j*.313,(k-3.5)*.95,.503,.256,.939,rng.choice(tiles))
  box(2.5*s,rise-.72,-3.34,2.09,.16,.177,wood,.55*s,'Z')
 for i in range(9):box(0,rise+.23+i*.313,0,7.9-i*.92,.34,6.54,wall)
 box(0,rise+1.39,-3.323,.19,2.9,.24,trim)
 box(0,rise+1.1,-3.46,1.14,1.22,.156,trim)
 box(0,rise+1.1,-3.569,.92,.97,.1,glass)
 box(0,rise+1.1,-3.64,.08,.98,.08,trim)
 box(0,rise+1.1,-3.64,.99,.08,.08,trim)
 box(0,1.145,-3.31,1.68,2.36,.204,trim)
 for j in range(6):box((j-2.5)*.224,1.146,-3.45,.213,2.23,.11,oak)
 for h in [.45,1.87]:box(0,h,-3.53,1.31,.136,.085,wood)
 box(.46,1.112,-3.64,.146,.144,.104,brass)
 box(0,.082,-3.78,2.14,.18,1.04,stone)
 box(0,2.48,-3.66,2.52,.17,1.2,trim)
 box(2.64,rise+1.48,1,.74,3.13,.73,stone)
 box(2.64,rise+3.04,1,.92,.22,.91,trim)
 finish('house'+str(style),style*12,13)
# Separate the articulated pieces in the source file for easy editing.
models['leg'][0].location=(-.127,0,.81)
models['arm'][0].location=(.355,0,1.39)
for name,x in [('leg',.127),('arm',-.355)]:
 obj=models[name][0].copy();obj.location.x=x;bpy.context.collection.objects.link(obj)
dg=bpy.context.evaluated_depsgraph_get()
with (root/'public/game/village.bin').open('wb') as f:
 for name,(obj,cols) in models.items():
  ev=obj.evaluated_get(dg);me=ev.to_mesh();me.calc_loop_triangles()
  f.write(struct.pack('<16sI',name.encode(),len(me.loop_triangles)))
  for t in me.loop_triangles:
   color=cols[t.material_index]
   f.write(struct.pack('<I',color))
   for j in t.vertices:
    x,y,z=me.vertices[j].co
    f.write(struct.pack('<3h',round(x*1000),round(z*1000),round(-y*1000)))
  ev.to_mesh_clear()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'scripts/village.blend'),compress=True)

