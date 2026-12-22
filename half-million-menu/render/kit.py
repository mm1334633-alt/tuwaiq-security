import bpy, math, os, random
from mathutils import Vector
D=os.path.dirname(os.path.abspath(__file__))
def lin(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
def reset(bg,res=(432,522),spp=12,zoom=1.0,look=(0,0,.62),elev=20,dist=5.2):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
    s.render.engine='CYCLES';s.render.threads_mode='FIXED';s.render.threads=2;c=s.cycles;c.device='CPU';c.samples=spp;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.denoising_quality='BALANCED';c.use_adaptive_sampling=True;c.adaptive_threshold=.08
    c.max_bounces=8;c.transmission_bounces=10;c.transparent_max_bounces=12;c.diffuse_bounces=3;c.glossy_bounces=4;c.caustics_reflective=False;c.caustics_refractive=False;c.sample_clamp_indirect=6
    s.render.resolution_x,s.render.resolution_y=res;s.render.use_persistent_data=True;s.view_settings.view_transform='Standard';s.view_settings.look='None'
    s.render.image_settings.file_format='PNG'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;n=w.node_tree.nodes;b=n.get('Background')or n.new('ShaderNodeBackground');b.inputs[0].default_value=(1,.97,.93,1);b.inputs[1].default_value=.38
    # خلفية استوديو منحنية بلون القسم
    p=[(-14,3.2+0)];pts=[(-9,0)]+[(2.2+1.6*math.sin(a),1.6-1.6*math.cos(a)) for a in[i/14*math.pi/2 for i in range(15)]]+[(3.8,9)]
    v=[];f=[]
    for i,(y,z) in enumerate(pts):
        v+=[(-12,y,z),(12,y,z)]
        if i:k=2*i;f.append((k-2,k-1,k+1,k))
    o=mesh('bg',v,f,mat('bg',bg,rough=.75));smooth(o)
    area('key',(-2.9,-2.6,4.2),230,1.9);area('fill',(3.6,-2.2,2.0),60,2.6,(.92,.96,1));area('rim',(1.8,2.0,3.2),120,1.2)
    cam=bpy.data.cameras.new('c');cam.lens=70;co=bpy.data.objects.new('c',cam);s.collection.objects.link(co);s.camera=co
    e=math.radians(elev);t=Vector(look);co.location=t+Vector((0,-math.cos(e),math.sin(e)))*dist/zoom;co.rotation_euler=(t-co.location).to_track_quat('-Z','Y').to_euler()
    return s
def area(n,loc,e,size,col=(1,.95,.88)):
    l=bpy.data.lights.new(n,'AREA');l.energy=e;l.size=size;l.color=col;o=bpy.data.objects.new(n,l);bpy.context.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,0,.5))-o.location).to_track_quat('-Z','Y').to_euler();return o
def mesh(n,v,f,m=None,uv=None):
    me=bpy.data.meshes.new(n);me.from_pydata(v,[],f);me.update()
    if uv:
        l=me.uv_layers.new()
        for p in me.polygons:
            for li in p.loop_indices:l.data[li].uv=uv(p,me.loops[li].vertex_index,me)
    o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o)
    if m:me.materials.append(m)
    return o
def smooth(o):
    for p in o.data.polygons:p.use_smooth=True
    return o
def inp(b,**k):
    for a,v in k.items():
        a=a.replace('_',' ')
        for i in b.inputs:
            if i.name.lower()==a.lower():i.default_value=v;break
        else:print('no input',a)
def mat(n,col,rough=.5,img=None,coat=0,sss=0,trans=0,ior=1.45,bump=None,ramp=None,spec=.5,thin=False):
    """bump=(scale,strength,dist)  ramp=[(pos,hex)] على محور z المولّد مع تشويش"""
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;N=t.nodes;b=next((x for x in N if x.type=='BSDF_PRINCIPLED'),None)
    if not b:
        b=N.new('ShaderNodeBsdfPrincipled');o=N.new('ShaderNodeOutputMaterial');t.links.new(b.outputs[0],o.inputs[0])
    inp(b,Base_Color=lin(col),Roughness=rough,IOR=ior,Coat_Weight=coat,Coat_Roughness=.05,Transmission_Weight=trans,Subsurface_Weight=sss)
    if sss:inp(b,Subsurface_Radius=(.5,.25,.12),Subsurface_Scale=.12)
    if img:
        i=N.new('ShaderNodeTexImage');i.image=bpy.data.images.load(f'{D}/{img}.png');t.links.new(i.outputs[0],b.inputs['Base Color'])
    tc=N.new('ShaderNodeTexCoord')
    if ramp:
        sx=N.new('ShaderNodeSeparateXYZ');t.links.new(tc.outputs['Generated'],sx.inputs[0]);ns=N.new('ShaderNodeTexNoise');ns.name='swirl';ns.noise_dimensions='4D';inp(ns,Scale=2.2,Detail=4.0,Distortion=1.6)
        mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,.55);t.links.new(tc.outputs['Generated'],mp.inputs[0]);t.links.new(mp.outputs[0],ns.inputs['Vector'])
        ma=N.new('ShaderNodeMath');ma.operation='MULTIPLY_ADD';ma.inputs[1].default_value=.55;t.links.new(ns.outputs[0],ma.inputs[0])
        sb=N.new('ShaderNodeMath');sb.operation='SUBTRACT';sb.inputs[1].default_value=.275;t.links.new(sx.outputs[2],sb.inputs[0]);t.links.new(sb.outputs[0],ma.inputs[2])
        cr=N.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position,e[0].color=ramp[0][0],lin(ramp[0][1]);e[1].position,e[1].color=ramp[-1][0],lin(ramp[-1][1])
        for p,c in ramp[1:-1]:q=e.new(p);q.color=lin(c)
        t.links.new(ma.outputs[0],cr.inputs[0]);t.links.new(cr.outputs[0],b.inputs['Base Color'])
    if bump:
        ns=N.new('ShaderNodeTexNoise');inp(ns,Scale=bump[0],Detail=8.0,Roughness=.65);bu=N.new('ShaderNodeBump');inp(bu,Strength=bump[1],Distance=bump[2]);t.links.new(tc.outputs['Object'],ns.inputs['Vector']);t.links.new(ns.outputs[0],bu.inputs['Height']);t.links.new(bu.outputs[0],b.inputs['Normal'])
    if trans>=.8:
        out=next(x for x in N if x.type=='OUTPUT_MATERIAL');lp=N.new('ShaderNodeLightPath');tr=N.new('ShaderNodeBsdfTransparent');mx=N.new('ShaderNodeMixShader')
        if thin:
            gl=N.new('ShaderNodeBsdfGlossy');inp(gl,Roughness=rough);fr=N.new('ShaderNodeFresnel');inp(fr,IOR=1.35);m2=N.new('ShaderNodeMixShader');t.links.new(fr.outputs[0],m2.inputs[0]);t.links.new(tr.outputs[0],m2.inputs[1]);t.links.new(gl.outputs[0],m2.inputs[2]);src=m2.outputs[0]
        else:src=b.outputs[0]
        t.links.new(lp.outputs['Is Shadow Ray'],mx.inputs[0]);t.links.new(src,mx.inputs[1]);t.links.new(tr.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],out.inputs[0])
    return m
def lathe(n,prof,m,seg=96,uv=False):
    v=[(r*math.cos(2*math.pi*j/seg),r*math.sin(2*math.pi*j/seg),z) for r,z in prof for j in range(seg)]
    f=[(i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j) for i in range(len(prof)-1) for j in range(seg)]
    fn=None
    if uv:
        z0=min(z for _,z in prof);z1=max(z for _,z in prof)
        def fn(p,vi,me):
            js=[x%seg for x in p.vertices];j=vi%seg
            if max(js)-min(js)>1 and j==0:j=seg
            return ((j/seg+.5)%1.0001 if False else j/seg,(me.vertices[vi].co.z-z0)/(z1-z0))
    return smooth(mesh(n,v,f,m,fn))
def disc(n,r,z,m,seg=96,rings=1):
    v=[(0,0,z)]+[(r*math.cos(2*math.pi*j/seg),r*math.sin(2*math.pi*j/seg),z) for j in range(seg)];f=[(0,1+j,1+(j+1)%seg) for j in range(seg)]
    return smooth(mesh(n,v,f,m,lambda p,vi,me:(.5+me.vertices[vi].co.x/r/2,.5+me.vertices[vi].co.y/r/2)))
def rbox(n,size,loc,m,bev=.05,rot=(0,0,0),sub=0,disp=None,seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.name=n;o.scale=size;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg
    if sub:
        q=o.modifiers.new('r','REMESH');q.mode='VOXEL';q.voxel_size=sub;q.use_smooth_shade=True
    if disp:displace(o,*disp)
    o.data.materials.append(m);smooth(o);return o
def displace(o,scale,strength,kind='CLOUDS'):
    t=bpy.data.textures.new('d',kind);t.noise_scale=scale
    if kind=='CLOUDS':t.noise_depth=4
    d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=strength;d.mid_level=.5;d.texture_coords='LOCAL'
def parent(objs):
    e=bpy.data.objects.new('turn',None);bpy.context.scene.collection.objects.link(e)
    for o in objs:o.parent=e
    return e
def meta(n,m,res=.03):
    d=bpy.data.metaballs.new(n);d.resolution=res*2;d.render_resolution=res;d.threshold=.35;o=bpy.data.objects.new(n,d);bpy.context.scene.collection.objects.link(o);d.materials.append(m);return d
def ball(d,x,y,z,r,sq=None):
    e=d.elements.new();e.co=(x,y,z);e.radius=r;e.stiffness=2
    if sq:e.type='ELLIPSOID';e.size_x,e.size_y,e.size_z=sq
    return e
def shoot(path):
    s=bpy.context.scene;s.render.filepath=path;bpy.ops.render.render(write_still=True)
