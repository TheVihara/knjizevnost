# Blender MCP, Blender 5.3. Execute in a fresh scene from the project directory.
import bpy, math, random, json, os
from mathutils import Vector
from math import sin,cos,pi
random.seed(8)
ops=bpy.ops.mesh
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
green='275749'; pine='143d39'; mint='72934f'; gold='e29a37'; straw='ffce6b'; sand='f7e1ae'; cream='fff0cf'; brown='77432b'; wood='9f5b37'; red='ae3926'; orange='db562a'; navy='193248'; ink='28222a'; stone='8e9b9a'; lake='3696a5'; white='fffbef'; pink='ffafb5'
def add(c,p,s=(1,1,1),r=(0,0,0),b=0):
 o=bpy.context.object
 o.location=p;o.rotation_euler=r;o.scale=s;o['c']=c
 if b:
  mod=o.modifiers.new('Round','BEVEL');mod.width=b;mod.segments=2
 return o
def box(c,x,y,z,w,d,h,r=0,a=0,b=.035):
 ops.primitive_cube_add(size=1)
 return add(c,(x,y,z),(w,d,h),(r,0,a),b)
def cyl(c,x,y,z,R,h,T=None,v=24,r=(0,0,0)):
 ops.primitive_cone_add(vertices=v,radius1=R,radius2=R if T==None else T,depth=h)
 return add(c,(x,y,z),r=r)
def ball(c,x,y,z,w,d=None,h=None,n=2):
 ops.primitive_ico_sphere_add(subdivisions=n,radius=1)
 return add(c,(x,y,z),(w,d or w,h or w))
def line(c,p,q,w,t=None):
 u=Vector(p);v=Vector(q);a=v-u
 return cyl(c,*((u+v)*.5),w,a.length,t,9,a.to_track_quat('Z','Y').to_euler())
def book(c):
 for z,w,d,h,k in [(-.4,4.24,2.96,.1,c),(-.22,4.1,2.82,.29,cream),(-.05,4.24,2.96,.1,c)]:
  box(k,0,0,z,w,d,h)
 for i in range(3): box(sand,0,0,-.31+.075*i,4.11,2.83,.012)
 box(c,-2,0,-.23,.25,2.95,.43,b=.18)
 for y in [-1.23,-1,1,1.23]:box(gold,-2,y,-.23,.27,.055,.45,b=.16)
 box(red,1.3,-1.45,-.18,.32,.6,.035)
 box(red,1.3,-1.85,-.37,.32,.44,.038,1.13)
def tree(x,y,s=1,z=0):
 cyl(brown,x,y,z+s*.24,.08*s,s*.5)
 for j,k in enumerate([pine,green,'438068']):
  cyl(k,x,y,z+s*(.64+.31*j),s*(.47-j*.07),s*.87,0,8)
def house(x,y,s=1):
 box(sand,x,y,.5*s,1.45*s,1*s,s)
 for j in [-1,1]:
  box(red,x,y+j*.31*s,1.17*s,1.73*s,.86*s,.1*s,-j*.63)
  box(wood,x+j*.73*s,y,s,.02*s,.48*s,.48*s,pi/4)
  box(navy,x+j*.46*s,y-.51*s,.56*s,.26*s,.04*s,.32*s)
  box(gold,x+j*.46*s,y-.54*s,.56*s,.17*s,.02*s,.23*s)
 box(brown,x,y-.52*s,.34*s,.33*s,.05*s,.69*s)
 box(wood,x-.47*s,y+.18*s,1.34*s,.21*s,.21*s,.58*s)
def field():
 for _ in range(25):
  x=random.uniform(-1.9,1.9);y=random.uniform(-1.25,1.25)
  if abs(x)>.85:ball(random.choice([mint,straw,cream]),x,y,.04,.08,.08,.11,1)
def person(x,y,s,c,skirt=False):
 for i in [-1,1]:
  cyl(brown,x+i*.15*s,y,s*.27,.14*s,s*.53,.18*s,8)
  box(ink,x+i*.15*s,y-.04*s,.06*s,.25*s,.39*s,.13*s)
 cyl(c,x,y,s*.78,(.43 if skirt else .32)*s,.69*s,.25*s,10)
 for i in [-1,1]:line(cream,(x+i*.26*s,y,s),(x+i*.34*s,y-.08*s,.61*s),.096*s)
 ball('eead75',x,y,1.32*s,.245*s)
 if skirt:ball(c,x,y+.095*s,1.43*s,.28*s,.23*s,.27*s)
 else:
  cyl(brown,x,y,1.52*s,.42*s,.055*s)
  cyl(wood,x,y,1.62*s,.27*s,.21*s,.21*s)
 for i in [-1,1]:ball(ink,x+i*.093*s,y-.22*s,1.32*s,.027*s,n=1)
def flower(x,y,z):
 for j in range(5):ball(random.choice([white,pink,cream]),x+.113*cos(j*1.257),y,z+.113*sin(j*1.257),.1,.07,.106,1)
 ball(gold,x,y-.06,z,.069,n=1)
def export(i):
 # Bake beveled Blender geometry as indexed triangles in Three.js Y-up coordinates.
 D={};deps=bpy.context.evaluated_depsgraph_get()
 for obj in bpy.context.scene.objects:
  o=obj.evaluated_get(deps);m=o.data;m.calc_loop_triangles()
  p,t=D.setdefault(obj['c'],[[],[]]);k=len(p)//3
  for v in m.vertices:
   x,y,z=o.matrix_world@v.co;p.extend(round(a*1000) for a in (x,z,-y))
  for f in m.loop_triangles:t.extend(k+j for j in f.vertices)
 with open('docs/models/%s.json'%i,'w') as f:json.dump(D,f,separators=(',',':'))
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete()
book(mint);house(.59,.62,.94);tree(-1.48,.66,1.32);tree(-1.03,1,.86);tree(1.67,.96,.78)
box(straw,.45,-.75,.008,.66,1.43,.018,a=-.18)
person(-.39,-.65,1.05,green);field();export(1)
book(brown)
for r,z,c in [(1.13,.076,stone),(1.1,.123,cream),(.93,.136,gold),(.9,.15,white)]:cyl(c,-.25,-.2,z,r,.07)
for j in range(6):
 x=-.94+j*.256
 a=ball(brown,x,-.18,.42,.23,.65,.38);a.rotation_euler.y=.32
 ball('cd7649',x+.108,-.19,.47,.16,.58,.306).rotation_euler.y=.32
for j in range(8):ball(mint,-.23+.82*cos(j*.79),-.15+.82*sin(j*.79),.25,.13,.11,.08,1)
for r,z,h,c,t in [(.33,.04,.08,gold,None),(.054,.39,.7,gold,None),(.08,.84,.38,red,.37),(.37,1.18,.31,red,None),(.39,1.36,.06,gold,None)]:cyl(c,1.29,.49,z,r,h,t)
cyl(gold,-1.51,.64,.06,.36,.12);cyl(cream,-1.51,.64,.81,.15,1.53);ball(orange,-1.51,.64,1.8,.1,.1,.26);export(2)
book(navy)
for x in [-1.65,1.65]:
 box('546782',x,.84,.8,.67,.95,1.6);cyl(red,x,.84,1.93,.62,.72,0,4)
 for z in [.45,1.17]:box(straw,x,.35,z,.29,.03,.37)
ball(cream,.83,1.06,2.21,.36)
for z,r,h,c,t in [(.1,1.17,.2,stone,None),(.28,1.04,.26,sand,1.13),(.42,1.05,.03,lake,None),(.79,.24,.8,stone,.15),(1.24,.23,.3,sand,.73),(1.4,.69,.03,lake,None),(1.64,.11,.5,stone,None)]:cyl(c,0,-.23,z,r,h,t)
ball(gold,0,-.23,1.9,.18)
for j in range(9):
 for k in range(7):
  a=j*.698;r=.55+.05*k;ball('86dcdf',r*cos(a),r*sin(a)-.23,1.46-.023*k*k,.04,.04,.05+.011*k,1)
export(3)
book(green)
for i in [-1.65,-.48,.5,1.61]:tree(i,.99,1.27-.32*abs(i))
for i in range(13):box(wood,-1.92+i*.32,-.34,.04,.19,1.64,.08)
for j in [-1,1]:
 box(stone,0,-.34+j*.54,.117,4.21,.1,.09)
 for x in [-1.22,-.43,.4,1.19]:
  for c,r,y in [(ink,.39,.61),(red,.29,.7),(gold,.114,.74)]:cyl(c,x,-.34+j*y,.56,r,.104,r=(pi/2,0,0))
 box(gold,0,-.34+j*.827,.56,2.49,.05,.077)
box(red,0,-.34,.93,3.54,1.23,.22)
box(navy,-1.09,-.34,1.51,1.05,1.12,1.14)
box(straw,-1.09,-.34,1.7,.67,1.15,.47)
box(ink,-1.09,-.34,2.12,1.39,1.39,.16)
for x,r,w,c in [(.5,.52,2.09,ink),(1.54,.41,.13,stone),(1.64,.21,.14,straw),(.1,.55,.09,gold),(1.07,.55,.08,gold)]:cyl(c,x,-.34,1.43,r,w,r=(0,pi/2,0))
cyl(ink,1.02,-.34,2.12,.15,.57,.235)
for j in range(4):ball(cream,1-.38*j,-.34,2.62+.14*j,.21+j*.04,n=1)
export(4)
book(mint);cyl(wood,0,0,.82,.39,1.64,.21,10)
for j in range(10):
 a=j*.628;x=cos(a);y=sin(a)*.77
 line(brown,(0,0,.58),(1.33*x,1.33*y,.01),.23,.048)
 line(wood,(0,0,.97),(x,y,1.78),.16,.06)
 ball([orange,gold,'bd5922',straw][j%4],x,y,1.89+.24*sin(j*4),.79,.65,.68)
 ball(sand,x*1.27,y*1.27,.163,.161)
 for k in [-1,1]:ball(brown,x*1.27+.057*k,y*1.27-.136,.18,.04,n=1)
ball(gold,0,0,2.37,1.06,.92,.72);export(5)
book(wood);box(navy,0,1.2,1.25,4,.13,2.5)
box(straw,0,1.11,1,1.45,.07,2);box(brown,.49,.79,1,.96,.11,2,a=.66)
ball(gold,.17,.48,1,.076)
for x in [-1.39,1.39]:
 box(cream,x,1.12,1.65,.58,.09,.63);box(wood,x,1.04,1.65,.46,.05,.51)
ball(ink,0,-.51,.38,.84,.53,.37);ball(brown,-.74,-.51,.37,.31)
for j in [-1,1]:
 for k in [-1,0,1]:
  p=(k*.61,-.51+j*.54,.32)
  line(ink,(k*.35,-.51,.33),p,.07);line(ink,p,(k*.72,-.51+j*.84,0),.06,.03)
 line(ink,(-.84,-.51,.42),(-1.4,-.51+j*.48,.86),.033,.013)
ball(red,1.44,.15,.27,.28);export(6)
book(sand)
box(red,0,.83,1,2.6,.18,.49).rotation_euler.y=-.63
for j in [-1,1]:
 ops.primitive_torus_add(major_radius=.59,minor_radius=.135,major_segments=32,minor_segments=8)
 add(ink,(j*.63,0,1.26),r=(pi/2,0,0))
for j in range(3):box(gold,1.19,-.83,.1+j*.21,.92,.48,.21)
for j in range(11):ball(brown,-1.1+random.uniform(-.48,.48),random.uniform(-1,-.28),.19,.32,n=1)
export(7)
book(lake)
for x in [-1.48,1.55]:
 for y in [-.73,.14,.95]:
  cyl(stone,x,y,.49,.75,1.1,.42,7);tree(x,y,.76+random.random()*.37,1.04)
box(sand,0,0,0,.88,2.9,.074);person(0,-.47,.97,red,True);ball(orange,0,1.15,2.01,.44);export(8)
book(mint);house(.55,.74,1.04);tree(-1.46,.63,1.38);tree(1.66,1,.94)
person(-.51,-.61,1,navy,True)
for j,c in enumerate([red,gold,green]):person(.11+.51*j,-.95+.19*j,.45+.074*j,c,j==1)
field();export(9)
book(brown)
for j in range(11):box('bd7742',j*.38-1.9,0,.01,.23,2.85,.13)
house(-1.14,.86,.75);person(.94,-.43,1,navy)
box(wood,-.54,-.74,.35,1.22,.81,.59)
box(brown,-.54,-.36,.965,1.24,.12,.65,-.23)
for x in [-.92,-.53,-.14]:cyl(gold,x,-.74,.69,.19,.16)
ball(straw,.35,1.18,1.66,.47);export(10)
book(green)
for x in [-1.34,-.67,0]:
 box(stone,x,.7,.5,.13,.19,1)
 box(stone,x,.7,.72,.53,.19,.13)
line(brown,(1.6,-.54,0),(.99,-.48,1.6),.21,.11)
for j in range(6):
 p=(.99,-.48,1.16+j*.07);q=(-1.79+.664*j,-.66,1.2+.67*sin(j*.59)+.14*j)
 line(wood,p,q,.068,.022)
 for k in range(6):flower(q[0]+random.uniform(-.34,.34),q[1]-.12*random.random(),q[2]+random.uniform(-.24,.24))
field();export(11)
book(navy)
for j in [-1,0,1]:
 x=1.28*j;y=.45 if j else -.28;z=.56+.3*abs(j)
 ball(wood,x,y,z-.26,.17)
 for h,r,t,w,c in [(0,.62,.56,.14,straw),(.45,.56,.32,.82,gold),(.87,.33,.23,.13,straw),(.25,.55,.54,.06,brown)]:cyl(c,x,y,z+h,r,w,t)
 ops.primitive_torus_add(major_radius=.16,minor_radius=.05,major_segments=20,minor_segments=7)
 add(brown,(x,y,z+1.08),r=(pi/2,0,0))
export(12)
book(lake);ball(sand,.38,.1,-.02,1.52,1.09,.39);ball(mint,.43,.15,.1,1.3,.96,.46)
for j in range(6):tree(-.35+j*.32,.26+.26*sin(j*5),.62+.54*sin(j*.62),.38)
ball(straw,-1.14,.87,1.88,.5)
for j in range(17):ball('a4e0ce',random.uniform(-1.84,1.84),random.uniform(-1.36,-.89),0,.19,.04,.04,1)
cyl(brown,-1.19,-.72,.14,.32,.25,.48,6);cyl(wood,-1.19,-.72,.62,.026,.87)
line(cream,(-1.16,-.72,.37),(-1.16,-.72,1.08),.31,0)
export(13)
print('13 scenes completed')
