"""Stroomlijnen ESS 261 editorial 3D master.
Run: Blender --background --python build_ess.py -- --preview
Dimensions are configurable; component detail is reconstructed from references,
not manufacturer CAD. The highlighted DC link is a functional overlay.
"""
import bpy, math, sys, json, argparse
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
ROOT=Path(__file__).resolve().parents[1]
args=argparse.ArgumentParser();args.add_argument('--preview',action='store_true');args.add_argument('--assembled',action='store_true')
opt=args.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
bpy.ops.wm.read_factory_settings(use_empty=True)
W,D,H=1.195,1.800,2.140
scene=bpy.context.scene
scene.unit_settings.system='METRIC';scene.unit_settings.length_unit='MILLIMETERS'
scene['purpose']='Editorial product model; reconstructed from photographs, not installation CAD.'
scene['dimensions_m']=[W,D,H]
scene['axis_status']='2140 height, 1195 front width, 1800 depth: working interpretation retained from approved brochure.'
scene['dc_link']='Highlighted paired rails and connections show functional topology, not a cable-routing drawing.'
scene['options']='MPPT and integrated vehicle DC/DC charger are configuration-dependent.'

# Materials: neutral metal, precise mechanical detail and restrained brand accents.
def mat(name,color,metal=0,rough=.4,emission=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1)
 p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if emission:p.inputs['Emission Color'].default_value=(*color,1);p.inputs['Emission Strength'].default_value=emission
 return m
white=mat('Powder-coated warm white',(0.75,.77,.73),.15,.33)
steel=mat('Brushed aluminium',(.52,.56,.58),.72,.28)
frame=mat('Graphite structural frame',(.065,.092,.105),.48,.36)
edge=mat('Folded sheet edges',(.30,.34,.36),.65,.3)
navy=mat('Anodised navy',(.025,.055,.073),.45,.31)
black=mat('Rubber and cable insulation',(.012,.018,.021),.02,.52)
dark=mat('Grille recess',(.014,.02,.025),.2,.35)
orange=mat('High-voltage cable orange',(.92,.20,.025),.1,.35)
blue=mat('AC side / blue',(.018,.28,.40),.28,.32)
copper=mat('Copper terminals',(.62,.27,.11),.82,.25)
railmat=mat('Shared DC link • green schematic overlay',(.36,.55,.13),.38,.26,.18)
green=mat('Status ring',(.08,.72,.035),.15,.28,.8)
red=mat('Emergency stop red',(.65,.025,.02),.05,.33)
yellow=mat('Warning label',(.86,.64,.04),.05,.55)
labelmat=mat('Label white',(.9,.91,.87),.05,.7)

# Slight powder-coat microtexture, without adding mesh complexity.
p=white.node_tree.nodes.get('Principled BSDF');noise=white.node_tree.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=750
bump=white.node_tree.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.11;bump.inputs['Distance'].default_value=.0007
white.node_tree.links.new(noise.outputs['Fac'],bump.inputs['Height']);white.node_tree.links.new(bump.outputs['Normal'],p.inputs['Normal'])

current=None;groups={};offsets={}
def group(name,explode=(0,0,0),optional=False):
 global current
 coll=bpy.data.collections.new(name);scene.collection.children.link(coll)
 parent=bpy.data.objects.new(name,None);coll.objects.link(parent);parent.empty_display_type='PLAIN_AXES';parent.empty_display_size=.07
 parent['component']=name;parent['optional']=optional
 groups[name]=parent;offsets[name]=explode;current=(coll,parent)
 return parent

def register(obj,name,material):
 obj.name=name
 for coll in list(obj.users_collection):coll.objects.unlink(obj)
 current[0].objects.link(obj);obj.parent=current[1]
 if material:obj.data.materials.append(material)
 return obj

def cube(name,loc,dim,material=white,bevel=.004):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=register(bpy.context.object,name,material)
 o.dimensions=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if bevel:
  mod=o.modifiers.new('Manufactured edge radius','BEVEL');mod.width=bevel;mod.segments=3
  mod=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o

def cyl(name,loc,r,depth,material=steel,axis='Y',vertices=24):
 rot=(math.pi/2,0,0) if axis=='Y' else (0,math.pi/2,0) if axis=='X' else (0,0,0)
 bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=depth,location=loc,rotation=rot)
 o=register(bpy.context.object,name,material)
 mod=o.modifiers.new('Rim bevel','BEVEL');mod.width=min(.002,r*.15);mod.segments=2
 for p in o.data.polygons:p.use_smooth=True
 o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o

def pipe(name,points,r,material):
 data=bpy.data.curves.new(name,'CURVE');data.dimensions='3D';data.resolution_u=16
 spline=data.splines.new('BEZIER');spline.bezier_points.add(len(points)-1)
 for p,co in zip(spline.bezier_points,points):p.co=co;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 data.bevel_depth=r;data.bevel_resolution=3
 o=bpy.data.objects.new(name,data);current[0].objects.link(o);o.parent=current[1];data.materials.append(material)
 return o

def text(name,body,loc,size=.025,material=navy,align='LEFT'):
 data=bpy.data.curves.new(name,'FONT');data.body=body;data.size=size;data.align_x=align;data.extrude=.00015
 o=bpy.data.objects.new(name,data);current[0].objects.link(o);o.parent=current[1];o.location=loc;o.rotation_euler=(math.pi/2,0,0);data.materials.append(material)
 return o

def bolts(x,y,z,w,h):
 for dx in [-w/2,w/2]:
  for dz in [-h/2,h/2]:
   cyl('Captive panel screw',(x+dx,y,z+dz),.007,.005,steel,vertices=8)
   cube('Screw slot',(x+dx,y-.003,z+dz),(.008,.002,.0012),dark,.0001)

def grille(name,x,y,z,w,h,rows=12,cols=24):
 # Dark perforations beneath a pale face; actual holes remain separate editable geometry.
 verts=[];faces=[]
 radius=min(w/cols,h/rows)*.25
 for row in range(rows):
  for col in range(cols):
   xx=x-w/2+(col+.5)*w/cols;zz=z-h/2+(row+.5)*h/rows
   first=len(verts)
   for k in range(8):
    a=k*math.tau/8;verts.append((xx+radius*math.cos(a),y,zz+radius*math.sin(a)))
   faces.append(tuple(range(first,first+8)))
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
 o=bpy.data.objects.new(name,mesh);current[0].objects.link(o);o.parent=current[1];mesh.materials.append(dark)
 return o

def fan(x,y,z,r=.09):
 cyl('Fan well',(x,y+.006,z),r,.015,dark)
 for k in range(7):
  a=k*math.tau/7
  blade=cube('Fan blade',(x+math.sin(a)*r*.48,y-.003,z+math.cos(a)*r*.48),(r*.5,.006,r*.16),navy,.004)
  blade.rotation_euler[1]=a+.5
 cyl('Fan hub',(x,y-.006,z),r*.23,.012,black)
 for rr in [.35,.58,.81,1.0]:
  bpy.ops.mesh.primitive_torus_add(major_radius=r*rr,minor_radius=.0015,major_segments=48,minor_segments=6,location=(x,y-.016,z),rotation=(math.pi/2,0,0));register(bpy.context.object,'Fan guard ring',steel)
 for a in [0,math.pi/2]:
  bar=cube('Fan guard brace',(x,y-.018,z),(r*2,.0025,.0025),steel,.0008);bar.rotation_euler[1]=a

# Fixed chassis; the footprint always stays aligned with the actual cabinet.
group('01 Structural frame')
cube('Integral plinth',(0,0,.045),(W,D,.09),navy,.008)
cube('Floor tray',(0,0,.105),(W-.04,D-.04,.035),frame)
for x in [-W/2+.025,W/2-.025]:
 for y in [-D/2+.028,D/2-.028]:
  cube('Corner upright',(x,y,H/2),(.045,.045,H-.1),frame,.004)
for z in [.14,H-.035]:
 for y in [-D/2+.03,D/2-.03]:cube('Front/rear cross member',(0,y,z),(W,.035,.035),frame)
 for x in [-W/2+.03,W/2-.03]:cube('Side cross member',(x,0,z),(.035,D,.035),frame)
cube('Battery-bay divider',(-.245,.1,1.12),(.025,1.52,1.98),frame)
for z in [.245,.595,.945,1.295,1.645,1.995]:
 cube('Battery rack shelf',(.16,.11,z),(.75,1.43,.018),frame,.002)
for x in [-.19,.51]:cube('Rack runner',(x,.11,1.12),(.022,1.43,1.78),frame,.002)

# Cabinet cladding: separately removable for the exploded illustration.
group('02 Rear enclosure',(.0,.32,0))
cube('Rear panel',(0,D/2-.01,1.12),(W-.03,.025,2.02),white,.008)
group('03 Side cladding',(.75,.4,.06))
cube('Right side panel',(W/2-.01,0,1.12),(.025,D-.03,2.02),white,.008)
group('04 Left service panel',(-.55,.55,.04))
cube('Left panel',(-W/2+.01,0,1.12),(.025,D-.03,2.02),white,.008)
group('05 Roof',(.0,.0,.38))
cube('Weatherproof roof',(0,0,H-.0225),(W,D,.045),white,.009)

# Five identical LFP modules, mechanically faithful to the reference front panels.
for i in range(5):
 z=.41+i*.35
 group(f'10 Battery module {i+1:02d}',(.18,-.25,.0))
 cube('LFP module enclosure',(.16,.12,z),(.73,1.40,.31),steel,.008)
 cube('Front service panel',(.16,-.594,z),(.70,.024,.292),white,.004)
 cube('Removable service cover',(.05,-.610,z),(.39,.012,.174),steel,.003)
 bolts(.05,-.619,z,.35,.14)
 cube('Specification label',(-.045,-.620,z+.018),(.16,.001,.083),labelmat,.001)
 cube('Safety stripe',(-.045,-.622,z-.011),(.16,.001,.024),yellow,.0005)
 for dx in [-.135,.19]:
  pipe('Recessed stainless handle',[(dx-.028,-.627,z+.067),(dx-.028,-.647,z+.045),(dx+.028,-.647,z+.045),(dx+.028,-.627,z+.067)],.0045,steel)
 # HV connector and coolant ports are separate, named meshes.
 cube('Orange HV connector',(.435,-.626,z+.047),(.065,.04,.055),orange,.007)
 cyl('HV socket',(.435,-.651,z+.047),.013,.018,black)
 cyl('Coolant quick coupling',(.28,-.629,z-.074),.018,.027,black)
 cyl('Coolant quick coupling',(-.155,-.629,z-.074),.018,.027,black)
 for dx in [-.18,.49]:bolts(dx,-.612,z,.018,.19)
 for zz in [-.125,.125]:cube('Module seam',(.16,-.612,z+zz),(.62,.001,.0015),edge,.0002)
 text('Module ID',f'LFP  {i+1:02d}',(.238,-.627,z+.055),.018,navy)

# Battery control and disconnect box in the left service bay, below the MPPT.
bcu_group=group('20 Battery control and protection',(-.30,-.24,0))
cube('BCU enclosure',(-.405,-.13,1.20),(.30,1.04,.27),white,.006)
cube('BCU handle',(-.405,-.674,1.20),(.12,.027,.039),navy,.009)
for i,m in enumerate([red,yellow,green]):cyl('BCU indicator',(-.485+i*.065,-.686,1.28),.012,.014,m)
for x,m in [(-.48,black),(-.33,orange)]:cube('BCU power terminal',(x,-.69,1.13),(.054,.045,.045),m,.006)
text('BCU marking','BATTERY CONTROL',(-.53,-.675,1.31),.019,navy)

for obj in bcu_group.children: obj.location.z += .10

# PCS/inverter: dark perforated front and cooling fans from the attached photograph.
pcs_group=group('30 PCS bidirectional inverter',(-.86,-.30,.0))
cube('PCS metal housing',(-.405,-.23,1.70),(.30,.88,.62),navy,.007)
cube('PCS service face',(-.405,-.683,1.70),(.285,.025,.59),dark,.003)
for z in [1.50,1.69,1.88]:fan(-.405,-.704,z,.067)
for x in [-.525,-.285]:pipe('PCS carry handle',[(x,-.714,1.44),(x,-.742,1.47),(x,-.742,1.92),(x,-.714,1.95)],.005,steel)
text('PCS identifier','PCS 125 kW',(-.49,-.712,1.405),.026,labelmat)
for i in range(4):cyl('AC terminal',(-.52+i*.065,-.698,1.995),.014,.02,copper)
cube('PCS positive DC plug',(-.46,-.724,1.35),(.06,.042,.043),orange,.006)
cube('PCS negative DC plug',(-.35,-.724,1.35),(.055,.042,.043),black,.006)

for obj in pcs_group.children: obj.location.z -= 1.10

# Optional DC/DC MPPT controller: its own named module, not part of the PCS.
mppt_group=group('40 MPPT solar charge controller',(-.89,-.80,.10),True)
cube('MPPT chassis',(-.40,.49,1.57),(.30,.44,.49),steel,.006)
for x in [-.52+i*.025 for i in range(11)]:cube('MPPT heat sink fin',(x,.485,1.80),(.007,.40,.06),edge,.001)
cube('MPPT face',(-.40,.255,1.57),(.28,.023,.47),navy,.003)
text('MPPT label','MPPT',(-.50,.240,1.70),.047,labelmat)
text('DC DC label','DC / DC',(-.50,.239,1.65),.022,labelmat)
for z in [1.45,1.57]:grille('MPPT vent',-.40,.239,z,.23,.065,4,14)
for x in [-.47,-.33]:cyl('PV input connector',(x,.226,1.38),.018,.025,black)
cube('MPPT regulated DC output',(-.30,.226,1.57),(.037,.028,.034),orange,.004)

for obj in mppt_group.children: obj.location.y -= .35; obj.location.z += .20

# Optional integrated EV DC/DC charging module. Kept in a separate collection.
ev_group=group('45 Optional integrated DC charger',(-1.65,-.65,.10),True)
cube('Integrated charging module',(-.40,.50,.96),(.30,.44,.40),steel,.006)
cube('DC charging face',(-.40,.266,.96),(.28,.024,.38),navy,.003)
text('Charger label','EV DC/DC',(-.51,.251,1.08),.031,labelmat)
for z in [.88,.98]:fan(-.40,.24,z,.038)
cube('EV positive',(-.47,.238,.80),(.045,.045,.04),orange,.005)
cube('EV negative',(-.33,.238,.80),(.045,.045,.04),black,.005)
cube('EV DC link input',(-.40,.238,1.145),(.055,.032,.035),orange,.004)

for obj in ev_group.children: obj.location.z += .24

# Actual auxiliary systems retained, distinct from the DC-bus explanatory overlay.
ac_group=group('50 AC switchgear',(-.30,-.16,.0))
cube('AC switchgear tray',(-.408,-.13,1.265),(.30,1.05,.20),white,.003)
cube('Four-pole breaker',(-.405,-.682,1.245),(.245,.085,.12),black,.004)
for x in [-.49,-.435,-.38,-.325]:
 cube('Breaker switch',(x,-.73,1.245),(.026,.01,.04),edge,.003)
 cube('AC distribution bar',(x,-.695,1.105),(.025,.009,.12),copper,.002)
text('AC identifier','AC',(-.51,-.704,1.012),.025,navy)
for obj in ac_group.children: obj.location.z -= .25
cooling_group=group('55 Thermal management',(-1.65,-.35,.0))
cube('Liquid cooling unit',(-.405,.53,.58),(.30,.60,.73),steel,.005)
for z in [.37,.57]:fan(-.405,-.707,z,.10)
cube('Cooling controller',(-.405,-.706,.88),(.26,.018,.075),steel,.003)
for x in [-.48,-.33]:cyl('Cooling manifold port',(x,-.729,.93),.023,.04,black)

for obj in cooling_group.children:
 if obj.name != 'Liquid cooling unit': obj.location.y += .915

# Hoses and local HV links. Curves are editable independently.
group('60 Battery services',(.18,-.25,0))
for i in range(4):
 z=.41+i*.35
 pipe('Series pack interconnect',[(.435,-.65,z+.047),(.52,-.72,z+.09),(.52,-.72,z+.325),(.435,-.65,z+.397)],.014,orange)
for x in [-.155,.28]:
 pipe('Coolant riser',[(x,-.66,.25),(x-.04,-.73,.65),(x-.04,-.73,1.57),(x,-.66,1.86)],.018,black)
 for i in range(5):
  z=.41+i*.35
  pipe('Pack coolant branch',[(x,-.66,z-.074),(x-.04,-.73,z-.074)],.013,black)

# Front door with the same identifiable ring, display, latch and lower vent.
group('70 Front door', (1.45,-.04,.0))
cube('Front door',(0,-D/2-.012,1.135),(W-.035,.045,2.005),white,.008)
cube('Door gasket',(0,-D/2+.014,1.135),(W-.075,.014,1.965),black,.006)
cyl('HMI black surround',(0,-.943,1.36),.137,.020,dark,vertices=96)
bpy.ops.mesh.primitive_torus_add(major_radius=.137,minor_radius=.009,major_segments=96,minor_segments=12,location=(0,-.960,1.36),rotation=(math.pi/2,0,0));register(bpy.context.object,'Green HMI status ring',green)
cube('Display glass',(0,-.958,1.36),(.11,.009,.065),navy,.004)
cyl('HMI power key',(0,-.962,1.27),.009,.006,black)
cube('Door latch',(.48,-.948,1.35),(.038,.037,.14),black,.008)
cyl('Latch lock',(.48,-.973,1.315),.009,.004,steel)
grille('Lower door ventilation',0,-.936,.32,.82,.22,14,54)
cube('Emergency stop backplate',(-.51,-.943,1.46),(.055,.010,.08),steel,.012)
cyl('Emergency stop',(-.51,-.96,1.46),.020,.024,red)
for z in [.28,1.12,1.98]:cube('Door hinge',(-.565,-.897,z),(.025,.057,.085),steel,.004)
text('Product designation','ESS 261',(-.22,-.938,1.77),.036,navy)
# Official transparent logo as an editable plane; pack its texture in the .blend.
image=bpy.data.images.load(str(ROOT/'assets/stroomlijnen-logo.png'));image.pack()
m=bpy.data.materials.new('Official Stroomlijnen logo');m.use_nodes=True
nodes=m.node_tree.nodes;p=nodes.get('Principled BSDF');tex=nodes.new('ShaderNodeTexImage');tex.image=image
m.node_tree.links.new(tex.outputs['Color'],p.inputs['Base Color']);m.node_tree.links.new(tex.outputs['Alpha'],p.inputs['Alpha']);p.inputs['Roughness'].default_value=.5
m.surface_render_method='DITHERED'
bpy.ops.mesh.primitive_plane_add(size=1,location=(0,-.937,1.88),rotation=(math.pi/2,0,0));o=register(bpy.context.object,'Official logo decal',m);o.scale=(.59,.59*image.size[1]/image.size[0],1)

# Functional DC link overlay. It deliberately sits in front of the mechanical parts.
group('80 Shared DC bus • functional overlay')
for x in [-.80,-.735]:
 cube('Shared DC conductor', (x,-1.03,1.32),(.018,.025,1.93),railmat,.006)
for z in [.43,.86,1.30,1.73,2.15]:
 cube('DC link insulator',(-.767,-1.027,z),(.10,.035,.033),labelmat,.005)
for x in [-.80,-.735]:
 pipe('Bus to MPPT',[(x,-1.03,1.90),(-1.04,-1.03,1.90),(-1.19,-.938,1.87)],.009,railmat)
 pipe('Bus to PCS',[(x,-1.03,.40),(-1.05,-1.03,.40),(-1.27,-1.02,.25)],.009,railmat)
 pipe('Bus to optional EV DC/DC',[(x,-1.03,1.52),(-1.45,-1.03,1.52),(-2.05,-.442,1.485)],.009,railmat)
 pipe('Bus to battery control',[(x,-1.03,1.27),(-.70,-.93,1.27),(-.63,-.93,1.23)],.009,railmat)
 pipe('Protected battery link',[(x,-1.03,1.27),(-.41,-1.08,1.27),(.10,-.99,1.85),(.615,-.90,1.857)],.009,railmat)
text('DC bus identity','DC',(-.84,-1.055,2.34),.066,navy)

# Keep physical assemblies and functional overlay separately selectable.
for name,parent in groups.items():
 parent.location=(0,0,0);parent.keyframe_insert(data_path='location',frame=1)
 parent.location=offsets[name];parent.keyframe_insert(data_path='location',frame=90)
 if parent.animation_data:
  for fc in parent.animation_data.action.fcurves:
   for point in fc.keyframe_points:point.interpolation='BEZIER'
# Overlay is explanatory and appears only in the exploded scene/render.
for o in groups['80 Shared DC bus • functional overlay'].children:
 o.hide_render=True;o.keyframe_insert(data_path='hide_render',frame=1);o.hide_viewport=True;o.keyframe_insert(data_path='hide_viewport',frame=1)
 o.hide_render=False;o.keyframe_insert(data_path='hide_render',frame=40);o.hide_viewport=False;o.keyframe_insert(data_path='hide_viewport',frame=40)
scene.frame_start=1;scene.frame_end=90;scene.render.fps=30
scene.timeline_markers.new('ASSEMBLED',frame=1);scene.timeline_markers.new('EXPLODED / DC LINK',frame=90)

# Studio stage and lighting.
group('90 Studio • exclude from model export')
paper=mat('Brochure paper',(.89,.885,.86),0,.8)
ground=cube('Studio ground',(0,0,-.045),(200,200,.035),paper,.005);ground.is_shadow_catcher=True;ground.hide_render=True
world=bpy.data.worlds.new('Soft studio');scene.world=world;world.use_nodes=True
world.node_tree.nodes['Background'].inputs[0].default_value=(.82,.86,.9,1);world.node_tree.nodes['Background'].inputs[1].default_value=.32

def area(name,loc,power,size,color):
 data=bpy.data.lights.new(name,'AREA');data.energy=power;data.shape='DISK';data.size=size;data.color=color
 o=bpy.data.objects.new(name,data);scene.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,0,1.0))-o.location).to_track_quat('-Z','Y').to_euler()
area('Key softbox',(-3,-4,6),650,5,(1,.96,.89))
area('Fill softbox',(4,-2,4),380,4,(.88,.94,1))
area('Rim softbox',(1,4,5),700,3,(1,1,1))
camdata=bpy.data.cameras.new('Brochure camera');cam=bpy.data.objects.new('Brochure camera',camdata);scene.collection.objects.link(cam);scene.camera=cam
cam.location=(3.6,-8.5,4.2);target=Vector((-.20,0,1.21));cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();camdata.type='ORTHO';camdata.ortho_scale=5.5;camdata.lens=55
scene.render.engine='CYCLES';scene.cycles.samples=32 if opt.preview else 96;scene.cycles.use_adaptive_sampling=True;scene.cycles.adaptive_threshold=.015;scene.cycles.use_denoising=True
try:
 pref=bpy.context.preferences.addons['cycles'].preferences;pref.compute_device_type='METAL';pref.get_devices()
 for dev in pref.devices:dev.use=dev.type=='METAL'
 if any(d.use for d in pref.devices):scene.cycles.device='GPU'
except Exception:pass
scene.render.resolution_x=1500 if opt.preview else 4200;scene.render.resolution_y=1100 if opt.preview else 3080;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.render.film_transparent=True
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=.3
scene.render.image_settings.color_depth='8'
assembled_camera=cam.copy();assembled_camera.data=cam.data.copy();scene.collection.objects.link(assembled_camera);assembled_camera.name='Assembled product camera';assembled_camera.location=(2.6,-7.5,3.8);target=Vector((0,0,1.05));assembled_camera.rotation_euler=(target-assembled_camera.location).to_track_quat('-Z','Y').to_euler();assembled_camera.data.ortho_scale=4.2
scene.frame_set(1 if opt.assembled else 90)
if opt.assembled: scene.camera=assembled_camera;cam=assembled_camera
# Save the same editable master, with all images packed and animations intact.
if not opt.assembled:bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'Stroomlijnen-ESS-261-Master.blend'))
anchors={}
for name,point in {'mppt':(-1.29,-.90,1.87),'mppt_pv':(-1.29,-.938,1.68),'pcs':(-1.27,-.99,.60),'pcs_ac':(-1.265,-1.0,.90),'charger':(-2.05,-.42,1.30),'charger_out':(-2.12,-.442,1.14),'battery':(.34,-.85,1.46),'battery_top':(.50,-.85,1.91),'bus':(-.76,-1.03,1.4),'bus_top':(-.76,-1.03,2.25),'bcu':(-.70,-.92,1.30),'cooling':(-2.055,-.14,.55),'door':(1.45,-.94,1.36)}.items():
 v=world_to_camera_view(scene,cam,Vector(point));anchors[name]=[v.x,1-v.y]
(ROOT/'source'/('anchors-assembled.json' if opt.assembled else 'anchors.json')).write_text(json.dumps(anchors,indent=2))
scene.render.filepath=str(ROOT/(('ESS-261-assembled' if opt.assembled else 'ESS-261-exploded')+('-preview' if opt.preview else '')+'.png'))
bpy.ops.render.render(write_still=True)
print('RENDER_DONE',scene.render.filepath,flush=True)
