"""Export named, editable static GLBs without changing the saved Blender master."""
import bpy, json
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
ROOT=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'Stroomlijnen-ESS-261-Master.blend'))
master=bpy.context.scene
master.frame_set(90)
cam=bpy.data.objects['Brochure camera']
points={'mppt':(-1.29,-.90,1.87),'mppt_pv':(-1.29,-.938,1.68),'pcs':(-1.27,-.99,.60),'pcs_ac':(-1.265,-1.0,.90),'charger':(-2.05,-.42,1.30),'charger_out':(-2.12,-.442,1.14),'battery':(.34,-.85,1.46),'battery_top':(.50,-.85,1.91),'bus':(-.76,-1.03,1.4),'bus_top':(-.76,-1.03,2.25),'bcu':(-.70,-.92,1.30),'cooling':(-2.055,-.14,.55),'door':(1.45,-.94,1.36)}
anchors={}
for name,point in points.items():
 v=world_to_camera_view(master,cam,Vector(point));anchors[name]=[v.x,1-v.y]
(ROOT/'source/anchors.json').write_text(json.dumps(anchors,indent=2))
report={'model':'Stroomlijnen ESS 261','module_count':len([o for o in master.objects if o.type=='EMPTY' and o.name.startswith('10 Battery module')]),'packed_logo':bool(bpy.data.images.get('stroomlijnen-logo.png').packed_file),'exports':[]}
assert report['module_count']==5
assert report['packed_logo']
for frame,label in [(1,'assembled'),(90,'exploded')]:
 bpy.context.window.scene=master;master.frame_set(frame);bpy.context.view_layer.update()
 deps=bpy.context.evaluated_depsgraph_get()
 export_scene=bpy.data.scenes.new('EXPORT '+label)
 for o in list(master.objects):
  if o.type not in {'MESH','CURVE','FONT'} or o.hide_render: continue
  if any(col.name.startswith('90 Studio') for col in o.users_collection):continue
  mesh=bpy.data.meshes.new_from_object(o.evaluated_get(deps),preserve_all_data_layers=True,depsgraph=deps)
  copy=bpy.data.objects.new(o.name,mesh);copy.matrix_world=o.matrix_world.copy()
  copy['component']=o.parent.name if o.parent else o.name
  export_scene.collection.objects.link(copy)
 bpy.context.window.scene=export_scene
 path=ROOT/f'Stroomlijnen-ESS-261-{label}.glb'
 bpy.ops.export_scene.gltf(filepath=str(path),export_format='GLB',use_selection=False,export_animations=False,export_cameras=False,export_lights=False,export_extras=True)
 report['exports'].append({'file':path.name,'mesh_count':len(export_scene.objects),'bytes':path.stat().st_size})
 bpy.context.window.scene=master
 bpy.data.scenes.remove(export_scene)
master.frame_set(90)
(ROOT/'source/model-validation.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
