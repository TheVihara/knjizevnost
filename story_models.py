# Execute through Blender MCP in a fresh Blender session, from the project root.
# Reuse the same palette, solid primitives and indexed mesh exporter as the books.
from pathlib import Path
src=Path('models.py').read_text().split('\nbook(mint);house')[0]
exec(src.replace('docs/models/', 'docs/stage/'))
skin='ffc18d'; blush='e78059'; hair='532d23'; silver='bbb1a2'; blue='396d84'; rust='b44324'
def figure(name,c,female=False,old=False):
    col=silver if old else hair
    # Coat, brass buttons, collar
    cyl(c,0,0,1.14,.42,.8,.32,12)
    cyl(cream,0,0,1.53,.29,.12,.19,12)
    if female:
        cyl(c,0,0,.63,.61,.97,.33,16)
        cyl(gold,0,0,.19,.61,.056,.59,16)
        if name=='tina': ball(c,0,-.22,1.03,.41,.38,.4,3)
        if name in ['maid','cook']:
            box(cream,0,-.4,.85,.58,.06,1.24,.19)
            if name=='cook':
                for x,z in [(-.1,.81),(.17,.61),(.09,1.24)]:
                    ball(wood,x,-.46+(z-.85)*.2,z,.088,.048,.12)
        else:
            for i in [-1,1]:
                line(sand,(0,-.38,1.23),(.25*i,-.15,1.54),.048)
    else:
        cyl(brown,0,0,.98,.408,.098,.399,12)
        box(gold,0,-.4,.98,.14,.06,.105)
        for z in [1.12,1.28,1.44]: ball(gold,0,-.36,z,.045)
    # Face with hair, side locks, cheeks, eyebrows and catchlights
    ball(skin,0,0,1.96,.47,.435,.5,3)
    ball(col,0,.105,2.1,.5,.46,.5,3)
    ball(col,-.18,-.21,2.31,.34,.21,.17).rotation_euler.y=-.31
    ball(col,.24,-.17,2.29,.24,.21,.18).rotation_euler.y=.49
    for i in [-1,1]:
        ball(skin,.451*i,0,1.92,.08,.096,.12)
        ball(ink,.173*i,-.413,1.977,.045,.036,.068)
        ball(white,.173*i-.01,-.446,1.998,.014)
        ball(blush,.266*i,-.346,1.87,.074,.025,.042)
        f=-.04 if name in ['officer','father','guard'] else .024
        line(col,(.11*i,-.417,2.118+f),(.228*i,-.369,2.12-f),.023)
        ball(col,.422*i,-.125,2.137,.085,.137,.205)
    ball('f1a06c',0,-.43,1.899,.072,.062,.063)
    if old and not female:
        for i in [-1,1]:
            ball(col,.104*i,-.45,1.826,.133,.067,.06).rotation_euler.y=.23*i
    else: line(hair,(-.056,-.407,1.766),(.056,-.407,1.766),.012)
    if female:
        ball(col,0,.415,2.03,.287,.28,.31)
        if name in ['cook','nana','tina']:
            ball(c if name=='tina' else cream,0,.15,2.27,.53,.51,.406)
            for i in [-1,1]:
                line(c if name=='tina' else cream,(i*.45,.09,2.3),(i*.39,.242,1.51),.126,.21)
    elif name in ['guard','officer']:
        cyl(c,0,0,2.47,.51,.35,.55,16)
        cyl(gold,0,0,2.357,.529,.068,v=16)
        ball(ink,0,-.35,2.3,.484,.313,.045)
        ball(gold,0,-.54,2.5,.081,.054,.081)
        for i in [-1,1]:ball(gold,i*.347,0,1.48,.204,.2,.08)
    elif name!='youth':
        cyl('49312d',0,0,2.39,.695,.064)
        cyl('593c30',0,0,2.536,.484,.309,.405)
        cyl(wood,0,0,2.454,.484,.076,.465)
    export(name)
for name,c,f,o in [('officer',navy,0,1),('guard',red,0,0),('youth',blue,0,0),('father',brown,0,1),('meta',rust,1,0),('tina',blue,1,0),('nana',pine,1,1),('maid',green,1,0),('cook',wood,1,1),('boy',green,0,0)]:
    figure(name,c,f,o)
cyl(cream,0,0,-.26,.112,.58,.148,12)
ball(cream,0,0,0,.147)
cyl(gold,0,0,-.55,.12,.067)
ball(skin,0,0,-.673,.129,.125,.158)
export('arm')
cyl('463638',0,0,-.346,.119,.698,.155,12)
box('352929',0,-.076,-.708,.24,.42,.184,b=.23)
export('leg')
cyl('be8756',0,0,-.35,.105,.69,.14,10)
ball(skin,0,-.067,-.709,.114,.21,.089)
export('bare')
house(0,0,1.74)
for x in [-1.12,-.49,.49,1.12]:
    box(wood,x,-.9,.95,.111,.084,.698)
export('house')
tree(0,0,1.8)
export('fir')
for x in [-1,1]:
    for y in [-.42,.42]:
        cyl(brown,x,y,.468,.092,.936,.12,10)
box(wood,0,0,.962,2.5,1.27,.147,b=.07)
box('be8060',0,0,1.044,2.39,1.19,.03)
export('table')
for r,z,c in [(.65,.04,cream),(.61,.074,gold),(.593,.088,white)]:cyl(c,0,0,z,r,.058)
for i in range(-2,3):
    ball('914123',i*.151,0,.268,.147,.372,.214).rotation_euler.y=.244
    ball('da7e4f',i*.151+.045,0,.26,.13,.345,.19).rotation_euler.y=.244
for j in range(7): ball(mint,.49*cos(j),.484*sin(j),.149,.104,.073,.064)
export('roast')
for r,z,h,c,t in [(.196,.025,.05,gold,None),(.042,.23,.423,gold,None),(.071,.452,.22,red,.2),(.2,.629,.14,red,None),(.204,.708,.024,gold,None)]:cyl(c,0,0,z,r,h,t)
export('cup')
cyl(navy,0,0,.34,.428,.68,.576)
cyl(ink,0,0,.672,.588,.11)
cyl(stone,0,0,.73,.573,.06)
for x in [-.63,.63]:box(brown,x,0,.58,.32,.14,.106)
export('pot')
ball('393139',0,0,.25,.354,.182,.197)
ball('393139',.303,0,.497,.232,.193,.215)
for i in [-1,1]:
    cyl('393139',.296+.139*i,0,.687,.112,.232,0,5)
    ball(straw,.303+i*.097,-.17,.508,.033)
    for y in [-.093,.093]:cyl('393139',i*.206,y,.119,.052,.25)
for j in range(8):
    ball('393139',-.288-.237*sin(j*.345),0,.278+.072*j,.075)
export('cat')
line(hair,(0,0,0),(.33,0,2.45),.269,.091)
for j in range(8):
    a=j*2.39
    q=(1.34*cos(a),.84*sin(a),2.6+.417*sin(2*a))
    line(wood,(.239,0,1.48),q,.097,.04)
    ball('ffb2a5',*q,.747,.56,.597)
    for k in range(6):
        flower(q[0]+.592*cos(k),q[1]-.421,q[2]+.462*sin(k))
export('cherry')
line(wood,(0,0,0),(.92,0,.49),.046,.023)
for i in range(4):flower(.29+.195*i,0,.29+i*.068+(-1)**i*.08)
export('sprig')
box(stone,0,0,.11,.885,.535,.24)
box('45424a',0,0,.838,.244,.24,1.446)
box('45424a',0,0,1.131,.893,.241,.222)
export('cross')
box(cream,0,0,1,1.13,1.16,2)
box(wood,0,-.59,.48,.53,.05,.97)
box(cream,0,0,2.26,.83,.88,1.17)
box(ink,0,-.456,2.38,.38,.06,.572)
cyl(red,0,0,3.396,.894,1.45,0,4,r=(0,0,pi/4))
box(gold,0,0,4.23,.062,.06,.53)
box(gold,0,0,4.324,.347,.06,.065)
export('chapel')
cyl(gold,0,0,-.34,.391,.68,.22)
cyl(straw,0,0,-.67,.43,.09)
ball(brown,0,0,-.77,.102)
export('bell')
ball(cream,0,0,.33,.32,.57,.316)
ball(skin,0,.344,.573,.239)
for i in [-1,1]:ball(hair,i*.089,.177,.715,.026)
export('baby')
for x,z in [(-.45,.14),(.45,.14),(0,.43)]:
    box(gold,x,0,z,.809,1.344,.28,b=.09)
    box(straw,x,0,z+.135,.71,1.27,.038)
export('gold')
for j in range(14):ball(brown,.645*cos(j),.552*sin(j),.138,.32,.344,.225,1)
ball('683a26',0,0,.24,.739,.76,.36)
line(green,(0,0,.382),(0,0,1.137),.047)
for i in [-1,1]:ball(mint,i*.216,0,1.08,.305,.114,.121).rotation_euler.y=-.52*i
export('soil')
for i in [-1,1]:ball(red,.253*i,0,.54,.393,.21,.484,3).rotation_euler.y=.648*i
cyl(red,0,0,.301,0,.624,.533,12).scale.y=.39
export('heart')
print('Stage kit ready')
